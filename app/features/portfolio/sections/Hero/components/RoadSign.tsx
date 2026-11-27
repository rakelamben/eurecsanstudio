import { useRef, useState } from "react";
import { RoadSignSource } from "~/components/illustrations/RoadSignSource";
import { usePageTransition } from "~/components/layout/PageTransition";
import { RoadSignTooltip, type RoadSignTooltipHandle } from "./RoadSignTooltip";
import { ROAD_SIGN_TOOLTIPS, type RoadSignPart } from "./roadSignTooltips";

interface RoadSignProps {
  className?: string;
}

/**
 * The sign is rendered from the editable React SVG source so its individual
 * elements can become interactive without replacing the illustration asset.
 */
export function RoadSign({ className = "" }: RoadSignProps) {
  const [activePart, setActivePart] = useState<RoadSignPart | null>(null);
  const tooltipRef = useRef<RoadSignTooltipHandle>(null);
  const lastCoordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { navigateTo } = usePageTransition();

  const handleHoverPart = (
    part: RoadSignPart | null,
    coords?: { x: number; y: number },
  ) => {
    if (coords) {
      lastCoordsRef.current = coords;
      // Snap instantly on initial hover enter so tooltip doesn't fly in from (0, 0)
      tooltipRef.current?.moveTo(coords.x, coords.y, activePart === null);
    }
    setActivePart(part);
  };

  const handlePointerMove = (coords: { x: number; y: number }) => {
    lastCoordsRef.current = coords;
    tooltipRef.current?.moveTo(coords.x, coords.y, false);
  };

  const handleClickPart = (part: RoadSignPart) => {
    setActivePart(null);
    navigateTo(ROAD_SIGN_TOOLTIPS[part].to);
  };

  return (
    <div
      aria-label="Road signs illustration"
      className={`pointer-events-auto absolute bottom-0 left-1/2 z-10 aspect-[336/950] h-[calc(100dvh-5.5rem)] lg:h-[calc(100dvh-3rem)] -translate-x-1/2 [&>svg]:block [&>svg]:h-full [&>svg]:w-full ${className}`}
      role="img"
    >
      <RoadSignSource
        onHoverPart={handleHoverPart}
        onPointerMove={handlePointerMove}
        onClickPart={handleClickPart}
      />
      <RoadSignTooltip
        ref={tooltipRef}
        activePart={activePart}
        initialCoordsRef={lastCoordsRef}
      />
    </div>
  );
}
