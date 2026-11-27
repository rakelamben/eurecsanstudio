import type { RouteHandle } from "~/types/RouteTypes";
import type { Route } from "./+types/about";
import { About } from "~/features/portfolio/sections/About/About";

export function meta({}: Route.MetaArgs) {
  const title = "About | Eurecsan Dewantoro";
  const description =
    "Learn about Eurecsan Dewantoro's background, engineering experience, awards, education, and web, mobile, and AI development services.";
  const url = "https://eurecsan.my.id/about";

  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "profile" },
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
    color: "text-(--brand-blue)",
  },
};

export default function AboutRoute() {
  return (
    <section>
      <About />
    </section>
  );
}
