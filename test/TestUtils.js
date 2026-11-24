define([], function () {

	let TestUtils = {

		hasCurrentTestFailedAssertions: function () {
			return QUnit.config.current.assertions.filter((a) => !a.result).length > 0;
		},

		addDetailToOutput: function (s) {
			let output = document.querySelector("#qunit-test-output-" + QUnit.config.current.testId);
			output.appendChild(document.createTextNode(s));
		},

		getMockEngine: function () {
			let engine = {};
			return engine;
		},

		getMockItemsHelper: function () {
			let result = {};
			result.isAvailable = () => false;
			result.getMaxHazardColdForLevel = (campOrdinal) => campOrdinal * 3;
			result.getMaxHazardFloodedForLevel = (campOrdinal) => campOrdinal * 2;
			result.getMaxHazardPoisonForLevel = (campOrdinal) => campOrdinal * 2;
			result.getMaxHazardRadiationForLevel = (campOrdinal) => campOrdinal * 2;
			result.getMinHazardColdForLevel = (campOrdinal) => campOrdinal * 2;
			result.getNewEquipment = (campOrdinal) => [];
			result.getRequiredEquipment = (campOrdinal) => [];
			result.getUsableIngredient = (availableIngredients, rand) => null;
			result.getUsableIngredientForCamp = (availableIngredients, campOrdinal, rand) => null;
			return result;
		},

		// do the same test with different outputs, assert in test callback, different from QUnit.test.each in that everything gets summarized under one test
		each: async function (cases, test) {
			for (let i = 0; i < cases.length; i++) {
				test(cases[i]);
			}
		},

		// do the exact same thing x times, expect no execptios or assert failures
		repeat: async function (assert, times, test) {
			for (let i = 0; i < times; i++) {
				try {
					await test();
				} catch (err) {
					assert.ok(false, "Iteration " + i + " failed: " + err.message);
					return false;
				}

				if (TestUtils.hasCurrentTestFailedAssertions()) {
					return false;
				}
			}
			assert.ok(true, "Passed " + times + " iterations");
			return true;
		},

		propEqualDecomposed: function (assert, actual, expected, subs) {
			for (let key of subs) {
				assert.propEqual(actual[key], expected[key], key);
			}

			let remainingActual = { ...actual };
			let remainingExpected = { ...expected };

			for (let key of subs) {
				delete remainingActual[key];
				delete remainingExpected[key];
			}

			assert.propEqual(remainingActual, remainingExpected, "remaining properties");
		}

	};

	return TestUtils;
});