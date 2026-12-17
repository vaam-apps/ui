// @vitest-environment jsdom
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import * as icons from "./icons";

const all = Object.entries(icons).filter(([, v]) => typeof v === "function") as [
  string,
  (p: Record<string, unknown>) => ReactElement,
][];

function svgOf(el: ReactElement): SVGElement {
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(el);
  return host.querySelector("svg") as SVGElement;
}

describe("Feather icons", () => {
  it("exports the fourteen icons the library uses", () => {
    expect(all.map(([n]) => n).sort()).toEqual(
      [
        "ArrowLeftIcon",
        "CalendarIcon",
        "CheckIcon",
        "ChevronDownIcon",
        "ChevronLeftIcon",
        "ChevronRightIcon",
        "CopyIcon",
        "EyeIcon",
        "EyeOffIcon",
        "InfoIcon",
        "MinusIcon",
        "MoreVerticalIcon",
        "SearchIcon",
        "XIcon",
      ].sort(),
    );
  });

  it.each(all)("%s keeps Feather's grid and stroke", (_name, Icon) => {
    const svg = svgOf(<Icon />);
    expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(svg?.getAttribute("fill")).toBe("none");
    expect(svg?.getAttribute("stroke")).toBe("currentColor");
    expect(svg?.getAttribute("stroke-width")).toBe("2");
    expect(svg?.getAttribute("stroke-linecap")).toBe("round");
    expect(svg?.getAttribute("stroke-linejoin")).toBe("round");
    expect(svg?.getAttribute("width")).toBe("24");
  });

  it("is decorative without a label", () => {
    const svg = svgOf(<icons.XIcon />);
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("role")).toBeNull();
  });

  it("is named, and not hidden, with a label", () => {
    const svg = svgOf(<icons.XIcon aria-label="Close" />);
    expect(svg?.getAttribute("aria-label")).toBe("Close");
    expect(svg?.getAttribute("role")).toBe("img");
    expect(svg?.getAttribute("aria-hidden")).toBeNull();
  });

  it("takes size, strokeWidth and className", () => {
    const svg = svgOf(<icons.CheckIcon size={14} strokeWidth={2.5} className="x" />);
    expect(svg?.getAttribute("width")).toBe("14");
    expect(svg?.getAttribute("height")).toBe("14");
    expect(svg?.getAttribute("stroke-width")).toBe("2.5");
    expect(svg?.getAttribute("class")).toBe("x");
  });

  it("lets an explicit aria-hidden win", () => {
    const svg = svgOf(<icons.XIcon aria-hidden="true" />);
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
  });
});
