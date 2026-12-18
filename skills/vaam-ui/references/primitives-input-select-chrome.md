# Select chrome and behaviour

Public parts with defaults, so you rarely write them.

- **`SelectClose`** closes the popup. The full-screen search view leads with one (a
  back arrow named "Back") unless you write your own as a direct part of the
  container; one in your own wrapper doesn't replace it. Add one elsewhere with any
  children (`<SelectClose>Done</SelectClose>`); children become its name and
  `aria-label` is ignored. Where it lands decides what it is:
  - a direct part of a searchable container: lifted into the header beside the
    field, a real button named by its children or, with none, `aria-label` (default
    "Back");
  - anywhere inside the list (any one in a plain select, or one in your own wrapper
    in a searchable one): a pointer-only affordance, `aria-hidden` and out of the
    tab order, since a listbox may expose only options. Keyboard users have Escape.
- **`SelectModalHandle`**: the sheet's M3 drag handle. Every sheet renders one at
  the top unless you place your own. A dropdown or search view has none.

More: `references/primitives-input-select-chrome-2.md`.
