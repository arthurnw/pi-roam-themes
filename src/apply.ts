import { generateThemeCss, type ThemeCssOptions } from "./css.ts";
import { isThemeId, type ThemeId } from "./palettes.ts";

const STYLE_ATTR = "data-anw-themes";
const STORAGE_KEY = "anw.themes:remembered";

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

/**
 * Applies or updates the single `<style data-anw-themes>` element in `document.head`.
 * Removes the element completely when both Light and Dark palettes are `"default"`.
 */
export function applyThemeStyles(options: ThemeCssOptions): void {
	if (typeof document === "undefined") return;
	const css = generateThemeCss(options);
	const existing = document.head.querySelector<HTMLStyleElement>(`style[${STYLE_ATTR}]`);
	if (!css) {
		existing?.remove();
		return;
	}
	const el = existing ?? document.createElement("style");
	if (existing === null) {
		el.setAttribute(STYLE_ATTR, "");
		document.head.append(el);
	}
	if (el.textContent !== css) {
		el.textContent = css;
	}
}

/** Removes the theme `<style>` element cleanly on plugin unload / unmount. */
export function removeThemeStyles(): void {
	if (typeof document === "undefined") return;
	document.head.querySelector(`style[${STYLE_ATTR}]`)?.remove();
}
