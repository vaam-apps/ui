# Theming: `useTheme`, `ThemeSwitcher`, `setThemePreference`

Continues `references/primitives-layout.md`. Five exports, one store: `ThemeSwitcher`,
`useTheme`, `setThemePreference`, `THEME_STORAGE_KEY`, `themeInitScript`.

The preference is `"system" | "light" | "dark"`: three states on purpose. `dark` carries
`prefersdark`, so the package already follows the OS, and a two-way toggle has to start
somewhere, a decision the operator never made. "System" stops being expressible the moment
one is wired up.

More: `references/primitives-layout-theming-2.md`, `references/primitives-layout-theming-3.md`.
