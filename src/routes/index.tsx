import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import Portfolio from "@/components/Portfolio";

const ThreeBackground = lazy(() => import("@/components/ThreeBackground"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gudela Bhavya — Computer Science Engineer" },
      { name: "description", content: "Portfolio of Gudela Bhavya — B.Tech CSE student building hands-on projects in Python, Java, SQL and the web." },
      { property: "og:title", content: "Gudela Bhavya — Computer Science Engineer" },
      { property: "og:description", content: "Portfolio of Gudela Bhavya — B.Tech CSE student building hands-on projects in Python, Java, SQL and the web." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen text-foreground">
      <Suspense fallback={<div className="fixed inset-0 -z-10 mesh-bg" />}>
        <ThreeBackground />
      </Suspense>
      <Portfolio />
    </main>
  );
}
