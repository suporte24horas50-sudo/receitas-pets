import { useEffect, useState } from "react";
import { Check, Clock, Gift, X } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { COMMERCIAL_CONFIG, FAQ_ITEMS } from "@/data/chef-canino-content";
import { trackInitiateCheckout } from "@/lib/tracking";

const BASIC_PLAN_FEATURES = [
  "E-book digital com 150+ receitas caseiras para cães",
  "Receitas organizadas em fichas visuais",
  "Ingredientes e modo de preparo em consulta prática",
  "Acesso pelo celular, tablet ou computador",
];

const COMPLETE_PLAN_FEATURES = [
  "Tudo o que está incluído no Plano Básico",
  "10 receitas de petiscos naturais do Chef Canino",
  "Guia de alimentação saudável para pets",
  "Guia de sobras seguras para pets",
  "Planner de alimentação do cachorro",
  "Guia rápido de alimentos seguros e proibidos",
  "Lista de compras semanal",
];

const BASIC_CHECKOUT_URL = "https://pay.cakto.com.br/32ausgf_1411085";
const COMPLETE_CHECKOUT_URL = "https://pay.cakto.com.br/343pp3u";
const UPSELL_CHECKOUT_URL = "https://pay.cakto.com.br/ipy5v42";
const UPSELL_DURATION_SECONDS = 5 * 60;

function GuaranteeSectionHidden() {
  // Mantido oculto até confirmação oficial da política de reembolso/garantia.
  if (!COMMERCIAL_CONFIG.showGuaranteeSection) {
    return null;
  }
  return null;
}

export function OfferAndFaqSection() {
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [upsellDeadline, setUpsellDeadline] = useState<number | null>(null);
  const [upsellSecondsLeft, setUpsellSecondsLeft] = useState(UPSELL_DURATION_SECONDS);
  const [upsellExpired, setUpsellExpired] = useState(false);

  const openUpsell = () => {
    const storageKey = "chef-canino-upsell-deadline-v1";
    let deadline: number;

    try {
      const savedDeadline = Number(window.localStorage.getItem(storageKey));
      if (Number.isFinite(savedDeadline) && savedDeadline > 0) {
        deadline = savedDeadline;
      } else {
        deadline = Date.now() + UPSELL_DURATION_SECONDS * 1000;
        window.localStorage.setItem(storageKey, String(deadline));
      }
    } catch {
      deadline = Date.now() + UPSELL_DURATION_SECONDS * 1000;
    }

    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    setUpsellDeadline(deadline);
    setUpsellSecondsLeft(remaining);
    setUpsellExpired(remaining === 0);
    setUpsellOpen(true);
  };

  useEffect(() => {
    if (!upsellOpen || upsellDeadline === null) return;

    const updateCountdown = () => {
      const remaining = Math.max(0, Math.ceil((upsellDeadline - Date.now()) / 1000));
      setUpsellSecondsLeft(remaining);
      if (remaining === 0) setUpsellExpired(true);
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(intervalId);
  }, [upsellOpen, upsellDeadline]);

  const upsellMinutes = String(Math.floor(upsellSecondsLeft / 60)).padStart(2, "0");
  const upsellSeconds = String(upsellSecondsLeft % 60).padStart(2, "0");

  return (
    <>
      <section id="bonus" className="render-when-near scroll-mt-24 border-b border-border/70 bg-[#f4f0e4] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-[#d6a51d] px-4 py-1.5 text-[10px] font-bold tracking-wider text-[#302419] uppercase">
              Bônus exclusivos
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-[#302419] sm:text-4xl">
              No Plano Completo, você recebe mais 6 materiais
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#65594a] sm:text-base">
              Além das 150+ receitas, o Plano Completo reúne materiais extras para ajudar na organização e consulta da rotina.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-3">
            {[
              {
                title: "10 receitas de petiscos naturais do Chef Canino",
                description: "Mais opções para agradar seu pet em diferentes momentos do dia.",
                cover: "from-[#f5d37b] via-[#f8edc9] to-[#d69d32]",
                accent: "text-[#7a481b]",
                tag: "PETISCOS NATURAIS",
                subtitle: "10 RECEITAS",
                icon: "🐶",
              },
              {
                title: "Guia de alimentação saudável para pets",
                description: "Ingredientes recomendados e ideias para uma rotina alimentar mais variada.",
                cover: "from-[#d9e3c6] via-[#f2f1d9] to-[#9aaf79]",
                accent: "text-[#34533a]",
                tag: "ALIMENTAÇÃO",
                subtitle: "SAUDÁVEL PARA PETS",
                icon: "🥕",
              },
              {
                title: "Guia de sobras seguras para pets",
                description: "Orientações para identificar alimentos adequados e evitar itens perigosos.",
                cover: "from-[#f5d58c] via-[#fff0c9] to-[#d8a34c]",
                accent: "text-[#8a531d]",
                tag: "GUIA DE",
                subtitle: "SOBRAS SEGURAS",
                icon: "🐕",
              },
              {
                title: "Planner de alimentação do cachorro",
                description: "Organize refeições e mantenha uma rotina mais prática durante a semana.",
                cover: "from-[#d8e2c8] via-[#f7e7c4] to-[#a5b77f]",
                accent: "text-[#31533b]",
                tag: "PLANNER DE",
                subtitle: "ALIMENTAÇÃO",
                icon: "📋",
              },
              {
                title: "Guia rápido de alimentos seguros e proibidos",
                description: "Consulta rápida para reconhecer alimentos adequados e os que devem ser evitados.",
                cover: "from-[#f2dfc0] via-[#fff0d9] to-[#d7b27c]",
                accent: "text-[#31533b]",
                tag: "GUIA RÁPIDO",
                subtitle: "ALIMENTOS SEGUROS E PROIBIDOS",
                icon: "✓",
              },
              {
                title: "Lista de compras semanal",
                description: "Uma lista prática para organizar os ingredientes e facilitar o planejamento semanal.",
                cover: "from-[#d7e2c7] via-[#f4e9ce] to-[#b2c18b]",
                accent: "text-[#31533b]",
                tag: "LISTA DE",
                subtitle: "COMPRAS SEMANAL",
                icon: "🛒",
              },
            ].map((bonus, index) => (
              <article key={bonus.title} className="flex min-w-0 flex-col items-center text-center">
                <span className="mb-3 inline-flex rounded-full bg-[#526d55] px-3 py-1 text-[9px] font-bold tracking-wide text-white sm:text-[10px]">
                  #{index + 1} • BÔNUS INCLUSO
                </span>
                <div className="relative flex h-52 w-full max-w-[190px] items-center justify-center sm:h-60">
                  <div className={`relative flex h-full w-[78%] flex-col items-center overflow-hidden rounded-r-lg border border-[#8d784d]/50 bg-gradient-to-br ${bonus.cover} px-2 py-4 shadow-[5px_7px_10px_rgba(45,35,20,0.22)]`}>
                    <div className="absolute inset-y-0 left-0 w-3 border-r border-black/10 bg-black/10" />
                    <span className={`mt-2 text-[9px] font-black uppercase tracking-wider ${bonus.accent}`}>{bonus.tag}</span>
                    <strong className={`mt-2 text-center text-sm font-black uppercase leading-tight sm:text-base ${bonus.accent}`}>{bonus.subtitle}</strong>
                    <span className="my-2 text-4xl drop-shadow-sm">{bonus.icon}</span>
                    <span className="mt-auto rounded-full bg-white/75 px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-[#4d5738]">Chef Canino</span>
                  </div>
                </div>
                <h3 className="mt-3 w-full border-b border-[#cfc6b5] pb-3 text-[10px] font-bold uppercase leading-snug tracking-wide text-[#302419] sm:text-xs">
                  {bonus.title}
                </h3>
                <p className="mt-3 text-[10px] leading-relaxed text-[#65594a] sm:text-xs">
                  {bonus.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="oferta" className="render-when-near scroll-mt-24 border-b border-[#405b47] bg-[#4f6b55] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Escolha seu plano e veja tudo o que está incluído
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/85">
              Compare os conteúdos: o Básico inclui as 150+ receitas; o Completo acrescenta 6 materiais extras.
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 items-stretch gap-3 sm:gap-6">
            <article className="flex min-w-0 flex-col rounded-2xl border-2 border-primary bg-card p-3 shadow-editorial sm:rounded-3xl sm:p-7">
              <span className="w-fit rounded-full bg-sage-soft px-3 py-1 text-[10px] font-bold text-primary sm:px-3.5 sm:text-xs">
                PLANO BÁSICO
              </span>

              <h3 className="mt-3 text-base font-semibold leading-tight text-foreground sm:mt-4 sm:text-2xl">
                Chef Canino — 150+ Receitas
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Tenha acesso às 150+ receitas em fichas visuais organizadas por categoria.
              </p>

              <div className="mt-4 rounded-xl border border-border bg-sand-soft/80 px-2.5 py-3 sm:mt-6 sm:rounded-2xl sm:px-4 sm:py-3.5">
                <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase sm:text-xs">
                  Acesso por
                </p>
                <p className="mt-1 font-[var(--font-display)] text-2xl font-bold text-foreground sm:text-3xl">
                  R$ 17,90
                </p>
              </div>

              <ul className="mt-4 flex-1 space-y-2 text-[11px] leading-snug text-foreground sm:mt-6 sm:space-y-3 sm:text-sm">
                {BASIC_PLAN_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-sage-soft text-primary sm:size-5">
                      <Check className="size-3 sm:size-3.5" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 sm:mt-7">
                <button
                  type="button"
                  onClick={openUpsell}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-terracotta px-2 py-2.5 text-center text-[10px] font-semibold leading-tight tracking-wide text-terracotta-foreground shadow-sm transition-opacity hover:opacity-95 sm:min-h-12 sm:px-5 sm:text-sm"
                >
                  SELECIONAR PLANO BÁSICO
                </button>
                <p className="mt-2 text-center text-[10px] leading-snug text-muted-foreground sm:text-xs">
                  Veja uma condição especial antes de finalizar.
                </p>
              </div>
            </article>

            <article className="relative flex min-w-0 flex-col rounded-2xl border-2 border-[#d6a51d] bg-card p-3 shadow-editorial sm:rounded-3xl sm:p-7">
              <span className="w-fit rounded-full bg-[#d6a51d] px-3 py-1 text-[10px] font-bold text-[#302419] sm:px-3.5 sm:text-xs">
                MAIS VANTAJOSO
              </span>

              <h3 className="mt-3 text-base font-semibold leading-tight text-foreground sm:mt-4 sm:text-2xl">
                Chef Canino Completo
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Receba as 150+ receitas e mais 6 materiais extras para consulta, planejamento e organização.
              </p>

              <div className="mt-4 rounded-xl border border-[#d6a51d]/50 bg-[#fbf3d9] px-2.5 py-3 sm:mt-6 sm:rounded-2xl sm:px-4 sm:py-3.5">
                <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase sm:text-xs">
                  Acesso por
                </p>
                <p className="mt-1 font-[var(--font-display)] text-2xl font-bold text-foreground sm:text-3xl">
                  R$ 24,90
                </p>
              </div>

              <ul className="mt-4 flex-1 space-y-2 text-[11px] leading-snug text-foreground sm:mt-6 sm:space-y-3 sm:text-sm">
                {COMPLETE_PLAN_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-sage-soft text-primary sm:size-5">
                      <Check className="size-3 sm:size-3.5" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 sm:mt-7">
                <a
                  href={COMPLETE_CHECKOUT_URL}
                  onClick={() => trackInitiateCheckout(24.90, "completo", "Chef Canino Completo — R$ 24,90")}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-[#315b38] px-2 py-2.5 text-center text-[10px] font-semibold leading-tight text-white shadow-sm transition-opacity hover:opacity-95 sm:min-h-12 sm:px-5 sm:text-sm"
                >
                  QUERO O COMPLETO + 6 BÔNUS
                </a>
                <p className="mt-2 text-center text-[10px] leading-snug text-muted-foreground sm:text-xs">
                  Pagamento único de R$ 24,90.
                </p>
              </div>
            </article>
          </div>

          <GuaranteeSectionHidden />
        </div>
      </section>

      {upsellOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 px-4 py-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setUpsellOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="chef-canino-upsell-title"
            className="relative my-auto w-full max-w-md rounded-3xl border border-[#e4d29c] bg-[#fffaf0] p-5 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setUpsellOpen(false)}
              aria-label="Fechar oferta especial"
              className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d6a51d] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#302419]">
                <Gift className="size-3.5" aria-hidden="true" />
                Oferta especial de upgrade
              </span>
              <h2 id="chef-canino-upsell-title" className="mt-4 text-2xl font-bold leading-tight text-[#302419] sm:text-3xl">
                Aproveite o upgrade para o Chef Canino Completo
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#665847]">
                Por <strong>R$ 19,90</strong>, você leva as 150+ receitas e os 6 materiais extras do Plano Completo.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-[#d8c79b] bg-white px-4 py-4 text-center">
              <p className="text-xs font-semibold text-muted-foreground line-through">
                De R$ 24,90
              </p>
              <p className="mt-1 font-[var(--font-display)] text-4xl font-bold text-[#315b39]">
                R$ 19,90
              </p>
              <p className="mt-1 text-xs font-semibold text-[#315b39]">
                E-book + todos os 6 bônus
              </p>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#315b39] px-4 py-3 text-white">
              <Clock className="size-4" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wide">Esta condição termina em</span>
              <span className="font-mono text-lg font-bold tabular-nums">
                {upsellMinutes}:{upsellSeconds}
              </span>
            </div>

            {upsellExpired ? (
              <div className="mt-4 rounded-xl border border-[#e5c6a3] bg-[#fff2e8] px-4 py-3 text-center text-sm text-[#784a35]">
                O prazo desta condição especial terminou. Você ainda pode seguir com o Plano Básico.
              </div>
            ) : (
              <a
                href={UPSELL_CHECKOUT_URL}
                onClick={() => trackInitiateCheckout(19.90, "upgrade", "Chef Canino Completo — oferta de upgrade R$ 19,90")}
                className="mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#e5ad16] px-5 py-3 text-center text-sm font-extrabold leading-tight text-[#302419] shadow-md transition-transform hover:scale-[1.01] sm:text-base"
              >
                SIM! QUERO O COMPLETO POR R$ 19,90
              </a>
            )}

            <a
              href={BASIC_CHECKOUT_URL}
              onClick={() => trackInitiateCheckout(17.90, "basico", "Chef Canino Básico — R$ 17,90")}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#c8bca8] bg-transparent px-4 py-2.5 text-center text-xs font-semibold text-[#625747] transition-colors hover:bg-black/5"
            >
              Não, quero continuar com o Básico por R$ 17,90
            </a>
            <p className="mt-3 text-center text-[10px] leading-relaxed text-[#857968]">
              A condição de R$ 19,90 é apresentada neste aviso de upgrade; o checkout é processado pela Cakto.
            </p>
          </div>
        </div>
      )}

      <section id="duvidas" className="render-when-near scroll-mt-24 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Dúvidas antes de escolher seu plano
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Respostas diretas sobre o formato digital, o uso das fichas e os cuidados com a
              alimentação do seu cão.
            </p>
          </div>

          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-2xl border border-border bg-card px-5 shadow-ficha"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}