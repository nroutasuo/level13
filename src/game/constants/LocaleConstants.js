define(['ash', 'utils/MathUtils', 'game/constants/PlayerStatConstants'], function (Ash, MathUtils, PlayerStatConstants) {

	let LocaleConstants = {

		LOCALE_ID_WORKSHOP: "w",
		LOCALE_ID_PASSAGE: "p",
		
		LOCALE_BRACKET_EARLY: "locale-early",
		LOCALE_BRACKET_LATE: "locale-late",
		
		getPassageLocaleId: function (direction) {
			return this.LOCALE_ID_PASSAGE + "_" + direction;
		},

		getStaminaCost: function (localeType) {
			let maxCost = PlayerStatConstants.MAX_SCOUT_LOCALE_STAMINA_COST;
			let minCost = PlayerStatConstants.MIN_SCOUT_LOCALE_STAMINA_COST;
			let difficulty = 0.5;

			switch (localeType) {
				case localeTypes.butcher: return 3;
				case localeTypes.clinic: return 3;
				case localeTypes.repairshop: return 3;

				case localeTypes.bunker: difficulty = 1; break;
				case localeTypes.camp: difficulty = 0.15; break;
				case localeTypes.depot: difficulty = 1; break;
				case localeTypes.expedition: difficulty = 0.1; break;
				case localeTypes.factory: difficulty = 1; break;
				case localeTypes.farm: difficulty = 0.4; break;
				case localeTypes.garden: difficulty = 0.2; break;
				case localeTypes.greenhouse: difficulty = 0.2; break;
				case localeTypes.grocery: difficulty = 0.4; break;
				case localeTypes.grove: difficulty = 0; break;
				case localeTypes.hospital: difficulty = 0.5; break;
				case localeTypes.house: difficulty = 0.2; break;
				case localeTypes.isolationCenter: difficulty = 1; break;
				case localeTypes.junkyard: difficulty = 0.75; break;
				case localeTypes.lab: difficulty = 0.85; break;
				case localeTypes.library: difficulty = 0.3; break;
				case localeTypes.maintenance: difficulty = 0.75; break;
				case localeTypes.market: difficulty = 0.15; break;
				case localeTypes.office: difficulty = 0.35; break;
				case localeTypes.pharmacy: difficulty = 0.35; break;
				case localeTypes.restaurant: difficulty = 0.25; break;
				case localeTypes.seedDepot: difficulty = 0.6; break;
				case localeTypes.shelter: difficulty = 0.15; break;
				case localeTypes.shortcut: return PlayerStatConstants.SHORTCUT_LOCALE_STAMINA_COST;
				case localeTypes.spaceFactory: difficulty = 1; break;
				case localeTypes.store: difficulty = 0.3; break;
				case localeTypes.tradingpartner: difficulty = 0.15; break;
				case localeTypes.train: difficulty = 0.6; break;
				case localeTypes.transport: difficulty = 0.5; break;
				case localeTypes.warehouse: difficulty = 0.4; break;
			}

			return Math.floor(MathUtils.map(difficulty, 0, 1, minCost, maxCost) / 50) * 50;
		},
		
		getVisionRequirement: function (localeType) {
			switch (localeType) {
				case localeTypes.butcher:
				case localeTypes.camp:
				case localeTypes.clinic:
				case localeTypes.repairshop:
				case localeTypes.shortcut:
				case localeTypes.tradingpartner:
					return 20;
				case localeTypes.isolationCenter:
				case localeTypes.spaceFactory:
					return 60;
				default:
					return 50;
			}
		},

		canBeScoutedAgain: function (localeType) {
			switch (localeType) {
				case localeTypes.butcher: return true;
				case localeTypes.clinic: return true;
				case localeTypes.shortcut: return true;
				case localeTypes.repairshop: return true;
			}
			return false;
		},

		isLocaleScoutActionMovement: function (localeType) {
			switch (localeType) {
				case localeTypes.shortcut: return true;
			}
			return false;
		},

		isInhabited: function (localeType) {
			switch (localeType) {
				case localeTypes.butcher:
				case localeTypes.camp:
				case localeTypes.clinic:
				case localeTypes.tradingpartner:
				case localeTypes.repairshop:
					return true;
				default: 
					return false;
			}
		},

		isInvestigatable: function (localeType) {
			switch (localeType) {
				case localeTypes.spaceFactory:
				case localeTypes.depot:
				case localeTypes.isolationCenter:
				case localeTypes.healthCenter:
					return true;
				default: 
					return false;
			}
		},
	
	};
	
	return LocaleConstants;
	
});
