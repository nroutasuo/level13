// Triggers story related popups
// Triggers in-occurrences (camp events)
define([
	'ash',
	'game/GameGlobals',
	'game/GlobalSignals',
	'game/constants/GameConstants',
	'text/Text'
], function (
	Ash, GameGlobals, GlobalSignals, GameConstants, Text) {

	let PlayerEventsSystem = Ash.System.extend({

		constructor: function () {},

		addToEngine: function (engine) {
			this.engine = engine;
			
			GlobalSignals.add(this, GlobalSignals.gameStateLoadedSignal, this.onGamestateLoaded);
		},

		removeFromEngine: function (engine) {
			GlobalSignals.removeAll(this);
		},

		update: function (time) {
			if (GameGlobals.gameState.isPaused) return;
		},
		
		slowUpdate: function () {
			if (GameGlobals.gameState.isPaused) return;
		},
		
		showIntroPopup: function () {
			// TODO make this part of the story (just need to make sure to trigger at the right time relative to loading)
			let title = Text.t("story.messages.game_intro_title");
			let intro = Text.t("story.messages.game_intro_message");
			let buttonLabel = Text.t("ui.common.continue_button_label");
			GameGlobals.uiFunctions.showInfoPopup(title, intro, buttonLabel, null, null, true, false);
		},
		
		onGamestateLoaded: function (hasState) {
			if (!hasState) {
				let sys = this;
				setTimeout(function () {
					sys.showIntroPopup();
				}, 1);
			}
		},

	});

	return PlayerEventsSystem;
});
