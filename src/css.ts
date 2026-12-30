import { getPaletteVariant, type PaletteColors, type ThemeId } from "./palettes.ts";

/**
 * Generates the CSS custom property declarations for a single palette.
 *
 * Architectural contract:
 * - Color tokens ONLY (`--semantic-color-*`).
 * - Zero border-radius, font, spacing, padding, layout, `:has()`, or `!important` rules.
 * - Uses `color-mix(in srgb, ...)` for translucent tints, borders, and hover states so
 *   surfaces harmonize automatically with `svx.look` and `anw.look-tweaks`.
 */
function buildTokenDeclarations(
	colors: PaletteColors,
	scheme: "light" | "dark",
	accentPrimaryButtons: boolean,
): string {
	const isDark = scheme === "dark";
	const secondaryMix = isDark ? "16%" : "10%";
	const secondaryHoverMix = isDark ? "22%" : "14%";
	const secondaryActiveMix = isDark ? "28%" : "18%";
	const edgeOpacity = isDark ? "12%" : "10%";
	const haloOpacity = isDark ? "45%" : "35%";

	const lines: string[] = [
		// Core backgrounds & surfaces
		`--semantic-color-background-canvas: ${colors.canvas};`,
		`--semantic-color-background-surface: ${colors.surface};`,
		`--semantic-color-background-activity: color-mix(in srgb, ${colors.textPrimary} 4%, transparent);`,
		`--semantic-color-background-skeleton: ${colors.surfaceElevated};`,

		// Secondary / neutral fills
		`--semantic-color-background-fill-secondary: ${colors.surfaceElevated};`,
		`--semantic-color-background-fill-secondary-hover: color-mix(in srgb, ${colors.textPrimary} 6%, ${colors.surfaceElevated});`,
		`--semantic-color-background-fill-secondary-active: color-mix(in srgb, ${colors.textPrimary} 11%, ${colors.surfaceElevated});`,

		// Inverse fills
		`--semantic-color-background-fill-inverse: ${colors.textPrimary};`,
		`--semantic-color-background-fill-inverse-hover: color-mix(in srgb, ${colors.textPrimary} 88%, ${colors.canvas});`,
		`--semantic-color-background-fill-inverse-active: color-mix(in srgb, ${colors.textPrimary} 78%, ${colors.canvas});`,
		`--semantic-color-text-on-inverse-fill: ${colors.canvas};`,
		`--semantic-color-icon-on-inverse-fill: ${colors.canvas};`,

		// Neutral ghost fills
		`--semantic-color-background-fill-ghost-neutral-hover: color-mix(in srgb, ${colors.textPrimary} 8%, transparent);`,
		`--semantic-color-background-fill-ghost-neutral-active: color-mix(in srgb, ${colors.textPrimary} 14%, transparent);`,

		// Accent / selected controls & switches
		`--semantic-color-background-fill-selected: ${colors.accent};`,
		`--semantic-color-background-fill-selected-hover: ${colors.accentHover};`,
		`--semantic-color-background-fill-selected-active: ${colors.accentActive};`,
		`--semantic-color-icon-on-selected-fill: ${colors.onAccent};`,
		`--semantic-color-background-switch: ${colors.textTertiary};`,
		`--semantic-color-background-switch-knob: ${isDark ? colors.canvas : "#FFFFFF"};`,
		`--semantic-color-background-switch-selected: ${colors.accent};`,

		// Accent ghost fills
		`--semantic-color-background-fill-ghost-hover: color-mix(in srgb, ${colors.accent} 10%, transparent);`,
		`--semantic-color-background-fill-ghost-active: color-mix(in srgb, ${colors.accent} 16%, transparent);`,
		`--semantic-color-background-fill-ghost-information-hover: color-mix(in srgb, ${colors.info} 10%, transparent);`,
		`--semantic-color-background-fill-ghost-information-active: color-mix(in srgb, ${colors.info} 16%, transparent);`,
		`--semantic-color-background-fill-ghost-positive-hover: color-mix(in srgb, ${colors.positive} 10%, transparent);`,
		`--semantic-color-background-fill-ghost-positive-active: color-mix(in srgb, ${colors.positive} 16%, transparent);`,
		`--semantic-color-background-fill-ghost-negative-hover: color-mix(in srgb, ${colors.negative} 10%, transparent);`,
		`--semantic-color-background-fill-ghost-negative-active: color-mix(in srgb, ${colors.negative} 16%, transparent);`,
		`--semantic-color-background-fill-ghost-warning-hover: color-mix(in srgb, ${colors.warning} 10%, transparent);`,
		`--semantic-color-background-fill-ghost-warning-active: color-mix(in srgb, ${colors.warning} 16%, transparent);`,

		// Primary semantic status fills
		`--semantic-color-background-fill-primary-information: ${colors.accent};`,
		`--semantic-color-background-fill-primary-information-hover: ${colors.accentHover};`,
		`--semantic-color-background-fill-primary-information-active: ${colors.accentActive};`,
		`--semantic-color-background-fill-primary-positive: ${colors.positive};`,
		`--semantic-color-background-fill-primary-positive-hover: color-mix(in srgb, ${colors.positive} 88%, ${colors.textPrimary});`,
		`--semantic-color-background-fill-primary-positive-active: color-mix(in srgb, ${colors.positive} 78%, ${colors.textPrimary});`,
		`--semantic-color-background-fill-primary-negative: ${colors.negative};`,
		`--semantic-color-background-fill-primary-negative-hover: color-mix(in srgb, ${colors.negative} 88%, ${colors.textPrimary});`,
		`--semantic-color-background-fill-primary-negative-active: color-mix(in srgb, ${colors.negative} 78%, ${colors.textPrimary});`,
		`--semantic-color-background-fill-primary-warning: ${colors.warning};`,
		`--semantic-color-background-fill-primary-warning-hover: color-mix(in srgb, ${colors.warning} 88%, ${colors.textPrimary});`,
		`--semantic-color-background-fill-primary-warning-active: color-mix(in srgb, ${colors.warning} 78%, ${colors.textPrimary});`,

		// Secondary semantic status fills
		`--semantic-color-background-fill-secondary-information: color-mix(in srgb, ${colors.info} ${secondaryMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-information-hover: color-mix(in srgb, ${colors.info} ${secondaryHoverMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-information-active: color-mix(in srgb, ${colors.info} ${secondaryActiveMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-positive: color-mix(in srgb, ${colors.positive} ${secondaryMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-positive-hover: color-mix(in srgb, ${colors.positive} ${secondaryHoverMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-positive-active: color-mix(in srgb, ${colors.positive} ${secondaryActiveMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-negative: color-mix(in srgb, ${colors.negative} ${secondaryMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-negative-hover: color-mix(in srgb, ${colors.negative} ${secondaryHoverMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-negative-active: color-mix(in srgb, ${colors.negative} ${secondaryActiveMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-warning: color-mix(in srgb, ${colors.warning} ${secondaryMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-warning-hover: color-mix(in srgb, ${colors.warning} ${secondaryHoverMix}, ${colors.canvas});`,
		`--semantic-color-background-fill-secondary-warning-active: color-mix(in srgb, ${colors.warning} ${secondaryActiveMix}, ${colors.canvas});`,

		// Borders & focus rings
		`--semantic-color-border-primary: ${colors.borderPrimary};`,
		`--semantic-color-border-secondary: ${colors.borderSecondary};`,
		`--semantic-color-border-edge: color-mix(in srgb, ${colors.textPrimary} ${edgeOpacity}, transparent);`,
		`--semantic-color-border-information: ${colors.info};`,
		`--semantic-color-border-positive: ${colors.positive};`,
		`--semantic-color-border-negative: ${colors.negative};`,
		`--semantic-color-border-warning: ${colors.warning};`,
		`--semantic-color-focus-ring: ${colors.accent};`,
		`--semantic-color-focus-ring-negative: ${colors.negative};`,
		`--semantic-color-focus-ring-positive: ${colors.positive};`,
		`--semantic-color-focus-ring-warning: ${colors.warning};`,
		`--semantic-color-focus-halo: color-mix(in srgb, ${colors.accent} ${haloOpacity}, transparent);`,
		`--semantic-color-focus-halo-negative: color-mix(in srgb, ${colors.negative} ${haloOpacity}, transparent);`,

		// Typography & icon colors
		`--semantic-color-text-primary: ${colors.textPrimary};`,
		`--semantic-color-text-secondary: ${colors.textSecondary};`,
		`--semantic-color-text-link: ${colors.accentText};`,
		`--semantic-color-text-information: ${colors.info};`,
		`--semantic-color-text-positive: ${colors.positive};`,
		`--semantic-color-text-negative: ${colors.negative};`,
		`--semantic-color-text-warning: ${colors.warning};`,
		`--semantic-color-text-on-secondary-fill: ${colors.textSecondary};`,
		`--semantic-color-text-on-secondary-fill-information: ${colors.info};`,
		`--semantic-color-text-on-secondary-fill-positive: ${colors.positive};`,
		`--semantic-color-text-on-secondary-fill-negative: ${colors.negative};`,
		`--semantic-color-text-on-secondary-fill-warning: ${colors.warning};`,
		`--semantic-color-icon-primary: ${colors.textPrimary};`,
		`--semantic-color-icon-secondary: ${colors.textSecondary};`,
		`--semantic-color-icon-link: ${colors.accentText};`,
		`--semantic-color-icon-information: ${colors.info};`,
		`--semantic-color-icon-positive: ${colors.positive};`,
		`--semantic-color-icon-negative: ${colors.negative};`,
		`--semantic-color-icon-warning: ${colors.warning};`,

		// Code syntax tokens (Elanor / Shiki / Highlights)
		`--semantic-color-text-code: ${colors.codeText};`,
		`--semantic-color-text-code-comment: ${colors.codeComment};`,
		`--semantic-color-text-code-punctuation: ${colors.codePunctuation};`,
		`--semantic-color-text-code-keyword: ${colors.codeKeyword};`,
		`--semantic-color-text-code-function: ${colors.codeFunction};`,
		`--semantic-color-text-code-string: ${colors.codeString};`,
		`--semantic-color-text-code-number: ${colors.codeNumber};`,
		`--semantic-color-text-code-type: ${colors.codeType};`,
		`--semantic-color-text-code-variable: ${colors.codeVariable};`,

		// Conversation sender & data-viz accents (also used by svx.look working/waiting marks)
		`--semantic-color-text-message-sender-1: ${colors.accentText};`,
		`--semantic-color-text-message-sender-2: ${colors.negative};`,
		`--semantic-color-text-message-sender-3: ${colors.positive};`,
		`--semantic-color-text-message-sender-4: ${colors.codeNumber};`,
		`--semantic-color-text-message-sender-5: ${colors.info};`,
		`--semantic-color-text-message-sender-6: ${colors.warning};`,
		`--semantic-color-background-fill-data-viz-100: ${colors.info};`,
		`--semantic-color-background-fill-data-viz-200: ${colors.accent};`,
		`--semantic-color-background-fill-data-viz-300: ${colors.positive};`,
		`--semantic-color-background-fill-data-viz-400: ${colors.codeNumber};`,
		`--semantic-color-background-fill-data-viz-500: ${colors.codeFunction};`,
		`--semantic-color-background-fill-data-viz-600: ${colors.warning};`,
	];

	// Optional accent override on primary buttons & Send button.
	// When enabled, specificity (0,7,0) cleanly wins over svx.look (0,4,0) and anw.look-tweaks (0,5,0) without !important.
	// When disabled, these tokens are omitted so svx.look's monochrome primary fill applies untouched.
	if (accentPrimaryButtons) {
		lines.push(
			`--semantic-color-background-fill-primary: ${colors.accent};`,
			`--semantic-color-background-fill-primary-hover: ${colors.accentHover};`,
			`--semantic-color-background-fill-primary-active: ${colors.accentActive};`,
			`--semantic-color-text-on-primary-fill: ${colors.onAccent};`,
			`--semantic-color-icon-on-primary-fill: ${colors.onAccent};`,
		);
	}

	return lines.map((line) => `\t${line}`).join("\n");
}

function buildSchemeBlock(scheme: "light" | "dark", declarations: string): string {
	// Six `:root` selectors + attribute selector = specificity (0, 7, 0), beating `svx.look` (0, 4, 0)
	// and `anw.look-tweaks` (0, 5, 0) cleanly without `!important`.
	const explicitSelector = `:root:root:root:root:root:root[data-color-scheme="${scheme}"]`;
	const systemSelector = `:root:root:root:root:root:root:not([data-color-scheme])`;
	return [
		`${explicitSelector} {\n${declarations}\n}`,
		`@media (prefers-color-scheme: ${scheme}) {\n\t${systemSelector} {\n${declarations.replace(/^/gm, "\t")}\n\t}\n}`,
	].join("\n\n");
}

export interface ThemeCssOptions {
	readonly lightTheme: ThemeId;
	readonly darkTheme: ThemeId;
	readonly accentPrimaryButtons: boolean;
}

/**
 * Generates the complete theme stylesheet for the chosen Light and Dark palettes.
 * Returns an empty string when both palettes are `"default"`.
 */
export function generateThemeCss(options: ThemeCssOptions): string {
	const blocks: string[] = [];

	const lightPalette = getPaletteVariant(options.lightTheme, "light");
	if (lightPalette.colors !== null) {
		const decls = buildTokenDeclarations(lightPalette.colors, "light", options.accentPrimaryButtons);
		blocks.push(buildSchemeBlock("light", decls));
	}

	const darkPalette = getPaletteVariant(options.darkTheme, "dark");
	if (darkPalette.colors !== null) {
		const decls = buildTokenDeclarations(darkPalette.colors, "dark", options.accentPrimaryButtons);
		blocks.push(buildSchemeBlock("dark", decls));
	}

	return blocks.join("\n\n");
}
