import { BookOpen, CheckCircle2, Gift } from "lucide-react";
import { OFFER, discountPercent, formatBRL } from "@/lib/offer";
import { CtaButton, TrustLine } from "./CtaButton";
import { CloudShape, Hills } from "./Decor";
import { media } from "./media";

// "short" = versão curta usada só em celular/tablet (abaixo de lg); "full" = texto original (desktop).
// hideOnMobile = item some no celular/tablet porque o TrustLine abaixo do botão já diz a mesma coisa.
const items = [
  { short: `+${OFFER.activityCount.toLocaleString("pt-BR")} atividades de alfabetização`, full: `+${OFFER.activityCount.toLocaleString("pt-BR")} atividades de alfabetização cuidadosamente selecionadas` },
  { short: "Níveis do zero à leitura de frases", full: "Organização por níveis de evolução, do zero até a leitura de palavras e frases" },
  { short: "Design limpo e convidativo", full: "Design limpo, de alta qualidade estética e convidativo" },
  { short: "Imprima quantas vezes quiser", full: "Pronto para imprimir: use em casa ou na sala de aula, quantas vezes quiser" },
  { short: "Acesso vitalício", full: "Acesso vitalício: o material é seu para sempre" },
  { short: "Acesso imediato por e-mail e WhatsApp", full: "Acesso imediato, enviado para o seu e-mail e WhatsApp", hideOnMobile: true },
];

const bonusShort = ["Como conduzir os 15 minutos diários sem brigas.", "Facilita o reconhecimento das letras no dia a dia."];

function PurchaseBlock({ className }: { className: string }) {
  return (
    <div className={className}>
      <CtaButton className="min-h-12 w-full px-4 py-2 text-[1.17rem] lg:min-h-16 lg:px-8 lg:py-4 lg:text-xl [&_svg]:size-5 lg:[&_svg]:size-6">
        <span className="lg:hidden">Garantir meu acesso</span>
        <span className="hidden lg:inline">Garantir meu acesso por {formatBRL(OFFER.priceCents)}</span>
      </CtaButton>
      {/* AJUSTE: fonte maior (text-sm) e mais respiro entre as linhas de confiança no mobile */}
      <TrustLine className="gap-y-2 text-sm" />
    </div>
  );
}

export function Offer() {
  return (
    <section className="relative overflow-hidden bg-sky px-4 pb-16 pt-8 md:pt-12 md:pb-20">
      <CloudShape className="absolute -left-12 top-10 w-48 opacity-80" />
      <CloudShape className="absolute -right-10 top-1/3 w-56 opacity-70" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="text-center">
          <img
            src={media.logo}
            alt="Reino do Alfabeto"
            width={600}
            height={600}
            loading="lazy" decoding="async"
            className="mx-auto h-auto w-36 drop-shadow-lg md:w-48"
          />
          <h2 className="mt-4 scroll-mt-4 text-3xl font-extrabold leading-tight text-royal-deep md:mt-6 md:text-5xl">
            Tudo o que você 
            recebe hoje
          </h2>
        </div>

        {/*
          Celular/tablet (< lg): o cartão vira coluna e a ordem visual é
          material (1) → preço (2) → lista (3) → botão (4) → bônus (5) → botão (6).
          Desktop (>= lg): o cartão volta a ser "block" e vale a ordem original do JSX.
        */}
        <div id="oferta" className="mt-8 flex scroll-mt-2 flex-col rounded-[2.5rem] border-[6px] border-royal bg-card px-3 py-8 shadow-toy md:px-6 md:py-10 lg:block lg:scroll-mt-[108px] lg:px-10 lg:py-14">
          <div className="order-1 flex items-center gap-2 rounded-2xl bg-muted p-2.5 lg:gap-3 lg:p-4">
            <BookOpen className="size-5 shrink-0 text-royal lg:size-8" />
            <p className="font-display text-base font-extrabold text-royal-deep max-lg:leading-snug md:text-xl">
              Material Completo Digital em PDF: Alfabetização Sem Segredo
            </p>
          </div>

          <ul className="order-3 mt-3 space-y-2.5 md:space-y-3 lg:mt-6">
            {items.map((t) => (
              <li
                key={t.full}
                className={`flex gap-2 text-base text-ink max-lg:leading-snug md:text-lg lg:gap-3 ${t.hideOnMobile ? "max-lg:hidden" : ""}`}
              >
                <CheckCircle2 className="mt-px size-5 shrink-0 fill-leaf text-on-color lg:mt-0.5 lg:size-6" />
                <span>
                  <span className="lg:hidden">{t.short}</span>
                  <span className="hidden lg:inline">{t.full}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="order-5 mt-4 border-y-4 border-dashed border-sun py-4 lg:mt-8 lg:py-6">
            {/* AJUSTE: título curto no mobile (1 linha, ícone ao lado); texto completo no desktop */}
            <h3 className="flex items-center justify-center gap-2 text-center text-xl font-extrabold leading-tight text-royal-deep md:text-2xl">
              <Gift className="size-6 shrink-0 text-cherry md:size-7" />
              <span>
                <span className="lg:hidden">Presentes grátis só hoje</span>
                <span className="hidden lg:inline">Presentes Exclusivos Garantidos Hoje (Grátis)</span>
              </span>
            </h3>
            <div className="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-2 lg:gap-6">
              {OFFER.bonuses.map((bonus, i) => (
                <article key={bonus.title} className="flex min-w-0 items-center gap-3 text-left lg:block lg:text-center">
                  <div className="aspect-[440/619] w-24 shrink-0 md:w-28 lg:mx-auto lg:mb-4 lg:w-44">
                    <img
                      src={bonus.image}
                      alt={bonus.imageAlt}
                      width={bonus.imageWidth}
                      height={bonus.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain drop-shadow-lg"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-extrabold text-cherry">Bônus {i + 1}</p>
                    <h4 className="mt-1 text-lg font-extrabold leading-tight text-royal-deep lg:text-xl">{bonus.title}</h4>
                    <p className="mt-1 leading-snug text-ink lg:mt-3 lg:leading-relaxed">
                      <span className="lg:hidden">{bonusShort[i]}</span>
                      <span className="hidden lg:inline">{bonus.description}</span>
                    </p>
                    <p className="mt-1 font-bold text-muted-foreground lg:mt-3">
                      De <s>{formatBRL(bonus.originalPriceCents)}</s> por <strong className="text-leaf-deep">Grátis</strong>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* AJUSTE: mt-2 → mt-5 (selo não encosta mais no box do título; a rotação precisa de folga) */}
          <div className="order-2 mt-5 text-center lg:mt-8">
            <span className="inline-block -rotate-3 rounded-full bg-cherry px-4 py-1 font-display text-sm font-extrabold uppercase text-on-color shadow-[0_4px_0_0_var(--cherry-deep)]">
              {discountPercent()}% de desconto hoje
            </span>
            {/* AJUSTE: mt-2 → mt-4 no mobile (respiro entre o selo e o preço anterior) */}
            <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-2 lg:mt-4 lg:block">
              <p className="font-display text-base font-bold text-muted-foreground lg:text-xl">
                De <s className="text-cherry">{formatBRL(OFFER.originalPriceCents)}</s>
              </p>
              <p className="font-display text-base font-bold text-ink md:text-lg">por apenas</p>
            </div>
            <p className="mt-1 text-toy text-5xl leading-none max-lg:whitespace-nowrap md:text-6xl lg:mt-0 lg:text-8xl">{formatBRL(OFFER.priceCents)}</p>
            <p className="mt-1 font-display text-base font-bold text-ink lg:mt-2 lg:text-lg">à vista</p>
          </div>

          {/* AJUSTE: mt-5 no mobile (respiro antes do CTA, proporcional ao espaçamento da lista) */}
          <PurchaseBlock className="order-4 mt-5 flex flex-col items-center gap-3 lg:mt-8 lg:gap-4" />
          <PurchaseBlock className="order-6 mt-4 flex flex-col items-center gap-3 lg:hidden" />
        </div>
      </div>
      <Hills className="absolute bottom-0 left-0 h-12 w-full md:h-16" />
    </section>
  );
}
