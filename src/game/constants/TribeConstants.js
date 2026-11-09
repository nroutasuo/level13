define(['ash', 'game/constants/OccurrenceConstants', 'game/constants/UIConstants'], function (Ash, OccurrenceConstants, UIConstants) {
	
	let TribeConstants = {
		
		milestones: [
			{
				name: "lone camp",
				nameKey: "ui.milestones.milestone_0_name",
				descriptionKey: "ui.milestones.milestone_0_description",
				maxRumours: 100,
				maxEvidence: 100,
				maxHope: 0,
				maxInsight: 100,
				baseReputation: 0,
			},
			{
				name: "small settlement",
				nameKey: "ui.milestones.milestone_1_name",
				descriptionKey: "ui.milestones.milestone_1_description",
				maxRumours: 500,
				maxEvidence: 500,
				maxHope: 1,
				maxInsight: 100,
				baseReputation: 1,
				unlockedEvents: [ OccurrenceConstants.campOccurrenceTypes.raid ],
			},
			{
				name: "multi-level collective",
				nameKey: "ui.milestones.milestone_2_name",
				descriptionKey: "ui.milestones.milestone_2_description",
				maxRumours: 800,
				maxEvidence: 500,
				maxHope: 10,
				maxInsight: 100,
				baseReputation: 2,
			},
			{
				name: "sanguine tribe",
				nameKey: "ui.milestones.milestone_3_name",
				descriptionKey: "ui.milestones.milestone_3_description",
				maxRumours: 2000,
				maxEvidence: 1000,
				maxHope: 100,
				maxInsight: 100,
				baseReputation: 3,
			},
			{
				name: "city within the City",
				nameKey: "ui.milestones.milestone_4_name",
				descriptionKey: "ui.milestones.milestone_4_description",
				maxRumours: 3000,
				maxEvidence: 1500,
				maxHope: 300,
				maxInsight: 100,
				baseReputation: 4,
				unlockedFeatures: [ UIConstants.UNLOCKABLE_FEATURE_WORKER_AUTO_ASSIGNMENT ],
			},
			{
				name: "multiplex society",
				nameKey: "ui.milestones.milestone_5_name",
				descriptionKey: "ui.milestones.milestone_5_description",
				maxRumours: 8000,
				maxEvidence: 2000,
				maxHope: 600,
				maxInsight: 100,
				baseReputation: 5,
			},
			{
				name: "dominant state",
				nameKey: "ui.milestones.milestone_6_name",
				descriptionKey: "ui.milestones.milestone_6_description",
				maxRumours: 15000,
				maxEvidence: 3000,
				maxHope: 1000,
				maxInsight: 100,
				baseReputation: 6,
			},
			{
				name: "civilization rebuilt",
				nameKey: "ui.milestones.milestone_7_name",
				descriptionKey: "ui.milestones.milestone_7_description",
				maxRumours: 20000,
				maxEvidence: 4000,
				maxHope: 1500,
				maxInsight: 100,
				baseReputation: 8,
			},
		],
		
		luxuryType: {
			// consumable
			CHOCOLATE: "CHOCOLATE",
			COFFEE: "COFFEE",
			HONEY: "HONEY",
			OLIVES: "OLIVES",
			SALT: "SALT",
			SPICES: "SPICES",
			TEA: "TEA",
			TOBACCO: "TOBACCO",
			TRUFFLES: "TRUFFLES",
			// materials
			AMBER: "AMBER",
			DIAMONDS: "DIAMONDS",
			EMERALDS: "EMERALDS",
			GOLD: "GOLD",
			IVORY: "IVORY",
			JADE: "JADE",
			PEARLS: "PEARLS",
			SILVER: "SILVER",
		},
		
		possibleLuxuriesByCampOrdinal: [
			{ campOrdinal: 3, possibleLuxuries: [ "CHOCOLATE", "COFFEE", "TEA", "DIAMONDS", "JADE" ] },
			{ campOrdinal: 6, possibleLuxuries: [ "COFFEE", "SALT", "TEA", "AMBER", "GOLD", "JADE", "SILVER", "EMERALDS" ] },
			{ campOrdinal: 8, possibleLuxuries: [ "COFFEE", "HONEY", "TRUFFLES", "OLIVES", "SALT", "AMBER", "PEARLS" ] },
			{ campOrdinal: 10, possibleLuxuries: [ "CHOCOLATE", "COFFEE", "SPICES", "TOBACCO", "DIAMONDS", "EMERALDS", "GOLD", "SILVER" ] },
			{ campOrdinal: 13, possibleLuxuries: [ "CHOCOLATE", "COFFEE", "IVORY", "TOBACCO" ] },
			{ campOrdinal: 15, possibleLuxuries: [ "CHOCOLATE", "COFFEE", "HONEY", "OLIVES", "IVORY", "PEARLS", "SPICES" ] },
		],
		
		init: function () {
			for (let i = 0; i < this.milestones.length; i++) {
				this.milestones[i].index = i;
			}
		},
		
		getMilestone: function (i) {
			let milestone = this.milestones[i] || {};
			milestone.index = i;
			return milestone;
		},
		
		getPreviousMilestone: function (milestone) {
			let previousIndex = milestone.index - 1;
			if (previousIndex < 0) return null;
			return this.milestones[previousIndex];
		},
		
		getNextMilestone: function (milestone) {
			let nextIndex = milestone.index + 1;
			if (nextIndex >= this.milestones.length) return null;
			return this.milestones[nextIndex];
		},
		
		getPossibleLuxuriesByCampOrdinal: function (campOrdinal) {
			for (let i = 0; i < this.possibleLuxuriesByCampOrdinal.length; i++) {
				let entry = this.possibleLuxuriesByCampOrdinal[i];
				if (entry.campOrdinal == campOrdinal) {
					return entry.possibleLuxuries;
				}
			}
			return [];
		},
		
		getMaxNumAvailableLuxuryResources: function (campOrdinal) {
			let result = 0;
			for (let i = 0; i < this.possibleLuxuriesByCampOrdinal.length; i++) {
				let entry = this.possibleLuxuriesByCampOrdinal[i];
				if (entry.campOrdinal <= campOrdinal) {
					result++;
				}
			}
			return result;
		},
		
		getLuxuryDisplayName: function (luxuryType) {
			switch (luxuryType) {
				case TribeConstants.luxuryType.HONEY: return "honey";
				case TribeConstants.luxuryType.OLIVES: return "olives";
				case TribeConstants.luxuryType.TRUFFLES: return "truffles";
				case TribeConstants.luxuryType.CHOCOLATE: return "chocolate";
				case TribeConstants.luxuryType.COFFEE: return "coffee";
				case TribeConstants.luxuryType.SPICES: return "spices";
				case TribeConstants.luxuryType.TOBACCO: return "tobacco";
				case TribeConstants.luxuryType.TEA: return "tea";
				case TribeConstants.luxuryType.AMBER: return "amber";
				case TribeConstants.luxuryType.PEARLS: return "pearls";
				case TribeConstants.luxuryType.IVORY: return "ivory";
				case TribeConstants.luxuryType.SALT: return "salt";
				case TribeConstants.luxuryType.DIAMONDS: return "diamonds";
				case TribeConstants.luxuryType.EMERALDS: return "emeralds";
				case TribeConstants.luxuryType.GOLD: return "gold";
				case TribeConstants.luxuryType.JADE: return "jade";
				case TribeConstants.luxuryType.SILVER: return "silver";
				
				default:
					log.w("unknown luxury resource type: " + luxuryType);
					return luxuryType;
			}
		},
		
	};
	
	TribeConstants.init();
	
	return TribeConstants;
	
});
