import { MyPreferences, readPreferenceValue } from "@earendil-works/pi-roam/v1/preferences";
import { useHeld } from "@earendil-works/pi-roam/v1/web";
import { useLayoutEffect, useState } from "react";
import { AccentPrimaryButtons, DarkTheme, LightTheme } from "../preferences.ts";
import {
	applyThemeStyles,
	readRememberedThemeState,
	rememberThemeState,
	removeThemeStyles,
	type StoredThemeState,
} from "./apply.ts";

const CURRENT = ["current"] as const;

/**
 * Page-wide hold that subscribes to the person's synced theme preferences (`pi.preferences`)
 * and keeps the constructable stylesheet in `document.adoptedStyleSheets` in sync. Uses
 * localStorage as a fast-path cache until the live preference hold connects, and removes the
 * stylesheet cleanly on unmount. Never mutates `data-color-scheme` and needs zero MutationObservers.
 */
export function ThemesHold() {
	const lightHold = useHeld(MyPreferences, { key: LightTheme.name }, CURRENT);
	const darkHold = useHeld(MyPreferences, { key: DarkTheme.name }, CURRENT);
	const accentHold = useHeld(MyPreferences, { key: AccentPrimaryButtons.name }, CURRENT);

	const [known, setKnown] = useState<StoredThemeState>(readRememberedThemeState);

	const liveLight =
		lightHold.kind === "ready" ? readPreferenceValue(LightTheme, lightHold.held.data.current) : undefined;
	const liveDark = darkHold.kind === "ready" ? readPreferenceValue(DarkTheme, darkHold.held.data.current) : undefined;
	const liveAccent =
		accentHold.kind === "ready" ? readPreferenceValue(AccentPrimaryButtons, accentHold.held.data.current) : undefined;

	const lightTheme = liveLight ?? known.lightTheme;
	const darkTheme = liveDark ?? known.darkTheme;
	const accentPrimaryButtons = liveAccent ?? known.accentPrimaryButtons;

	if (
		(liveLight !== undefined && liveLight !== known.lightTheme) ||
		(liveDark !== undefined && liveDark !== known.darkTheme) ||
		(liveAccent !== undefined && liveAccent !== known.accentPrimaryButtons)
	) {
		setKnown({ lightTheme, darkTheme, accentPrimaryButtons });
	}

	useLayoutEffect(() => {
		if (liveLight !== undefined || liveDark !== undefined || liveAccent !== undefined) {
			rememberThemeState({ lightTheme, darkTheme, accentPrimaryButtons });
		}
	}, [liveLight, liveDark, liveAccent, lightTheme, darkTheme, accentPrimaryButtons]);

	useLayoutEffect(() => {
		applyThemeStyles({ lightTheme, darkTheme, accentPrimaryButtons });
	}, [lightTheme, darkTheme, accentPrimaryButtons]);

	useLayoutEffect(() => {
		return () => {
			removeThemeStyles();
		};
	}, []);

	return null;
}
