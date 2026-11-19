define([
	'json!strings/strings.json',
	'json!strings/strings-fi.json',
	'text/Text',
], function (DefaultTextsJSON, FinnishTextsJSON, Text) {

	let supportedStyles = [ "highlight", "nowrap", "meta" ];
	let textSources = [
		{ name: "strings.json", texts: DefaultTextsJSON },
		{ name: "strings-fi.json", texts: FinnishTextsJSON },
	];

	QUnit.module("data/strings", function () {

		QUnit.test("every text style tag is supported and properly paired", function (assert) {
			let tagRegex = /<(\/?)([a-z][a-z0-9-]*)\b([^>]*)(>|$)/gi;

			for (let i = 0; i < textSources.length; i++) {
				let source = textSources[i];
				let texts = Text.getTextsFromJSON(source.texts);

				for (let key in texts) {
					let text = texts[key];
					if (typeof text !== "string") continue;

					let openStyles = [];
					let match;

					while ((match = tagRegex.exec(text)) !== null) {
						let isClosing = match[1] === "/";
						let styleName = match[2];
						let tag = match[0];
						let isLineBreak = !isClosing && styleName === "br" && match[3] === "/";
						if (isLineBreak) continue;

						let description = source.name + " " + key + " " + tag;
						let isSupported = supportedStyles.indexOf(styleName) >= 0;
						assert.ok(isSupported, description + " uses a supported style");
						if (!isSupported) continue;

						let expectedTag = isClosing ? "</" + styleName + ">" : "<" + styleName + ">";
						assert.equal(tag, expectedTag, description + " uses valid style tag syntax");
						if (tag !== expectedTag) continue;

						if (isClosing) {
							let openStyle = openStyles.pop();
							assert.equal(openStyle, styleName, description + " closes the most recently opened style");
						} else {
							openStyles.push(styleName);
						}
					}

					for (let j = 0; j < openStyles.length; j++) {
						assert.ok(false, source.name + " " + key + " has an unclosed <" + openStyles[j] + "> tag");
					}
				}
			}
		});
	});
});
