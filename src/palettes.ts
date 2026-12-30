/** Theme family identifiers supported by `anw.themes`. */
export const THEME_IDS = [
	"default",
	"flexoki",
	"catppuccin",
	"rose-pine",
	"tokyo-night",
	"gruvbox",
	"nord",
	"monokai",
	"maui",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

/** Complete set of semantic color values for a single Light or Dark palette variant. */
export interface PaletteColors {
	/** Page / foundational canvas background (`--semantic-color-background-canvas`). */
	readonly canvas: string;
	/** Structural container / card background (`--semantic-color-background-surface`). */
	readonly surface: string;
	/** Elevated / secondary interactive surface (`--semantic-color-background-fill-secondary`). */
	readonly surfaceElevated: string;
	/** Strong divider / interactive border (`--semantic-color-border-primary`). */
	readonly borderPrimary: string;
	/** Subtle decorative divider (`--semantic-color-border-secondary`). */
	readonly borderSecondary: string;
	/** Primary body copy and default icons (`--semantic-color-text-primary`). */
	readonly textPrimary: string;
	/** Supporting text, labels, and metadata (`--semantic-color-text-secondary`). */
	readonly textSecondary: string;
	/** Muted / switch-off / subtle UI tone. */
	readonly textTertiary: string;
	/** Primary accent fill (selected controls, focus ring, optional primary button). */
	readonly accent: string;
	/** Accent fill on hover. */
	readonly accentHover: string;
	/** Accent fill while pressed. */
	readonly accentActive: string;
	/** Readable accent color for links and informational text on `canvas`. */
	readonly accentText: string;
	/** High-contrast foreground text/icon drawn on top of `accent`. */
	readonly onAccent: string;
	/** Positive / success status color (readable on `canvas`). */
	readonly positive: string;
	/** Negative / error status color (readable on `canvas`). */
	readonly negative: string;
	/** Warning status color (readable on `canvas`). */
	readonly warning: string;
	/** Informational status color (readable on `canvas`). */
	readonly info: string;
	/** Plain source code foreground (`--semantic-color-text-code`). */
	readonly codeText: string;
	/** Code comment color (`--semantic-color-text-code-comment`). */
	readonly codeComment: string;
	/** Code punctuation & operators (`--semantic-color-text-code-punctuation`). */
	readonly codePunctuation: string;
	/** Language keywords & tags (`--semantic-color-text-code-keyword`). */
	readonly codeKeyword: string;
	/** Functions & methods (`--semantic-color-text-code-function`). */
	readonly codeFunction: string;
	/** Strings & regexes (`--semantic-color-text-code-string`). */
	readonly codeString: string;
	/** Numbers & literals (`--semantic-color-text-code-number`). */
	readonly codeNumber: string;
	/** Types, classes & built-ins (`--semantic-color-text-code-type`). */
	readonly codeType: string;
	/** Variables, parameters & properties (`--semantic-color-text-code-variable`). */
	readonly codeVariable: string;
}

export interface PaletteVariant {
	readonly id: ThemeId;
	readonly name: string;
	readonly variantName: string;
	readonly scheme: "light" | "dark";
	readonly colors: PaletteColors | null;
	/** Preview swatches shown in the Settings UI (canvas, surface, text, accent). */
	readonly preview: {
		readonly canvas: string;
		readonly surface: string;
		readonly text: string;
		readonly accent: string;
	};
}

export interface ThemeFamily {
	readonly id: ThemeId;
	readonly name: string;
	readonly description: string;
	readonly light: PaletteVariant;
	readonly dark: PaletteVariant;
}

function buildVariant(
	id: ThemeId,
	name: string,
	scheme: "light" | "dark",
	variantName: string,
	colors: PaletteColors,
): PaletteVariant {
	return {
		id,
		name,
		variantName,
		scheme,
		colors,
		preview: {
			canvas: colors.canvas,
			surface: colors.surface,
			text: colors.textPrimary,
			accent: colors.accent,
		},
	};
}

function defineThemeFamily(input: {
	readonly id: ThemeId;
	readonly name: string;
	readonly description: string;
	readonly light: { readonly variantName: string; readonly colors: PaletteColors };
	readonly dark: { readonly variantName: string; readonly colors: PaletteColors };
}): ThemeFamily {
	return {
		id: input.id,
		name: input.name,
		description: input.description,
		light: buildVariant(input.id, input.name, "light", input.light.variantName, input.light.colors),
		dark: buildVariant(input.id, input.name, "dark", input.dark.variantName, input.dark.colors),
	};
}

export const THEME_FAMILIES: readonly ThemeFamily[] = [
	{
		id: "default",
		name: "Default",
		description: "Pi Roam's native palette with no color overrides.",
		light: {
			id: "default",
			name: "Default",
			variantName: "Pi Roam Light",
			scheme: "light",
			colors: null,
			preview: {
				canvas: "#FCFCFC",
				surface: "#F5F5F5",
				text: "#111111",
				accent: "#29699E",
			},
		},
		dark: {
			id: "default",
			name: "Default",
			variantName: "Pi Roam Dark",
			scheme: "dark",
			colors: null,
			preview: {
				canvas: "#1B1B1B",
				surface: "#141414",
				text: "#FAFAFA",
				accent: "#5AA0D6",
			},
		},
	},
	defineThemeFamily({
		id: "flexoki",
		name: "Flexoki",
		description: "Warm inky palette inspired by analog paper and fountain pens.",
		light: {
			variantName: "Light",
			colors: {
				canvas: "#FFFCF0",
				surface: "#F2F0E5",
				surfaceElevated: "#E6E4D9",
				borderPrimary: "#B7B5AC",
				borderSecondary: "#DAD8CE",
				textPrimary: "#100F0F",
				textSecondary: "#575653",
				textTertiary: "#878580",
				accent: "#205EA6",
				accentHover: "#1A4F8C",
				accentActive: "#154175",
				accentText: "#205EA6",
				onAccent: "#FFFCF0",
				positive: "#536907",
				negative: "#AF3029",
				warning: "#8F6500",
				info: "#205EA6",
				codeText: "#100F0F",
				codeComment: "#6F6E69",
				codePunctuation: "#575653",
				codeKeyword: "#536907",
				codeFunction: "#AD4910",
				codeString: "#24837B",
				codeNumber: "#5E409D",
				codeType: "#8F6500",
				codeVariable: "#205EA6",
			},
		},
		dark: {
			variantName: "Dark",
			colors: {
				canvas: "#100F0F",
				surface: "#1C1B1A",
				surfaceElevated: "#282726",
				borderPrimary: "#575653",
				borderSecondary: "#343331",
				textPrimary: "#CECDC3",
				textSecondary: "#878580",
				textTertiary: "#6F6E69",
				accent: "#4385BE",
				accentHover: "#5A96CA",
				accentActive: "#3673A8",
				accentText: "#5B9BD0",
				onAccent: "#100F0F",
				positive: "#879A39",
				negative: "#D85A4E",
				warning: "#D0A215",
				info: "#4385BE",
				codeText: "#CECDC3",
				codeComment: "#878580",
				codePunctuation: "#878580",
				codeKeyword: "#879A39",
				codeFunction: "#DA702C",
				codeString: "#3AA99F",
				codeNumber: "#8B7EC8",
				codeType: "#D0A215",
				codeVariable: "#4385BE",
			},
		},
	}),
	defineThemeFamily({
		id: "catppuccin",
		name: "Catppuccin",
		description: "Soothing pastel palette in Latte (light) and Mocha (dark).",
		light: {
			variantName: "Latte",
			colors: {
				canvas: "#EFF1F5",
				surface: "#E6E9EF",
				surfaceElevated: "#DCE0E8",
				borderPrimary: "#9CA0B0",
				borderSecondary: "#CCD0DA",
				textPrimary: "#4C4F69",
				textSecondary: "#5C5F77",
				textTertiary: "#7C7F93",
				accent: "#8839EF",
				accentHover: "#762AD9",
				accentActive: "#6521BF",
				accentText: "#7B2CE0",
				onAccent: "#FFFFFF",
				positive: "#2E7A1F",
				negative: "#C70E36",
				warning: "#995C00",
				info: "#1A5CE0",
				codeText: "#4C4F69",
				codeComment: "#6C6F85",
				codePunctuation: "#5C5F77",
				codeKeyword: "#8839EF",
				codeFunction: "#1A5CE0",
				codeString: "#2E7A1F",
				codeNumber: "#B84700",
				codeType: "#995C00",
				codeVariable: "#0E777E",
			},
		},
		dark: {
			variantName: "Mocha",
			colors: {
				canvas: "#1E1E2E",
				surface: "#181825",
				surfaceElevated: "#313244",
				borderPrimary: "#585B70",
				borderSecondary: "#45475A",
				textPrimary: "#CDD6F4",
				textSecondary: "#A6ADC8",
				textTertiary: "#7F849C",
				accent: "#CBA6F7",
				accentHover: "#D7B9F9",
				accentActive: "#B88FF2",
				accentText: "#CBA6F7",
				onAccent: "#11111B",
				positive: "#A6E3A1",
				negative: "#F38BA8",
				warning: "#F9E2AF",
				info: "#89B4FA",
				codeText: "#CDD6F4",
				codeComment: "#9399B2",
				codePunctuation: "#9399B2",
				codeKeyword: "#CBA6F7",
				codeFunction: "#89B4FA",
				codeString: "#A6E3A1",
				codeNumber: "#FAB387",
				codeType: "#F9E2AF",
				codeVariable: "#94E2D5",
			},
		},
	}),
	defineThemeFamily({
		id: "rose-pine",
		name: "Rosé Pine",
		description: "All natural pine, faux fur, and Soho vibes in Dawn and Moon.",
		light: {
			variantName: "Dawn",
			colors: {
				canvas: "#FAF4ED",
				surface: "#FFFAF3",
				surfaceElevated: "#F2E9E1",
				borderPrimary: "#9893A5",
				borderSecondary: "#DFDAD9",
				textPrimary: "#575279",
				textSecondary: "#686480",
				textTertiary: "#8A859C",
				accent: "#286983",
				accentHover: "#20586E",
				accentActive: "#19485A",
				accentText: "#286983",
				onAccent: "#FAF4ED",
				positive: "#286983",
				negative: "#A63D5B",
				warning: "#9B600C",
				info: "#286983",
				codeText: "#575279",
				codeComment: "#797593",
				codePunctuation: "#686480",
				codeKeyword: "#286983",
				codeFunction: "#A85653",
				codeString: "#9B600C",
				codeNumber: "#7A5D99",
				codeType: "#3E7A85",
				codeVariable: "#575279",
			},
		},
		dark: {
			variantName: "Moon",
			colors: {
				canvas: "#232136",
				surface: "#2A273F",
				surfaceElevated: "#393552",
				borderPrimary: "#6E6A86",
				borderSecondary: "#44415A",
				textPrimary: "#E0DEF4",
				textSecondary: "#9A96B3",
				textTertiary: "#6E6A86",
				accent: "#C4A7E7",
				accentHover: "#D2BBED",
				accentActive: "#B28FDE",
				accentText: "#C4A7E7",
				onAccent: "#232136",
				positive: "#9CCFD8",
				negative: "#EB6F92",
				warning: "#F6C177",
				info: "#9CCFD8",
				codeText: "#E0DEF4",
				codeComment: "#908CAA",
				codePunctuation: "#908CAA",
				codeKeyword: "#58A6C7",
				codeFunction: "#EA9A97",
				codeString: "#F6C177",
				codeNumber: "#C4A7E7",
				codeType: "#9CCFD8",
				codeVariable: "#E0DEF4",
			},
		},
	}),
	defineThemeFamily({
		id: "tokyo-night",
		name: "Tokyo Night",
		description: "Crisp indigo night and cool daylight tones.",
		light: {
			variantName: "Day",
			colors: {
				canvas: "#E1E2E7",
				surface: "#EAEBF0",
				surfaceElevated: "#D0D5E3",
				borderPrimary: "#969DB8",
				borderSecondary: "#C4C8DA",
				textPrimary: "#24283B",
				textSecondary: "#4A5270",
				textTertiary: "#6E7796",
				accent: "#2959AA",
				accentHover: "#214A8F",
				accentActive: "#1A3B75",
				accentText: "#2959AA",
				onAccent: "#FFFFFF",
				positive: "#416322",
				negative: "#B51E48",
				warning: "#8C4D00",
				info: "#006385",
				codeText: "#24283B",
				codeComment: "#5A6382",
				codePunctuation: "#4A5270",
				codeKeyword: "#6F3BBF",
				codeFunction: "#2959AA",
				codeString: "#416322",
				codeNumber: "#8C4D00",
				codeType: "#006385",
				codeVariable: "#24283B",
			},
		},
		dark: {
			variantName: "Night",
			colors: {
				canvas: "#1A1B26",
				surface: "#16161E",
				surfaceElevated: "#24283B",
				borderPrimary: "#565F89",
				borderSecondary: "#292E42",
				textPrimary: "#C0CAF5",
				textSecondary: "#9AA5CE",
				textTertiary: "#565F89",
				accent: "#7AA2F7",
				accentHover: "#93B4F9",
				accentActive: "#618DF2",
				accentText: "#7AA2F7",
				onAccent: "#15161E",
				positive: "#9ECE6A",
				negative: "#F7768E",
				warning: "#E0AF68",
				info: "#7DCFFF",
				codeText: "#C0CAF5",
				codeComment: "#737AA2",
				codePunctuation: "#89DDFF",
				codeKeyword: "#BB9AF7",
				codeFunction: "#7AA2F7",
				codeString: "#9ECE6A",
				codeNumber: "#FF9E64",
				codeType: "#2AC3DE",
				codeVariable: "#C0CAF5",
			},
		},
	}),
	defineThemeFamily({
		id: "gruvbox",
		name: "Gruvbox",
		description: "Retro groove with warm earthy contrast in Light and Dark.",
		light: {
			variantName: "Light",
			colors: {
				canvas: "#FBF1C7",
				surface: "#F2E5BC",
				surfaceElevated: "#EBDBB2",
				borderPrimary: "#A89984",
				borderSecondary: "#D5C4A1",
				textPrimary: "#3C3836",
				textSecondary: "#665C54",
				textTertiary: "#7C6F64",
				accent: "#AF3A03",
				accentHover: "#943102",
				accentActive: "#7A2802",
				accentText: "#AF3A03",
				onAccent: "#FBF1C7",
				positive: "#63600B",
				negative: "#9D0006",
				warning: "#945E0A",
				info: "#076678",
				codeText: "#3C3836",
				codeComment: "#7C6F64",
				codePunctuation: "#665C54",
				codeKeyword: "#9D0006",
				codeFunction: "#63600B",
				codeString: "#427B58",
				codeNumber: "#8F3F71",
				codeType: "#945E0A",
				codeVariable: "#076678",
			},
		},
		dark: {
			variantName: "Dark",
			colors: {
				canvas: "#282828",
				surface: "#1D2021",
				surfaceElevated: "#3C3836",
				borderPrimary: "#665C54",
				borderSecondary: "#504945",
				textPrimary: "#EBDBB2",
				textSecondary: "#BDAE93",
				textTertiary: "#A89984",
				accent: "#FE8019",
				accentHover: "#FF943B",
				accentActive: "#E66D0D",
				accentText: "#FE8019",
				onAccent: "#1D2021",
				positive: "#B8BB26",
				negative: "#FC5D49",
				warning: "#FABD2F",
				info: "#83A598",
				codeText: "#EBDBB2",
				codeComment: "#A89984",
				codePunctuation: "#BDAE93",
				codeKeyword: "#FB4934",
				codeFunction: "#B8BB26",
				codeString: "#8EC07C",
				codeNumber: "#D3869B",
				codeType: "#FABD2F",
				codeVariable: "#83A598",
			},
		},
	}),
	defineThemeFamily({
		id: "nord",
		name: "Nord",
		description: "Arctic, north-bluish palette in Snow Storm and Polar Night.",
		light: {
			variantName: "Snow Storm",
			colors: {
				canvas: "#ECEFF4",
				surface: "#E5E9F0",
				surfaceElevated: "#D8DEE9",
				borderPrimary: "#9AA7BA",
				borderSecondary: "#CBD3E0",
				textPrimary: "#2E3440",
				textSecondary: "#4C566A",
				textTertiary: "#677691",
				accent: "#436691",
				accentHover: "#38577D",
				accentActive: "#2E4869",
				accentText: "#436691",
				onAccent: "#ECEFF4",
				positive: "#476B37",
				negative: "#A33E48",
				warning: "#8C5D16",
				info: "#3D6C87",
				codeText: "#2E3440",
				codeComment: "#5E6B82",
				codePunctuation: "#4C566A",
				codeKeyword: "#436691",
				codeFunction: "#3D6C87",
				codeString: "#476B37",
				codeNumber: "#7E527B",
				codeType: "#8C5D16",
				codeVariable: "#2E3440",
			},
		},
		dark: {
			variantName: "Polar Night",
			colors: {
				canvas: "#2E3440",
				surface: "#272C36",
				surfaceElevated: "#3B4252",
				borderPrimary: "#4C566A",
				borderSecondary: "#434C5E",
				textPrimary: "#ECEFF4",
				textSecondary: "#D8DEE9",
				textTertiary: "#8F9BB3",
				accent: "#88C0D0",
				accentHover: "#9BCBD9",
				accentActive: "#73B1C4",
				accentText: "#88C0D0",
				onAccent: "#2E3440",
				positive: "#A3BE8C",
				negative: "#E08089",
				warning: "#EBCB8B",
				info: "#81A1C1",
				codeText: "#ECEFF4",
				codeComment: "#8F9BB3",
				codePunctuation: "#D8DEE9",
				codeKeyword: "#81A1C1",
				codeFunction: "#88C0D0",
				codeString: "#A3BE8C",
				codeNumber: "#B48EAD",
				codeType: "#EBCB8B",
				codeVariable: "#ECEFF4",
			},
		},
	}),
	defineThemeFamily({
		id: "monokai",
		name: "Monokai",
		description: "Iconic high-contrast Monokai Pro tones in Light and Dark.",
		light: {
			variantName: "Pro Light",
			colors: {
				canvas: "#FAFAFA",
				surface: "#F2F1EE",
				surfaceElevated: "#E9E7E2",
				borderPrimary: "#A5A39E",
				borderSecondary: "#DCDAD4",
				textPrimary: "#29242A",
				textSecondary: "#5B565C",
				textTertiary: "#7E7980",
				accent: "#C2275E",
				accentHover: "#A81F50",
				accentActive: "#8F1943",
				accentText: "#C2275E",
				onAccent: "#FFFFFF",
				positive: "#467D24",
				negative: "#C2275E",
				warning: "#946400",
				info: "#1E748C",
				codeText: "#29242A",
				codeComment: "#726D73",
				codePunctuation: "#5B565C",
				codeKeyword: "#C2275E",
				codeFunction: "#467D24",
				codeString: "#946400",
				codeNumber: "#6E47C2",
				codeType: "#1E748C",
				codeVariable: "#B54D10",
			},
		},
		dark: {
			variantName: "Pro Dark",
			colors: {
				canvas: "#2D2A2E",
				surface: "#221F22",
				surfaceElevated: "#403E41",
				borderPrimary: "#727072",
				borderSecondary: "#49464B",
				textPrimary: "#FCFCFA",
				textSecondary: "#C1C0C0",
				textTertiary: "#939293",
				accent: "#FF6188",
				accentHover: "#FF7A9B",
				accentActive: "#EB4B73",
				accentText: "#FF6188",
				onAccent: "#221F22",
				positive: "#A9DC76",
				negative: "#FF6188",
				warning: "#FFD866",
				info: "#78DCE8",
				codeText: "#FCFCFA",
				codeComment: "#939293",
				codePunctuation: "#C1C0C0",
				codeKeyword: "#FF6188",
				codeFunction: "#A9DC76",
				codeString: "#FFD866",
				codeNumber: "#AB9DF2",
				codeType: "#78DCE8",
				codeVariable: "#FC9867",
			},
		},
	}),
	defineThemeFamily({
		id: "maui",
		name: "Maui",
		description: "Crisp neutral surfaces with Radix teal in Light and violet in Dark.",
		light: {
			variantName: "Light",
			colors: {
				canvas: "#FCFCFC",
				surface: "#FFFFFF",
				surfaceElevated: "#F0F0F0",
				borderPrimary: "#BBBBBB",
				borderSecondary: "#D9D9D9",
				textPrimary: "#202020",
				textSecondary: "#646464",
				textTertiary: "#8D8D8D",
				accent: "#008573",
				accentHover: "#007363",
				accentActive: "#006154",
				accentText: "#007F6D",
				onAccent: "#FFFFFF",
				positive: "#218358",
				negative: "#CE2C31",
				warning: "#A66000",
				info: "#3E63DD",
				codeText: "#202020",
				codeComment: "#646464",
				codePunctuation: "#646464",
				codeKeyword: "#008573",
				codeFunction: "#3E63DD",
				codeString: "#218358",
				codeNumber: "#AB6400",
				codeType: "#6E56CF",
				codeVariable: "#202020",
			},
		},
		dark: {
			variantName: "Dark",
			colors: {
				canvas: "#111111",
				surface: "#191919",
				surfaceElevated: "#222222",
				borderPrimary: "#606060",
				borderSecondary: "#3A3A3A",
				textPrimary: "#EEEEEE",
				textSecondary: "#B4B4B4",
				textTertiary: "#6E6E6E",
				accent: "#6E56CF",
				accentHover: "#7D66D9",
				accentActive: "#5F48BF",
				accentText: "#BAA7FF",
				onAccent: "#FFFFFF",
				positive: "#3DD68C",
				negative: "#FF9592",
				warning: "#FFCA16",
				info: "#70B8FF",
				codeText: "#EEEEEE",
				codeComment: "#8E8E8E",
				codePunctuation: "#B4B4B4",
				codeKeyword: "#BAA7FF",
				codeFunction: "#70B8FF",
				codeString: "#3DD68C",
				codeNumber: "#FFCA16",
				codeType: "#E38EC3",
				codeVariable: "#EEEEEE",
			},
		},
	}),
];

const FAMILY_MAP = new Map<ThemeId, ThemeFamily>(THEME_FAMILIES.map((family) => [family.id, family]));

export function getThemeFamily(id: ThemeId): ThemeFamily {
	return FAMILY_MAP.get(id) ?? THEME_FAMILIES[0];
}

export function getPaletteVariant(id: ThemeId, scheme: "light" | "dark"): PaletteVariant {
	const family = getThemeFamily(id);
	return scheme === "light" ? family.light : family.dark;
}

export function isThemeId(value: unknown): value is ThemeId {
	return typeof value === "string" && FAMILY_MAP.has(value as ThemeId);
}
