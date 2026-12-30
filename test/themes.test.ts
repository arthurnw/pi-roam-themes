import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyThemeStyles, removeThemeStyles } from "../src/apply.ts";
import { generateThemeCss } from "../src/css.ts";
import {
	getPaletteVariant,
	getThemeFamily,
	isThemeId,
	type PaletteColors,
	THEME_FAMILIES,
	THEME_IDS,
} from "../src/palettes.ts";

const HEX_RE = /^#[0-9A-Fa-f]{6}$/;

function parseHex(hex: string): readonly [number, number, number] {
	assert.match(hex, HEX_RE, `Expected 6-digit hex color, got ${hex}`);
	const r = Number.parseInt(hex.slice(1, 3), 16) / 255;
	const g = Number.parseInt(hex.slice(3, 5), 16) / 255;
	const b = Number.parseInt(hex.slice(5, 7), 16) / 255;
	return [r, g, b];
}

function relativeLuminance(hex: string): number {
	const [r, g, b] = parseHex(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg: string, bg: string): number {
	const l1 = relativeLuminance(fg);
	const l2 = relativeLuminance(bg);
	const lighter = Math.max(l1, l2);
	const darker = Math.min(l1, l2);
	return (lighter + 0.05) / (darker + 0.05);
}

describe("palettes", () => {
	it("includes Default plus all 8 required theme families with Light and Dark variants", () => {
		assert.deepEqual(THEME_IDS, [
			"default",
			"flexoki",
			"catppuccin",
			"rose-pine",
			"tokyo-night",
			"gruvbox",
			"nord",
			"monokai",
			"maui",
		]);
		assert.equal(THEME_FAMILIES.length, 9);

		for (const id of THEME_IDS) {
			assert.equal(isThemeId(id), true);
			const family = getThemeFamily(id);
			assert.equal(family.id, id);
			assert.equal(family.light.scheme, "light");
			assert.equal(family.dark.scheme, "dark");
			assert.ok(family.light.variantName.length > 0);
			assert.ok(family.dark.variantName.length > 0);
			for (const preview of [family.light.preview, family.dark.preview]) {
				assert.match(preview.canvas, HEX_RE);
				assert.match(preview.surface, HEX_RE);
				assert.match(preview.text, HEX_RE);
				assert.match(preview.accent, HEX_RE);
			}
		}

		assert.equal(isThemeId("unknown"), false);
		assert.equal(isThemeId(null), false);
	});

	it("defines valid hex colors for every token in every non-default palette", () => {
		const requiredKeys: readonly (keyof PaletteColors)[] = [
			"canvas",
			"surface",
			"surfaceElevated",
			"borderPrimary",
			"borderSecondary",
			"textPrimary",
			"textSecondary",
			"textTertiary",
			"accent",
			"accentHover",
			"accentActive",
			"accentText",
			"onAccent",
			"positive",
			"negative",
			"warning",
			"info",
			"codeText",
			"codeComment",
			"codePunctuation",
			"codeKeyword",
			"codeFunction",
			"codeString",
			"codeNumber",
			"codeType",
			"codeVariable",
		];

		assert.equal(getPaletteVariant("default", "light").colors, null);
		assert.equal(getPaletteVariant("default", "dark").colors, null);

		for (const family of THEME_FAMILIES) {
			if (family.id === "default") continue;
			for (const variant of [family.light, family.dark]) {
				assert.ok(variant.colors !== null, `${family.id} ${variant.scheme} must define colors`);
				for (const key of requiredKeys) {
					assert.match(
						variant.colors[key],
						HEX_RE,
						`${family.id} ${variant.scheme}.${key} must be a 6-digit hex color`,
					);
				}
			}
		}
	});

	it("meets WCAG contrast thresholds across every Light and Dark palette", () => {
		for (const family of THEME_FAMILIES) {
			if (family.id === "default") continue;
			for (const variant of [family.light, family.dark]) {
				const c = variant.colors;
				assert.ok(c !== null);
				const label = `${family.id} (${variant.variantName})`;

				// Light palettes must have light canvases; dark palettes must have dark canvases.
				const canvasLum = relativeLuminance(c.canvas);
				if (variant.scheme === "light") {
					assert.ok(canvasLum > 0.6, `${label}: light canvas should be bright (lum=${canvasLum.toFixed(2)})`);
				} else {
					assert.ok(canvasLum < 0.12, `${label}: dark canvas should be dark (lum=${canvasLum.toFixed(2)})`);
				}

				const assertContrast = (name: string, fg: string, bg: string, min: number) => {
					const ratio = contrastRatio(fg, bg);
					assert.ok(ratio >= min, `${label}: ${name} (${fg} on ${bg}) contrast ${ratio.toFixed(2)}:1 < ${min}:1`);
				};

				// Core readability (>= 4.5:1 AA normal text)
				assertContrast("textPrimary on canvas", c.textPrimary, c.canvas, 4.5);
				assertContrast("textPrimary on surface", c.textPrimary, c.surface, 4.5);
				assertContrast("textSecondary on canvas", c.textSecondary, c.canvas, 4.5);
				assertContrast("textSecondary on surface", c.textSecondary, c.surface, 4.5);
				assertContrast("onAccent on accent", c.onAccent, c.accent, 4.5);
				assertContrast("accentText on canvas", c.accentText, c.canvas, 4.5);
				assertContrast("positive on canvas", c.positive, c.canvas, 4.5);
				assertContrast("negative on canvas", c.negative, c.canvas, 4.5);
				assertContrast("warning on canvas", c.warning, c.canvas, 4.5);
				assertContrast("info on canvas", c.info, c.canvas, 4.5);
				assertContrast("codeText on canvas", c.codeText, c.canvas, 4.5);

				// Code syntax accents (>= 3.0:1)
				assertContrast("codeComment on canvas", c.codeComment, c.canvas, 3.0);
				assertContrast("codePunctuation on canvas", c.codePunctuation, c.canvas, 3.0);
				assertContrast("codeKeyword on canvas", c.codeKeyword, c.canvas, 3.0);
				assertContrast("codeFunction on canvas", c.codeFunction, c.canvas, 3.0);
				assertContrast("codeString on canvas", c.codeString, c.canvas, 3.0);
				assertContrast("codeNumber on canvas", c.codeNumber, c.canvas, 3.0);
				assertContrast("codeType on canvas", c.codeType, c.canvas, 3.0);
				assertContrast("codeVariable on canvas", c.codeVariable, c.canvas, 3.0);
			}
		}
	});
});

describe("generateThemeCss", () => {
	it("returns an empty string when both Light and Dark are Default", () => {
		assert.equal(generateThemeCss({ lightTheme: "default", darkTheme: "default", accentPrimaryButtons: true }), "");
		assert.equal(generateThemeCss({ lightTheme: "default", darkTheme: "default", accentPrimaryButtons: false }), "");
	});

	it("scopes Light-only and Dark-only palettes independently without bleeding into the other scheme", () => {
		const lightOnly = generateThemeCss({
			lightTheme: "catppuccin",
			darkTheme: "default",
			accentPrimaryButtons: true,
		});
		assert.match(lightOnly, /:root:root:root:root:root:root\[data-color-scheme="light"\]/);
		assert.match(lightOnly, /@media \(prefers-color-scheme: light\)/);
		assert.doesNotMatch(lightOnly, /data-color-scheme="dark"/);
		assert.doesNotMatch(lightOnly, /prefers-color-scheme: dark/);

		const darkOnly = generateThemeCss({
			lightTheme: "default",
			darkTheme: "maui",
			accentPrimaryButtons: true,
		});
		assert.match(darkOnly, /:root:root:root:root:root:root\[data-color-scheme="dark"\]/);
		assert.match(darkOnly, /@media \(prefers-color-scheme: dark\)/);
		assert.doesNotMatch(darkOnly, /data-color-scheme="light"/);
		assert.doesNotMatch(darkOnly, /prefers-color-scheme: light/);
	});

	it("toggles primary button accent overrides cleanly", () => {
		const withAccent = generateThemeCss({
			lightTheme: "maui",
			darkTheme: "maui",
			accentPrimaryButtons: true,
		});
		assert.match(withAccent, /--semantic-color-background-fill-primary:/);
		assert.match(withAccent, /--semantic-color-background-fill-primary-hover:/);
		assert.match(withAccent, /--semantic-color-background-fill-primary-active:/);
		assert.match(withAccent, /--semantic-color-text-on-primary-fill:/);
		assert.match(withAccent, /--semantic-color-icon-on-primary-fill:/);

		const withoutAccent = generateThemeCss({
			lightTheme: "maui",
			darkTheme: "maui",
			accentPrimaryButtons: false,
		});
		assert.doesNotMatch(withoutAccent, /--semantic-color-background-fill-primary:/);
		assert.doesNotMatch(withoutAccent, /--semantic-color-background-fill-primary-hover:/);
		assert.doesNotMatch(withoutAccent, /--semantic-color-background-fill-primary-active:/);
		assert.doesNotMatch(withoutAccent, /--semantic-color-text-on-primary-fill:/);
		assert.doesNotMatch(withoutAccent, /--semantic-color-icon-on-primary-fill:/);
	});

	it("strictly emits only --semantic-color-* tokens with zero layout, font, radius, :has(), or !important rules", () => {
		for (const id of THEME_IDS) {
			if (id === "default") continue;
			const css = generateThemeCss({ lightTheme: id, darkTheme: id, accentPrimaryButtons: true });

			assert.doesNotMatch(css, /:has\(/, `${id}: must not use :has()`);
			assert.doesNotMatch(css, /!important/i, `${id}: must not use !important`);
			assert.doesNotMatch(css, /border-radius/i, `${id}: must not touch border-radius`);
			assert.doesNotMatch(css, /font-family|font-size|font-weight/i, `${id}: must not touch fonts`);
			assert.doesNotMatch(css, /\b(padding|margin|gap|width|height|display|position)\s*:/i, `${id}: no layout`);

			// Every declaration inside the generated CSS must be a --semantic-color-* custom property.
			const declarations = css
				.split("\n")
				.map((line) => line.trim())
				.filter((line) => line.endsWith(";"));
			assert.ok(declarations.length > 50, `${id}: should emit semantic color tokens`);
			for (const decl of declarations) {
				assert.ok(decl.startsWith("--semantic-color-"), `${id}: unexpected non-color declaration: ${decl}`);
			}
		}
	});
});

describe("applyThemeStyles (CSP-safe adoptedStyleSheets)", () => {
	it("applies, updates in-place, clears on default, and cleans up via adoptedStyleSheets without inline <style>", () => {
		class FakeCSSStyleSheet {
			cssText = "";
			replaceSync(text: string): void {
				this.cssText = text;
			}
		}

		const unrelatedSheet = new FakeCSSStyleSheet();
		unrelatedSheet.replaceSync(":root { --unrelated: 1; }");
		let createdStyleElements = 0;

		const fakeDocument = {
			adoptedStyleSheets: [unrelatedSheet] as FakeCSSStyleSheet[],
			createElement(tag: string) {
				if (tag.toLowerCase() === "style") createdStyleElements += 1;
				return {};
			},
		};

		const origDocument = globalThis.document;
		const origCSSStyleSheet = globalThis.CSSStyleSheet;
		Object.defineProperty(globalThis, "document", { value: fakeDocument, configurable: true });
		Object.defineProperty(globalThis, "CSSStyleSheet", { value: FakeCSSStyleSheet, configurable: true });

		try {
			// Applying a theme adds one constructable sheet alongside existing adopted sheets.
			applyThemeStyles({ lightTheme: "tokyo-night", darkTheme: "tokyo-night", accentPrimaryButtons: true });
			assert.equal(createdStyleElements, 0, "must never create CSP-blocked inline <style> elements");
			assert.equal(fakeDocument.adoptedStyleSheets.length, 2);
			const themeSheet = fakeDocument.adoptedStyleSheets[1];
			assert.match(themeSheet.cssText, /--semantic-color-background-canvas: #1A1B26;/);

			// Switching themes updates the same adopted sheet in-place (no duplicate sheets).
			applyThemeStyles({ lightTheme: "maui", darkTheme: "maui", accentPrimaryButtons: false });
			assert.equal(fakeDocument.adoptedStyleSheets.length, 2);
			assert.equal(fakeDocument.adoptedStyleSheets[1], themeSheet);
			assert.match(themeSheet.cssText, /--semantic-color-background-canvas: #111111;/);
			assert.doesNotMatch(themeSheet.cssText, /--semantic-color-background-fill-primary:/);

			// Switching both palettes to default removes our sheet while keeping unrelated sheets.
			applyThemeStyles({ lightTheme: "default", darkTheme: "default", accentPrimaryButtons: true });
			assert.equal(fakeDocument.adoptedStyleSheets.length, 1);
			assert.equal(fakeDocument.adoptedStyleSheets[0], unrelatedSheet);

			// Re-apply then verify removeThemeStyles() cleans up cleanly on unmount.
			applyThemeStyles({ lightTheme: "flexoki", darkTheme: "nord", accentPrimaryButtons: true });
			assert.equal(fakeDocument.adoptedStyleSheets.length, 2);
			removeThemeStyles();
			assert.equal(fakeDocument.adoptedStyleSheets.length, 1);
			assert.equal(fakeDocument.adoptedStyleSheets[0], unrelatedSheet);
		} finally {
			Object.defineProperty(globalThis, "document", { value: origDocument, configurable: true });
			Object.defineProperty(globalThis, "CSSStyleSheet", { value: origCSSStyleSheet, configurable: true });
		}
	});
});
