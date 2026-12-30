import { themesPlugin } from "./plugin.ts";

export const messages = themesPlugin.messages({
	en: {
		sectionTitle: "Themes",
		pairsHeading: "Theme families",
		pairsHint: "Set matching Light and Dark palettes in one click, or mix and match below.",
		lightHeading: "Light palette",
		lightHint: "Used when Pi Roam is in Light mode or when System resolves to Light.",
		darkHeading: "Dark palette",
		darkHint: "Used when Pi Roam is in Dark mode or when System resolves to Dark.",
		optionsHeading: "Options",
		accentButtonsLabel: "Theme accent on primary buttons",
		accentButtonsHint:
			"Color primary buttons and the Send button with the active theme's accent. Turn off to keep monochrome primary buttons.",
		activeBadge: "Active",
		pairedBadge: "Paired",
		saveFailed: "Could not save theme preference.",
	},
});
