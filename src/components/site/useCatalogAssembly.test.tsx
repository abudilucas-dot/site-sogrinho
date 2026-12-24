import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CATALOG_ASSEMBLY_MS, useCatalogAssembly } from "./useCatalogAssembly";

let bounds = { top: 900, bottom: 1250 };
let regionBounds: typeof bounds | undefined;
let controlBounds = { top: 300, bottom: 340 };
let reduced = false;
let preferenceChanged: (() => void) | undefined;
const observers: { callback: () => void; disconnect: ReturnType<typeof vi.fn> }[] = [];

function Harness() {
  const { region, visual, phase } = useCatalogAssembly();
  return (
    <div ref={region} data-testid="region" data-assembly={phase}>
      <div ref={visual} data-testid="visual" />
      <button>Opção abaixo do desenho</button>
      <input aria-label="Medida abaixo do desenho" />
    </div>
  );
}

function move(top: number, bottom: number) {
  bounds = { top, bottom };
  act(() => observers.forEach(({ callback }) => callback()));
}

function phase() {
  return screen.getByTestId("region").getAttribute("data-assembly");
}

describe("catalog timed assembly", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    bounds = { top: 900, bottom: 1250 };
    regionBounds = undefined;
    controlBounds = { top: 300, bottom: 340 };
    reduced = false;
    observers.length = 0;
    vi.stubGlobal("innerHeight", 800);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement,
    ) {
      const targetBounds =
        this.dataset["testid"] === "region"
          ? (regionBounds ?? bounds)
          : this.matches("input, button")
            ? controlBounds
            : bounds;
      return {
        ...targetBounds,
        left: 0,
        right: 600,
        width: 600,
        height: targetBounds.bottom - targetBounds.top,
        x: 0,
        y: targetBounds.top,
        toJSON: () => ({}),
      };
    });
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        disconnect = vi.fn();
        observe = vi.fn();
        constructor(callback: () => void) {
          observers.push({ callback, disconnect: this.disconnect });
        }
      },
    );
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = vi.fn();
        disconnect = vi.fn();
      },
    );
    vi.stubGlobal("matchMedia", () => ({
      get matches() {
        return reduced;
      },
      addEventListener: (_: string, callback: () => void) => {
        preferenceChanged = callback;
      },
      removeEventListener: vi.fn(),
    }));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("finishes a complete assembly while scroll remains still", () => {
    render(<Harness />);
    expect(phase()).toBe("dormant");
    move(500, 850);
    expect(phase()).toBe("assembling");
    act(() => vi.advanceTimersByTime(CATALOG_ASSEMBLY_MS - 1));
    expect(phase()).toBe("assembling");
    act(() => vi.advanceTimersByTime(1));
    expect(phase()).toBe("ready");
  });

  it.each([
    [656, 1006],
    [-206, 144],
  ])("starts from a single edge-adjacent observer notification (%s, %s)", (top, bottom) => {
    render(<Harness />);
    move(top, bottom);
    expect(phase()).toBe("assembling");
    act(() => vi.advanceTimersByTime(CATALOG_ASSEMBLY_MS));
    expect(phase()).toBe("ready");
  });

  it("leaves visibly in either direction and assembles again on return", () => {
    render(<Harness />);
    move(350, 700);
    act(() => vi.advanceTimersByTime(CATALOG_ASSEMBLY_MS));
    move(-300, 50);
    expect(phase()).toBe("leaving");
    act(() => vi.advanceTimersByTime(320));
    expect(phase()).toBe("dormant");
    move(150, 500);
    expect(phase()).toBe("assembling");
    move(760, 1110);
    expect(phase()).toBe("leaving");
    move(500, 850);
    expect(phase()).toBe("assembling");
    act(() => vi.advanceTimersByTime(CATALOG_ASSEMBLY_MS));
    expect(phase()).toBe("ready");
  });

  it("does not oscillate between entrance and departure boundaries", () => {
    render(<Harness />);
    move(650, 1000);
    act(() => vi.advanceTimersByTime(CATALOG_ASSEMBLY_MS));
    move(680, 1030);
    move(655, 1005);
    move(690, 1040);
    expect(phase()).toBe("ready");
    move(-250, 100);
    expect(phase()).toBe("ready");
  });

  it("keeps the scene ready while an option or measurement below the image has focus", () => {
    render(<Harness />);
    move(350, 700);
    act(() => screen.getByRole("textbox").focus());
    regionBounds = { top: -600, bottom: 500 };
    move(-600, -250);
    expect(phase()).toBe("ready");
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "1" });
    fireEvent.input(screen.getByRole("textbox"), { target: { value: "1" } });
    expect(phase()).toBe("ready");
    controlBounds = { top: -100, bottom: -60 };
    move(-600, -250);
    expect(phase()).toBe("leaving");
  });

  it("expires retained click focus offscreen and assembles normally on return without blur", () => {
    render(<Harness />);
    move(350, 700);
    const button = screen.getByRole("button");
    fireEvent.pointerDown(button);
    act(() => button.focus());
    fireEvent.pointerUp(button);
    fireEvent.click(button);
    expect(phase()).toBe("ready");
    move(-600, -250);
    expect(document.activeElement).toBe(button);
    expect(phase()).toBe("leaving");
    act(() => vi.advanceTimersByTime(320));
    expect(phase()).toBe("dormant");
    move(350, 700);
    expect(document.activeElement).toBe(button);
    expect(phase()).toBe("assembling");
    act(() => vi.advanceTimersByTime(CATALOG_ASSEMBLY_MS));
    expect(phase()).toBe("ready");
  });

  it("renews visible keyboard interaction after retained focus was expired", () => {
    render(<Harness />);
    move(350, 700);
    const input = screen.getByRole("textbox");
    act(() => input.focus());
    move(-600, -250);
    act(() => vi.advanceTimersByTime(320));
    regionBounds = { top: -600, bottom: 500 };
    move(-600, -250);
    expect(phase()).toBe("dormant");
    fireEvent.keyDown(input, { key: "2" });
    expect(phase()).toBe("ready");
    expect(document.activeElement).toBe(input);
  });

  it("holds the scene during an active pointer interaction", () => {
    render(<Harness />);
    move(350, 700);
    fireEvent.pointerDown(screen.getByRole("button"));
    regionBounds = { top: -600, bottom: 500 };
    move(-600, -250);
    expect(phase()).toBe("ready");
    fireEvent.pointerUp(window);
    expect(phase()).toBe("leaving");
  });

  it("stays static for reduced motion and responds to preference changes", () => {
    reduced = true;
    render(<Harness />);
    move(350, 700);
    expect(phase()).toBe("static");
    reduced = false;
    act(() => preferenceChanged?.());
    expect(phase()).toBe("assembling");
    reduced = true;
    act(() => preferenceChanged?.());
    expect(phase()).toBe("static");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("cleans up observers and pending completion on unmount", () => {
    const { unmount } = render(<Harness />);
    move(350, 700);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
    expect(observers.every(({ disconnect }) => disconnect.mock.calls.length >= 1)).toBe(true);
  });

  it("keeps its visible fallback without observer support", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<Harness />);
    expect(phase()).toBe("static");
  });
});
