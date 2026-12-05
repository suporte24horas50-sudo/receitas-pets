import { createFileRoute } from "@tanstack/react-router";
import heroChefCanino from "@/assets/hero-chef-canino.jpg";

import { ContentAndSamplesSection } from "@/components/chef-canino/ContentAndSamplesSection";
import { HeroSection } from "@/components/chef-canino/HeroSection";
import { OfferAndFaqSection } from "@/components/chef-canino/OfferAndFaqSection";
import { RoutineAndPreviewSection } from "@/components/chef-canino/RoutineAndPreviewSection";

const PAGE_TITLE = "Chef Canino — +150 Receitas Caseiras para Cães em Fichas Visuais";
const PAGE_DESCRIPTION =
  "Mais de 150 receitas caseiras para cães em fichas visuais, organizadas por categoria para facilitar a consulta dos ingredientes e do preparo.";

export const Route = createFileRoute("/")({
  component: ChefCaninoLandingPage,
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", href: heroChefCanino, as: "image" },
      { rel: "canonical", href: "/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          inLanguage: "pt-BR",
        }),
      },
    ],
  }),
});

function ChefCaninoLandingPage() {
  return (
    <>
      <HeroSection />
      <ContentAndSamplesSection />
      <RoutineAndPreviewSection />
      <OfferAndFaqSection />
    </>
  );
}
