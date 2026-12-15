import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Testimonials } from "./Testimonials";

afterEach(() => { cleanup(); vi.useRealTimers(); });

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
});