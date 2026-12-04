import { ArrowRight, BookOpen, Check, FolderOpen, Smartphone } from "lucide-react";

import heroChefCanino from "@/assets/hero-chef-canino.jpg";
import { Button } from "@/components/ui/button";
import { HERO_CONTENT, TRUST_BENEFITS } from "@/data/chef-canino-content";

const TRUST_ICONS = [BookOpen, FolderOpen, Smartphone] as const;

export function HeroSection() {
  return (
    <section id="topo" className="overflow-hidden bg-hero-background text-hero-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-16">
        <div className="min-w-0">
          <p className="text-xs font-bold text-hero-accent sm:text-sm">{HERO_CONTENT.badge}</p>
          <h1 className="mt-5 font-sans text-4xl leading-[1.08] font-bold tracking-normal sm:text-5xl lg:text-6xl">
            {HERO_CONTENT.title}
            <span className="mt-3 block text-hero-accent">{HERO_CONTENT.highlight}</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-hero-muted sm:text-lg">
            {HERO_CONTENT.description}
          </p>
          <ul className="mt-6 space-y-3">
            {HERO_CONTENT.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base">
                <Check className="mt-0.5 size-4 shrink-0 text-hero-accent" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 max-w-lg">
            <Button
              asChild
              size="lg"
              className="h-auto min-h-14 w-full gap-3 rounded-md bg-hero-accent px-4 py-4 text-sm font-bold whitespace-normal text-hero-accent-foreground shadow-none hover:bg-hero-accent/90 sm:text-base"
            >
              <a href="#oferta">
                {HERO_CONTENT.cta}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="link" className="mt-2 h-auto px-0 py-2 text-hero-foreground">
              <a href="#amostras">{HERO_CONTENT.samplesCta}</a>
            </Button>
            <p className="mt-3 text-xs leading-relaxed text-hero-muted">
              {HERO_CONTENT.disclaimer}
            </p>
          </div>
        </div>
        <div className="flex min-w-0 items-center justify-center">
          {/* Foto atual provisória: substituir somente quando o anexo do usuário estiver disponível. */}
          <img
            src={heroChefCanino}
            alt={HERO_CONTENT.imageAlt}
            width={1200}
            height={912}
            fetchPriority="high"
            className="max-h-[600px] w-full object-contain"
          />
        </div>
      </div>
      <div className="border-y border-hero-border">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-5 sm:grid-cols-3 sm:px-8 lg:px-10">
          {TRUST_BENEFITS.map((label, index) => {
            const Icon = TRUST_ICONS[index] ?? BookOpen;
            return (
              <div key={label} className="flex items-center gap-3">
                <Icon className="size-5 shrink-0 text-hero-accent" aria-hidden="true" />
                <span className="text-sm font-medium text-hero-muted">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
