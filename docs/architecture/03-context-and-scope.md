# 3. Context and scope

```mermaid
flowchart LR
  dev["Application developer<br/>[Person]<br/>Builds an operator console"]
  agent["Coding agent<br/>[Bot]<br/>Integrates the library"]
  ui["@vaam-apps/ui<br/>[npm package: React]<br/>Components, tokens and the status system"]
  app["A consuming app<br/>[React app]<br/>Tailwind CSS v4 and daisyUI v5"]
  sb["Storybook<br/>[GitHub Pages]<br/>The component gallery"]
  dev -->|pnpm add| app
  agent -->|npx skills add vaam-apps/ui| app
  app -->|Imports components and the stylesheet| ui
  ui -->|Built and deployed from main| sb
```

| Neighbour        | What crosses the boundary                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| A consuming app  | The components from `src/index.ts`, and the stylesheet; peers `react` 18.3+ or 19, `tailwindcss` 4.1+, `daisyui` 5 |
| A consuming repo | `skills/vaam-ui/`, copied in by `npx skills add vaam-apps/ui`                                                      |
| npm              | The package, published by `release.yml` after release-please                                                       |
| GitHub Pages     | The Storybook, built and deployed by `pages.yml` from `main`                                                       |
