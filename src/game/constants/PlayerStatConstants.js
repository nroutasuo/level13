define(['ash', 'game/GameGlobals', 'game/constants/PerkConstants'], function (Ash, GameGlobals, PerkConstants) {

	let PlayerStatConstants = {

		VISION_BASE: 25,
		VISION_BASE_SUNLIT: 50,
		VISION_BASE_DUSKY: 70,
		HEALTH_MINIMUM: 10,
		HEALTH_TO_STAMINA_FACTOR: 10,
		
		SHORTCUT_LOCALE_STAMINA_COST: 30,
		MIN_SCOUT_LOCALE_STAMINA_COST: 100,
		MAX_SCOUT_LOCALE_STAMINA_COST: 400,
		STAMINA_GAINED_FROM_NAP: 100,
		STAMINA_GAINED_FROM_NAP_2: 200,
		STAMINA_GAINED_FROM_GROVE: 200,
		STAMINA_GAINED_FROM_POTION_1: 500,

		NOT_AWAKE_LIGHT_COMFORT_LEVEL: -1,

		getStaminaWarningLimit: function (staminaComponent) {
			var maxStamina = staminaComponent.maxStamina;
			var staminaCostToMoveOneSector = GameGlobals.playerActionsHelper.getCosts("move_sector_west").stamina;
			var staminaCostToCamp = GameGlobals.playerActionsHelper.getCosts("move_camp_level").stamina;
			return Math.min(maxStamina * 0.5, Math.max(staminaCostToCamp + staminaCostToMoveOneSector * 5, staminaCostToMoveOneSector * 10, 50));
		},

		getStaminaGainedFromNap: function (hasSleepingBag) {
			return hasSleepingBag ? PlayerStatConstants.STAMINA_GAINED_FROM_NAP_2 : PlayerStatConstants.STAMINA_GAINED_FROM_NAP;
		},
		
		getMaxHealth: function (perksComponent) {
			let injuryEffects = perksComponent.getTotalEffect(PerkConstants.perkTypes.injury);
			let healthEffects = perksComponent.getTotalEffect(PerkConstants.perkTypes.health);
			healthEffects = healthEffects === 0 ? 1 : healthEffects;
			return Math.max(PlayerStatConstants.HEALTH_MINIMUM, Math.round(200 * healthEffects * injuryEffects) / 2);
		},
		
		getMaxStamina: function (perksComponent) {
			let staminaEffects = perksComponent.getTotalEffect(PerkConstants.perkTypes.stamina);
			staminaEffects = staminaEffects === 0 ? 1 : staminaEffects;
			let maxHealth = this.getMaxHealth(perksComponent);
			return maxHealth * PlayerStatConstants.HEALTH_TO_STAMINA_FACTOR * staminaEffects;
		},

	};

	return PlayerStatConstants;

});
