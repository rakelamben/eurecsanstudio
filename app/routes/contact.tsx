import type { Route } from "./+types/contact";
import type { RouteHandle } from "~/types/RouteTypes";
import { Contact } from "~/features/portfolio/sections/Contact/Contact";

export function meta({}: Route.MetaArgs) {
  const title = "Contact | Eurecsan Dewantoro";
  const description =
    "Have a website, mobile app, or AI integration idea? Get in touch directly with Eurecsan Dewantoro.";
  const url = "https://eurecsan.my.id/contact";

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
    color: "text-(--brand-green)",
  },
};

export default function ContactRoute() {
  return (
    <main>
      <Contact />
    </main>
  );
}
