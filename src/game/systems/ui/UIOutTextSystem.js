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
		},

		removeFromEngine: function (engine) {
			GlobalSignals.removeAll(this);
		},

		refreshLanguage: function () {
			GameGlobals.textLoader.loadTexts()
				.then(() => this.updateTexts());
		},

		updateTexts: function () {
			document.documentElement.lang = Text.getLanguageCode();
			$.each($(".text-key"), function () {
				let key = $(this).data("text-key");
				if (!key) {
					log.w("html element with class .text-key has no text key defined");
					return;
				}
				// action buttons have a separate label span next to cooldown / hotkey indicators that must be kept
				let $label = $(this).children(".btn-label");
				if ($label.length > 0) {
					$label.text(Text.t(key));
				} else {
					$(this).text(Text.t(key));
				}
			});
			$.each($("[data-text-key-aria-label]"), function () {
				let key = $(this).attr("data-text-key-aria-label");
				$(this).attr("aria-label", Text.t(key));
			});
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
