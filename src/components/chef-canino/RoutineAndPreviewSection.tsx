import { HOW_IT_WORKS_STEPS } from "@/data/chef-canino-content";

export function RoutineAndPreviewSection() {
  return (
    <section id="como-funciona" className="render-when-near scroll-mt-24 border-b border-border/70 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Do pedido à consulta: veja como funciona</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            O material é digital e foi organizado para você encontrar uma ficha e acompanhar as informações durante o preparo.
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
  );
}
