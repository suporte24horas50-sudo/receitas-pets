import { ArrowRight, Clock, Cookie, Drumstick, Info, Salad, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

import { CONTENT_CATEGORIES, SAMPLE_RECIPES } from "@/data/chef-canino-content";

const CATEGORY_ICONS = [Drumstick, Salad, Cookie, Utensils] as const;

export function ContentAndSamplesSection() {
  return (
    <>
      <section id="conteudo" className="scroll-mt-24 border-b border-border/70 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              O que você vai encontrar no Chef Canino
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Mais de 150 ideias caseiras distribuídas em categorias práticas para facilitar sua
              escolha no dia a dia.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONTENT_CATEGORIES.map((category, index) => {
              const Icon = CATEGORY_ICONS[index] ?? Utensils;
              return (
                <article
                  key={category.id}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-ficha"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-sage-soft text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">{category.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  <p className="mt-4 border-t border-border/70 pt-3 text-xs font-medium text-foreground/85">
                    {category.examples}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-border bg-sand-soft/75 px-4 py-3.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Estas categorias organizam o conteúdo editorial do guia. Nem todo ingrediente é
              adequado a todo cão — considere sempre a idade, o porte, alergias e o histórico clínico
              com orientação veterinária.
            </span>
          </p>
        </div>
      </section>

      <section id="amostras" className="scroll-mt-24 border-b border-border/70 bg-sand-soft/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Veja exemplos de como são as fichas visuais
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Quatro amostras ilustrativas preparadas apenas com ingredientes simples e sem
              temperos, mostrando a clareza de leitura de cada ficha.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 items-start gap-3 sm:mt-10 sm:gap-5">
            {SAMPLE_RECIPES.map((recipe) => (
              <article
                key={recipe.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-ficha"
              >
                <div className="aspect-square overflow-hidden bg-muted sm:aspect-[4/3]">
                  <img
                    src={recipe.image}
                    alt={recipe.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                    <span className="rounded-full bg-sage-soft px-3 py-1 text-primary">
                      {recipe.code} • {recipe.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {recipe.prepTime}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-foreground sm:text-xl">{recipe.title}</h3>

                  <div className="mt-4">
                    <h4 className="font-[var(--font-sans)] text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Ingredientes de exemplo (sem temperos)
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-foreground">
                      {recipe.ingredients.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-[var(--font-sans)] text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      Preparo resumido
                    </h4>
                    <ol className="mt-2 space-y-1 text-xs leading-relaxed text-muted-foreground sm:space-y-1.5 sm:text-sm">
                      {recipe.steps.map((step, idx) => (
                        <li key={step}>
                          <span className="font-semibold text-foreground">{idx + 1}. </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <p className="mt-3 rounded-xl border border-primary/20 bg-sage-soft/75 px-2.5 py-2 text-[10px] font-semibold leading-snug text-primary sm:mt-5 sm:px-3.5 sm:py-2.5 sm:text-xs">
                    {recipe.portionNote}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button
              asChild
              size="lg"
              className="h-auto min-h-14 w-full max-w-xl gap-3 rounded-full bg-terracotta px-6 py-4 text-sm font-bold whitespace-normal text-terracotta-foreground shadow-sm hover:opacity-95 sm:text-base"
            >
              <a href="#bonus">
                VER TUDO O QUE ACOMPANHA O CHEF CANINO
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          <p className="mt-8 rounded-2xl border border-warning-border bg-warning-surface px-5 py-4 text-xs leading-relaxed text-foreground sm:text-sm">
            <strong>Nota sobre as amostras:</strong> as fichas exibidas acima são exemplos
            ilustrativos de preparo caseiro simples. Elas não constituem uma dieta completa e
            balanceada nem são indicadas indistintamente para todos os cães. Consulte sempre um
            médico-veterinário antes de introduzir novas receitas ou ajustar a alimentação.
          </p>
        </div>
      </section>
    </>
  );
}