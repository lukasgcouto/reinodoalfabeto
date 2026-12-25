import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CtaButton } from "./CtaButton";
import { Hero } from "./Hero";
import { Solution } from "./Solution";
import { StickyCta } from "./StickyCta";

vi.mock("./ActivityCarousel", () => ({ ActivityCarousel: () => null }));

vi.mock("@/lib/offer", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/offer")>();
  return { ...original, OFFER: { ...original.OFFER, checkoutUrl: "https://checkout.example.com/pay" } };
});

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
});

describe("offer navigation independently of the checkout URL", () => {
  it("routes intermediate CTAs to the local offer", () => {
    render(<CtaButton destination="offer" />);
    expect(screen.getByRole("link").getAttribute("href")).toBe("#oferta");
  });
  it("routes the hero CTA to the local offer", () => {
    render(<Hero />);
    expect(screen.getByRole("link").getAttribute("href")).toBe("#oferta");
  });
  it("routes the solution CTA to the local offer", () => {
    render(<Solution />);
    expect(screen.getByRole("link").getAttribute("href")).toBe("#oferta");
  });
  it("routes the sticky CTA to the local offer, not checkout", () => {
    render(<StickyCta />);
    expect(screen.getByRole("link").getAttribute("href")).toBe("#oferta");
  });
  it("preserves the external checkout destination for purchase CTAs", () => {
    render(<CtaButton />);
    expect(screen.getByRole("link").getAttribute("href")).toBe("https://checkout.example.com/pay");
  });
  it("forwards UTM parameters from the current URL to checkout", async () => {
    window.history.replaceState({}, "", "/?utm_source=instagram&utm_campaign=alcance&foo=bar");
    render(<CtaButton />);
    await waitFor(() => {
      expect(screen.getByRole("link")).toHaveAttribute(
        "href",
        "https://checkout.example.com/pay?utm_source=instagram&utm_campaign=alcance",
      );
    });
  });
});