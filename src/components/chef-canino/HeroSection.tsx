import { ArrowRight, BookOpen, Check, FolderOpen, Smartphone } from "lucide-react";

import heroChefCanino from "@/assets/hero-chef-canino.jpg";
import { TRUST_BENEFITS } from "@/data/chef-canino-content";

const HERO_BULLETS = [
  "Fichas visuais claras, fáceis de ler no celular ou impressas",
  "Preparo descomplicado com ingredientes simples do dia a dia",
  "Organização por categorias para escolher rapidamente o que preparar",
];

const TRUST_ICONS = [BookOpen, FolderOpen, Smartphone] as const;

export function HeroSection() {
  return (
    <section id="topo" className="relative overflow-hidden border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center rounded-full border border-primary/20 bg-sage-soft px-3.5 py-1.5 text-xs font-semibold tracking-wider text-primary">
              GUIA DIGITAL • 150+ RECEITAS
            </p>

            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold text-foreground sm:text-5xl lg:text-[3.4rem]">
              Mais variedade e carinho na rotina alimentar do seu cão
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              150+ receitas caseiras em fichas visuais práticas, fáceis de consultar e simples de
              preparar.
            </p>

            <ul className="mt-7 space-y-3">
              {HERO_BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-foreground sm:text-base">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-primary">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#oferta"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-center text-sm font-semibold tracking-wide whitespace-nowrap text-terracotta-foreground shadow-editorial transition-opacity hover:opacity-95"
              >
                QUERO CONHECER O CHEF CANINO
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#amostras"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold whitespace-nowrap text-foreground transition-colors hover:bg-muted"
              >
                Ver fichas de exemplo
              </a>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Material informativo de receitas caseiras simples. Não substitui consulta nem
              orientação de médico-veterinário.
            </p>
          </div>

          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-editorial">
              <img
                src={heroChefCanino}
                alt="Tutora preparando uma tigela de comida caseira sem temperos para seu cão em uma cozinha iluminada e acolhedora"
                width={1200}
                height={912}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Mockup editorial em HTML/CSS do fichário digital Chef Canino */}
            <aside
              aria-label="Prévia do fichário digital Chef Canino"
              className="relative z-10 mx-3 -mt-6 rounded-2xl border border-border bg-card p-4 shadow-editorial sm:mx-6 sm:-mt-8 sm:p-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex w-16 shrink-0 flex-col justify-between rounded-xl border border-primary/20 bg-primary p-2.5 text-primary-foreground shadow-sm">
                  <span className="text-[9px] font-semibold tracking-wider uppercase opacity-85">
                    Guia Digital
                  </span>
                  <div className="my-2.5 border-t border-primary-foreground/25 pt-2">
                    <p className="font-[var(--font-display)] text-xs leading-tight font-semibold">
                      Chef Canino
                    </p>
                  </div>
                  <span className="rounded bg-terracotta px-1.5 py-0.5 text-center text-[9px] font-semibold text-terracotta-foreground">
                    150+ fichas
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wide text-primary uppercase">
                    Fichário digital
                  </p>
                  <p className="mt-0.5 font-[var(--font-display)] text-sm font-semibold text-foreground">
                    Chef Canino — 150+ Receitas Caseiras
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">
                    Categorias organizadas, ingredientes simples e leitura confortável em qualquer
                    tela.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70 bg-sand-soft/80">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:px-8">
          {TRUST_BENEFITS.map((label, index) => {
            const Icon = TRUST_ICONS[index] ?? BookOpen;
            return (
              <div key={label} className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-sm">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}