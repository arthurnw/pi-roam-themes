import { defineFacet } from "@earendil-works/pi-roam/v1";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { AccentPrimaryButtons, DarkTheme, LightTheme } from "./preferences.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [LightTheme, DarkTheme, AccentPrimaryButtons]);
});
