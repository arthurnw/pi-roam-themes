import { CheckIcon, useAction, useMessages } from "@earendil-works/pi-roam/v1/web";
import { type PreferenceSectionProps, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useCallback, useState } from "react";
import { messages } from "../messages.ts";
import { AccentPrimaryButtons, DarkTheme, LightTheme } from "../preferences.ts";
import { applyThemeStyles, rememberThemeState } from "./apply.ts";
import { type PaletteVariant, THEME_FAMILIES, type ThemeId } from "./palettes.ts";
import "./settings.css";

interface PaletteCardProps {
	readonly variant: PaletteVariant;
	readonly active: boolean;
	readonly onSelect: (id: ThemeId) => void;
}

function PaletteCard({ variant, active, onSelect }: PaletteCardProps) {
	const { preview } = variant;
	return (
		<button
			aria-pressed={active}
			className="anw-themes__card"
			data-active={active ? "true" : "false"}
			onClick={() => onSelect(variant.id)}
			type="button"
		>
			<div aria-hidden="true" className="anw-themes__swatch-strip" style={{ background: preview.canvas }}>
				<span className="anw-themes__swatch" style={{ background: preview.canvas }} title="Canvas" />
				<span className="anw-themes__swatch" style={{ background: preview.surface }} title="Surface" />
				<span className="anw-themes__swatch" style={{ background: preview.text }} title="Text" />
				<span className="anw-themes__swatch" style={{ background: preview.accent }} title="Accent" />
			</div>
			<div className="anw-themes__card-meta">
				<div className="anw-themes__card-titles">
					<span className="anw-themes__card-name">{variant.name}</span>
					<span className="anw-themes__card-variant">{variant.variantName}</span>
				</div>
				{active && (
					<span aria-hidden="true" className="anw-themes__check">
						<CheckIcon />
					</span>
				)}
			</div>
		</button>
	);
}

export function ThemesSettings(_props: PreferenceSectionProps) {
	const { t } = useMessages(messages);
	const [lightTheme, setLightTheme] = usePreference(LightTheme);
	const [darkTheme, setDarkTheme] = usePreference(DarkTheme);
	const [accentPrimaryButtons, setAccentPrimaryButtons] = usePreference(AccentPrimaryButtons);

	const { run: runLight } = useAction();
	const { run: runDark } = useAction();
	const { run: runAccent } = useAction();
	const { run: runPair } = useAction();

	const [error, setError] = useState<string | null>(null);

	const commitOptimistic = useCallback((nextLight: ThemeId, nextDark: ThemeId, nextAccent: boolean) => {
		const nextState = {
			lightTheme: nextLight,
			darkTheme: nextDark,
			accentPrimaryButtons: nextAccent,
		};
		applyThemeStyles(nextState);
		rememberThemeState(nextState);
	}, []);

	const handleSelectLight = useCallback(
		(id: ThemeId) => {
			if (id === lightTheme) return;
			setError(null);
			commitOptimistic(id, darkTheme, accentPrimaryButtons);
			void runLight(async (ctx) => {
				try {
					await setLightTheme(id, ctx);
				} catch {
					commitOptimistic(lightTheme, darkTheme, accentPrimaryButtons);
					setError(t("saveFailed"));
				}
			});
		},
		[accentPrimaryButtons, commitOptimistic, darkTheme, lightTheme, runLight, setLightTheme, t],
	);

	const handleSelectDark = useCallback(
		(id: ThemeId) => {
			if (id === darkTheme) return;
			setError(null);
			commitOptimistic(lightTheme, id, accentPrimaryButtons);
			void runDark(async (ctx) => {
				try {
					await setDarkTheme(id, ctx);
				} catch {
					commitOptimistic(lightTheme, darkTheme, accentPrimaryButtons);
					setError(t("saveFailed"));
				}
			});
		},
		[accentPrimaryButtons, commitOptimistic, darkTheme, lightTheme, runDark, setDarkTheme, t],
	);

	const handleSelectPair = useCallback(
		(id: ThemeId) => {
			if (lightTheme === id && darkTheme === id) return;
			setError(null);
			commitOptimistic(id, id, accentPrimaryButtons);
			void runPair(async (ctx) => {
				try {
					await Promise.all([setLightTheme(id, ctx), setDarkTheme(id, ctx)]);
				} catch {
					commitOptimistic(lightTheme, darkTheme, accentPrimaryButtons);
					setError(t("saveFailed"));
				}
			});
		},
		[accentPrimaryButtons, commitOptimistic, darkTheme, lightTheme, runPair, setDarkTheme, setLightTheme, t],
	);

	const handleToggleAccent = useCallback(() => {
		const next = !accentPrimaryButtons;
		setError(null);
		commitOptimistic(lightTheme, darkTheme, next);
		void runAccent(async (ctx) => {
			try {
				await setAccentPrimaryButtons(next, ctx);
			} catch {
				commitOptimistic(lightTheme, darkTheme, accentPrimaryButtons);
				setError(t("saveFailed"));
			}
		});
	}, [accentPrimaryButtons, commitOptimistic, darkTheme, lightTheme, runAccent, setAccentPrimaryButtons, t]);

	return (
		<div className="anw-themes">
			{error && (
				<div className="anw-themes__error" role="alert">
					{error}
				</div>
			)}

			<section className="anw-themes__section">
				<div className="anw-themes__section-head">
					<h3 className="anw-themes__heading">{t("pairsHeading")}</h3>
					<p className="anw-themes__hint">{t("pairsHint")}</p>
				</div>
				<div className="anw-themes__pair-grid">
					{THEME_FAMILIES.map((family) => {
						const paired = lightTheme === family.id && darkTheme === family.id;
						return (
							<button
								aria-pressed={paired}
								className="anw-themes__pair-chip"
								data-active={paired ? "true" : "false"}
								key={family.id}
								onClick={() => handleSelectPair(family.id)}
								title={family.description}
								type="button"
							>
								<span aria-hidden="true" className="anw-themes__pair-dots">
									<span
										className="anw-themes__pair-half"
										style={{
											background: family.light.preview.canvas,
											borderColor: family.light.preview.accent,
										}}
									>
										<span
											className="anw-themes__pair-dot"
											style={{ background: family.light.preview.accent }}
										/>
									</span>
									<span
										className="anw-themes__pair-half"
										style={{
											background: family.dark.preview.canvas,
											borderColor: family.dark.preview.accent,
										}}
									>
										<span
											className="anw-themes__pair-dot"
											style={{ background: family.dark.preview.accent }}
										/>
									</span>
								</span>
								<span className="anw-themes__pair-name">{family.name}</span>
							</button>
						);
					})}
				</div>
			</section>

			<section className="anw-themes__section">
				<div className="anw-themes__section-head">
					<h3 className="anw-themes__heading">{t("lightHeading")}</h3>
					<p className="anw-themes__hint">{t("lightHint")}</p>
				</div>
				<div className="anw-themes__grid">
					{THEME_FAMILIES.map((family) => (
						<PaletteCard
							active={lightTheme === family.id}
							key={`light-${family.id}`}
							onSelect={handleSelectLight}
							variant={family.light}
						/>
					))}
				</div>
			</section>

			<section className="anw-themes__section">
				<div className="anw-themes__section-head">
					<h3 className="anw-themes__heading">{t("darkHeading")}</h3>
					<p className="anw-themes__hint">{t("darkHint")}</p>
				</div>
				<div className="anw-themes__grid">
					{THEME_FAMILIES.map((family) => (
						<PaletteCard
							active={darkTheme === family.id}
							key={`dark-${family.id}`}
							onSelect={handleSelectDark}
							variant={family.dark}
						/>
					))}
				</div>
			</section>

			<section className="anw-themes__section">
				<div className="anw-themes__section-head">
					<h3 className="anw-themes__heading">{t("optionsHeading")}</h3>
				</div>
				<div className="anw-themes__option-row">
					<div className="anw-themes__option-copy">
						<span className="anw-themes__option-label">{t("accentButtonsLabel")}</span>
						<span className="anw-themes__hint">{t("accentButtonsHint")}</span>
					</div>
					<button
						aria-checked={accentPrimaryButtons}
						aria-label={t("accentButtonsLabel")}
						className="anw-themes__switch"
						data-checked={accentPrimaryButtons ? "true" : "false"}
						onClick={handleToggleAccent}
						role="switch"
						type="button"
					>
						<span className="anw-themes__switch-thumb" />
					</button>
				</div>
			</section>
		</div>
	);
}
