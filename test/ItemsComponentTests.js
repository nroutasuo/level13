define([
	'game/components/player/ItemsComponent',
	'game/constants/ItemConstants'
], function (ItemsComponent, ItemConstants) {

	QUnit.module("game/components/player/ItemsComponent");

	// bike helmet (high quality) and gas mask both give defence +6, the gas mask also has other stats
	let equippedHeadAfterEquipBest = function (assert, ids) {
		let itemsComponent = new ItemsComponent();
		let items = ids.map(function (id) {
			let item = ItemConstants.getNewItemInstanceByID(id, id == "clothing_head_25" ? 80 : 50);
			item.carried = true;
			itemsComponent.addItem(item, true);
			return item;
		});
		let def = ItemConstants.itemBonusTypes.fight_def;
		assert.equal(ItemConstants.getCurrentBonus(items[0], def), ItemConstants.getCurrentBonus(items[1], def), "precondition: equal defence");
		itemsComponent.autoEquipByBonusType(def, true);
		return itemsComponent.getEquipped(ItemConstants.itemTypes.clothing_head)[0].id;
	};

	QUnit.test("equip best breaks a tie on other stats", function (assert) {
		assert.equal(equippedHeadAfterEquipBest(assert, ["clothing_head_25", "clothing_head_4"]), "clothing_head_4");
		assert.equal(equippedHeadAfterEquipBest(assert, ["clothing_head_4", "clothing_head_25"]), "clothing_head_4");
	});
});
