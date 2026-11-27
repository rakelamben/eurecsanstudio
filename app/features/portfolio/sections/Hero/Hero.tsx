import { useRef } from "react";
import { SkyBackground } from "./components/SkyBackground";
import { SkyBottomGradient } from "./components/SkyBottomGradient";
import { BigCloud } from "./components/BigCloud";
import { RoadMirror } from "./components/RoadMirror";
import { RoadSign } from "./components/RoadSign";
import { RoadMirrorGlass } from "./components/RoadMirrorGlass";
import { useGSAP } from "~/lib/gsap";
import { playHomeReveal } from "~/features/portfolio/animations/homeReveal";
import { usePageTransition } from "~/components/layout/PageTransition";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { isTransitioning } = usePageTransition();
  const isReady = !isTransitioning;

  useGSAP(
    () => {
      if (!containerRef.current) return;
      return playHomeReveal(containerRef.current, isReady);
    },
    { scope: containerRef, dependencies: [isReady] },
  );

  return (
    <section ref={containerRef} className="relative w-full min-h-screen h-screen h-dvh overflow-hidden select-none">
      <SkyBackground classname="" />
      <BigCloud className="hero-cloud" />
      <RoadSign className="hero-road-sign" />
      <RoadMirror className="hero-road-mirror" />
      <RoadMirrorGlass className="hero-road-mirror-glass" />

      {/* Hero Introduction Typography with Masked Staggered Reveal */}
      <div className="hero-banner bg-white py-4 px-5 hidden sm:block absolute top-auto bottom-1/2 translate-y-1/2 left-0 2xl:left-1/4 2xl:-translate-x-[clamp(7rem,5vw,10rem)]  flex flex-col z-20 pointer-events-none">
        <div className="absolute left-2 top-2 flex flex-col gap-2 z-10">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-zinc-100 via-zinc-400 to-zinc-700 border border-black shadow-[0_1px_3px_rgba(0,0,0,0.8)] flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-black/60" />
          </div>
        </div>
        <div className="overflow-hidden">
          <p className="font-display uppercase block text-black/50 text-[clamp(0.6rem,10vw,1.2rem)]  opacity-90">
            Hi, There,
          </p>
        </div>
        <div className="overflow-hidden my-0.5">
          <h1 className="block font-display text-[clamp(2rem,5vw,3rem)] text-[#009DD6] leading-none ">
            Eurecsan <br className="hidden sm:inline" /> Dewantoro
          </h1>
        </div>
        <div className="overflow-hidden">
          <span className="font-display uppercase block text-black/50 text-[clamp(0.6rem,10vw,1.2rem)] tracking-wider opacity-90">
            Here
          </span>
        </div>
      </div>

      {/* <SkyBottomGradient /> */}
    </section>
  );
}
