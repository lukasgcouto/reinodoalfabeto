import { createFileRoute } from "@tanstack/react-router";
import { Benefits } from "@/components/landing/Benefits";
import { Closing } from "@/components/landing/Closing";
import { Faq } from "@/components/landing/Faq";
import { Guarantee } from "@/components/landing/Guarantee";
import { Hero } from "@/components/landing/Hero";
import { Offer } from "@/components/landing/Offer";
import { Solution } from "@/components/landing/Solution";
import { Story } from "@/components/landing/Story";
import { Testimonials } from "@/components/landing/Testimonials";
import { OFFER, formatBRL } from "@/lib/offer";

const title = `Alfabetização Sem Segredo: +${OFFER.activityCount.toLocaleString("pt-BR")} atividades para imprimir | Reino do Alfabeto`;
const description = `${OFFER.activityCount.toLocaleString("pt-BR")} atividades de alfabetização organizadas por níveis, prontas para imprimir. ${OFFER.minutesPerDay} minutos por dia, sem telas. Por ${formatBRL(OFFER.priceCents)} com ${OFFER.guaranteeDays} dias de garantia.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <Story />
      <Solution />
      <Benefits />
      <div className="testimonials-band px-4 pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <Testimonials />
        </div>
      </div>
      <Offer />
      <Guarantee />
      <Faq />
      <Closing />
      <footer className="bg-royal-deep px-4 pb-24 pt-8 text-center text-sm text-on-color/80 md:pb-8">
        <p className="font-display font-bold">Reino do Alfabeto · Alfabetização Sem Segredo</p>
        <p className="mt-1">Produto digital em PDF. Acesso enviado por e-mail e WhatsApp.</p>
        <p className="mt-1">
          Suporte:{" "}
          <a
            href="mailto:reinodoalfabeto@gmail.com"
            className="font-semibold text-on-color underline decoration-on-color/40 underline-offset-2 hover:decoration-on-color"
          >
            reinodoalfabeto@gmail.com
          </a>
        </p>
        <p className="mt-3 text-xs text-on-color/60">
          © 2027 Reino do Alfabeto. Todos os direitos reservados.
        </p>
      </footer>
    </main>
  );
}
