import { generateThemeCss, type ThemeCssOptions } from "./css.ts";
import { isThemeId, type ThemeId } from "./palettes.ts";

const STORAGE_KEY = "anw.themes:remembered";
const SHEET_MARKER = "__anwThemesSheet" as const;

type TaggedStyleSheet = CSSStyleSheet & { [SHEET_MARKER]?: true };

export interface StoredThemeState {
	readonly lightTheme: ThemeId;
	readonly darkTheme: ThemeId;
	readonly accentPrimaryButtons: boolean;
}

const DEFAULT_STATE: StoredThemeState = {
	lightTheme: "default",
	darkTheme: "default",
	accentPrimaryButtons: true,
};

/** Reads the last-known theme state from localStorage so first paint avoids a flash before sync. */
export function readRememberedThemeState(): StoredThemeState {
	if (typeof window === "undefined") return DEFAULT_STATE;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return DEFAULT_STATE;
		const parsed: unknown = JSON.parse(raw);
		if (typeof parsed !== "object" || parsed === null) return DEFAULT_STATE;
		const record = parsed as Record<string, unknown>;
		return {
			lightTheme: isThemeId(record.lightTheme) ? record.lightTheme : "default",
			darkTheme: isThemeId(record.darkTheme) ? record.darkTheme : "default",
			accentPrimaryButtons: typeof record.accentPrimaryButtons === "boolean" ? record.accentPrimaryButtons : true,
		};
	} catch {
		return DEFAULT_STATE;
	}
}

export function rememberThemeState(state: StoredThemeState): void {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	} catch {
		// Ignore storage quota or private-browsing errors.
	}
}

function isTaggedSheet(sheet: CSSStyleSheet): sheet is TaggedStyleSheet {
	return (sheet as TaggedStyleSheet)[SHEET_MARKER] === true;
}

/**
 * Applies or updates the theme rules via a constructable `CSSStyleSheet` in `document.adoptedStyleSheets`.
 *
 * Pi Roam enforces `Content-Security-Policy: style-src 'self'`, which blocks inline `<style>` tags;
 * constructable stylesheets are allowed by CSP and update instantaneously via `replaceSync`.
 * Removes the adopted sheet completely when both Light and Dark palettes are `"default"`.
 */
export function applyThemeStyles(options: ThemeCssOptions): void {
	if (typeof document === "undefined" || typeof CSSStyleSheet === "undefined") return;
	const css = generateThemeCss(options);
	const adopted = document.adoptedStyleSheets ?? [];
	const existing = adopted.find(isTaggedSheet);

	if (!css) {
		if (existing !== undefined) {
			document.adoptedStyleSheets = adopted.filter((sheet) => !isTaggedSheet(sheet));
		}
		return;
	}

	if (existing !== undefined) {
		existing.replaceSync(css);
		return;
	}

	const sheet: TaggedStyleSheet = new CSSStyleSheet();
	sheet[SHEET_MARKER] = true;
	sheet.replaceSync(css);
	document.adoptedStyleSheets = [...adopted, sheet];
}

/** Removes our adopted stylesheet cleanly on plugin unload / unmount. */
export function removeThemeStyles(): void {
	if (typeof document === "undefined" || !Array.isArray(document.adoptedStyleSheets)) return;
	if (!document.adoptedStyleSheets.some(isTaggedSheet)) return;
	document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => !isTaggedSheet(sheet));
}
