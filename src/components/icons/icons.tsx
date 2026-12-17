import type { ReactNode, SVGProps } from "react";

/**
 * The library's icons: Feather, and only Feather (https://feathericons.com).
 *
 * The geometry of the fourteen icons the components use is copied here once
 * rather than taken from the `feather-icons` package. That package ships all
 * 287 icons as strings and a runtime that builds markup from them; this
 * library needs fourteen as React elements, so a dependency would add a
 * runtime package and an HTML-string step for no gain. `icon-sources.test.ts`
 * keeps any other icon set, and any other inline icon `<svg>`, out of the
 * source.
 *
 * Feather grid: 24 x 24, a 2 px stroke, round caps and joins. `size` scales
 * the whole drawing, the stroke with it, as it does in the Feather package.
 *
 * Feather is MIT licensed:
 *
 *   Copyright (c) 2013-2023 Cole Bemis
 *
 *   Permission is hereby granted, free of charge, to any person obtaining a
 *   copy of this software and associated documentation files (the
 *   "Software"), to deal in the Software without restriction, including
 *   without limitation the rights to use, copy, modify, merge, publish,
 *   distribute, sublicense, and/or sell copies of the Software, and to permit
 *   persons to whom the Software is furnished to do so, subject to the
 *   following conditions: The above copyright notice and this permission
 *   notice shall be included in all copies or substantial portions of the
 *   Software.
 *
 *   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
 *   OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 *   MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
 *   NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 *   DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
 *   OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
 *   USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

export interface IconProps
  extends Omit<SVGProps<SVGSVGElement>, "children" | "width" | "height" | "ref"> {
  /** Width and height in px. Default 24, Feather's grid. */
  size?: number | string;
  /** Stroke width on the 24-unit grid. Default 2, Feather's. */
  strokeWidth?: number | string;
}

function make(name: string, body: ReactNode) {
  function Icon({
    size = 24,
    strokeWidth = 2,
    className,
    "aria-label": ariaLabel,
    "aria-hidden": ariaHidden,
    ...rest
  }: IconProps) {
    // Decorative unless named: a label makes it an image, no label hides it.
    const named = ariaLabel !== undefined;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-label={ariaLabel}
        aria-hidden={ariaHidden ?? (named ? undefined : true)}
        role={named ? "img" : undefined}
        {...rest}
      >
        {body}
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}

export const ArrowLeftIcon = make(
  "ArrowLeftIcon",
  <>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </>,
);

export const CalendarIcon = make(
  "CalendarIcon",
  <>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </>,
);

export const CheckIcon = make("CheckIcon", <polyline points="20 6 9 17 4 12" />);

export const ChevronDownIcon = make("ChevronDownIcon", <polyline points="6 9 12 15 18 9" />);

export const ChevronLeftIcon = make("ChevronLeftIcon", <polyline points="15 18 9 12 15 6" />);

export const ChevronRightIcon = make("ChevronRightIcon", <polyline points="9 18 15 12 9 6" />);

export const CopyIcon = make(
  "CopyIcon",
  <>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </>,
);

export const EyeIcon = make(
  "EyeIcon",
  <>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </>,
);

export const EyeOffIcon = make(
  "EyeOffIcon",
  <>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </>,
);

export const InfoIcon = make(
  "InfoIcon",
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </>,
);

export const MinusIcon = make("MinusIcon", <line x1="5" y1="12" x2="19" y2="12" />);

export const MoreVerticalIcon = make(
  "MoreVerticalIcon",
  <>
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="19" r="1" />
  </>,
);

export const SearchIcon = make(
  "SearchIcon",
  <>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </>,
);

export const XIcon = make(
  "XIcon",
  <>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </>,
);
