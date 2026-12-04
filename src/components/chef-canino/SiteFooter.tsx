import { UtensilsCrossed } from "lucide-react";

import { NAV_LINKS } from "@/data/chef-canino-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-sand-soft/90 text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#topo" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-sage-soft text-primary">
                <UtensilsCrossed className="size-4" aria-hidden="true" />
              </span>
              <span className="font-[var(--font-display)] text-lg font-semibold">Chef Canino</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Material digital com mais de 150 receitas caseiras para cães em fichas visuais
              práticas, pensado para trazer variedade e carinho à rotina na cozinha.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-[var(--font-sans)] text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Navegação
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-[var(--font-sans)] text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Suporte
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              <a
                href="mailto:suporte24horas50@gmail.com"
                className="transition-colors hover:text-foreground"
              >
                suporte24horas50@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Chef Canino. Página em modo de pré-revisão — dados
            comerciais e legais pendentes de configuração antes da publicação.
          </p>
        </div>
      </div>
    </footer>
  );
}