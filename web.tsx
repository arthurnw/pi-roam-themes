import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { DrawIcon, pageHold } from "@earendil-works/pi-roam/v1/web";
import { preferenceSection } from "@earendil-works/pi-roam/v1/web/preferences";
import { messages } from "./messages.ts";
import { ThemesHold } from "./src/hold.tsx";
import { ThemesSettings } from "./src/settings.tsx";

export default defineFacet((_host, self) => {
	self.contribute(Translations, messages.translations);
	pageHold(self, ThemesHold);
	preferenceSection(self, {
		name: "themes",
		title: messages.message("sectionTitle"),
		icon: DrawIcon,
		component: ThemesSettings,
	});
});
