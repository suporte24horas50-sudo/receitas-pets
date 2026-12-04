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
      <section id="bonus" className="scroll-mt-24 border-b border-border/70 bg-sage-soft/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-card px-4 py-1.5 text-xs font-semibold tracking-wider text-primary uppercase">
              Conteúdo incluído
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
              Veja tudo o que acompanha o Chef Canino
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Antes de conhecer o investimento, confira o conteúdo e os recursos que você terá para consultar na rotina.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2">
            <article className="rounded-3xl border border-primary/25 bg-card p-6 shadow-ficha sm:p-7">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">Material principal</p>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">150+ receitas caseiras para cães</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Um repertório digital organizado para facilitar a consulta e o planejamento dos preparos.
              </p>
            </article>
            <article className="rounded-3xl border border-border bg-card p-6 shadow-ficha sm:p-7">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">Formato visual</p>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">Fichas práticas e fáceis de consultar</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Cada ficha reúne ingredientes e modo de preparo em uma apresentação direta, para consultar no celular, tablet ou computador.
              </p>
            </article>
            <article className="rounded-3xl border border-border bg-card p-6 shadow-ficha sm:p-7">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">Conteúdo organizado</p>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">Categorias para encontrar ideias</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Proteínas cozidas, acompanhamentos, petiscos assados e combinações simples.
              </p>
            </article>
            <article className="rounded-3xl border border-border bg-card p-6 shadow-ficha sm:p-7">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">Consulta flexível</p>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">Acesso digital e opção de impressão</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Consulte as fichas na tela ou imprima as que desejar manter à mão.
              </p>
            </article>
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#oferta"
              className="inline-flex min-h-14 w-full max-w-xl items-center justify-center rounded-full bg-terracotta px-6 py-4 text-center text-sm font-bold text-terracotta-foreground shadow-sm transition-opacity hover:opacity-95 sm:text-base"
            >
              CONTINUAR PARA O RESUMO E INVESTIMENTO
            </a>
          </div>
        </div>
      </section>

      <section id="oferta" className="scroll-mt-24 border-b border-border/70 bg-sand-soft/75 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Escolha como conhecer o Chef Canino
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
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

          <div className="mx-auto mt-8 grid max-w-4xl gap-6 lg:grid-cols-12">
            <article className="flex flex-col rounded-3xl border-2 border-primary bg-card p-7 shadow-editorial lg:col-span-7 sm:p-8">
              <span className="w-fit rounded-full bg-sage-soft px-3.5 py-1 text-xs font-semibold text-primary">
                Opção principal disponível
              </span>

              <h3 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
                Chef Canino — 150+ Receitas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                O guia digital completo de fichas visuais para variar a rotina de preparos caseiros
                com praticidade e carinho.
              </p>

              <div className="mt-6 rounded-2xl border border-border bg-sand-soft/80 px-4 py-3.5">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Investimento
                </p>
                <p className="mt-1 font-[var(--font-display)] text-xl font-semibold text-foreground">
                  Preço a configurar antes da publicação
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-foreground">
                {MAIN_PLAN_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-primary">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href={COMMERCIAL_CONFIG.checkoutUrl}
                  onClick={(event) => {
                    if (!COMMERCIAL_CONFIG.priceConfigured) {
                      event.preventDefault();
                      setShowCheckoutNotice(true);
                    }
                  }}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-terracotta px-6 py-3.5 text-center text-sm font-semibold tracking-wide text-terracotta-foreground shadow-sm transition-opacity hover:opacity-95"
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

            <article className="flex flex-col rounded-3xl border border-dashed border-border bg-card/85 p-7 lg:col-span-5 sm:p-8">
              <span className="w-fit rounded-full bg-muted px-3.5 py-1 text-xs font-semibold text-muted-foreground">
                Comparativo opcional • Em definição
              </span>

              <h3 className="mt-4 text-2xl font-semibold text-foreground">
                Chef Canino Completo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Espaço reservado caso a oferta conte com uma versão ampliada com materiais extras
                futuros.
              </p>

              <div className="mt-6 flex-1 space-y-3 rounded-2xl border border-border/80 bg-background/80 p-4 text-sm text-muted-foreground">
                <p className="font-semibold text-foreground">O que pode compor esta opção:</p>
                <p>• Tudo o que acompanha o plano principal Chef Canino — 150+ Receitas.</p>
                <p>
                  • Espaço editável para bônus adicionais ainda não definidos (exibir somente após
                  confirmação real dos materiais).
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="#oferta"
                  onClick={(event) => {
                    event.preventDefault();
                    setShowCheckoutNotice(true);
                  }}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Plano em configuração
                </a>
              </div>
            </article>
          </div>

          <GuaranteeSectionHidden />
        </div>
      </section>

      <section id="seguranca" className="scroll-mt-24 border-b border-border/70 bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-warning-border bg-warning-surface p-6 shadow-ficha sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-card text-terracotta shadow-sm">
                <ShieldAlert className="size-5" aria-hidden="true" />
              </span>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                  Aviso importante de segurança e responsabilidade veterinária
                </h2>
                <p className="text-sm leading-relaxed text-foreground sm:text-base">
                  As receitas do <strong>Chef Canino</strong> são um material exclusivamente
                  informativo e culinário. Elas <strong>não substituem</strong> avaliação,
                  diagnóstico, prescrição ou formulação individual de um médico-veterinário ou
                  nutricionista veterinário.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  As necessidades nutricionais variam de acordo com idade, porte, nível de atividade,
                  condição clínica, alergias e dieta atual de cada cão. Não apresentamos estas
                  receitas como dieta completa e balanceada, nem recomendamos a substituição integral
                  da ração ou de alimentação prescrita sem acompanhamento profissional.
                </p>
                <p className="flex items-start gap-2 rounded-2xl border border-warning-border/80 bg-card/80 px-4 py-3 text-xs leading-relaxed text-foreground sm:text-sm">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>
                    {TOXIC_ITEMS_NOTE} Consulte sempre o veterinário antes de introduzir novas
                    receitas na rotina do seu cão.
                  </span>
                </p>
              </div>
            </div>
          </div>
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