import { useEffect, useState } from "react";
import {
  Outlet,
  ScrollRestoration,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { createSeoMeta } from "@/lib/seo";
import "@/styles/globals.css";

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => {
    const seo = createSeoMeta();
    return {
      meta: [...seo.meta],
      links: [
        {
          rel: "icon",
          type: "image/png",
          href: "/icons/sbg-icon-only.png",
        },
        {
          rel: "apple-touch-icon",
          href: "/icons/sbg-icon-only.png",
        },
      ],
    };
  },
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body
        className="min-h-screen bg-[#0D0D0D] text-slate-100 flex flex-col font-sans selection:bg-[#FF9900]/30 selection:text-[#FF9900]"
        suppressHydrationWarning
      >
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-white focus:text-black focus:p-3"
          href="#content"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="content" tabIndex={-1} className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration />
        <DeferredFonts />
        <Scripts />
      </body>
    </html>
  );
}
function DeferredFonts() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const enable = () => setReady(true);
    if (document.readyState === "complete") enable();
    else window.addEventListener("load", enable, { once: true });
    return () => window.removeEventListener("load", enable);
  }, []);
  return ready ? (
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap"
    />
  ) : null;
}
