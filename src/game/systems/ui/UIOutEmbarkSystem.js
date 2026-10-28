define([
	'ash',
	'text/Text',
	'game/GameGlobals',
	'game/GlobalSignals',
	'game/constants/PlayerStatConstants',
	'game/constants/UIConstants',
	'game/constants/ItemConstants',
	'game/constants/BagConstants',
	'game/nodes/PlayerPositionNode',
	'game/nodes/PlayerLocationNode',
	'game/components/player/BagComponent',
	'game/components/player/ItemsComponent',
	'game/components/player/StaminaComponent',
	'game/components/common/CampComponent',
], function (
	Ash, Text, GameGlobals, GlobalSignals, PlayerStatConstants, UIConstants, ItemConstants, BagConstants,
	PlayerPositionNode, PlayerLocationNode,
	BagComponent, ItemsComponent, StaminaComponent, CampComponent
) {
	var UIOutEmbarkSystem = Ash.System.extend({
		
		engine: null,
		
		playerPosNodes: null,
		playerLocationNodes: null,
		
		// TODO create nice transitions for leaving camp
	
		constructor: function (resourceHelper) {
			this.initElements();
			return this;
		},
	
		addToEngine: function (engine) {
			this.playerPosNodes = engine.getNodeList(PlayerPositionNode);
			this.playerLocationNodes = engine.getNodeList(PlayerLocationNode);
			GlobalSignals.add(this, GlobalSignals.tabInitSignal, this.onTabInit)
			GlobalSignals.add(this, GlobalSignals.tabChangedSignal, this.onTabChanged)
			GlobalSignals.add(this, GlobalSignals.pageSetUpSignal, this.setupElements)
			
			this.engine = engine;
		},

		removeFromEngine: function (engine) {
			this.playerPosNodes = null;
			this.playerLocationNodes = null;
			this.engine = null;
			GlobalSignals.removeAll(this);
		},
		
		initElements: function () {
			let resNames = this.getResNamesWithCurrency();
			for (let key in resNames) {
				let name = resNames[key];
				let indicatorEmbark = UIConstants.createResourceIndicator(name, true, "embark-resources-" + name, true, false, false, false);
				$("#embark-resources").append(
					"<tr id='embark-assign-" + name + "'>" +
					"<td class='dimmable'>" + indicatorEmbark + "</td>" +
					"<td><div class='stepper' id='stepper-embark-" + name + "'></div></td>" +
					"</tr>"
				);
			}
		},
		
		setupElements: function () {
			this.registerStepperListeners("#embark-resources");
		},
		
		initLeaveCampRes: function () {
			if (!GameGlobals.gameState.uiStatus.leaveCampRes) return;
			let resNames = this.getResNamesWithCurrency();
			for (let key in resNames) {
				let name = resNames[key];
				let oldVal = GameGlobals.gameState.uiStatus.leaveCampRes[name];
				let campVal = this.getCampValue(name);
				if (oldVal && oldVal > 0) {
					let value = Math.floor(Math.min(oldVal, campVal));
					$("#stepper-embark-" + name + " input").val(value);
				}
			}
		},
		
		initLeaveCampItems: function () {
			if (!GameGlobals.gameState.uiStatus.leaveCampItems) return;
			let itemsComponent = this.playerPosNodes.head.entity.get(ItemsComponent);
			for (let key in GameGlobals.gameState.uiStatus.leaveCampItems) {
				let itemID = key;
				let oldVal = GameGlobals.gameState.uiStatus.leaveCampItems[itemID];
				if (!oldVal) continue;
				let ownedCount = itemsComponent.getCountByIdAndStatus(itemID, false, true);
				if (ownedCount < 1) continue;
				let item = ItemConstants.getItemDefinitionByID(itemID);
				if (!item) continue;
				if (item.equippable) {
					let isEquipped = itemsComponent.isEquipped(item);
					if (isEquipped) continue;
					let equipmentComparison = itemsComponent.getEquipmentComparison(item);
					if (equipmentComparison < 0) continue;
				}
				let value = Math.floor(Math.min(oldVal, ownedCount));
				$("#stepper-embark-" + itemID + " input").val(value);
			}
		},
		
		refresh: function () {
			$("#tab-header h2").text(Text.t("ui.main.tab_embark_header"));
			if (!this.playerLocationNodes.head) return;
			this.updateSteppers();
		},
		
		updateSteppers: function () {
			var campResources = GameGlobals.resourcesHelper.getCurrentStorage();
			var campResourcesAcc = GameGlobals.resourcesHelper.getCurrentStorageAccumulation(false);
			var bagComponent = this.playerPosNodes.head.entity.get(BagComponent);
			var selectedCapacity = 0;
			
			var selectedWater = 0;
			var selectedFood = 0;

			let sys = this;
			
			// Resource steppers
			$.each($("#embark-resources tr"), function () {
				let resourceName = $(this).attr("id").split("-")[2];
				let isCurrency = resourceName == "currency";
				let campVal = sys.getCampValue(resourceName);
				let visible = campVal > 0;
				let inputMax = Math.min(Math.floor(campVal));
				GameGlobals.uiFunctions.toggle($(this), visible);
				if (visible) {
					var stepper = $(this).children("td").children(".stepper");
					var inputMin = 0;
					var val = $(this).children("td").children(".stepper").children("input").val();
					GameGlobals.uiFunctions.updateStepper("#" + $(stepper).attr("id"), val, inputMin, inputMax)
					let selectedAmount = Math.max(0, val);
					if (!isCurrency) selectedCapacity += selectedAmount * BagConstants.getResourceCapacity(resourceName);
					
					$(this).toggleClass("container-dimmed", val <= 0 || inputMax <= 0);
					
					if (resourceName === resourceNames.water)
						selectedWater = selectedAmount;
					if (resourceName === resourceNames.food)
						selectedFood = selectedAmount;
				}
			});
			
			// Items steppers
			let selectedItemsByCategory = {}; 
			let itemsComponent = this.playerPosNodes.head.entity.get(ItemsComponent);
			var visibleItemTRs = 0;
			$.each($("#embark-items table tr"), function () {
				let itemID = $(this).attr("id").split("-")[2];
				let count = itemsComponent.getCountById(itemID, true);
				let item = itemsComponent.getItem(itemID, null, true, true);
				let category = ItemConstants.getItemCategory(item);
				if (item && item.equipped) count -= 1;
				let visible = count > 0;
				if (visible) visibleItemTRs++;
				GameGlobals.uiFunctions.toggle($(this), visible);

				if (visible) {
					let stepper = $(this).children("td").children(".stepper");
					let inputMin = 0;
					let inputMax = Math.min(Math.floor(count));
					let inputValue = $(stepper).children("input").val();
					let val = Math.max(inputValue, inputMin);
					GameGlobals.uiFunctions.updateStepper("#" + $(stepper).attr("id"), val, inputMin, inputMax)
					let selectedAmount = Math.max(0, $(stepper).children("input").val());

					if (!selectedItemsByCategory[category]) selectedItemsByCategory[category] = 0;
					selectedItemsByCategory[category] += selectedAmount;

					selectedCapacity += selectedAmount * BagConstants.getItemCapacity(itemsComponent.getItem(itemID, null, true, true));
					
					$(this).toggleClass("container-dimmed", val <= 0 || inputMax <= 0);
				}
			});

			// Item category headers
			$.each($("#embark-items .collapsible-header"), function () {
				let category = $(this).attr("data-item-category");
				let $label = $(this).find(".header-count");
				$label.text("(" + (selectedItemsByCategory[category] || 0) + ")");
			});
			
			GameGlobals.uiFunctions.toggle("#embark-items-container", visibleItemTRs > 0);
			GlobalSignals.updateButtonsSignal.dispatch();
			
			bagComponent.selectedCapacity = selectedCapacity;
			$("#embark-bag .value").text(UIConstants.roundValue(bagComponent.selectedCapacity * 10) / 10, true, true);
			$("#embark-bag .value-total").text(UIConstants.getBagCapacityDisplayValue(bagComponent));
			
			this.updateWarning(campResourcesAcc, campResources, selectedWater, selectedFood);
		},
		
		updateWarning: function (campResourcesAcc, campResources, selectedWater, selectedFood) {
			var staminaComponent = this.playerPosNodes.head.entity.get(StaminaComponent);
			var campComponent = this.playerLocationNodes.head.entity.get(CampComponent);
			var itemsComponent = this.playerPosNodes.head.entity.get(ItemsComponent);
			if (!campComponent) return;

			let warningTextKey = "";

			var campPopulation = Math.floor(campComponent.population);
			
			let hasBrokenItem = false;
			let hasWornItem = false;

			if (itemsComponent) {
				let carried = itemsComponent.getAll(false, false);
				for (let i = 0; i < carried.length; i++) {
					let item = carried[i];
					if (!item.equipped) continue;
					if (item.broken) {
						hasBrokenItem = true;
					}

					let wearPercent = ItemConstants.getWearPercentage(item);
					if (wearPercent > 90) {
						hasWornItem = true;
					}
				}
			}

			if (staminaComponent.stamina < PlayerStatConstants.getStaminaWarningLimit(staminaComponent) * 2) {
				warningTextKey = "ui.embark.warning_low_stamina_description";
			} else if (selectedWater < 1 || selectedFood < 1) {
				warningTextKey = "ui.embark.warning_low_supplies_description";
			} else if (hasBrokenItem) {
				warningTextKey = "ui.embark.warning_broken_item_description";
			} else if (hasWornItem) {
				warningTextKey = "ui.embark.warning_worn_item_description";
			} else if (campPopulation >= 1) {
				var remainingWater = campResources.resources.getResource(resourceNames.water) - selectedWater;
				var remainingFood = campResources.resources.getResource(resourceNames.food) - selectedFood;
				var isWaterDecreasing = campResourcesAcc.resourceChange.getResource(resourceNames.water) < 0;
				var isFoodDecreasing = campResourcesAcc.resourceChange.getResource(resourceNames.food) < 0;
				if ((isWaterDecreasing && selectedWater > 0 && remainingWater <= campPopulation) || remainingWater < 1) {
					warningTextKey = "ui.embark.warning_low_water_description";
				}
				else if ((isFoodDecreasing && selectedFood > 0 && remainingFood <= campPopulation) || remainingFood < 1) {
					warningTextKey = "ui.embark.warning_low_food_description";
				}
			}
			
			$("#embark-warning").text(Text.t(warningTextKey));
			GameGlobals.uiFunctions.toggle("#embark-warning", warningTextKey.length > 0);
		},
		
		regenrateEmbarkItems: function () {
			$("#embark-items").empty();

			let div = "<div class='collapsible-container-group'>";

			let itemsComponent = this.playerPosNodes.head.entity.get(ItemsComponent);
			let uniqueItems = itemsComponent.getUniqueByID(true);
			uniqueItems = uniqueItems.sort(UIConstants.sortItemsByType);
			uniqueItems = uniqueItems.filter(item => !item.broken);

			let uniqueItemsByCategory = {};

			for (let i = 0; i < uniqueItems.length; i++) {
				let itemVO = uniqueItems[i];
				let type = itemVO.type;
				let category = ItemConstants.getItemCategory(itemVO);

				// types you can't select
				if (type === ItemConstants.itemTypes.uniqueEquipment) continue;
				if (type === ItemConstants.itemTypes.artefact) continue;
				if (type === ItemConstants.itemTypes.trade) continue;
				if (type === ItemConstants.itemTypes.note) continue;

				if (type === ItemConstants.itemTypes.voucher) {
					let baseItemId = ItemConstants.getBaseItemID(itemVO.id);
					let useAction = "use_item_" + baseItemId;
					let useActionReqs = GameGlobals.playerActionsHelper.getReqs(useAction);
					if (useActionReqs && useActionReqs.inCamp) continue;
				}

				if (!uniqueItemsByCategory[category]) uniqueItemsByCategory[category] = [];
				uniqueItemsByCategory[category].push(itemVO);
			}

			for (let category in uniqueItemsByCategory) {
				let table = "<table id='emark-items-" + category + "' data-item-category='" + category + "' class='fullwidth'>";
				let items = uniqueItemsByCategory[category];

				for (let i = 0; i < items.length; i++) {
					let itemVO = items[i];
					let itemName = ItemConstants.getItemDisplayName(itemVO);
					
					let count = itemsComponent.getCount(itemVO, true);
					let showCount = itemVO.equipped ? count - 1 : count;
					if (itemVO.equipped && count === 1) continue;

					table +=
						"<tr id='embark-assign-" + itemVO.id + "'>" +
						"<td class='dimmable horizontal-icon-label-container'><img src='" + itemVO.icon + "'/><span class='label'>" + itemName + "</span></td>" +
						"<td><div class='stepper' id='stepper-embark-" + itemVO.id + "'></div></td>" +
						"<td class='list-amount dimmable'><span> / " + showCount + "</span></div></td>" +
						"</tr>";
				}

				table += "</table>";

				let isOpenByDefault = category == ItemConstants.itemCategories.consumable;
				let itemTypeName = ItemConstants.getItemCategoyDisplayName(category);
				let header = "<p class='collapsible-header' data-item-category='" + category + "'>" + itemTypeName + " <span class='header-count'>0</span></p>"
				let content = "<div class='collapsible-content'>" + table + "</div>"
				div += "<div class='collapsible-container' id='embark-items-category-" + category + "' data-start-open='" + isOpenByDefault + "'>" + header + content + "</div>";
			}

			div += "</div>";

			$("#embark-items").append(div);

			GameGlobals.uiFunctions.registerCollapsibleContainerListeners("#embark-items");
			GameGlobals.uiFunctions.generateSteppers("#embark-items");
			GameGlobals.uiFunctions.registerStepperListeners("#embark-items");
			this.registerStepperListeners("#embark-items");
		},
		
		saveSelections: function () {
			$.each($("#embark-resources tr"), function () {
				let resourceName = $(this).attr("id").split("-")[2];
				let selectedVal = parseInt($(this).children("td").children(".stepper").children("input").val());
				GameGlobals.gameState.uiStatus.leaveCampRes[resourceName] = selectedVal;
			});
			
			$.each($("#embark-items table tr"), function () {
				let itemID = $(this).attr("id").split("-")[2];
				let selectedVal = parseInt($(this).children("td").children(".stepper").children("input").val());
				GameGlobals.gameState.uiStatus.leaveCampItems[itemID] = selectedVal;
			});
			
			let itemsComponent = this.playerPosNodes.head.entity.get(ItemsComponent);
			let equipment = itemsComponent.getEquipped();
			for (let i = 0; i < equipment.length; i++) {
				let item = equipment[i];
				let val = GameGlobals.gameState.uiStatus.leaveCampItems[item.id] || 0;
				GameGlobals.gameState.uiStatus.leaveCampItems[item.id] = val + 1;
			}
		},

		getCampValue: function (resourceName) {
			let campResources = GameGlobals.resourcesHelper.getCurrentStorage();
			let campCurrency = GameGlobals.resourcesHelper.getCurrentCurrency();
			let isCurrency = resourceName == "currency";
			return isCurrency ? campCurrency.currency : campResources.resources.getResource(resourceName);
		},

		getResNamesWithCurrency: function () {
			let resNames = Object.assign({}, resourceNames);
			resNames["currency"] = "currency";
			return resNames;
		},
		
		registerStepperListeners: function (scope) {
			var sys = this;
			$(scope + " input.amount").change(function (e) {
				sys.updateSteppers();
			});
		},

		onTabInit: function (tabID) {
			if (tabID !== GameGlobals.uiFunctions.elementIDs.tabs.embark) return;

			let posComponent = this.playerPosNodes.head.position;
			if (!posComponent.inCamp) return;
			
			this.regenrateEmbarkItems();
			this.initLeaveCampRes();
			this.initLeaveCampItems();
		},
		
		onTabChanged: function () {
			if (GameGlobals.gameState.uiStatus.currentTab !== GameGlobals.uiFunctions.elementIDs.tabs.embark) {
				if (this.wasActive) {
					this.saveSelections();
				}
				this.wasActive = false;
				return;
			}
			
			this.wasActive = true;

			this.refresh();
		},
		
		
	});

	return UIOutEmbarkSystem;
});
