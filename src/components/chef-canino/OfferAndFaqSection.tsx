import { useState } from "react";
import { AlertTriangle, Check, Info, ShieldAlert } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { COMMERCIAL_CONFIG, FAQ_ITEMS } from "@/data/chef-canino-content";

const MAIN_PLAN_FEATURES = [
  "Material digital Chef Canino com +150 receitas caseiras para cães",
  "Fichas visuais organizadas por categorias para consulta rápida",
  "Preparos simples com ingredientes comuns e sem temperos",
  "Leitura confortável no celular, tablet, computador ou impressão caseira",
  "Acesso digital após a confirmação da compra",
];

const TOXIC_ITEMS_NOTE =
  "Evite sempre ingredientes tóxicos ou inadequados para cães, incluindo cebola, alho, uvas e passas, chocolate, xilitol, macadâmia, ossos cozidos, excesso de sal e temperos.";

function GuaranteeSectionHidden() {
  // Mantido oculto até confirmação oficial da política de reembolso/garantia.
  if (!COMMERCIAL_CONFIG.showGuaranteeSection) {
    return null;
  }
  return null;
}

export function OfferAndFaqSection() {
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);

  return (
    <>
      <section id="bonus" className="scroll-mt-24 border-b border-border/70 bg-[#f4f0e4] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-[#d6a51d] px-4 py-1.5 text-[10px] font-bold tracking-wider text-[#302419] uppercase">
              Bônus exclusivos
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-[#302419] sm:text-4xl">
              E tem mais: materiais especiais para você!
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#65594a] sm:text-base">
              Além das receitas, você recebe materiais complementares para facilitar a rotina com seu cão.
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

      <section id="oferta" className="scroll-mt-24 border-b border-[#405b47] bg-[#4f6b55] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Escolha como conhecer o Chef Canino
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/85">
              Estrutura pronta para revisão comercial. Os valores e o link oficial de pagamento serão
              ativados assim que forem confirmados.
            </p>
          </div>

          <div
            role="note"
            className="mx-auto mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-warning-border bg-warning-surface px-5 py-4 text-sm text-foreground"
          >
            <Info className="mt-0.5 size-5 shrink-0 text-terracotta" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Configuração pendente antes da publicação:</strong> preço oficial, link real de
              checkout e eventuais bônus adicionais ainda precisam ser definidos e inseridos nesta
              seção antes de colocar a página no ar.
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 items-stretch gap-3 sm:gap-6">
            <article className="flex min-w-0 flex-col rounded-2xl border-2 border-primary bg-card p-3 shadow-editorial sm:rounded-3xl sm:p-7">
              <span className="w-fit rounded-full bg-sage-soft px-3.5 py-1 text-xs font-semibold text-primary">
                Opção principal disponível
              </span>

              <h3 className="mt-3 text-base font-semibold leading-tight text-foreground sm:mt-4 sm:text-2xl">
                Chef Canino — 150+ Receitas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                O guia digital completo de fichas visuais para variar a rotina de preparos caseiros
                com praticidade e carinho.
              </p>

              <div className="mt-4 rounded-xl border border-border bg-sand-soft/80 px-2.5 py-3 sm:mt-6 sm:rounded-2xl sm:px-4 sm:py-3.5">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Investimento
                </p>
                <p className="mt-1 font-[var(--font-display)] text-base font-semibold text-foreground sm:text-xl">
                  Preço a configurar antes da publicação
                </p>
              </div>

              <ul className="mt-4 flex-1 space-y-2 text-[11px] leading-snug text-foreground sm:mt-6 sm:space-y-3 sm:text-sm">
                {MAIN_PLAN_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-primary">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 sm:mt-7">
                <a
                  href={COMMERCIAL_CONFIG.checkoutUrl}
                  onClick={(event) => {
                    if (!COMMERCIAL_CONFIG.priceConfigured) {
                      event.preventDefault();
                      setShowCheckoutNotice(true);
                    }
                  }}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-terracotta px-2 py-2.5 text-center text-[10px] font-semibold leading-tight tracking-wide text-terracotta-foreground shadow-sm transition-opacity hover:opacity-95 sm:min-h-12 sm:px-5 sm:text-sm"
                >
                  QUERO CONHECER O CHEF CANINO
                </a>
                {showCheckoutNotice ? (
                  <p
                    role="status"
                    className="mt-3 rounded-xl border border-border bg-sand-soft px-3.5 py-2.5 text-center text-xs leading-relaxed text-foreground"
                  >
                    Botão em modo de pré-revisão: vincule aqui o link oficial de checkout após
                    confirmar o preço e a plataforma de pagamento.
                  </p>
                ) : (
                  <p className="mt-2.5 text-center text-xs text-muted-foreground">
                    Link de checkout será conectado após definição comercial.
                  </p>
                )}
              </div>
            </article>

            <article className="flex min-w-0 flex-col rounded-2xl border border-dashed border-border bg-card p-3 shadow-ficha sm:rounded-3xl sm:p-7">
              <span className="w-fit rounded-full bg-muted px-3.5 py-1 text-xs font-semibold text-muted-foreground">
                Comparativo opcional • Em definição
              </span>

              <h3 className="mt-3 text-base font-semibold leading-tight text-foreground sm:mt-4 sm:text-2xl">
                Chef Canino Completo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Espaço reservado caso a oferta conte com uma versão ampliada com materiais extras
                futuros.
              </p>

              <div className="mt-4 flex-1 space-y-2 rounded-xl border border-border/80 bg-background/80 p-2.5 text-[11px] leading-snug text-muted-foreground sm:mt-6 sm:space-y-3 sm:rounded-2xl sm:p-4 sm:text-sm">
                <p className="font-semibold text-foreground">O que pode compor esta opção:</p>
                <p>• Tudo o que acompanha o plano principal Chef Canino — 150+ Receitas.</p>
                <p>
                  • Espaço editável para bônus adicionais ainda não definidos (exibir somente após
                  confirmação real dos materiais).
                </p>
              </div>

              <div className="mt-4 sm:mt-6">
                <a
                  href="#oferta"
                  onClick={(event) => {
                    event.preventDefault();
                    setShowCheckoutNotice(true);
                  }}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-border bg-background px-2 py-2.5 text-center text-[10px] font-semibold leading-tight text-foreground transition-colors hover:bg-muted sm:min-h-11 sm:px-5 sm:text-sm"
                >
                  Plano em configuração
                </a>
              </div>
            </article>
          </div>

          <GuaranteeSectionHidden />
        </div>
      </section>

      <section id="duvidas" className="scroll-mt-24 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Dúvidas frequentes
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