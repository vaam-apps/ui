# Theming: `useTheme`, `ThemeSwitcher`, `setThemePreference` (2)

- **`ThemeSwitcher`**: the packaged three-option radio group. Props: `aria-label` (default
  `"Theme"`), `className`, `persist` (default `true`).
- **`useTheme(options?)`**: the headless half, for a settings row, command-menu action or
  shortcut. Returns `preference` (what was asked; decides which control is checked),
  `resolvedTheme` (`"light" | "dark"`, `"system"` resolved against the OS; for "currently
  dark" copy) and `setPreference`.
- **`setThemePreference(next, options?)`**: the same setter outside React.
  `options.persist` (default `true`) gates only the storage write; the document re-themes
  either way. Pass `false` where a preference must not outlive the caller.
- **`THEME_STORAGE_KEY`**: `"vaam-ui:theme"`, exported so your settings UI can read or
  clear the same key. Every read and write is in `try`/`catch`: Safari private windows
  throw on `setItem` and some webviews block storage. Losing persistence for a session is
  acceptable; throwing out of a click handler is not.

Other tabs' changes arrive via the `storage` event (it fires on every *other* tab) and the
OS colour-scheme query.

Part 2 of `references/primitives-layout-theming.md`.
