define([
	'ash',
    'text/Text',
	'game/GameGlobals',
	'game/GlobalSignals',
	'game/constants/TextConstants',
], function (Ash, Text, GameGlobals, GlobalSignals, TextConstants) {
	
    let UIOutTextSystem = Ash.System.extend({

		constructor: function () {
			return this;
		},

		addToEngine: function (engine) {
			GlobalSignals.add(this, GlobalSignals.pageSetUpSignal, this.onPageSetup);
			GlobalSignals.add(this, GlobalSignals.settingsChangedSignal, this.onSettingsChanged);
			GlobalSignals.add(this, GlobalSignals.textsLoadedSignal, this.updateTexts);
		},

		removeFromEngine: function (engine) {
			GlobalSignals.removeAll(this);
		},

		refreshLanguage: function () {
			GameGlobals.textLoader.loadTexts().then(() => this.updateTexts());
		},

		updateTexts: function () {
			// so that screen readers use the right pronunciation
			document.documentElement.lang = Text.getLanguageCode();
			GameGlobals.uiFunctions.updateTexts();
		},

		onPageSetup: function () {
			this.refreshLanguage();
		},

		onSettingsChanged: function () {
			this.refreshLanguage();
		},

	});

	return UIOutTextSystem;
});
