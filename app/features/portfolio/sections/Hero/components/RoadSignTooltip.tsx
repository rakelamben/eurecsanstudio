import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import brushBanner from "~/assets/images/tooltip/brush-banner.png";
import brushScribble from "~/assets/images/tooltip/brush-scribble.png";
import { gsap } from "~/lib/gsap";
import { ROAD_SIGN_TOOLTIPS, type RoadSignPart } from "./roadSignTooltips";

export interface RoadSignTooltipHandle {
  moveTo: (x: number, y: number, immediate?: boolean) => void;
}

interface RoadSignTooltipProps {
  activePart: RoadSignPart | null;
  initialCoordsRef: RefObject<{ x: number; y: number }>;
}

/** Horizontal gap (px) placing the tooltip cleanly to the right of the cursor */
const CURSOR_OFFSET_X = 24;

/**
 * Center-line zig-zag path matching brush-scribble.png (706x932).
 * Used as an SVG <mask> animated via strokeDashoffset so the PNG brush texture
 * reveals strictly along the hand-drawn zig-zag stroke order.
 */
const SCRIBBLE_MASK_PATH =
  "M 20 600 L 295 225 L 105 790 L 440 195 L 255 915 L 640 20 L 445 735 L 665 275 L 675 610";

export const RoadSignTooltip = forwardRef<RoadSignTooltipHandle, RoadSignTooltipProps>(
  function RoadSignTooltip({ activePart, initialCoordsRef }, ref) {
    const maskId = useId();
    const [displayedPart, setDisplayedPart] = useState<RoadSignPart | null>(activePart);

    const wrapperRef = useRef<HTMLDivElement>(null);
    const bannerRef = useRef<HTMLImageElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);
    const maskPathRef = useRef<SVGPathElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);
    const isExitingRef = useRef(false);
    const pathLengthRef = useRef<number>(0);
    const quickXRef = useRef<gsap.QuickToFunc | null>(null);
    const quickYRef = useRef<gsap.QuickToFunc | null>(null);

    const playEnter = (resetInitial: boolean) => {
      const wrapper = wrapperRef.current;
      const banner = bannerRef.current;
      const text = textRef.current;
      const maskPath = maskPathRef.current;
      if (!wrapper || !banner || !text || !maskPath) return;

      isExitingRef.current = false;
      timelineRef.current?.kill();

      const pathLength = pathLengthRef.current || maskPath.getTotalLength();
      pathLengthRef.current = pathLength;

      if (resetInitial) {
        gsap.set(wrapper, { autoAlpha: 0 });
        gsap.set(banner, { scaleX: 0.06, transformOrigin: "left center" });
        gsap.set(text, { clipPath: "inset(0 100% 0 0)" });
        gsap.set(maskPath, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
      }

      const tl = gsap.timeline();
      // Enter (~0.55s, matches Frame_86)
      tl.to(wrapper, { autoAlpha: 1, duration: 0.04, ease: "none" }, 0)
        .to(
          banner,
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.52,
            ease: "power2.out",
          },
          0,
        )
        .to(
          text,
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.48,
            ease: "power2.out",
          },
          0.04,
        )
        .to(
          maskPath,
          {
            strokeDashoffset: 0,
            duration: 0.55,
            ease: "power2.inOut",
          },
          0.04,
        );

      timelineRef.current = tl;
    };

    const playExit = (partToClear: RoadSignPart) => {
      const wrapper = wrapperRef.current;
      const banner = bannerRef.current;
      const text = textRef.current;
      const maskPath = maskPathRef.current;
      if (!wrapper || !banner || !text || !maskPath) {
        setDisplayedPart(null);
        return;
      }

      isExitingRef.current = true;
      timelineRef.current?.kill();

      const pathLength = pathLengthRef.current || maskPath.getTotalLength();
      pathLengthRef.current = pathLength;

      const exitTl = gsap.timeline({
        onComplete: () => {
          isExitingRef.current = false;
          setDisplayedPart((current) => (current === partToClear ? null : current));
        },
      });

      // Custom staggered exit:
      // 1. Text & banner retract left first (0.00s -> 0.28s)
      // 2. Scribble starts erasing at banner midpoint (0.14s -> 0.42s),
      //    so the banner visually tucks into the scribble before the scribble vanishes
      exitTl
        .to(
          text,
          {
            clipPath: "inset(0 100% 0 0)",
            duration: 0.24,
            ease: "power2.in",
          },
          0,
        )
        .to(
          banner,
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.28,
            ease: "power2.in",
          },
          0,
        )
        .to(
          maskPath,
          {
            strokeDashoffset: pathLength,
            duration: 0.28,
            ease: "power2.inOut",
          },
          0.14,
        )
        .to(wrapper, { autoAlpha: 0, duration: 0.04, ease: "none" }, 0.38);

      timelineRef.current = exitTl;
    };

    useImperativeHandle(ref, () => ({
      moveTo(x: number, y: number, immediate = false) {
        const targetX = x + CURSOR_OFFSET_X;
        const targetY = y;

        if (immediate && wrapperRef.current) {
          gsap.set(wrapperRef.current, { x: targetX, y: targetY });
          return;
        }

        quickXRef.current?.(targetX);
        quickYRef.current?.(targetY);
      },
    }));

    // Initialize position, quickTo followers, and play enter whenever displayedPart mounts/changes
    useEffect(() => {
      if (!displayedPart) return;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const { x, y } = initialCoordsRef.current;

      gsap.set(wrapper, {
        x: x + CURSOR_OFFSET_X,
        y,
        yPercent: -50,
      });

      quickXRef.current = gsap.quickTo(wrapper, "x", {
        duration: 0.16,
        ease: "power3.out",
      });
      quickYRef.current = gsap.quickTo(wrapper, "y", {
        duration: 0.16,
        ease: "power3.out",
      });

      playEnter(true);

      return () => {
        timelineRef.current?.kill();
        timelineRef.current = null;
        quickXRef.current = null;
        quickYRef.current = null;
      };
    }, [displayedPart, initialCoordsRef]);

    // React to hover enter / switch / leave
    useEffect(() => {
      if (activePart) {
        if (activePart === displayedPart) {
          // Re-entered same sign mid-exit -> smoothly animate back in from current state
          if (isExitingRef.current) {
            playEnter(false);
          }
        } else {
          setDisplayedPart(activePart);
        }
      } else if (displayedPart) {
        playExit(displayedPart);
      }
    }, [activePart, displayedPart]);

    if (!displayedPart || typeof document === "undefined") return null;

    const config = ROAD_SIGN_TOOLTIPS[displayedPart];

    return createPortal(
      <div
        ref={wrapperRef}
        role="tooltip"
        aria-hidden={!activePart}
        className="pointer-events-none select-none fixed top-0 left-0 z-[100] invisible will-change-transform"
      >
        <div className="relative inline-flex items-center justify-center px-5 py-1.5 sm:px-6 sm:py-2">
          {/* Layer 1 (Bottom): Horizontal Pink Dry-Brush Banner */}
          <img
            ref={bannerRef}
            src={brushBanner}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-fill opacity-95"
          />

          {/* Layer 2 (Middle): Editable White Bold Condensed Text (no drop-shadow) */}
          <span
            ref={textRef}
            className="relative z-10 font-display text-white uppercase tracking-wider text-xl sm:text-2xl lg:text-3xl leading-none whitespace-nowrap"
          >
            {config.label}
          </span>

          {/* Layer 3 (Top): Zig-zag Pink Brush Scribble with hard-light blend mode */}
          <svg
            viewBox="0 0 706 932"
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 sm:-left-5 top-1/2 -translate-y-1/2 z-20 h-[225%] w-auto overflow-visible mix-blend-hard-light"
          >
            <defs>
              <mask id={maskId}>
                <path
                  ref={maskPathRef}
                  d={SCRIBBLE_MASK_PATH}
                  fill="none"
                  stroke="white"
                  strokeWidth="140"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>
            </defs>
            <image
              href={brushScribble}
              width="706"
              height="932"
              mask={`url(#${maskId})`}
            />
          </svg>
        </div>
      </div>,
      document.body,
    );
  },
);
