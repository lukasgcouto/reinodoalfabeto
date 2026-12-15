import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Testimonials } from "./Testimonials";

afterEach(() => { cleanup(); vi.useRealTimers(); });
beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    disconnect() {}
  });
});

function pointer(target: HTMLElement, type: string, pointerType: string, clientX: number) {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperties(event, {
    pointerId: { value: 1 }, pointerType: { value: pointerType },
    button: { value: 0 }, clientX: { value: clientX },
  });
  fireEvent(target, event);
}

function setup() {
  render(<Testimonials />);
  const container = screen.getByRole("region", { name: "Depoimentos" });
  container.setPointerCapture = vi.fn();
  container.hasPointerCapture = vi.fn(() => true);
  container.releasePointerCapture = vi.fn();
  return container;
}

describe("manual testimonial scrolling", () => {
  it("leaves a text click uncaptured until the visitor actually drags", () => {
    const container = setup();
    const quote = container.querySelector("blockquote");
    if (!quote) throw new Error("Missing quote");
    const down = new Event("pointerdown", { bubbles: true, cancelable: true });
    Object.defineProperties(down, {
      pointerId: { value: 1 }, pointerType: { value: "mouse" },
      button: { value: 0 }, clientX: { value: 300 },
    });
    fireEvent(quote, down);
    pointer(container, "pointermove", "mouse", 298);
    expect(down.defaultPrevented).toBe(false);
    expect(container.setPointerCapture).not.toHaveBeenCalled();
    expect(container.scrollLeft).toBe(0);
  });

  it("does not change the scroll position without visitor input", () => {
    vi.useFakeTimers();
    const container = setup();
    container.scrollLeft = 125;
    act(() => vi.advanceTimersByTime(120_000));
    expect(container.scrollLeft).toBe(125);
  });

  it("scrolls by the mouse drag distance and stops after release", () => {
    const container = setup();
    container.scrollLeft = 40;
    pointer(container, "pointerdown", "mouse", 300);
    pointer(container, "pointermove", "mouse", 120);
    expect(container.scrollLeft).toBe(220);
    pointer(container, "pointerup", "mouse", 120);
    pointer(container, "pointermove", "mouse", 80);
    expect(container.scrollLeft).toBe(220);
    expect(container.releasePointerCapture).toHaveBeenCalledWith(1);
  });

  it("leaves touch movement to native scrolling without capturing the finger", () => {
    const container = setup();
    container.scrollLeft = 40;
    pointer(container, "pointerdown", "touch", 300);
    pointer(container, "pointermove", "touch", 120);
    expect(container.setPointerCapture).not.toHaveBeenCalled();
    expect(container.scrollLeft).toBe(40);
  });

  it("updates the active indicator to the card nearest the left edge after scrolling", () => {
    const container = setup();
    vi.spyOn(container, "getBoundingClientRect").mockReturnValue({ left: 16 } as DOMRect);
    container.querySelectorAll("figure").forEach((card, index) => {
      vi.spyOn(card, "getBoundingClientRect").mockReturnValue({ left: 16 + (index - 2) * 300 } as DOMRect);
    });
    fireEvent.scroll(container);
    expect(screen.getByRole("button", { name: "Ver depoimento 3" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Ver depoimento 1" })).not.toHaveAttribute("aria-current");
  });

  it("scrolls to the selected indicator's card at the left edge", () => {
    const container = setup();
    container.scrollTo = vi.fn();
    container.scrollLeft = 20;
    vi.spyOn(container, "getBoundingClientRect").mockReturnValue({ left: 16 } as DOMRect);
    const card = container.querySelectorAll("figure")[3];
    if (!card) throw new Error("Missing testimonial");
    vi.spyOn(card, "getBoundingClientRect").mockReturnValue({ left: 916 } as DOMRect);
    fireEvent.click(screen.getByRole("button", { name: "Ver depoimento 4" }));
    expect(container.scrollTo).toHaveBeenCalledWith({ left: 920 });
  });
});