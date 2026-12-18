# Accessibility guards

- **`src/lib/a11y.test.tsx`** mounts each component with `createRoot`
  inside `act` and runs axe. It must be a *client* render: Headless UI
  wires `aria-labelledby` in an effect, so `renderToStaticMarkup` reports
  violations a browser shows are false. Two self-checks prove axe is
  live. `color-contrast` is disabled on purpose (jsdom has no CSS). It
  cannot see contrast, focus-ring visibility, clipping or hit-target
  size. Three bugs this cycle were in that set. It is a floor, not a
  substitute for looking.
- **`form-field.render.test.tsx`** pins what each control emits when
  `FormField` wires it to hint and error. `tsc` cannot check it
  (`cloneElement` type-checks whatever you claim) and axe cannot (an
  unassociated `<p>` is valid HTML). One row pins a *limitation*: Headless
  UI's `ListboxButton` owns `aria-describedby`, so a hint cannot reach a
  `Select`. If an upgrade changes that, the test says so.
- **`side-nav.portal.test.tsx`** pins that the floating rail portals to
  `document.body` even inside a transformed ancestor, and that exactly
  one `nav[aria-label="Primary"]` exists. The axe gate audits the
  component's own host node, and the portal escapes it.
