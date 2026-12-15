define([
	'module',
	'jquery/jquery-3.7.1.min',
	'core/ConsoleLogger',
	'game/level13',
	'game/constants/GameConstants',
	'text/Text',
	'text/TextBuilder',
	'text/lang/LangEnglish',
	'text/lang/LangSpanish'
], function (module, jQuery, ConsoleLogger, Level13, GameConstants, Text, TextBuilder, LangEnglish, LangSpanish) {
	'use strict';

	function Level13App() {

		this.initialise = function (config) {
			GameConstants.startTime = new Date().getTime();
			GameConstants.getTimeSinceStart = function () {
				return new Date().getTime() - this.startTime;
			}

			let isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent);

			GameConstants.isMobile = isMobileDevice;
			GameConstants.isMobileOverlayShown = isMobileDevice;

			GameConstants.isDebugVersion = config.isDebugVersion;
			GameConstants.isCheatsEnabled = config.isCheatsEnabled;
			GameConstants.isAutosaveEnabled = config.isAutosaveEnabled;
			ConsoleLogger.logInfo = config.isDebugOutputEnabled;

			let isOfficialVersion = GameConstants.isOfficialVersion();
			let errorCount = 0;
			let errorLimit = 10;
			
			if (config.isTrackingEnabled && isOfficialVersion) {
				try {
					// init GlitchTip for error tracking
					Sentry.init({
						dsn: "https://d29c47d03c8a4b17b9fd914320b105ea@app.glitchtip.com/12081",
						tracesSampleRate: 0.01,
						environment: config.isDebugVersion ? "development" : "production",
  						release: "l13-" + config.version,
						beforeSend: function (event, hint) {
							errorCount++;
							if (errorCount > errorLimit) return null;
							return event;
						}
					});
				} catch (e) {
					log.w("error tracking not initialized");
				}
			}
			
			Text.isDebugMode = config.isDebugVersion;
			Text.language = LangEnglish;
			Text.defaultLanguageUtil = LangEnglish;
			Text.registerLanguageUtil("ES_ES", LangSpanish);
			TextBuilder.isDebugMode = config.isDebugVersion;
			TextBuilder.language = LangEnglish;

			let level13 = new Level13(config.plugins);

			if (GameConstants.isCheatsEnabled) {
				window.app = level13;
			}
		};

	}

	new Level13App().initialise(module.config());
});
