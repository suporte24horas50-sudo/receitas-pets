import { useState } from "react";
import { BookOpen, Menu, UtensilsCrossed } from "lucide-react";

import { NAV_LINKS } from "@/data/chef-canino-content";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="bg-primary px-4 py-2 text-center text-xs font-medium tracking-wide text-primary-foreground sm:text-sm">
        Material digital • +150 receitas caseiras organizadas em fichas visuais práticas
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="inline-flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-sage-soft text-primary">
            <UtensilsCrossed className="size-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-foreground">
              Chef Canino
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">
              +150 Receitas Caseiras
            </span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#oferta"
            className="hidden items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-terracotta-foreground shadow-sm transition-opacity hover:opacity-90 md:inline-flex"
          >
            Ver o guia
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Abrir menu de navegação"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-muted md:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[290px] bg-background">
              <SheetHeader className="text-left">
                <SheetTitle className="font-[var(--font-display)] text-xl">Chef Canino</SheetTitle>
                <SheetDescription>
                  Navegue pelas seções do guia digital de receitas caseiras para cães.
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu mobile" className="mt-6 flex flex-col gap-1 px-4">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#seguranca"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Segurança veterinária
                </a>
                <a
                  href="#oferta"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-terracotta-foreground"
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  Conhecer o Chef Canino
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/95 px-4 py-3 shadow-editorial backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">Chef Canino</p>
          <p className="truncate text-xs text-muted-foreground">Guia digital • 150+ receitas</p>
        </div>
        <a
          href="#oferta"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-terracotta-foreground shadow-sm transition-opacity hover:opacity-90"
        >
          Ver oferta
        </a>
      </div>
    </div>
  );
}