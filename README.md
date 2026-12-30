# Themes

Pure color-token themes for Pi Roam with independent Light and Dark palettes, 100% compatible with `svx.look` and `anw.look-tweaks`.

## Palettes

- **Default** — Pi Roam's native light and dark themes (no overrides)
- **Flexoki** — Light & Dark
- **Catppuccin** — Latte & Mocha
- **Rosé Pine** — Dawn & Moon
- **Tokyo Night** — Day & Night
- **Gruvbox** — Light & Dark
- **Nord** — Snow Storm & Polar Night
- **Monokai** — Pro Light & Pro Dark
- **Maui** — Light (Radix neutral + teal) & Dark (Radix neutral + violet)

## Design

- **Color tokens only**: Overrides only `--semantic-color-*` custom properties. Never touches border radii, fonts, spacing, layout, `:has()`, or `!important`.
- **Native appearance respect**: Never modifies `data-color-scheme`. Scopes rules to `:root:root:root:root:root:root[data-color-scheme="light|dark"]` and `@media (prefers-color-scheme: light|dark)` for System mode via `document.adoptedStyleSheets` (CSP-safe under `style-src 'self'`), with zero `MutationObserver` usage.
- **Synced preferences**: Stores `light-theme`, `dark-theme`, and `accent-primary-buttons` via `pi.preferences` so choices sync across devices and tabs.
- **Look harmony**: Surfaces, borders, and fills harmonize automatically with `svx.look`'s `color-mix()` rules. Toggle **Theme accent on primary buttons** in **Your Settings -> Themes** to switch between themed accent primary buttons and `svx.look`'s monochrome primary buttons.
