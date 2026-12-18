import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

/**
 * The Storybook chrome in the Datasheet look of the README cards: a
 * near-black page, hairline rules, IBM Plex Mono labels and one vermilion
 * accent. This themes the manager (sidebar, toolbar, panels) only. The
 * stories themselves keep rendering in the library's own tokens.
 */
const theme = create({
  base: "dark",
  brandTitle: "@vaam-apps/ui",
  brandUrl: "https://github.com/vaam-apps/ui",
  brandTarget: "_blank",
  colorPrimary: "#ff5a1f",
  colorSecondary: "#ff5a1f",
  appBg: "#0b0c0e",
  appContentBg: "#101215",
  appPreviewBg: "#0b0c0e",
  appBorderColor: "#2c3037",
  appBorderRadius: 12,
  barBg: "#0b0c0e",
  barTextColor: "#8f959f",
  barSelectedColor: "#ff7a47",
  barHoverColor: "#ecedef",
  textColor: "#ecedef",
  textInverseColor: "#0b0c0e",
  textMutedColor: "#8f959f",
  inputBg: "#101215",
  inputBorder: "#444a53",
  inputTextColor: "#ecedef",
  inputBorderRadius: 8,
  fontBase: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  fontCode: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
});

addons.setConfig({ theme });
