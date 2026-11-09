// Checks hunger & thirst when exploring and determines when, and how, the player faints
define([
	'ash',
	'utils/MathUtils',
	'game/GameGlobals',
	'game/GlobalSignals',
	'game/constants/GameConstants',
	'game/constants/LogConstants',
	'game/constants/PerkConstants',
	'game/constants/PositionConstants',
	'game/constants/UIConstants',
	'game/nodes/player/PlayerResourcesNode',
	'game/nodes/player/PlayerStatsNode',
	'game/nodes/sector/SectorNode',
	'game/nodes/PlayerLocationNode',
	'game/nodes/NearestCampNode',
	'game/nodes/LastVisitedCampNode',
	'game/components/common/PositionComponent',
	'game/components/common/CampComponent',
	'game/components/sector/SectorFeaturesComponent',
	'game/components/sector/SectorStatusComponent',
	'game/components/sector/MovementOptionsComponent',
	'game/components/player/PlayerActionResultComponent',
	'game/systems/PlayerPositionSystem'
], function (Ash,
	MathUtils,
	GameGlobals,
	GlobalSignals,
	GameConstants,
	LogConstants,
	PerkConstants,
	PositionConstants,
	UIConstants,
	PlayerResourcesNode,
	PlayerStatsNode,
	SectorNode,
	PlayerLocationNode,
	NearestCampNode,
	LastVisitedCampNode,
	PositionComponent,
	CampComponent,
	SectorFeaturesComponent,
	SectorStatusComponent,
	MovementOptionsComponent,
	PlayerActionResultComponent,
	PlayerPositionSystem
) {
	var FaintingSystem = Ash.System.extend({
		
		playerResourcesNodes: null,
		playerStatsNodes: null,
		playerLocationNodes: null,
		lastVisitedCampNodes: null,
		nearestCampNodes: null,
		sectorNodes: null,

		constructor: function () { },

		addToEngine: function (engine) {
			this.engine = engine;
			this.playerResourcesNodes = engine.getNodeList(PlayerResourcesNode);
			this.playerStatsNodes = engine.getNodeList(PlayerStatsNode);
			this.playerLocationNodes = engine.getNodeList(PlayerLocationNode);
			this.lastVisitedCampNodes = engine.getNodeList(LastVisitedCampNode);
			this.nearestCampNodes = engine.getNodeList(NearestCampNode);
			this.sectorNodes = engine.getNodeList(SectorNode);
		},

		removeFromEngine: function (engine) {
			this.engine = null;
			this.playerResourcesNodes = null;
			this.playerStatsNodes = null;
			this.playerLocationNodes = null;
			this.lastVisitedCampNodes = null;
			this.nearestCampNodes = null;
			this.sectorNodes = null;
		},
		
		despair: function (isFight) {
			if (this.isInCampOrCampSector()) {
				log.w("tried to despair but player is already in camp", this);
				return;
			}

			let allowRescue = !isFight;
			let handleResults = !isFight;

			let moveCost = GameGlobals.playerHelper.getCurrentMoveCost();
			
			let hasFood = this.playerResourcesNodes.head.resources.resources.getResource(resourceNames.food) >= 1;
			let hasWater = this.playerResourcesNodes.head.resources.resources.getResource(resourceNames.water) >= 1;
			let hasStamina = this.playerStatsNodes.head.stamina.stamina > moveCost.stamina;
			let canMove = this.playerLocationNodes.head.entity.get(MovementOptionsComponent).canMove();
			
			if (!isFight && hasFood && hasWater && hasStamina && canMove) {
				log.w("tried to despair but player can move", this);
				return;
			}

			let campSector = this.getFadeoutCampSector();

			let msgMain = { textFragments: [] };
			let msgLog = "ui.exploration.despair_log_message_default";
			
			let msgAdjective = "ui.exploration.despair_reason_adjective_default";
			if (!hasFood) msgAdjective = "ui.exploration.despair_reason_adjective_no_food";
			if (!hasWater) msgAdjective = "ui.exploration.despair_reason_adjective_no_water";

			msgMain.textFragments.push({ textKey: "ui.exploration.despair_message_intro", textParams: { adjective: msgAdjective } });

			if (allowRescue && campSector) {
				// rescued by luck perks: back to nearest camp, keep items, maybe injured
				let perksComponent = this.playerStatsNodes.head.perks;
				let playerLuck = perksComponent.getTotalEffect(PerkConstants.perkTypes.luck);
				let hasRestartPerk = perksComponent.hasOneOfPerks(PerkConstants.restartPerkIDs);
				if (hasRestartPerk && Math.random() < playerLuck / 100) {
					let restarPerk = perksComponent.getOneOfPerks(PerkConstants.restartPerkIDs);
					let perkName = UIConstants.getPerkDisplayName(restarPerk);
					msgMain.textFragments.push({ textKey: "ui.exploration.despair_message_rescue_perk", textParams: { perk: perkName } });
					msgLog = "ui.exploration.despair_log_message_rescued";
					this.fadeOut(msgMain, msgLog, handleResults, campSector, 0, 0.25, 0, 0);
					return;
				}
				
				// rescued by explorers: back to nearest camp, keep items, maybe injured
				let hasExplorers = this.playerStatsNodes.head.explorers.getParty().length > 0;
				if (hasExplorers && Math.random() < 0.1) {
					let party = this.playerStatsNodes.head.explorers.getParty();
					let explorer = party[MathUtils.randomIntBetween(0, party.length)];
					msgMain.textFragments.push({ textKey: "ui.exploration.despair_message_rescue_explorer", textParams: { explorer: explorer.name }});
					msgLog = "ui.exploration.despair_log_message_rescued";
					this.fadeOut(msgMain, msgLog, handleResults, campSector, 0, 0.5, 0, 0);
					return;
				}
				
				// rescued by camp inhabitants: back to nearest camp, keep items, get injured
				let hasCampOnLevel = this.nearestCampNodes.head !== null;
				let distanceToCamp = GameGlobals.playerHelper.getDistanceToCamp();
				let workerRescueProbability = MathUtils.map(distanceToCamp, 10, 1, 0.1, 0.5);
				if (hasCampOnLevel && this.nearestCampNodes.head.camp.population >= 2 && distanceToCamp < 10 && Math.random() < workerRescueProbability) {
					msgMain.textFragments.push({ textKey: "ui.exploration.despair_message_rescue_inhabitants"});
					msgLog = "ui.exploration.despair_log_message_rescued";
					this.fadeOut(msgMain, msgLog, handleResults, campSector, 0, 1, 0, 0);
					return;
				}
				
				// rescued by deity: back to nearest camp, keep items, maybe injured
				let hasDeity = GameGlobals.tribeHelper.hasDeity();
				if (hasDeity && Math.random() < 0.1) {
					msgMain.textFragments.push({ textKey: "ui.exploration.despair_message_rescue_deity"});
					msgLog = "ui.exploration.despair_log_message_rescued";
					this.fadeOut(msgMain, msgLog, handleResults, campSector, 0, 0.5, 0, 0);
					return;
				}
			}

			// pass out and teleport to camp: lose items, injury
			if (campSector) {
				msgMain.textFragments.push({ textKey: "ui.exploration.despair_message_norescue_camp"});
				msgLog = "ui.exploration.despair_log_message_default";
				this.fadeOut(msgMain, msgLog, handleResults, campSector, 1, 1, 0.5, 0.25);
				return;
			}
			
			// pass out and teleport to nearest safe sector (with scavengable food & water)
			let sector = this.getFadeOutOutsideSector();
			msgMain.textFragments.push({ textKey: "ui.exploration.despair_message_norescue_nocamp"});
			msgLog = "ui.exploration.despair_log_message_nocamp";
			this.fadeOut(msgMain, msgLog, handleResults, sector, 1, 0, 0, 0);
		},
		
		fadeOut: function (msg, msgLog, handleResults, sector, loseInventoryProbability, injuryProbability, loseAugmentationProbability, loseExplorerProbability) {
			var sys = this;
			
			var finalStep = function () {
				GameGlobals.uiFunctions.hideGame(false, false);
				setTimeout(function () {
					setTimeout(function () {
						log.i("show game", this)
						GameGlobals.uiFunctions.showGame(true);
					}, 750);
					GameGlobals.playerActionFunctions.passTime(60);
					sys.teleport(sector, msgLog);
					sys.save();
				}, 250);
			};
			
			if (handleResults) {
				var resultVO = GameGlobals.playerActionResultsHelper.getFadeOutResults("despair", loseInventoryProbability, injuryProbability, loseAugmentationProbability, loseExplorerProbability);
				this.playerResourcesNodes.head.entity.add(new PlayerActionResultComponent(resultVO));
				var resultPopUpCallback = function (isTakeAll) {
					GameGlobals.playerActionResultsHelper.collectRewards(isTakeAll, resultVO);
					finalStep();
				};
				GameGlobals.playerActionResultsHelper.preCollectRewards(resultVO);
				GameGlobals.uiFunctions.showResultPopup("ui.exploration.despair_popup_title", msg, resultVO, resultPopUpCallback);
			} else {
				finalStep();
			}
		},
		
		teleport: function (sector, msgLog) {
			let sys = this;
			let playerPosition = this.playerResourcesNodes.head.entity.get(PositionComponent);
			let sectorPosition = sector.get(PositionComponent);
			playerPosition.level = sectorPosition.level;
			playerPosition.sectorX = sectorPosition.sectorX;
			playerPosition.sectorY = sectorPosition.sectorY;
			
			if (GameGlobals.logInfo) log.i("faint teleport " + sectorPosition);
			
			// TODO make neater way to request position update - needs to happen before enterCamp which relies on nearest camp node
			this.engine.getSystem(PlayerPositionSystem).updateSectors();
			
			setTimeout(function () {
				if (sector.has(CampComponent)) {
					GameGlobals.playerActionFunctions.enterCamp(true);
				} else {
					if (GameGlobals.logWarnings) log.w("Fainting target sector has no CampComponent");
				}
				sys.playerStatsNodes.head.stamina.limitStamina(sys.playerStatsNodes.head.maxStamina / 2);
				sys.log(msgLog);
			}, 100);
		},
	
		log: function (msg) {
			if (!msg) return;
			let playerPosition = this.playerResourcesNodes.head.entity.get(PositionComponent);
			let position = playerPosition.getPosition();
			position.inCamp = true;
			let options = { position: position };
			options.position = position;
			GameGlobals.playerHelper.addLogMessage(LogConstants.getUniqueID(), msg, options);
			this.lastMsgTimeStamp = new Date().getTime();
		},
		
		save: function () {
			GlobalSignals.saveGameSignal.dispatch(GameConstants.SAVE_SLOT_DEFAULT, false);
		},

		getFadeoutCampSector: function () {
			if (this.lastVisitedCampNodes.head !== null) {
				return this.lastVisitedCampNodes.head.entity;
			}
			 
			let startSector = GameGlobals.levelHelper.getSectorByPosition(13, 0, 0)
			if (startSector.has(CampComponent)) {
				return startSector;
			}

			return null;
		},

		getFadeOutOutsideSector: function () {
			let playerPosition = this.playerResourcesNodes.head.entity.get(PositionComponent);
			let nearestKnownSafeSector;
			let nearestKnownSafeSectorDist = 100;
			let nearestVisitedSafeSector;
			let nearestVisitedSafeSectorDist = 100;
			
			for (let node = this.sectorNodes.head; node; node = node.next) {
				let isCorrectLevel = node.position.level === playerPosition.level;

				let isVisited = GameGlobals.sectorHelper.isVisited(node.entity);
				if (!isVisited) continue;
				let isSafe = this.isSectorSafe(node.entity);
				if (!isSafe) continue;

				let dist = PositionConstants.getDistanceTo(playerPosition.getPosition(), node.position.getPosition()) * (isCorrectLevel ? 1000 : 1);

				if (dist < nearestVisitedSafeSectorDist) {
					nearestVisitedSafeSector = node.entity;
					nearestVisitedSafeSectorDist = dist;
				}
				
				let isKnownSafe = this.isSectorKnownSafe(node.entity);
				if (dist < nearestKnownSafeSectorDist) {
					nearestKnownSafeSector = node.entity;
					nearestKnownSafeSectorDist = dist;
				}
			}

			return nearestKnownSafeSector || nearestVisitedSafeSector;
		},
		
		isSectorSafe: function (sector) {
			let featuresComponent = sector.get(SectorFeaturesComponent);
			let sectorResourcesSca = featuresComponent.resourcesScavengable;
			let sectorResourcesCo = featuresComponent.resourcesCollectable;
			let hasFood = sectorResourcesSca.getResource(resourceNames.food) > 0 || sectorResourcesCo.getResource(resourceNames.food) > 0;
			if (!hasFood) return false;
			let hasWater = sectorResourcesSca.getResource(resourceNames.water) > 0 || sectorResourcesCo.getResource(resourceNames.water) > 0;
			if (!hasWater) return false;
			
			if (featuresComponent.hasHazards()) return false;

			return true;
		},
		
		isSectorKnownSafe: function (sector) {
			var discoveredResources = sector.get(SectorStatusComponent).discoveredResources;
			var knownSectorSafe = discoveredResources.indexOf(resourceNames.food) >= 0 && discoveredResources.indexOf(resourceNames.water) >= 0;
			return knownSectorSafe;
		},
		
		isInCampOrCampSector: function () {
			var playerPosition = this.playerResourcesNodes.head.entity.get(PositionComponent);
			if (playerPosition.inCamp) return true;
			if (this.playerLocationNodes.head.entity.has(CampComponent)) return true;
			return false;
		},

	});

	return FaintingSystem;
});
