import gsap from "gsap";

export function animateSky(element: HTMLElement) {
  const media = gsap.matchMedia();

  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.to(element, {
      "--sky-top": "#70b5ff",
      "--sky-bottom": "#a4cef2",
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return () => {
    media.revert();
  };
}
