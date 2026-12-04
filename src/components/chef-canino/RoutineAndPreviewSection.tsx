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

      {/* Substitui depoimentos fictícios por preview transparente da estrutura das fichas */}
      <section className="border-b border-border/70 bg-sage-soft/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                Um material pensado para facilitar a consulta
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Em vez de páginas densas, cada receita segue a mesma estrutura visual para você
                encontrar ingredientes, preparo e lembretes importantes com um único olhar na tela
                ou no papel.
              </p>
              <ul className="mt-6 space-y-4">
                {PREVIEW_HIGHLIGHTS.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-editorial sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                      Modelo de ficha • Combinações simples
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold text-foreground">
                      Estrutura padrão do fichário digital
                    </h3>
                  </div>
                  <span className="rounded-full bg-sand-soft px-3.5 py-1 text-xs font-semibold text-foreground">
                    Leitura em 1 página
                  </span>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-sand-soft/75 p-4">
                    <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Bloco de ingredientes
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-foreground">
                      <li>• Proteína cozida sem tempero</li>
                      <li>• Legume macio cozido no vapor</li>
                      <li>• Base simples (ex.: arroz bem cozido)</li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-sand-soft/75 p-4">
                    <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Bloco de preparo direto
                    </p>
                    <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
                      <li>1. Cozinhar apenas em água ou vapor</li>
                      <li>2. Conferir corte macio e sem ossos/espinhas</li>
                      <li>3. Aguardar amornar antes de oferecer</li>
                    </ol>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-primary/20 bg-sage-soft/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                      Controle da rotina
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">
                      Porção e frequência: seguir orientação do médico-veterinário
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
                    Anotação do tutor
                  </span>
                </div>
              </div>
            </div>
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