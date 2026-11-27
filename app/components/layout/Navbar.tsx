import { useMatches } from "react-router";
import { LogoEurecsan } from "~/components/logos/LogoEurecsan";
import { SiClearAll, SiClose } from "@sargamicons/react/fill";
import { useState } from "react";
import type { RouteHandle } from "~/types/RouteTypes";
import { TransitionLink } from "~/components/layout/PageTransition";
import { MobileNavDrawer } from "~/components/layout/MobileNavDrawer";

const navigationItems = [
  { label: "About Me", to: "/about" },
  { label: "Works", to: "/works" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const matches = useMatches();
  const navbarConfig = matches.reduce<NonNullable<RouteHandle["navbar"]>>(
    (config, match) => {
      const routeHandle = match.handle as RouteHandle | undefined;

      return {
        ...config,
        ...(routeHandle?.navbar ?? {}),
      };
    },
    {
      color: "text-(--brand-white)",
    },
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div id="main-navbar" className="fixed inset-x-0 top-0 z-50 w-full will-change-transform">
        <nav
          className={`${navbarConfig.color} px-8 md:px-12 py-6 mx-auto w-full flex items-center justify-between`}
        >
          <TransitionLink to="/" aria-label="Go to home page">
            <LogoEurecsan className="h-12 w-auto" />
          </TransitionLink>

          <div className="hidden gap-4 lg:flex">
            {navigationItems.map((menu) => (
              <TransitionLink
                key={menu.to}
                to={menu.to}
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                <span className="text-xl font-display">{menu.label}</span>
              </TransitionLink>
            ))}
          </div>

          <div className="relative lg:hidden">
            <button
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="relative flex h-12 w-12 items-center justify-center cursor-pointer"
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
              <SiClearAll
                aria-hidden="true"
                className={`absolute h-12 w-12 ${navbarConfig.color} transition-all duration-300 ${
                  isMenuOpen ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <SiClose
                aria-hidden="true"
                className={`absolute h-10 w-10 ${navbarConfig.color} transition-all duration-300 ${
                  isMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
                }`}
              />
            </button>
          </div>
        </nav>
      </div>

      <MobileNavDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        items={navigationItems}
      />
    </>
  );
}
