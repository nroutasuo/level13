// Spanish (Spain) language utility: indefinite articles, gender and plurals
// Noun genders are looked up from the "lang.noun_genders" section of the language's strings file
// (lowercase noun -> "m", "f", "mp" or "fp"), with a suffix-based heuristic as fallback.

define(function () {

	let Spanish = {

		code: "es",

		nounGenders: {},

		// words after which the rest of a noun phrase is a complement that is not inflected ("bolsa de cuero")
		prepositions: [ "de", "del", "con", "sin", "para", "a", "al", "en", "sobre", "contra", "y", "o" ],

		feminineExceptions: [
			"mano", "radio", "foto", "moto", "red", "luz", "piel", "llave", "nave", "cárcel", "miel", "flor", "torre",
			"calle", "fuente", "noche", "carne", "nieve", "leche", "gente", "muerte", "suerte", "parte", "mente", "frente",
			"clase", "base", "fe", "sangre", "serpiente", "lente", "nube", "cruz", "voz", "paz", "vez", "raíz", "lombriz",
			"nariz", "sal", "col", "hiel", "señal", "catedral", "vocal", "imagen", "sartén", "labor", "tos", "res",
			"hélice", "pirámide", "mugre", "urbe", "tribu", "efigie", "especie", "superficie", "torreta", "lumbre",
			"pared", "sed", "merced", "salud", "virtud", "juventud",
		],

		masculineExceptions: [
			"día", "mapa", "problema", "sistema", "programa", "planeta", "clima", "idioma", "tema", "poema", "esquema",
			"drama", "fantasma", "cometa", "dilema", "enigma", "emblema", "lema", "síntoma", "diagrama", "telegrama",
			"tranvía", "sofá", "puma", "koala", "panda", "gorila", "guardia", "guía", "pirata", "artista", "dentista",
			"profeta", "poeta", "atleta", "nómada", "idiota", "camarada", "pijama", "cura", "vigía", "centinela",
			"camión", "avión", "gorrión", "sarampión", "aguijón", "ión", "césped", "ataúd", "alud", "pez", "lápiz", "maíz", "arroz", "disfraz", "ajedrez",
		],

		// nouns that are feminine but take "un" (stressed initial a): un arma, un hacha, un águila
		stressedFeminineA: [ "agua", "alma", "arma", "hacha", "área", "águila", "ala", "aula", "hada", "ancla", "hambre", "ave", "alba", "arca", "asa" ],

		setLanguageData: function (data) {
			this.nounGenders = {};
			if (!data || !data.noun_genders) return;
			for (let noun in data.noun_genders) {
				this.nounGenders[this.normalize(noun)] = data.noun_genders[noun];
			}
		},

		normalize: function (s) {
			return (s || "").replaceAll("|", "").replace(/<[^>]*>/g, "").trim().toLowerCase();
		},

		// returns "m", "f", "mp" or "fp"
		getGender: function (phrase) {
			let normalized = this.normalize(phrase);
			if (!normalized) return "m";
			if (this.nounGenders[normalized]) return this.nounGenders[normalized];

			let words = normalized.split(/\s+/);
			let head = words[0];
			if (this.nounGenders[head]) return this.nounGenders[head];

			let isPlural = this.isPluralWord(head);
			let singular = isPlural ? this.singularizeWord(head) : head;
			let gender = this.guessWordGender(singular);
			return isPlural ? gender + "p" : gender;
		},

		guessWordGender: function (word) {
			if (this.stressedFeminineA.indexOf(word) >= 0) return "f";
			if (this.masculineExceptions.indexOf(word) >= 0) return "m";
			if (this.feminineExceptions.indexOf(word) >= 0) return "f";
			if (/(a|ión|dad|tad|tud|umbre|sis|itis|ez)$/.test(word)) return "f";
			return "m";
		},

		isPluralWord: function (word) {
			if (!word) return false;
			if (/(sis|tis|us)$/.test(word)) return false;
			return /[aeiouáéó]s$|[^aeiou]es$/.test(word);
		},

		singularizeWord: function (word) {
			if (/ces$/.test(word)) return word.slice(0, -3) + "z";
			if (/iones$/.test(word)) return word.slice(0, -5) + "ión";
			if (!/s$/.test(word)) return word;
			let withoutS = word.slice(0, -1);
			let withoutES = word.slice(0, -2);
			if (/es$/.test(word) && /[lrndjy]$/.test(withoutES)) {
				let isKnown = (w) => this.nounGenders[w] || this.feminineExceptions.indexOf(w) >= 0 || this.masculineExceptions.indexOf(w) >= 0;
				if (isKnown(withoutES) || !isKnown(withoutS) && /[aeiouáéíóú]/.test(withoutES.slice(-2, -1))) return withoutES;
			}
			return withoutS;
		},

		getIndefiniteArticle: function (word) {
			let gender = this.getGender(word);
			let head = this.normalize(word).split(/\s+/)[0];
			switch (gender) {
				case "f": return this.stressedFeminineA.indexOf(head) >= 0 ? "un" : "una";
				case "mp": return "unos";
				case "fp": return "unas";
				default: return "un";
			}
		},

		getDefiniteArticle: function (word) {
			let gender = this.getGender(word);
			let head = this.normalize(word).split(/\s+/)[0];
			switch (gender) {
				case "f": return this.stressedFeminineA.indexOf(head) >= 0 ? "el" : "la";
				case "mp": return "los";
				case "fp": return "las";
				default: return "el";
			}
		},

		isPlural: function (s) {
			let gender = this.getGender(s);
			return gender == "mp" || gender == "fp";
		},

		addArticle: function (s) {
			if (!s) return s;
			return this.getIndefiniteArticle(s) + " " + s;
		},

		pluralify: function (s) {
			if (!s) return s;
			let normalized = this.normalize(s);
			if (this.nounGenders[normalized] == "mp" || this.nounGenders[normalized] == "fp") return s;

			let words = s.split(" ");
			for (let i = 0; i < words.length; i++) {
				let w = words[i];
				if (this.prepositions.indexOf(w.toLowerCase()) >= 0) break;
				if (i > 0 && this.isPluralWord(w.toLowerCase())) break;
				words[i] = this.pluralifyWord(w);
			}
			return words.join(" ");
		},

		pluralifyWord: function (w) {
			if (!w) return w;
			let lower = w.toLowerCase();
			if (/[^a-záéíóúüñ]$/i.test(lower)) return w; // numbers, symbols
			if (this.isPluralWord(lower)) return w; // already plural
			if (/[aeiouáéó]$/.test(lower)) return w + "s";
			if (/[íú]$/.test(lower)) return w + "es";
			if (/z$/.test(lower)) return w.slice(0, -1) + "ces";
			if (/(sis|tis|us|x)$/.test(lower) && !/ús$/.test(lower)) return w;
			if (/[^aeiou]s$/.test(lower)) return w;
			// remove written accent on the last syllable: camión -> camiones, autobús -> autobuses
			let deaccented = w.replace(/á([ns])$/, "a$1").replace(/é([ns])$/, "e$1").replace(/í([ns])$/, "i$1").replace(/ó([ns])$/, "o$1").replace(/ú([ns])$/, "u$1");
			// gain a written accent on words like "joven" -> "jóvenes", "examen" -> "exámenes" (common cases only)
			if (lower == "joven") return w.slice(0, 1) + "óvenes";
			if (lower == "examen") return "exámenes";
			if (lower == "imagen") return "imágenes";
			if (lower == "origen") return "orígenes";
			return deaccented + "es";
		},

		depluralify: function (s) {
			if (!s) return s;
			let words = s.split(" ");
			if (this.isPluralWord(words[0].toLowerCase())) words[0] = this.singularizeWord(words[0]);
			return words.join(" ");
		},

		joinList: function (values) {
			if (values.length <= 1) return values.join("");
			let last = values[values.length - 1];
			let conjunction = /^(i|hi)/i.test(this.normalize(last)) && !/^(hie|hia)/i.test(this.normalize(last)) ? " e " : " y ";
			return values.slice(0, -1).join(", ") + conjunction + last;
		},
	};

	return Spanish;
});
