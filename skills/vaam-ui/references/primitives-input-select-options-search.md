# Select options and search

## Options

- **`SelectItem`**: a `value` and label children. Labels clamp to two lines. Any
  string is a valid `value`, `""` included (an "Any country" row), and picking it
  shows its label. Without a `<SelectItem value="">`, `value=""` on `Select` still
  means "nothing picked" and shows the placeholder.
  `textValue` is what search matches. Pass it when children aren't plain text, or
  to be findable by an unshown word. It *replaces* the children's text, so include
  the label: `textValue="Cameroon CM"` lets "CM" find Cameroon, while
  `textValue="CM"` would stop "Cameroon" finding it.
- **`SelectGroup`**: semantic grouping only, a `contents` fieldset with no look.

## Search: a searchable select

**`SelectSearch`** is an M3 search field in the popup header. Write it first among
the container's children; it is lifted into the header but must be a direct part,
not inside your own wrapper. It makes the select a WAI-ARIA combobox: focus stays
in the field, arrows move through options, Enter picks, Escape closes. Enter with
nothing to pick does nothing. Tab leaves and closes *without* picking. Matching
ignores case and accents ("cote" finds "Côte d'Ivoire").

More: `references/primitives-input-select-options-search-2.md`.
