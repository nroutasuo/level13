define(['ash'], function (Ash) {
	
	let EnemyVO = Ash.Class.extend({
	
		id: "",
		name: "",
		environment: [], // determines what kind of sectors it can appear on (can contain both required (0) or preferred (1) environment tags)
		tags: [], // mostly empty but can trigger story flags or select for texts
		att: 0,
		def: 0,
		speed: 0,
		maxHP: 100,
		maxShield: 100,
		rarity: 0, // 0-100 where 1 is normal, 0 not allowed to be restricted by district, and >1 increasingly rare
		isUnique: false, // unique enemies cannot appear in random counters (only scripted ones)
		
		nouns: [],
		groupN: [],
		activeV: [],
		defeatedV: [],
		size: 1,
		
		droppedResources: [],
		droppedIngredients: [],
		causedInjuryTypes: [],
		curseProbability: 0,
		
		// stat IVs (0-100)
		attIV: 50,
		defIV: 50,
		speedIV: 50,
		
		hp: 100,
		shield: 0,
	
		constructor: function (id, name, environment, nouns, groupN, activeV, defeatedV, size, att, def, hp, shield, speed, rarity, droppedResources, droppedIngredients, causedInjuryTypes) {
			this.id = id;
			this.name = name;
			this.environment = environment;
			this.att = Math.round(att);
			this.def = Math.round(def);
			this.speed = speed || 1;
			this.maxHP = hp;
			this.hp = this.maxHP;
			this.maxShield = shield;
			this.shield = this.maxShield;
			this.rarity = rarity ? Math.min(Math.max(Math.round(rarity), 0), 100) : 0;
			
			this.nouns = nouns || [];
			this.groupN = groupN || [];
			this.activeV = activeV || [];
			this.defeatedV = defeatedV || [];
			this.size = size;
			
			this.droppedResources = droppedResources || [];
			this.droppedIngredients = droppedIngredients || [];
			this.causedInjuryTypes = causedInjuryTypes || null;
			this.curseProbability = 0;
			
			this.tags = [];
			
			this.enemyID = this.name.replace(/ /g, "-") + "-" + this.att + "-" + this.def;
		},
		
		resetHP: function () {
			this.hp = this.maxHP;
		},
		
		resetShield: function () {
			this.shield = this.maxShield;
		},
		
		getIVAverage: function () {
			return Math.round((this.attIV + this.defIV + this.speedIV) / 4);
		},
		
		getAtt: function () {
			return this.getStat(this.att, this.attIV);
		},
		
		getDef: function () {
			return this.getStat(this.def, this.defIV);
		},
		
		getSpeed: function () {
			return Math.round(this.getStat(this.speed * 100, this.speedIV)) / 100;
		},
		
		getStat: function (baseStat, iv) {
			let ivFactor = (iv - 50) * 2 / 100;
			let ivVariation = Math.max(1, baseStat * 0.05);
			let result = baseStat + Math.round(ivFactor * ivVariation);
			if (result < 0) result = 0;
			if (result == 0 && baseStat > 0) result = 1;
			return result;
		},
		
		isMechanical: function () {
			return this.hp <= 0;
		},
	
		toString: function () {
			return this.name;
		},
		
		cloneWithRandomIV: function () {
			return this.cloneWithIVs(
				Math.round(Math.random() * 100),
				Math.round(Math.random() * 100),
				Math.round(Math.random() * 100)
			);
		},

		cloneWithIV: function (iv) {
			return this.cloneWithIVs(iv, iv, iv);
		},

		cloneWithIVs: function (attIV, defIV, speedIV) {
			let clone = new EnemyVO(this.id, this.name, this.environment, this.nouns, this.groupN, this.activeV, this.defeatedV, this.size, this.att, this.def, this.maxHP, this.maxShield, this.speed, this.rarity, this.droppedResources, this.droppedIngredients, this.causedInjuryTypes);
			clone.enemyClass = this.enemyClass;
			clone.curseProbability = this.curseProbability;
			clone.isUnique = this.isUnique;
			clone.tags = this.tags || [];
			clone.attIV = attIV;
			clone.defIV = defIV;
			clone.speedIV = speedIV;
			return clone;
		}
		
	});

	return EnemyVO;
});
