import { bool, oneOf } from "@earendil-works/pi-roam/v1";
import { themesPlugin } from "./plugin.ts";
import { THEME_IDS, type ThemeId } from "./src/palettes.ts";

/** Personal preference for the Light appearance palette. */
export const LightTheme = themesPlugin.preference<ThemeId>("light-theme", {
	version: 1,
	schema: oneOf(...THEME_IDS),
	default: "default",
});

/** Personal preference for the Dark appearance palette. */
export const DarkTheme = themesPlugin.preference<ThemeId>("dark-theme", {
	version: 1,
	schema: oneOf(...THEME_IDS),
	default: "default",
});

/** Whether primary buttons (and the Send button) use the active theme's accent color instead of monochrome. */
export const AccentPrimaryButtons = themesPlugin.preference<boolean>("accent-primary-buttons", {
	version: 1,
	schema: bool(),
	default: true,
});
