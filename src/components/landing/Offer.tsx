import { BookOpen, CheckCircle2, Gift } from "lucide-react";
import { OFFER, discountPercent, formatBRL } from "@/lib/offer";
import { CtaButton, TrustLine } from "./CtaButton";
import { CloudShape, Hills } from "./Decor";
import { media } from "./media";

const items = [
  { short: `+${OFFER.activityCount} atividades de alfabetização`, full: `+${OFFER.activityCount} atividades de alfabetização cuidadosamente selecionadas` },
  { short: "Organizado por níveis, do zero à leitura de frases", full: "Organização por níveis de evolução, do zero até a leitura de palavras e frases" },
  { short: "Design limpo e convidativo", full: "Design limpo, de alta qualidade estética e convidativo" },
  { short: "Pronto para imprimir, quantas vezes quiser", full: "Pronto para imprimir: use em casa ou na sala de aula, quantas vezes quiser" },
  { short: "Acesso vitalício", full: "Acesso vitalício: o material é seu para sempre" },
  { short: "Acesso imediato por e-mail e WhatsApp", full: "Acesso imediato, enviado para o seu e-mail e WhatsApp" },
];

const bonusShort = ["Como conduzir os 15 minutos diários sem brigas.", "Reforça sons e sílabas no dia a dia."];

function PurchaseBlock({ className }: { className: string }) {
  return (
    <div className={className}>
      <CtaButton className="w-full">Garantir meu acesso por {formatBRL(OFFER.priceCents)}</CtaButton>
      <TrustLine />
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
          <h2 className="mt-4 scroll-mt-4 text-4xl font-extrabold leading-tight text-royal-deep md:mt-6 md:text-5xl">
            Tudo o que você recebe hoje
          </h2>
        </div>

        <div id="oferta" className="mt-8 flex scroll-mt-2 flex-col rounded-[2.5rem] border-[6px] border-royal bg-card p-4 shadow-toy md:p-6 lg:block lg:scroll-mt-[108px] lg:p-10">
          <div className="order-1 flex items-center gap-3 rounded-2xl bg-muted p-3 lg:p-4">
            <BookOpen className="size-8 shrink-0 text-royal" />
            <p className="font-display text-lg font-extrabold text-royal-deep md:text-xl">
              Material Completo Digital em PDF: Alfabetização Sem Segredo
            </p>
          </div>
          <ul className="order-4 mt-4 space-y-2 lg:mt-6 lg:space-y-3">
            {items.map((t) => (
              <li key={t.full} className="flex gap-3 text-lg text-ink">
                <CheckCircle2 className="mt-0.5 size-6 shrink-0 fill-leaf text-on-color" />
                <span>
                  <span className="lg:hidden">{t.short}</span>
                  <span className="hidden lg:inline">{t.full}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="order-5 mt-4 border-y-4 border-dashed border-sun py-4 lg:mt-8 lg:py-6">
            <h3 className="flex items-center justify-center gap-2 text-center text-2xl font-extrabold leading-tight text-royal-deep">
              <Gift className="size-7 shrink-0 text-cherry" />
              Presentes Exclusivos Garantidos Hoje (Grátis)
            </h3>
            <div className="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-2 lg:gap-6">
              {OFFER.bonuses.map((bonus, i) => (
                <article key={bonus.title} className="flex min-w-0 items-center gap-3 text-left lg:block lg:text-center">
                  <div className="aspect-[440/619] w-20 shrink-0 md:w-24 lg:mx-auto lg:mb-4 lg:w-44">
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
                    <h4 className="mt-1 text-xl font-extrabold leading-tight text-royal-deep">{bonus.title}</h4>
                    <p className="mt-1 leading-relaxed text-ink lg:mt-3">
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

          <div className="order-2 mt-3 text-center lg:mt-8">
            <span className="inline-block -rotate-3 rounded-full bg-cherry px-4 py-1 font-display text-sm font-extrabold uppercase text-on-color shadow-[0_4px_0_0_var(--cherry-deep)]">
              {discountPercent()}% de desconto hoje
            </span>
            <p className="mt-2 font-display text-xl font-bold text-muted-foreground lg:mt-4">
              De <s className="text-cherry">{formatBRL(OFFER.originalPriceCents)}</s>
            </p>
            <p className="font-display text-lg font-bold text-ink">por apenas</p>
            <p className="text-toy text-7xl leading-none md:text-8xl">{formatBRL(OFFER.priceCents)}</p>
            <p className="mt-1 font-display text-lg font-bold text-ink lg:mt-2">à vista</p>
          </div>

          <PurchaseBlock className="order-3 mt-3 flex flex-col items-center gap-2 lg:mt-8 lg:gap-4" />
          <PurchaseBlock className="order-6 mt-4 flex flex-col items-center gap-2 lg:hidden" />
        </div>
      </div>
      <Hills className="absolute bottom-0 left-0 h-12 w-full md:h-16" />
    </section>
  );
}
