# Select and its parts

Continues `references/primitives-input.md`.

Parts: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectDropdown`,
`SelectModal`, `SelectItem`, `SelectGroup`, `SelectSearch`, `SelectEmpty`,
`SelectClose`, `SelectModalHandle`.

- `references/primitives-input-select-containers.md`: dropdown, sheet, placement
- `references/primitives-input-select-options-search.md`: items, search
- `references/primitives-input-select-chrome.md`: close, handle, behaviour, limits

A picker for a vocabulary too long to show at once. For a handful of options use
`RadioGroup` or `ChipSelect`: a select costs one click to discover the choices and
another to pick.

It is a **compound component**: `Select` owns the value and everything visible is
a part you nest inside. You say *what*; the library decides *how* (engine,
presentation per width). Adding `<SelectSearch />` is the whole switch to a
searchable picker.

More: `references/primitives-input-select-and-its-2.md`, `references/primitives-input-select-and-its-3.md`.
