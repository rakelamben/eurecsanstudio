import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { Navbar } from "~/components/layout/Navbar";
import { PageTransition } from "~/components/layout/PageTransition";
import { GsapScrollSmoother } from "~/components/layout/GsapScrollSmoother";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Koulen&family=Lexend:wght@400;600;700&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <PageTransition>
          <Navbar />
          {children}
        </PageTransition>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <GsapScrollSmoother>
      <Outlet />
    </GsapScrollSmoother>
  ) 
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-dvh w-full flex flex-col items-center justify-center px-6 py-24 bg-[#FCFEFF] text-neutral-900">
      <div className="flex flex-col items-center text-center max-w-md gap-5">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-md bg-(--brand-red) text-white font-display tracking-widest text-sm ring-2 ring-(--brand-red) ring-offset-2 outline-2 outline-white">
          <span>DEAD END</span>
          <span>•</span>
          <span>{message}</span>
        </div>
        <h1 className="font-display text-6xl sm:text-7xl text-(--brand-black) leading-none">
          {message === "404" ? "ROUTE NOT FOUND" : "SOMETHING WENT WRONG"}
        </h1>
        <p className="text-sm sm:text-base text-neutral-600">{details}</p>
        <Link
          to="/"
          className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-(--brand-green) text-white font-display tracking-widest text-lg ring-2 ring-[#368560] ring-offset-2 hover:bg-[#058246] transition-colors"
        >
          BACK TO HOME
        </Link>
        {stack && (
          <pre className="w-full p-4 overflow-x-auto text-left text-xs bg-neutral-100 rounded-lg border border-neutral-200 mt-4">
            <code>{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}
