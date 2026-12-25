import { useEffect, useState } from "react";
import { ArrowRight, Lock, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OFFER, formatBRL, withUtmParams } from "@/lib/offer";
import { cn } from "@/lib/utils";

export function CtaButton({
  children,
  className,
  pulse = true,
  destination = "checkout",
  shortLabel,
}: {
  children?: React.ReactNode;
  className?: string;
  pulse?: boolean;
  destination?: "offer" | "checkout";
  /** Texto mais curto exibido só em telas < sm, para o botão caber em uma linha no celular. */
  shortLabel?: string;
}) {
  const label =
    children ?? (destination === "offer" ? "Quero destravar a leitura agora" : `Garantir meu acesso por ${formatBRL(OFFER.priceCents)}`);
  const [checkoutHref, setCheckoutHref] = useState<string>(OFFER.checkoutUrl);

  useEffect(() => {
    setCheckoutHref(withUtmParams(OFFER.checkoutUrl, window.location.search));
  }, []);

  return (
    <Button asChild variant="cta" size="xl" className={cn("max-w-full min-w-0 tracking-normal", pulse && "animate-pulse-cta", className)}>
      <a href={destination === "offer" ? "#oferta" : checkoutHref}>
        <span className="min-w-0 whitespace-normal text-center">
          {shortLabel ? (
            <>
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{label}</span>
            </>
          ) : (
            label
          )}
        </span>
        <ArrowRight />
      </a>
    </Button>
  );
}

export function TrustLine({ className }: { className?: string }) {
  const items = [
    { icon: Lock, label: "Compra segura" },
    { icon: Zap, label: "Acesso imediato por e-mail e WhatsApp" },
    { icon: ShieldCheck, label: `${OFFER.guaranteeDays} dias de garantia incondicional` },
  ];
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-bold text-muted-foreground",
        className,
      )}
    >
      {items.map(({ icon: Icon, label }) => (
        <li key={label} className="text-center">
          <Icon className="mr-1.5 inline-block size-4 align-middle text-leaf" />
          {label}
        </li>
      ))}
    </ul>
  );
}
