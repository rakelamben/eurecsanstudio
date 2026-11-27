import type { Route } from "./+types/home";
import { Hero } from "~/features/portfolio/sections/Hero/Hero";
import type { RouteHandle } from "~/types/RouteTypes";

export function meta({}: Route.MetaArgs) {
  const title = "Eurecsan Dewantoro — Creative Engineer & Visual Coder";
  const description =
    "Portfolio of Eurecsan Dewantoro — Creative Engineer & Visual Coder crafting interactive web apps, mobile apps, and AI-powered digital experiences.";
  const url = "https://eurecsan.my.id/";

  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Eurecsan" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export const handle: RouteHandle = {
  navbar: {
    color: "text-(--brand-white)",
  },
};

export default function Home() {
  return <Hero />;
}
