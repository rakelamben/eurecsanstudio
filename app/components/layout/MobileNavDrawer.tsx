import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap, ScrollSmoother } from "~/lib/gsap";
import { TransitionLink } from "~/components/layout/PageTransition";
import { SocialLinks } from "~/components/ui/SocialLinks";

export interface NavItem {
  label: string;
  to: string;
}

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
}

const PUSH_TARGETS = ["#smooth-wrapper", "#main-navbar"];
const DESKTOP_BREAKPOINT = 1024;

export function MobileNavDrawer({
  isOpen,
  onClose,
  items,
}: MobileNavDrawerProps) {
  const [isRendered, setIsRendered] = useState(isOpen);
  const drawerRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
    }
  }, [isOpen]);

  // Animate push-open and push-close with GSAP
  useEffect(() => {
    if (!isRendered) return;
    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;
    if (!drawer || !backdrop) return;

    timelineRef.current?.kill();

    if (isOpen) {
      const drawerWidth = drawer.offsetWidth || Math.max(window.innerWidth - 88, 220);
      ScrollSmoother.get()?.paused(true);

      gsap.set(drawer, { xPercent: 100 });
      gsap.set(backdrop, { autoAlpha: 0 });

      const navLinks = drawer.querySelectorAll<HTMLElement>(".mobile-drawer-link");
      gsap.set(navLinks, { x: 18, opacity: 0 });

      const tl = gsap.timeline();
      tl.to(
        PUSH_TARGETS,
        {
          x: -drawerWidth,
          duration: 0.45,
          ease: "power3.out",
        },
        0,
      )
        .to(
          drawer,
          {
            xPercent: 0,
            duration: 0.45,
            ease: "power3.out",
          },
          0,
        )
        .to(
          backdrop,
          {
            autoAlpha: 1,
            duration: 0.42,
            ease: "power2.out",
          },
          0,
        )
        .to(
          navLinks,
          {
            x: 0,
            opacity: 1,
            duration: 0.32,
            stagger: 0.05,
            ease: "power2.out",
          },
          0.12,
        );

      timelineRef.current = tl;
    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(PUSH_TARGETS, { clearProps: "x" });
          ScrollSmoother.get()?.paused(false);
          setIsRendered(false);
        },
      });

      tl.to(
        PUSH_TARGETS,
        {
          x: 0,
          duration: 0.36,
          ease: "power3.inOut",
        },
        0,
      )
        .to(
          drawer,
          {
            xPercent: 100,
            duration: 0.36,
            ease: "power3.inOut",
          },
          0,
        )
        .to(
          backdrop,
          {
            autoAlpha: 0,
            duration: 0.25,
            ease: "power2.in",
          },
          0,
        );

      timelineRef.current = tl;
    }
  }, [isOpen, isRendered]);

  // Close on Escape or viewport resize to desktop (>= lg)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        onCloseRef.current();
      } else if (drawerRef.current) {
        // Keep push distance synced if mobile viewport rotates
        gsap.set(PUSH_TARGETS, { x: -drawerRef.current.offsetWidth });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  // Safety cleanup on unmount
  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      gsap.set(PUSH_TARGETS, { clearProps: "x" });
      ScrollSmoother.get()?.paused(false);
    };
  }, []);

  if (!isRendered || typeof document === "undefined") return null;

  const drawerItems: NavItem[] = [{ label: "Home", to: "/" }, ...items];

  return createPortal(
    <>
      {/* Fullscreen backdrop fading in smoothly over the pushed main screen (z-40 sits below #main-navbar z-50 and drawer z-[70]) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={() => onCloseRef.current()}
        className="fixed inset-0 z-40 bg-black/50 cursor-pointer lg:hidden invisible"
      />

      {/* Push Drawer (leaves 88px left strip for the Navbar menu/close button) */}
      <aside
        id="mobile-navigation"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className="fixed top-0 right-0 z-[70] h-dvh w-[calc(100vw-88px)] bg-white border-l-3 border-black flex flex-col justify-between px-6 py-8 lg:hidden will-change-transform"
      >
        <div className="flex flex-col gap-6">
          <div className="pb-3">
            <span className="font-display text-sm tracking-widest uppercase text-black/45">
              EURECSAN
            </span>
          </div>

          <nav className="flex flex-col gap-2" aria-label="Mobile links">
            {drawerItems.map((menu) => (
              <TransitionLink
                key={menu.to}
                to={menu.to}
                onClick={() => onCloseRef.current()}
                className={({ isActive }) =>
                  `mobile-drawer-link font-display text-3xl tracking-wider uppercase px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-[#009DD6] text-white"
                      : "text-black hover:bg-[#009DD6]/10 hover:text-[#009DD6]"
                  }`
                }
              >
                /{menu.label}
              </TransitionLink>
            ))}
          </nav>
        </div>

        <div className="pt-5 flex flex-col gap-3">
          <span className="font-display text-md tracking-widest uppercase text-black/45">
            Find Me On
          </span>
          <SocialLinks
            className="flex flex-row items-center gap-3"
            iconClassName="aspect-square max-w-[36px] text-[#B4CDD8] hover:text-[#5EC3F0] transition-colors"
          />
        </div>
      </aside>
    </>,
    document.body,
  );
}
