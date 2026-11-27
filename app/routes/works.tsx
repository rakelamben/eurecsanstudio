import { Works } from "~/features/portfolio/sections/Works/Works";
import type { Route } from "./+types/works";
import type { RouteHandle } from "~/types/RouteTypes";

export function meta({}: Route.MetaArgs) {
  const title = "Works | Eurecsan Dewantoro";
  const description =
    "Selected software development, UI/UX design, mobile app, and AI integration projects crafted by Eurecsan Dewantoro.";
  const url = "https://eurecsan.my.id/works";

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
    color: "text-(--brand-blue)",
  },
};

export default function WorksRoute() {
  return (
    <main>
      <Works />
    </main>
  );
}
