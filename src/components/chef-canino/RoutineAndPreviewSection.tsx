import { CalendarCheck2, CheckCircle2, ClipboardList, FileText, Sparkles } from "lucide-react";

import { HOW_IT_WORKS_STEPS, ROUTINE_BENEFITS } from "@/data/chef-canino-content";

const ROUTINE_ICONS = [FileText, ClipboardList, Sparkles, CalendarCheck2] as const;

const PREVIEW_HIGHLIGHTS = [
  {
    label: "1. Identificação rápida",
    detail: "Número da ficha, categoria e tempo ilustrativo no topo para decidir em segundos.",
  },
  {
    label: "2. Lista enxuta de ingredientes",
    detail: "Apenas itens simples e sem temperos, facilitando conferir o que já há em casa.",
  },
  {
    label: "3. Passo a passo objetivo",
    detail: "Instruções curtas de cozimento e resfriamento antes de servir.",
  },
  {
    label: "4. Lembrete de porção individualizada",
    detail: "Espaço pensado para seguir exatamente a quantidade orientada pelo veterinário.",
  },
];

export function RoutineAndPreviewSection() {
  return (
    <>
      <section className="border-b border-border/70 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Por que o Chef Canino facilita sua rotina
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Desenhado para tutores que querem cozinhar com carinho e organização, sem perder tempo
              procurando receitas espalhadas.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROUTINE_BENEFITS.map((item, index) => {
              const Icon = ROUTINE_ICONS[index] ?? FileText;
              return (
                <div key={item.title} className="space-y-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-24 border-b border-border/70 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Como funciona</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Um caminho simples da confirmação do pedido até a consulta das fichas na sua cozinha.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border bg-card p-6 shadow-ficha"
              >
                <span className="font-[var(--font-display)] text-3xl font-semibold text-terracotta">
                  {item.step}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}