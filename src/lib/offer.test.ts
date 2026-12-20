import { describe, expect, it } from "vitest";
import { OFFER, centsPerActivity, discountPercent, formatBRL } from "./offer";

describe("offer", () => {
  it("sells for R$ 49,90", () => {
    expect(formatBRL(OFFER.priceCents)).toBe("R$ 49,90");
  });
  it("anchors against R$ 127,00", () => {
    expect(formatBRL(OFFER.originalPriceCents)).toBe("R$ 127,00");
  });
  it("shows 61% off against the original price", () => {
    expect(discountPercent()).toBe(61);
  });
  it("includes 1,000 activities", () => {
    expect(OFFER.activityCount).toBe(1000);
  });
  it("costs 5 cents per activity", () => {
    expect(centsPerActivity()).toBe(5);
  });
  it("has a 7-day guarantee", () => {
    expect(OFFER.guaranteeDays).toBe(7);
  });
  it("sends purchase CTAs to the real payment page", () => {
    expect(OFFER.checkoutUrl).toBe("https://payfast.greenn.com.br/207658/offer/nVSpgT?ch_id=146101&b_id_1=210626&b_offer_1=750Agq&b_id_2=212722&b_offer_2=bgVUmN&ob=YIBdiirupuBn");
  });
  it("organizes the method in five levels", () => {
    expect(OFFER.levelCount).toBe(5);
  });
  it("includes the parents guide free instead of R$ 29,00", () => {
    expect(OFFER.bonuses[0].originalPriceCents).toBe(2900);
    expect(OFFER.bonuses[0].priceCents).toBe(0);
  });
  it("includes reading sheets and wall alphabet free instead of R$ 37,00", () => {
    expect(OFFER.bonuses[1].originalPriceCents).toBe(3700);
    expect(OFFER.bonuses[1].priceCents).toBe(0);
  });
});
