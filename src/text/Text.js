// Central hub for getting any user-facing text
// Handles translation and language selection (WIP), building texts from templates, capitalization etc

define(function () {
	let Text = {
		
		isDebugMode: false,
		language: null, // language utility (articles, plurals etc) for the current language
		defaultLanguageUtil: null, // language utility used when no specific one is registered for the current language
		languageUtils: {}, // language code -> language utility
		defaultTexts: {},
		currentLanguage: null, // language code
		currentTexts: {},

		defaultDelimiter: "ui.common.sentence_separator",

		TEXT_PARAM_WILDCARD: "wildcard",

		compose: function (textVO) {
			if (!textVO) {
				this.logWarning("no TextVO provided for Text.compose");
				return "";
			}

			if (textVO.rawText || textVO.textKey) {
				textVO.textFragments = [ textVO ];
			}

			if (!textVO.textFragments) {
				this.logWarning("invalid TextVO provided for Text.compose");
				return "";
			}

			if (textVO.textFragments.length == 0) {
				return "";
			}
			
			let result = "";

			if (!textVO.delimiter) textVO.delimiter = this.defaultDelimiter;

			for (let i = 0; i < textVO.textFragments.length; i++) {
				if (i > 0 && textVO.delimiter) result += this.t(textVO.delimiter);
				let fragment = textVO.textFragments[i];
				if (!fragment) continue;
				let text = this.getFragmentText(fragment);
				result += text;
			}

			return result;
		},

		// key: string or TextVO
		// options: (optional) Object with textParams, or single wildcard textParam value
		t: function (key, options, fallbackKey) {
			if (!key) return "";
			
			if (key.textKey) {
				options = key.textParams;
				key = key.textKey;
			}

			if (key.rawText || key.rawText == "") {
				return key.rawText;
			}

			if (!key.replace) {
				if (this.isDebugMode) this.logWarning("invalid key provided for Text.t");
				return "";
			}

			fallbackKey = fallbackKey || key.replace(/_\d*_/, "_");

			if (!this.hasKey(key) && this.hasKey(fallbackKey)) {
				key = fallbackKey;
			}

			let isDebugMode = this.isDebugMode;
			let hasKey = this.hasKey(key);

			let wrap = function (text) { return isDebugMode && hasKey ? ("|" + text + "|") : text };
			// let wrap = function (text) { return "" };

			if (!hasKey) {
				this.logWarning("no such text key: [" + key + "]");
			}

			let text = key;
			
			if (hasKey) {
				text = this.getText(key);
			}

			if (typeof (options) !== "object") {
				let p = options;
				options = {};
				options[this.TEXT_PARAM_WILDCARD] = p;
			}
			
			let result = this.replaceParameters(key, text, options);
			result = this.addStyles(result);

			return wrap(result);
		},

		setTexts: function (language, json) {
			if (language == "default") {
				this.setDefaultTexts(json);
			} else {
				this.setCurrentTexts(language, json);
			}
		},

		setDefaultTexts: function (json) {
			let mapping = this.getTextsFromJSON(json);
			this.defaultTexts = mapping;
		},

		setCurrentTexts: function (language, json) {
			let mapping = this.getTextsFromJSON(json);
			this.currentLanguage = language;
			this.currentTexts = mapping;
			this.language = this.languageUtils[language] || this.defaultLanguageUtil || this.language;
			if (this.language && this.language.setLanguageData) this.language.setLanguageData(json.lang);
		},

		registerLanguageUtil: function (language, util) {
			this.languageUtils[language] = util;
		},

		// ISO language code of the current language (for the html lang attribute)
		getLanguageCode: function () {
			return this.language && this.language.code ? this.language.code : "en";
		},

		getTextsFromJSON: function (json) {
			let lookup = {};
			for (var category in json) {
				if (category == "lang") continue; // language metadata (noun genders etc), not texts
				for (var group in json[category]) {
					for (var key in json[category][group]) {
						let flatKey = category + "." + group + "." + key;
						lookup[flatKey] = json[category][group][key];
					}
				}
			}
			return lookup;
		},

		hasDefaultTexts: function () {
			return Object.keys(this.defaultTexts).length > 0;
		},

		hasCurrentLanguage: function (language) {
			if (!language) return this.currentLanguage != null;
			return this.currentLanguage == language;
		},

		hasKey: function (key, skipFallback) {
			let hasLanguage = this.hasCurrentLanguage();
			skipFallback = skipFallback && hasLanguage;
			
			if (key in this.currentTexts) return true;
			if (!skipFallback && key in this.defaultTexts) return true;

			return false;
		},

		getText: function (key, skipFallback) {
			let hasLanguage = this.hasCurrentLanguage();
			skipFallback = skipFallback && hasLanguage;

			if (hasLanguage) {
				if (key in this.currentTexts) return this.currentTexts[key];
				this.logWarning("no text found for key [" + key + "] in current texts");
			}
			if (!skipFallback) {
				if (key in this.defaultTexts) return this.defaultTexts[key];
				this.logWarning("no text found for key [" + key + "] in default texts");
			}

			return null;
		},

		getFragmentText: function (fragment) {
			if (fragment.rawText) return fragment.rawText;
			if (fragment.textKey) return this.t(fragment.textKey, fragment.textParams);
			if (typeof fragment === "string") return fragment;
			this.logWarning("could not resolve text fragment");
			return "";
		},

		replaceParameters: function (key, text, options) {
			let result = text;
			let sys = this;

			if (!result) return result;

			options = options || {};

			let wildcard = this.TEXT_PARAM_WILDCARD;

			let regex = /{(\w+)}/ig;

			result = result.replace(regex, function(match, p) { 
				let isValidValue = (value) => value || value === 0;

				let value = "?";

				if (isValidValue(options[p])) {
					value = options[p];
				} else if (isValidValue(options[wildcard])) {
					value = options[wildcard];
				} else {
					sys.logWarning("no parameter value [" + p + "] provided for key [" + key + "]");
					return value;
				}

				if (typeof value === "object") {
					value = Text.t(value.textKey, value.textParams);
				}

				if (Text.hasKey(value)) {
					value = Text.t(value, options);
				}

				return value;
			});

			return result;
		},

		addStyles: function (text) {
			let result = text;

			if (!result) return result;

			let supportedStyles = ["highlight", "nowrap", "meta"];

			let styleNamesPattern = supportedStyles.join("|");
			let regex = new RegExp("<(" + styleNamesPattern + ")>(.*?)</\\1>", "g");
			
			result = result.replace(regex, function(match, styleName, content) {
				return "<span class='text-style text-style-" + styleName + "'>" + content + "</span>";
			});

			return result;
		},
		
		irregularPlurals: {
			wildlife: "wildlife",
			fungi: "fungi",
		},
		
		capitalize: function (string) {
			for (let i = 0; i < string.length; i++) {
				var c = string.charAt(i);
				if (c == "[" || c == "]" || c == "(" || c == ")") continue;
				return string.substr(0, i) + c.toUpperCase() + string.substr(i + 1);
			}
			return string;
		},
		
		getArticle: function (s) {
			return this.language.getIndefiniteArticle(s);
		},
		
		isPlural: function (s) {
			if (!s) return false;
			if (this.language && this.language.isPlural) return this.language.isPlural(s);
			if (s[s.length - 1] === "s") {
				if (s[s.length - 1] === "e") return true;
				// can't tell
				return null;
			}
			return false;
		},
		
		pluralify: function (s) {
			if (this.language && this.language.pluralify) return this.language.pluralify(s);
			let irregular = this.getIrregularPlural(s);
			if (irregular) return irregular;
			
			if (s.endsWith("roach")) {
				return s + "es";
			} else if (s[s.length - 1] !== "s") {
				return s + "s";
			} else {
				return s;
			}
		},
		
		depluralify: function (s) {
			if (this.language && this.language.depluralify) return this.language.depluralify(s);
			if (s[s.length - 1] === "s") {
				return s.substr(0, s.length - 1);
			}
			
			return s;
		},
		
		addArticle: function (s) {
			if (this.language && this.language.addArticle) return this.language.addArticle(s);
			if (this.isPlural(s)) return s;
			return this.getArticle(s) + " " + s;
		},
		
		// joins a list of values with commas and the language's "and"
		joinList: function (values) {
			if (this.language && this.language.joinList) return this.language.joinList(values);
			if (values.length <= 1) return values.join("");
			return values.slice(0, -1).join(", ") + " and " + values[values.length - 1];
		},
		
		getIrregularPlural: function (s) {
			let parts = s.split(" ");
			let w = parts[parts.length - 1];
			if (Object.keys(this.irregularPlurals).indexOf(w) >= 0) {
				parts[parts.length - 1] = this.irregularPlurals[w];
				return parts.join(" ");
			}
			return null;
		},

		logWarning: function (warning) {
			if (!this.isDebugMode) return;
			log.w(warning);
			debugger
		},
		
	};
	return Text;
});
