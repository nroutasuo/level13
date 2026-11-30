# Level 13: style guide and glossary, English to Spanish (es-ES)

Binding reference for everyone translating `strings/strings.json`. If a term is in the glossary (section 2), use that exact rendering. If a term is missing, follow the patterns here and report it so it can be added.

---

## 1. Style guide

### 1.1 Locale and address

- **Target: Spain Spanish (es-ES).** Use peninsular vocabulary: *ordenador*, *móvil*, *coche*, *zumo*, *gafas*, *chaqueta*, *pantalones*, *cinta americana*, *bote de espray*. Never use Latin American forms such as *computadora*, *celular*, *carro*, *jugo*, *lentes*, *pararse* (meaning to stand up), *ustedes* as the plural of *tú*, *recámara* or *checar*.
- **The player is always *tú*.** This applies to narration ("You wake up alone…" → «Despiertas en la oscuridad, sin nadie a tu lado…», not «Despiertas solo…», see 1.6), tutorial text, NPC speech and system messages. Nobody uses *usted* with the player, including traders, bureaucrats and robots. After the Fall, everyone speaks to everyone as *tú*.
- **Groups are *vosotros*.** Use it when the player or an NPC speaks to several people, e.g. «¡Arrepentíos!», «Podéis quedaros en el campamento», «¿Venís conmigo?». Never use *ustedes*.
- **The collective voice is *nosotros*.** The English "we" (the camp, the tribe, the party) stays *nosotros*: «Ya podemos reclutar soldados para defender el campamento.»

### 1.2 Log messages, results and other subjectless lines

English uses clipped lines with no subject, such as "Found some food.", "Scouted the area.", "Built a hut.", "Got attacked and fled." and "Rummaged in the dark."

**Rule: render every subjectless action or result line in the FIRST PERSON PLURAL, PRETÉRITO PERFECTO SIMPLE.**

| English | Spanish |
|---|---|
| Found some food. | Encontramos algo de comida. |
| Scouted the area. | Reconocimos la zona. |
| Set up a camp. | Montamos un campamento. |
| Went scavenging. | Salimos a rebuscar. |
| Rummaged in the dark. | Rebuscamos a oscuras. |
| Got attacked and fled. | Nos atacaron y huimos. |
| Got into a fight and was defeated. | Nos metimos en una pelea y perdimos. |
| Tried to rest but got attacked. | Intentamos descansar, pero nos atacaron. |
| Donated to the temple. | Hicimos un donativo al templo. |
| Researched {name} | Investigamos: {name} |
| Paid for passage. | Pagamos el peaje. |
| Met a new explorer. | Conocimos a alguien con quien explorar. |

Reasons: *nosotros* covers both the lone survivor and the later party, and it matches the existing "we" lines ("allowed us to flee", "We can now…"). It also stays gender-neutral, because there are no participles about the player. For *-ar* and *-ir* verbs the preterite matches the present (*encontramos*, *salimos*), so the log reads as a live record. Use the preterite for irregular verbs: *hicimos*, *pusimos*, *tuvimos*, *conseguimos*.

**Exception: bodily and inner-experience lines use *tú*,** like the English "You/Your" lines that sit next to them in the same log. These are dreams, hunger, thirst, feelings and perception:
- "Dreamed of rising water." → «Soñaste con agua que subía.»
- "Your stomach is grumbling." → «Te rugen las tripas.»
- "No longer hungry" → «Ya no tienes hambre.»
- "Out of food!" → «¡Te has quedado sin comida!» or «¡Sin comida!»
- "Barely feel rested." → «Apenas consigues descansar.» (not «descansado», see 1.6)

Narrative lines that already have "You" stay in the **present** when the English is in the present ("You find a gaping hole…" → «Encuentras un agujero enorme…»), and in the preterite or imperfect when the English is in the past.

**Terse fragments** stay terse. Use nominal style for status lines and labels: "Bridge built." → «Puente construido.» "Camp defended." → «Campamento defendido.» "Refinery cleared." → «Refinería despejada.» Participles are fine here because they agree with a known noun.

Tutorial and hint text speaks to the player as **tú** (imperative or second-person present). English lines with a dropped subject in the tutorial, such as "need to figure out how to bridge it" or "will require much better equipment", become *tú* or impersonal *hay que*: «Hay que averiguar cómo salvarla.» «Hará falta un equipo mucho mejor para explorarla.» Fix the source typos (lowercase sentence starts, ".." for "…") in the Spanish.

### 1.3 Capitalization

- **Sentence case everywhere** in UI labels, buttons, tab names, headers, item names, building names, upgrade names, ability names and locale names. Capitalize only the first letter plus true proper nouns. Never copy English Title Case.
  - "Improved Robot Factory" → «Fábrica de robots mejorada»
  - "Scientific Method" → «Método científico»
  - "Elevator Down (Repair)" → «Ascensor de bajada (reparar)»
  - "Sunita's Backpack" → «Mochila de Sunita»
- When the English source is lowercase (characters, workers, resources, locales, sector styles and types, many `_name` keys), the Spanish stays **lowercase**, because code may insert it mid-sentence or capitalize it itself. Match the case of the source's first letter.
- **Lore proper nouns keep their capitals** (full list in 2.1): la Ciudad, la Caída, la Superficie, el Suelo, los Niveles Oscuros, el Gobierno, el Gobernador, la Dictadura, la Red, los Barrios Bajos, la Cúpula Solar, los Invernaderos, las Puertas, la Arboleda, el Ejército Azul, el proyecto Éxodo, la Expedición a la Superficie, etc. The article stays lowercase mid-sentence: «antes de la Caída», «en el Suelo».
- **Lowercase in Spanish even when English capitalizes:** religions and their followers (donbalismo, donbalistas, ugurismo), demonyms and peoples (etrurios, kievano, superficianos, barriobajeros, abisales), cardinal directions in prose (el este, al noroeste), months, and stats or resources in running text («genera esperanza», «necesitas indicios»). "Requires Hope" → «Requiere esperanza».
- *Nivel* plus a number reads as a name: «el Nivel 14», «Nivel {level}». Use lowercase in generic use: «el nivel de abajo», «este nivel». The same goes for *Distrito*: «el Distrito 47», «un distrito comercial».

### 1.4 Placeholders, markup and format strings

- Copy every `{placeholder}` **exactly** as written, including its case (`{Name}` ≠ `{name}`). Never translate, rename, add or delete one. You may move it anywhere in the sentence.
- Keep `<style='highlight'>…</style>`, `<style='meta'>…</style>` and any HTML tags exactly as written. Translate only the text between the tags, and keep the tags around the matching Spanish words: "There is a <style='highlight'>staircase</style> here" → «Aquí hay una <style='highlight'>escalera</style>».
- Keep leading and trailing spaces (e.g. `ui.common.sentence_separator = " "`, `list_template_cropped_end = " +{numCropped}"`, `"Last event: "`). Keep strings that are only punctuation or only a placeholder (`", "`, `"{value}"`, `"({value})"`, `"??"`, `"?"`) unchanged.
- Keep format strings unchanged: `{value}x`, `+{value}`, `-{value}`, `{value}%`, `{current} / {max}`, `{symbol} = {description}`. Do not add a space before `%` and do not change `x` to `×`.
- Do not use straight double quotes (`"`) anywhere, because the strings live in JSON. For quotations use **«comillas latinas»**, and “inglesas” only for a quote inside a quote. Turn the source's single quotes into «»: 'The Red Hats' → «los Sombreros Rojos».
- Spanish punctuation: opening **¿** and **¡** are required, also in mid-sentence questions («Si lo encuentras, ¿me avisarás?»). Use **…** (one character) for ellipses, never "..". For an English " - " aside, use a colon or the raya — (closed up to the aside): «tu objetivo: el Suelo».
- Hard-coded English fragments still in the code (e.g. "small camp", "up"/"down", articles added by `Text.addArticle`) are a developer issue. Write the Spanish template so it reads well with a bare Spanish noun.

### 1.5 Gender-safe and number-safe templates

Many placeholders are filled at runtime with a noun or name whose grammatical gender (and sometimes number) you cannot know: `{enemy}`, `{enemies}`, `{name}`, `{itemName}`, `{itemsName}`, `{explorerName}`, `{explorer}`, `{Name}`, `{explorerType}`, `{characterType}`, `{workerType}`, `{animalType}`, `{resourceName}`, `{luxuryResource}`, `{improvementName}`, `{damagedBuilding}`, `{disasterType}`, `{hazard}`, `{district}`, `{type}`. **Enemy names may stay in English for some time.** Every sentence must read correctly whatever word ends up in the slot.

**Techniques, in order of preference:**

1. **Do not put an article, demonstrative or adjective that must agree right next to the placeholder.** Avoid «el {enemy}», «un {itemName}», «{explorerName} está cansado», «{name} roto».
2. **Use gender-invariant determiners:** possessives (*mi, tu, su, nuestro* only in the singular *tu/su*), *cada*, *cualquier*, *otro tipo de*, *más*, numerals.
   - "The {animalType} trusts you." → «Tu {animalType} confía en ti.»
   - "The {animalType} follows you dutifully" → «Tu {animalType} te sigue obedientemente.»
3. **Existential *hay* + bare plural** for `{enemies}` (Spanish allows a plural with no article after *hay*):
   - "There are {enemies} all over this district." → «Hay {enemies} por todo este distrito. Cuidado.»
   - "Keep an eye out for {enemies}." → «Ojo, que puede haber {enemies}.» (not «Atento a…», which agrees with the player)
   - "Expect to run into some {enemies} on this level." → «En este nivel seguro que hay {enemies}.»
4. ***con* / *de* / *contra* + bare noun** and other set constructions:
   - "Watch out for the {enemy} on this level." → «Cuidado con {enemy} en este nivel.»
   - "Stay clear of the {enemies} in this district." → «Mantente lejos de {enemies} en este distrito.»
   - "How do you even fight a {enemy}?" → «¿Cómo se lucha contra {enemy}?»
5. **Classifier nouns** with a known gender put the placeholder in apposition: *un ejemplar de*, *la criatura*, *el bicho*, *el objeto*, *el edificio*, *la zona de tipo*, *el estilo*:
   - "I can't believe you saw a {enemy}." → «No me puedo creer que vieras un ejemplar de {enemy}.»
   - "Where did you see the {enemy}?" → «¿Dónde viste esa criatura ({enemy})?» or «¿Dónde te cruzaste con {enemy}?»
   - "A {improvementName} was damaged." → «Ha sufrido daños un edificio: {improvementName}.»
6. **Colon or parenthesis label pattern** (very good for log lines):
   - "Built a {name}" → «Construcción terminada: {name}.»
   - "Improved the {name}" → «Mejora aplicada: {name}.»
   - "Repaired the {name}" → «Reparación completada: {name}.»
   - "Upgraded {itemName}" → «Objeto mejorado: {itemName}.»
   - "Can't leave {itemName} behind" → «No puedes dejar atrás este objeto: {itemName}.»
   - "Met {explorerType} called {explorerName}." → «Conocimos a {explorerName} ({explorerType}).»
   - "Found a stray {explorerName}." → «Encontramos un animal callejero: {explorerName}.»
   - "Entering a {district}" → «Entramos en un nuevo distrito: {district}.»
7. **Verbs instead of adjectives or participles** about people and things:
   - "{explorerName} is nervous." → «A {explorerName} le pueden los nervios.»
   - "{name} broke from wear." → «{name} se rompió por el desgaste.» (verb, no agreement)
   - "{explorer} looks like they need to rest" → «A {explorer} le vendría bien descansar un poco.»
   - "{explorerName} got injured." → «{explorerName} ha sufrido heridas.» (not *herido/a*)
   - "{explorerName} got healed." → «{explorerName} se ha recuperado.»
   - "{name}'s injuries are healed." → «Las heridas de {name} se han curado.»
8. **Infinitive or clause as subject** when the placeholder would otherwise need agreement:
   - "{luxuryResource} add(s) a bit of luxury to our lives." → «Tener {luxuryResource} nos da un toque de lujo.»
   - "I'm glad we have {luxuryResource}." → «Me alegra que tengamos {luxuryResource}.»
9. **Agreement with the classifier, not the slot.** `{sectorType}` and `{sectorStyle}` values are glossed as **masculine singular adjectives** (comercial, residencial, industrial, de mantenimiento, cittadiniano, kievano, chabolista…). Always put them after a masculine head noun: *sector*, *distrito*, *estilo*.
   - "This is a {sectorType} sector." → «Este es un sector {sectorType}.»
   - "the {sectorType} district to the {direction}" → «el distrito {sectorType} al {direction}»
   - "I think these are {sectorStyle} buildings." → «Creo que estos edificios son de estilo {sectorStyle}.»
   - If the head noun is feminine (*zona*, *área*), use «la zona de tipo {sectorType}».
10. **Locale `{modifier}`** (e.g. "{modifier} factory") is filled from `game.locales.condition_*_modifier`. In Spanish it goes AFTER the noun: «fábrica {modifier}», «búnker {modifier}». Those modifiers are therefore glossed as **gender-invariant phrases**: *en desuso, con desperfectos, en buen estado, sin un alma, en ruinas, sin mantenimiento* (see 2.6).
11. **Camp `{modifier}` + `{noun}`** (`ui.exploration.sector_features_camp_description`): `{noun}` is always *campamento* or *campamento pequeño* (masculine). So translate the `camp_description_*` adjectives in the **masculine singular**: «Aquí hay un {noun} <style='highlight'>…</style>». Keep the tags and reorder as needed: «Aquí hay un <style='highlight'>{noun}</style> {modifier}.»
12. **`{pronoun}`** ("{pronoun} joined the party.") is currently filled with English "He/She/They". Keep the placeholder: «{pronoun} se une al grupo.» Do not add any agreeing adjective.

**`{direction}` (compass).** It is filled with the Spanish words *norte, sur, este, oeste, noreste, noroeste, sureste, suroeste*. All are masculine, singular and start with a consonant. Use exactly these patterns:
- location: **«al {direction}»** / **«al {direction} de aquí»** — "to the {direction} of here", "{direction} of here" → «al {direction} de aquí»
- movement: **«hacia el {direction}»** — "go {direction}" → «ve hacia el {direction}»; "head {direction}" → «deberíamos ir hacia el {direction}»
- origin: «del {direction}»
- Never write «el {direction}» without *a/hacia/de*, and never capitalize it.
- **Exception:** in passage strings (`ui.map.passage_description_template_short`, `ui.exploration.sector_status_passage_*`) `{direction}` is **up/down** (*arriba/abajo*). Use **«hacia {direction}»** there, without an article: «paso hacia {direction} ({passageType}) ({status})».

**Numbers and plurals.** The engine has no plural rules. One template has to work for 1 and for many:
- Prefer the **label: number** pattern: "{num} defenders were killed" → «Defensores caídos: {num}»; "Workers injured {num}" → «Trabajadores heridos: {num}»; "Upgrades researched: {num}" → «Mejoras investigadas: {num}».
- Keep the plural noun when the English uses one and the number is almost always >1: «{value} indicios», «{value} rumores».
- Resource amounts: «{value} {name}» stays as is. The currency is «{value} de plata» in prose and «{value} plata» in compact UI.
- Time placeholders change word order: "({timeSince} ago)" → «(hace {timeSince})»; "expected to return in {timeUntil}" → «regreso previsto en {timeUntil}».
- "{min}x {name} required" → «Se necesita: {min}x {name}». Keep the `x`.
- Lists: "{value1} and {value2}" → «{value1} y {value2}». Do not try to switch *y/e*.

### 1.6 The player has no gender

Never use an adjective or participle that agrees with the player: no *cansado/a*, *solo/a*, *herido/a*, *bienvenido/a*, *seguro/a*, *listo/a*. Rephrase with nouns, verbs or invariant forms:

| English | Avoid | Use |
|---|---|---|
| You are tired. | Estás cansado. | Tienes sueño. / El cansancio te vence. |
| You wake up alone in the darkness | Despiertas solo | Despiertas en la oscuridad, sin nadie a tu lado |
| You are injured | Estás herido | Tienes heridas. / Te han herido. |
| You got cursed. | Estás maldito. | Te han echado una maldición. |
| You got stressed. | Estás estresado. | El estrés se apodera de ti. |
| You feel accomplished. | Te sientes realizado. | Sientes que has logrado algo. |
| Are you sure you want to…? | ¿Estás seguro de…? | ¿Seguro que quieres…? |
| Finally healed and ready to travel | Por fin curado y listo | Por fin te has recuperado y puedes seguir |
| Welcome | Bienvenido | Te damos la bienvenida. |
| A Surfacer like you | Un superficiano como tú | Alguien de la Superficie como tú |

When an NPC must name the player's origin, use *alguien de…* or *gente como tú*. Use the same caution with **explorers referred to as "they"**: avoid pronouns and agreeing adjectives, and repeat the name or use verbs («Vuelve con vendajes y cara de alivio»).

### 1.7 Tone and register

- **Overall:** bleak, terse, literary, with understated dry humour. Short sentences. Do not pad or explain more than the original does. Prefer concrete, sensory words (*penumbra, óxido, hormigón, escombros, chatarra*) over abstract ones. No exclamation inflation: keep exactly the source's *¡!*.
- **Narration and descriptions** (stories, spots, locales, log ambience): restrained literary prose in the 2nd person present («Tus pasos resuenan en la biblioteca vacía.»). Keep the source's imagery and rhythm.
- **UI** (buttons, labels, headers): minimal. Buttons are infinitives («Rebuscar», «Reconocer», «Descansar», «Construir {improvementName}»). Headers are nouns («Mochila», «Mejoras»). Descriptions are short sentences in the third person or the imperative.
- **Tutorial and hints:** clear, friendly-practical *tú* or *nosotros*, never chatty.
- **Character voices** (all use *tú* with the player):
  - *juglar* (bard): storyteller, slightly elevated cadence («¿Quieres oír la historia de Tem?»).
  - *cínico*: sarcastic, colloquial, deflating.
  - *agorero* (doomsayer): exclamatory, apocalyptic, preacher-like, *vosotros* to the crowd («¡La Ciudad nos devorará a todos! ¡Arrepentíos!»).
  - *anciano*: calm, nostalgic.
  - *chamán*: mystical, metaphorical.
  - *fanático* (machine zealot): liturgical. The City is a living body: *las venas de la Ciudad*, *los pulmones de la Ciudad*, *la corriente*.
  - *jipi* (nature cultist): earnest, back-to-nature.
  - *guardanombres*: solemn, gentle.
  - *barriobajero* (slummer): street-colloquial, direct, no heavy slang.
  - *superficiano* (surfacer): educated, a bit privileged.
  - *abisal* (dark-dweller): laconic, practical.
  - *guía* (trafficker): curt, transactional.
  - Unique explorers keep their profiles: the journalist is inquisitive, the hacker uses light tech jargon, the bureaucrat is formal and evasive, the servo robot is literal and precise with no contractions or idioms.
- Mild colloquialisms are fine in dialogue (*ojo*, *vaya*, *menudo*). Avoid regional slang, swearing that is not in the source, and anachronistic pop references.
- Fix obvious source typos silently (*surived*, *liffe*, *thrieve*, *Are sure*, *There are refugees*).

### 1.8 Word-choice conventions

- **level** (of the City) = *nivel*. **Floor** of a building = *planta*. **Level** of a building or upgrade = *nivel* (abbreviated *niv.*).
- **Research** (upgrades) = *investigar / investigación*. **Investigate** (a locale) = the button is *Indagar*. In prose, *investigar* is fine for quests («Investigando la Caída»).
- **Explore** = *explorar*. **Scout** = *reconocer* (see the glossary). Keep them apart, because they are different mechanics.
- **Scavenge** = *rebuscar*, noun *rebusca*.
- **Area** = *zona* by default.

---

## 2. Glossary

Gender column: **m** masculine, **f** feminine, **mp/fp** masculine or feminine plural, **m/f** two forms (the masculine is given first and is the default in labels), **inv** epicene or invariant noun (same form for both genders, the article changes), **—** not a noun, or a phrase. Entries in sentence case are UI or item names. Entries in lowercase must stay lowercase.

### 2.1 Lore, world and proper nouns

| English | Spanish | Gender | Notes |
|---|---|---|---|
| Level 13 (game title) | Level 13 | — | The title stays in English. The place in the game is «el Nivel 13». |
| the City | la Ciudad | f | Always capitalized. "the City's" → «de la Ciudad». "post-Fall City" → «la Ciudad tras la Caída». |
| city (generic, other cities) | ciudad | f | Lowercase: «una ciudad dentro de la ciudad». |
| the Fall | la Caída | f | "post-Fall" → «posterior a la Caída» / «tras la Caída». "before the Fall" → «antes de la Caída». |
| the Surface | la Superficie | f | "on the Surface" → «en la Superficie». Lowercase *superficie* when generic ("surface of the City"). |
| the Ground | el Suelo | m | The natural bottom level (soil, plants). «en el Suelo», «hasta el Suelo», "Seeking the Ground" → «En busca del Suelo». |
| the Dark Levels | los Niveles Oscuros | mp | Always capitalized, even when the source has lowercase "dark levels". |
| Level {level} / Level 14 | Nivel {level} / el Nivel 14 | m | Capitalized with a number. Generic «nivel» in lowercase. |
| level floor / level ceiling | suelo del nivel / techo del nivel | m | |
| the Government | el Gobierno | m | Capitalized when it means the City government. "Government-stamped" → «con el sello del Gobierno». |
| the Governor | el Gobernador | m | Male character. |
| the Dictatorship / the Dictator | la Dictadura / el Dictador | f / m | The historical regime. Lowercase "an iron dictatorship" → «una dictadura de hierro». |
| the Blue Army | el Ejército Azul | m | |
| City Council | el Consejo de la Ciudad | m | |
| City States (period) | las Ciudades Estado | fp | "the City States period" → «la época de las Ciudades Estado». |
| Etrurian City State / Etrurians | la Ciudad Estado etruria / los etrurios | f / mp | Demonym in lowercase. |
| Kievan City State / Kievan | la Ciudad Estado kievana / kievano | f / adj | "Kievan city-within-a-city" → «la ciudad dentro de la ciudad kievana». |
| Old Citta / Città | la Vieja Città / Città | f | Keep the Italian *Città*. |
| Hwesia | Hwesia | f | Old name of the City. Do not translate. |
| District 47, District 24 | el Distrito 47, el Distrito 24 | m | |
| the Slums | los Barrios Bajos | mp | The district near the Surface. Lowercase "the slums" (generic) → «los barrios bajos». |
| Surfacer(s) | superficiano/a, superficianos | m/f | Person from the Surface. Lowercase (demonym). |
| Slummer(s) | barriobajero/a, barriobajeros | m/f | Person from the Slums. Keeps the class edge of the English. Lowercase. |
| Dark-Dweller(s) / dark-dweller | abisal, abisales | inv | «Nos llamaban abisales porque vivíamos tan abajo…». Lowercase. |
| the Network | la Red | f | The City's former information network. Capitalized. Upgrade "Network" → «Red». |
| Exodus project / Project Exodus | el proyecto Éxodo / Proyecto Éxodo | m | "the Exodus craft" → «la nave del proyecto Éxodo». |
| Surface Expedition | la Expedición a la Superficie | f | Amanda Ettler's expedition. |
| expedition (generic) | expedición | f | |
| the Greenhouse(s) (lore) | el Invernadero / los Invernaderos | m | Capitalized when the source capitalizes it (the Futurefields greenhouses that fed the City). Lowercase as a generic noun or building name. |
| the Sundome / Sun Dome | la Cúpula Solar | f | Capitalized for the dome that covered the Surface. Building name: «Cúpula solar». "sundome shards" → «fragmentos de la Cúpula Solar». |
| the Gate(s) | la Puerta / las Puertas | f | The exits from the City at the Ground. Capitalized. "the gates" (trafficker) → «las Puertas». |
| the Grove | la Arboleda | f | Lore locale with "ancient power". Locale name «arboleda frondosa». |
| ancient power | poder ancestral | m | Inside `<style='highlight'>`. |
| the Spirits / spirits | los Espíritus / los espíritus | mp | Capitalize only where the source does. |
| God | Dios | m | |
| Truth (hermit) | la Verdad | f | |
| ghost(s) | fantasma(s) | m | |
| sunwell | pozo de luz | m | Shaft that brings sunlight down. |
| the Statue of Unity | la Estatua de la Unidad | f | |
| the East / the West / the North-East | el este / el oeste / el noreste | m | Lowercase in Spanish when it means a region of the City. |
| Bustle (calendar period) | el Bullicio | m | "the first day of Bustle" → «el primer día del Bullicio». |
| N9 (month), year 783 | N9, año 783 | — | «el primero de N9 del año 783». |
| Ventriculi outbreak | el brote de Ventriculi | m | Disease name is not translated. |
| omnurban | omniurbano/a | adj | "omnurban wealth and fame" → «fama y fortuna omniurbanas». |
| knockball | knockball | m | Fictional sport. Keep it, no italics. |
| synthfarm | sintegranja | f | |
| maglev | maglev | m | «el maglev». |
| megacorporation | megacorporación | f | |
| migrations (historical) | las migraciones | fp | |

### 2.2 Factions, gangs, brands, religions

| English | Spanish | Gender | Notes |
|---|---|---|---|
| Giga / GIGA | Giga / GIGA | f | Megacorporation (*la Giga* or just *Giga*). "Giga HQ" → «la sede de Giga». "Giga people" → «la gente de Giga». |
| Pylon | Pylon | f | Giga's energy brand. Do not translate. |
| Futurefields | Futurefields | f | Agriculture megacorporation. Do not translate. |
| Redflame | Redflame | f | Luxury brand. Do not translate. |
| SPE | SPE | f | Media group. Do not translate. |
| Hansa (gang) | la Hansa | f | "the Hansa gang" → «la banda de la Hansa». Graffiti: «Hansa». |
| Red Hats | los Sombreros Rojos | mp | Gang. Graffiti: «Sombreros Rojos». |
| Runner(s) | corredor(es) / los Corredores | m | Smuggler gangs from the Dark Levels. Capitalize the gang (los Corredores). "a Runner" → «un corredor». |
| Black Society / Black Societies | Sociedad Negra / las Sociedades Negras | f | Crime syndicates. |
| Trader's Guild | el Gremio de Comerciantes | m | |
| Traveller's Guild Badge | la insignia del Gremio de Viajeros | f | A different guild name in the source. Keep it different. |
| Donbalism / Donbalist(s) | el donbalismo / donbalista(s) | m / inv | Lowercase. "the five famous churches of Donbalism" → «las cinco iglesias más famosas del donbalismo». |
| Ugurism | el ugurismo | m | Lowercase. Graffiti "(the mechanical eye)" → «(el ojo mecánico)». |
| Doma (people) | los doma | mp | Nomadic people. Lowercase, does not change in the plural. |
| Yuan (family/clan) | un Yuan, los Yuan | inv | Surname. Keep the capital. |
| namekeepers (order) | guardanombres | inv | See characters. |
| megacorporation / corporation | megacorporación / corporación | f | |

### 2.3 Personal names (never translate)

Sunita, Nisha (Sunita's sister), Tem («el Tambor de Tem» = Tem's Drum), Amanda Ettler, Maren Eze, Erxin, Rudolf Görl, Yimin, Jenna, Hwesia, Sahel. Keep the diacritics (Görl). Possessives: "Sunita's" → «de Sunita».

### 2.4 Core mechanics and UI

| English | Spanish | Gender | Notes |
|---|---|---|---|
| scavenge (verb / button) | rebuscar / Rebuscar | — | Looking for resources. "Went scavenging" → «Salimos a rebuscar». |
| scavenging (noun), Scavenge (stat short) | rebusca | f | «Rebusca» as a stat label. "Scavenged: {value}%" → «Rebuscado: {value}%». |
| Scavenge bonus | Bonificación de rebusca | f | |
| scout (verb / button) | reconocer / Reconocer | — | "Scout the area" → «Reconocer la zona». "Scouted the area." → «Reconocimos la zona.» |
| scouting (noun / ability) | reconocimiento | m | |
| scouted / unscouted | reconocido / sin reconocer | — | "unscouted sectors" → «sectores sin reconocer». |
| explore / exploration | explorar / exploración | f | |
| explorer | explorador/a | m/f | Recruitable party member. Prefer gender-safe structures (1.5). |
| party (of explorers) | grupo | m | "Switch to party" → «Pasar al grupo». "Switch out of party" → «Sacar del grupo». "exploration party" → «grupo de exploración». |
| follower (legacy) | acompañante | inv | Older name for explorer, if it appears. |
| Party (tab) | Grupo | m | |
| excursion | excursión / salida | f | |
| camp | campamento | m | "Enter camp" → «Entrar en el campamento». "Back to camp" → «Volver al campamento». |
| small camp | campamento pequeño | m | |
| outpost | puesto avanzado | m | "Outpost (Level {level})" → «Puesto avanzado (Nivel {level})». |
| Leave camp / Go | Salir del campamento / Partir | — | Embark screen. |
| embark | partir / salir | — | |
| Outside (tab) | Fuera | — | |
| tribe | tribu | f | Tab «Tribu». "Tribe storage" → «Almacén de la tribu». |
| sector | sector | m | |
| district | distrito | m | "Commercial district" → «Distrito comercial». |
| zone | zona | f | |
| area | zona | f | |
| level | nivel | m | See 1.8 for building floors. |
| locale | lugar | m | Header "Locales" → «Lugares». |
| point of interest (poi) | punto de interés | m | |
| passage | paso | m | "passage down/up" → «paso hacia abajo/arriba», «paso al nivel inferior/superior». |
| staircase / stairwell | escalera | f | "Staircase Down/Up" → «Escalera de bajada/subida». "maintenance staircase" → «escalera de mantenimiento». |
| elevator | ascensor | m | "Elevator Down (Repair)" → «Ascensor de bajada (reparar)». "Elevator Up (Build)" → «Ascensor de subida (construir)». |
| hole (in floor/ceiling) | agujero | m | "massive sinkhole" → «socavón enorme». |
| movement blocker / Blockers | obstáculo / Obstáculos | m | |
| gap | brecha | f | "Bridge gap" → «Salvar la brecha». |
| toll gate | peaje | m | "Pay the toll" → «Pagar el peaje». Button "Pay" → «Pagar». |
| barricade | barricada | f | |
| debris (blocker) | escombros | mp | "Clear debris" → «Retirar escombros». |
| explosives | explosivos | mp | "Clear explosives" → «Retirar explosivos». |
| waste (radioactive/toxic) | residuos (radiactivos/tóxicos) | mp | |
| hazard | peligro | m | Map legend "hazard (high)" → «peligro (alto)». |
| Threats | Amenazas | fp | |
| enemy | enemigo | m | |
| fight / Fight | combate / Luchar | m | "fight (attack)" → «combate (ataque)». |
| flee | huir | — | |
| raid | asalto | m | "Raid!" → «¡Asalto!». "Raid danger" → «Riesgo de asalto». |
| defences | defensas | fp | |
| milestone | hito | m | Tab «Hitos». |
| upgrade | mejora | f | Tab «Mejoras». "Upgrade required: {name}" → «Mejora necesaria: {name}». |
| research (verb / noun) | investigar / investigación | f | "Research complete" → «Investigación completada». |
| blueprint | plano | m | "blueprint piece" → «fragmento de plano». "Blueprints" → «Planos». |
| evidence | indicios | mp | Research currency. "{value} evidence" → «{value} indicios». Stat label «Indicios». |
| rumours | rumores | mp | "{value} rumours" → «{value} rumores». |
| insight | revelaciones | fp | Stat from Exodus documents. "{value} insight" → «{value} revelaciones». |
| hope | esperanza | f | "Maximum hope" → «Esperanza al máximo». |
| health | salud | f | |
| stamina | aguante | m | "Recover stamina" → «Recuperar aguante». |
| vision | visión | f | |
| reputation | reputación | f | |
| population | población | f | "Population: {current} / {max}" → «Población: {current} / {max}». |
| inhabitant | habitante | inv | |
| worker | trabajador/a | m/f | |
| unassigned | sin asignar | — | |
| perk / status | estado | m | "Status required: {name}" → «Estado necesario: {name}». |
| injury / injured | herida / heridas | f | Use the noun («tiene heridas»), not the adjective. |
| augment / augmentation | implantar / implante | m | Button "Augment" → «Implantar». |
| treatment | tratamiento | m | |
| bag (inventory, tab) | mochila | f | Tab «Mochila». "Bag full" → «Mochila llena». "Bag capacity" → «Capacidad de la mochila». "Carry capacity" → «Capacidad de carga». "(empty pockets)" → «(bolsillos vacíos)». |
| inventory / items | inventario / objetos | m | |
| item | objeto | m | |
| equipment / equip | equipo / equipar | m | "Equip best:" → «Equipar lo mejor:». |
| craft | fabricar / fabricación | f | |
| crafting ingredient | ingrediente de fabricación | m | |
| repair | reparar / reparación | f | |
| disassemble | desmontar | — | |
| broken / worn | roto / gastado | adj | Agreeing with *objeto* or *equipo*, both masculine. |
| supplies | provisiones | fp | "food and water" → «comida y agua». |
| loot | botín | m | |
| scrap metal | chatarra | f | |
| heap (scavengeable) | montón | m | "metal heap" → «montón de chatarra», "landfill" → «vertedero», "wrecked vehicle" → «vehículo destrozado», "collapsed building" → «edificio derrumbado», "textile warehouse" → «almacén textil». |
| spring (water source) | fuente de agua | f | "water tower" → «depósito de agua», "gushing water pipe" → «tubería reventada», "water reservoir" → «embalse», "stream" → «arroyo», "drinking fountain" → «fuente», "water kiosk" → «quiosco de agua». |
| collector(s) (traps/buckets) | colector(es) | m | |
| storage | almacén / almacenamiento | m | Building «Almacén». "Camp storage" → «Almacén del campamento». |
| trade | comercio / comerciar | m | Tab «Comercio». "Confirm trade." → «Confirmar intercambio.» |
| trader | comerciante | inv | |
| caravan | caravana | f | "Send caravan out." → «Enviar caravana.» |
| trade network | red comercial | f | |
| trading post | puesto comercial | m | |
| market | mercado | m | |
| silver (currency) | plata | f | Prose «100 monedas de plata» / «100 de plata». UI «{value} plata». "silver coins" → «monedas de plata». |
| luxury resource | recurso de lujo | m | |
| workshop (refinery/plantation) | taller | m | "There is a workshop that has not been cleared." → «Hay un taller sin despejar.» |
| refinery / plantation | refinería / plantación | f | |
| project / building project | proyecto / proyecto de construcción | m | Tab «Proyectos». |
| colony | colonia | f | "colony projects" → «proyectos de la colonia». |
| building (improvement) | edificio / construcción | m / f | Header "Buildings" → «Edificios». |
| build / improve | construir / mejorar | — | "Build {improvementName}" → «Construir: {improvementName}». "Improve {improvementName}" → «Mejorar: {improvementName}». |
| event | suceso / evento | m | Header "Events" → «Sucesos». |
| Disaster / accident / disease outbreak | catástrofe / accidente / brote de enfermedad | f / m / m | |
| earthquake / flood / storm / collapse | terremoto / inundación / tormenta / derrumbe | m / f / f / m | |
| Recruit / Visitor / Refugees | Recluta / Visitante / Refugiados | inv / inv / mp | |
| recruit (verb) | reclutar | — | |
| stranger / newcomer | desconocido / recién llegado | m | Rephrase to avoid gender where possible: «Aparece alguien desconocido.» |
| Rest / Sleep rough | Descansar / dormir a la intemperie | — | |
| Despair (action) | Rendirse | — | "Give up. Stop moving. Rest." → «Abandonar. Dejar de moverse. Descansar.» |
| Examine / Investigate | Examinar / Indagar | — | |
| Wait | Esperar | — | |
| Search (scavenge header) / Wander (move header) | Buscar / Deambular | — | |
| Talk / Pet | hablar / acariciar | — | Lowercase as in the source. |
| Agree / Buy / Cancel / Disassemble / Listen / Promise / Decline / Repair | Aceptar / Comprar / Cancelar / Desmontar / Escuchar / Prometer / Rechazar / Reparar | — | Dialogue buttons. |
| Continue | Continuar | — | |
| Map / Milestones / Projects / Upgrades | Mapa / Hitos / Proyectos / Mejoras | — | Main tabs. |
| Data / Info / Less / More / Stats / Save / Restart / Settings | Datos / Info / Menos / Más / Estadísticas / Guardar / Reiniciar / Ajustes | — | Meta buttons. |
| Game paused / Game saved | Juego en pausa / Partida guardada | — | |
| pack animal | animal de carga | m | |
| stray (animal) | animal callejero | m | |
| launch (spaceship) | lanzar / lanzamiento | m | |
| spacecraft / space ship / shuttle | nave espacial / nave / lanzadera | f | |
| escape pod | cápsula de escape | f | |
| compass N/NE/E/SE/S/SW/W/NW | N / NE / E / SE / S / SO / O / NO | — | Long forms: norte, noreste, este, sureste, sur, suroeste, oeste, noroeste. |
| up / down | arriba / abajo | — | "Move up/down" → «Subir» / «Bajar». |
| Several | Varios | — | |
| (none) | (nada) | — | |

### 2.5 Characters (NPC types) and worker roles

Defaults for type labels: epicene nouns where a good one exists. Otherwise the masculine generic in labels, and the correct form when a specific character's gender is known from context.

| English | Spanish | Gender | Notes |
|---|---|---|---|
| bard | juglar | inv | |
| beggar | mendicante | inv | |
| crafter | artífice | inv | |
| cynic | cínico/a | m/f | |
| dark-dweller | abisal | inv | |
| doomsayer | agorero/a | m/f | |
| drifter | errante | inv | |
| elder | anciano/a | m/f | |
| fortune-teller | vidente | inv | |
| guard | guardia | inv | |
| hunter | cazador/a | m/f | |
| zealot (machine cultist) | fanático/a | m/f | Machine cult. "congregation" → «congregación». |
| mercenary | mercenario/a | m/f | |
| messenger | mensajero/a | m/f | |
| namekeeper | guardanombres | inv | |
| hippy (nature cultist) | jipi | inv | RAE spelling. |
| pilgrim | peregrino/a | m/f | |
| scavenger (wandering NPC) | carroñero/a | m/f | Also used in gear names («de carroñero»). |
| scout (NPC) | rastreador/a | m/f | |
| refugee | refugiado/a | m/f | |
| shaman | chamán / chamana | m/f | |
| slummer | barriobajero/a | m/f | |
| surfacer | superficiano/a | m/f | |
| trader | comerciante | inv | |
| guide (trafficker) | guía | inv | A people smuggler. "trafficker" in prose → «traficante». |
| visitor | visitante | inv | |
| apothecary (worker) | boticario/a | m/f | |
| chemist | químico/a | m/f | |
| cleric (also "priest" in one string) | clérigo/a | m/f | |
| concretemaker / concrete (worker) | hormigonero/a | m/f | `workers.concrete_name` "concrete" → «hormigonero». |
| gardener | jardinero/a | m/f | |
| robotmaker | robotista | inv | |
| ropemaker | cordelero/a | m/f | |
| rubbermaker | cauchero/a | m/f | |
| scavenger (worker) | chatarrero/a | m/f | Metal-producing worker. "Scavenger rate" → «Tasa de chatarreros». |
| scientist | científico/a | m/f | |
| soldier | soldado | inv | |
| smith / toolsmith | herrero/a | m/f | |
| trapper | trampero/a | m/f | |
| collector / water collector | aguador/a | m/f | |
| artisan worker | artesano/a | m/f | |
| doctor / butcher | médico/a / carnicero/a | m/f | |
| defender(s) | defensor(es) | m | |

### 2.6 Hazards, sector styles, sector types and modifiers

| English | Spanish | Gender | Notes |
|---|---|---|---|
| cold | frío | m | |
| debris (hazard) | escombros | mp | |
| flooding / flooded | inundación / inundado | f | |
| pollution / polluted | contaminación / contaminado | f | |
| radiation / radioactive | radiación / radiactivo | f | |
| gang territory | territorio de bandas | m | |
| gang / gangster | banda / pandillero | f / m | "pests" (tutorial) → «alimañas». |
| sunlight / sunlit / exposed to direct sunlight | luz solar / iluminado por el sol / expuesto a la luz directa del sol | f | |
| cittadinian (style) | cittadiniano | adj m | Use after *estilo*. |
| humanist | humanista | adj | |
| industrial | industrial | adj | |
| karboque | karboque | adj | Does not change. |
| kievan | kievano | adj m | |
| modern | moderno | adj m | |
| neo-western | neooccidental | adj | |
| western | occidental | adj | |
| slum (style) | chabolista | adj | «estilo chabolista». District label "Slum district" → «Barriada». |
| commercial (type) | comercial | adj | After *sector/distrito*. |
| empty (type) | sin terminar | — | Matches "Unfinished district" → «Distrito sin terminar». |
| maintenance | de mantenimiento | — | |
| public | público | adj m | District label "Administrative district" → «Distrito administrativo». |
| residential | residencial | adj | |
| financial district | distrito financiero | m | |
| condition modifier: abandoned | en desuso | — | Invariant, goes after the noun. |
| condition modifier: damaged | con desperfectos | — | |
| condition modifier: intact | en buen estado | — | |
| condition modifier: empty | sin un alma | — | |
| condition modifier: ruined | en ruinas | — | |
| condition modifier: neglected | sin mantenimiento | — | |
| camp modifier: familiar / fortified / guarded / busy / lit / quiet / large / desolate / damaged | familiar / fortificado / vigilado / bullicioso / iluminado / tranquilo / grande / desolado / dañado | adj m | Agree with *campamento*. |

### 2.7 Locales

| English | Spanish | Gender | Notes |
|---|---|---|---|
| bunker / ancient bunker / untouched bunker | búnker / búnker ancestral / búnker intacto | m | «búnker {modifier}» |
| strange butcher shop / butcher shop | carnicería extraña / carnicería | f | |
| foreign camp / camp | campamento ajeno / campamento | m | |
| provisional clinic / clinic | clínica provisional / clínica | f | |
| mysterious compound / compound | recinto misterioso / recinto | m | |
| locked depot / depot / government depot | depósito cerrado / depósito / depósito gubernamental | m | |
| expedition camp | campamento de la expedición | m | |
| factory | fábrica | f | «fábrica {modifier}» |
| overgrown farm / farm | granja invadida por la maleza / granja | f | |
| wilted garden / garden | jardín marchito / jardín | m | |
| greenhouse | invernadero | m | «invernadero {modifier}» |
| grocery store / store | tienda de ultramarinos / tienda | f | |
| flourishing grove / grove | arboleda frondosa / arboleda | f | |
| health center | centro de salud | m | |
| derelict hospital | hospital en ruinas | m | |
| deserted house / house | casa desierta / casa | f | |
| haughty facility / facility | instalación altiva / instalación | f | The elite's isolation center. |
| shambolic junkyard / junkyard | desguace caótico / desguace | m | |
| abandoned / pristine laboratory | laboratorio abandonado / laboratorio impoluto | m | |
| old library / library | biblioteca antigua / biblioteca | f | |
| control unit | unidad de control | f | |
| market / shopping center | mercado / centro comercial | m | |
| office | oficinas | fp | «oficinas {modifier}» works because the modifiers do not change. |
| pharmacy / looted pharmacy | farmacia / farmacia saqueada | f | |
| repair shop | taller de reparaciones | m | |
| restaurant | restaurante | m | |
| quiet tunnel / sewer / storm drain | túnel silencioso / alcantarilla / colector pluvial | m / f / m | |
| arcane hangar / refinery / facility | hangar arcano / refinería arcana / instalación arcana | m / f / f | Exodus spacecraft sites. |
| stranded train / train | tren varado / tren | m | |
| tram station / station | estación de tranvía / estación | f | |
| sturdy / damaged / ruined warehouse; warehouse | nave sólida / nave dañada / nave en ruinas; nave | f | *Nave* (industrial building) to keep it apart from the *Almacén* building. |
| settlement | asentamiento | m | |
| tent village | campamento de tiendas | m | |
| shelter (apartment) | refugio | m | |

### 2.8 Camp buildings (improvements)

| English | Spanish | Gender |
|---|---|---|
| Apothecary | Botica | f |
| Aqueduct | Acueducto | m |
| Barracks | Cuartel | m |
| Beacon | Faro | m |
| Camp | Campamento | m |
| Campfire / Townfire / Everfire | Hoguera / Hoguera comunal / Fuego eterno | f / f / m |
| Cement mill | Cementera | f |
| Trap / Bucket | Trampa / Cubo | f / m |
| Snail Farm | Granja de caracoles | f |
| Fortifications | Fortificaciones | fp |
| Moss Garden | Jardín de musgo | m |
| Generator | Generador | m |
| Greenhouse | Invernadero | m |
| Tent (home) | Tienda de campaña | f |
| Hospital / Clinic / Medical Center | Hospital / Clínica / Centro médico | m / f / m |
| House / Hut | Casa / Choza | f |
| Tower Block | Bloque de pisos | m |
| Inn | Posada | f |
| Library | Biblioteca | f |
| Lights | Alumbrado eléctrico | m |
| Resource Outpost | Puesto de recursos | m |
| Market | Mercado | m |
| Passage | Paso | m |
| Radio Tower | Torre de radio | f |
| Research Center | Centro de investigación | m |
| Robot Factory | Fábrica de robots | f |
| Shelter | Refugio | m |
| Shrine | Santuario | m |
| Smithy | Herrería | f |
| Colony Hull / Colony Shield / Colony Life Support | Casco de la colonia / Escudo de la colonia / Soporte vital de la colonia | m |
| Square | Plaza | f |
| Caravan stable | Establo de caravanas | m |
| Storage | Almacén | m |
| Sun Dome | Cúpula solar | f |
| Temple | Templo | m |
| Great Elevator | Gran ascensor | m |
| Trading Post | Puesto comercial | m |

### 2.9 Upgrades

| English | Spanish |
|---|---|
| Antibiotics | Antibióticos |
| Chain of Command | Cadena de mando |
| Townfire / Everfire | Hoguera comunal / Fuego eterno |
| Stronger Concrete | Hormigón reforzado |
| Better Traps / Better buckets | Trampas mejoradas / Cubos mejorados |
| Anesthesia / Surgery | Anestesia / Cirugía |
| Improved Tower Blocks / Tower Blocks | Bloques de pisos mejorados / Bloques de pisos |
| Tourism / Music / Hospitality | Turismo / Música / Hostelería |
| Education / Scientific Method / Libraries / Laboratories | Educación / Método científico / Bibliotecas / Laboratorios |
| Currency / Paper Money / Trade | Moneda / Papel moneda / Comercio |
| Network | Red |
| Propaganda / Radio | Propaganda / Radio |
| Research Center / Research Center II | Centro de investigación / Centro de investigación II |
| Improved Robot Factory / Worker Robots | Fábrica de robots mejorada / Robots obreros |
| Philosophy | Filosofía |
| Animal Feed / Motorized wagons / Caravans | Pienso / Carros motorizados / Caravanas |
| Pest Control / Refrigeration | Control de plagas / Refrigeración |
| Official Religion / Offerings / Temple Gardens / Rituals / Scripture | Religión oficial / Ofrendas / Jardines del templo / Rituales / Escrituras |
| Structural Reinforcement | Refuerzo estructural |
| Chemistry / Advanced Chemistry / Advanced Chemistry II | Química / Química avanzada / Química avanzada II |
| Crop breeding / Irrigation | Mejora de cultivos / Regadío |
| Vulcanization / Synthetic Rubber | Vulcanizado / Caucho sintético |
| Smelting / Metal Purification / Exotic Metals / Advanced Metal Recycling | Fundición / Purificación de metales / Metales exóticos / Reciclaje avanzado de metales |
| Metal Working / Metal Working 2 | Metalurgia / Metalurgia 2 |
| Modularity / Modularity II | Modularidad / Modularidad II |
| Food Preservation / Food Processing | Conservación de alimentos / Procesado de alimentos |
| Water purification / Water Recycling | Potabilización / Reciclaje de agua |
| Hazard Management 1 / 2 | Gestión de riesgos 1 / 2 |
| Apothecary / Aqueducts / Military / Beacons | Botica / Acueductos / Ejército / Faros |
| Bridge-building / Building projects / Engineering / Elevator mechanics | Construcción de puentes / Proyectos de construcción / Ingeniería / Mecánica de ascensores |
| Cement / Concrete Fortifications / Fortifications | Cemento / Fortificaciones de hormigón / Fortificaciones |
| Urban Heliciculture | Helicicultura urbana |
| Biofuel Generator / Electric light | Generador de biocombustible / Luz eléctrica |
| Greenhouses / Field medicine | Invernaderos / Medicina de campaña |
| Temporary Housing / Square / Trading Post | Vivienda temporal / Plaza / Puesto comercial |
| Space Colony Hull / Shield / Life Support | Casco de la colonia espacial / Escudo de la colonia espacial / Soporte vital de la colonia espacial |
| Weaving / Sewing / Warm Clothing / Advanced Textiles | Tejeduría / Costura / Ropa de abrigo / Textiles avanzados |
| Leather-working / Bag-making / Bag-making 2 / 3 | Marroquinería / Fabricación de mochilas / Fabricación de mochilas 2 / 3 |
| Scavenger Gear / Scavenger Gear 2 / Explorer Gear | Equipo de carroñero / Equipo de carroñero 2 / Equipo de explorador |
| Glove-making / Glove-making 2 | Guantería / Guantería 2 |
| Leather Helmet / Helmet-making | Casco de cuero / Fabricación de cascos |
| Exoskeletons / Augmented Clothing | Exoesqueletos / Ropa potenciada |
| Guard Uniform / Vest plating / Armour | Uniforme de guardia / Chalecos blindados / Armaduras |
| Gas Masks / Hazmat Clothing | Máscaras antigás / Ropa NBQ |
| First Aid Kit / Crafting | Botiquín / Fabricación |
| Knife / Spear / Crossbow / Rifle / Shotgun / Revolvers / Automatic Pistols | Cuchillo / Lanza / Ballesta / Rifle / Escopeta / Revólveres / Pistolas automáticas |
| Axe-making / Axe-making 2 | Forja de hachas / Forja de hachas 2 |
| Gunpowder / Jet engine | Pólvora / Motor a reacción |
| Great Elevator / Rope-making | Gran ascensor / Cordelería |

### 2.10 Resources

| English | Spanish | Gender | Notes |
|---|---|---|---|
| food | comida | f | |
| water | agua | f | «el agua» (singular article *el*), adjectives in the feminine: «agua potable». |
| metal | metal | m | |
| rope | cuerda | f | |
| fuel | combustible | m | |
| rubber | caucho | m | |
| herbs | hierbas | fp | "dried herbs" → «hierbas secas». |
| medicine | medicinas | fp | Plural is more natural as a resource. |
| tools | herramientas | fp | |
| concrete | hormigón | m | |
| robots | robots | mp | |
| silver | plata | f | Currency. See 2.4. |

### 2.11 Items

**Item types / slots**

| English | Spanish (long / short) | Gender |
|---|---|---|
| artefact | artefacto | m |
| bag | mochila | f |
| clothing (hands) / hands | ropa (manos) / manos | f |
| clothing (head) / head | ropa (cabeza) / cabeza | f |
| clothing (lower body) / lower | ropa (piernas) / piernas | f |
| clothing (over) / over | ropa (exterior) / exterior | f |
| clothing (upper body) / upper | ropa (torso) / torso | f |
| exploration item / exploration | objeto de exploración / exploración | m |
| crafting ingredient / ingredient | ingrediente de fabricación / ingrediente | m |
| light | luz | f |
| note | nota | f |
| shoes | calzado | m |
| trade item / trade | objeto de comercio / comercio | m |
| equipment | equipo | m |
| consumable | consumible | m |
| weapon | arma | f (*el arma*) |

**Recurring modifiers in item names:** Basic → *básico/a*; Improved → *mejorado/a*; Advanced → *avanzado/a*; Better → *mejor* / *mejorado*; Quality → *de calidad*; Good → *bueno/a*; Official → *oficial*; Stamped → *sellado/a* (carries the Government stamp); Full → *completo/a*; Synthetic → *sintético/a*; Protective → *protector/a*; Scrap metal → *de chatarra*; Hazmat → *NBQ*; Scavenger's / Scavenger → *de carroñero*; Explorer's → *de explorador*; Guard uniform → *de uniforme de guardia*; Factory uniform → *de uniforme de fábrica*; Leather → *de cuero*; Bone → *de hueso*; Plastic → *de plástico*; Dated / Recent (newspapers) → *atrasado / reciente*; Improvised → *improvisado/a*; Crude → *tosco/a*; Custom → *artesanal*. Adjectives agree with the head noun of the item (they are not placeholders).

| English | Spanish | Gender |
|---|---|---|
| Bone charm | Amuleto de hueso | m |
| Volcanic rock | Roca volcánica | f |
| Temple key | Llave del templo | f |
| Seashell | Concha marina | f |
| Seditious Pamphlet | Panfleto sedicioso | m |
| Starchart | Carta astral | f |
| Unsettling decorative item | Adorno inquietante | m |
| Inert mechanical locust | Langosta mecánica inerte | f |
| Missing person poster | Cartel de persona desaparecida | m |
| Error logs | Registros de errores | mp |
| Runestone | Piedra rúnica | f |
| Charred seed | Semilla calcinada | f |
| Round stone | Piedra redonda | f |
| Leather pouch | Bolsita de cuero | f |
| Fountain pen | Pluma estilográfica | f |
| Amulet | Colgante | m |
| CD | CD | m |
| Wooden toy horse | Caballito de madera | m |
| Fertility leaflet | Folleto de natalidad | m |
| Sunita's Backpack | Mochila de Sunita | f |
| Canned tuna | Atún en lata | m |
| ID Chip | Chip de identidad | m |
| Scientist's notebook | Cuaderno de científico | m |
| Plastic key card | Tarjeta de acceso de plástico | f |
| Torn comic book | Cómic roto | m |
| Headset | Visor | m |
| Plastic figurine | Figurita de plástico | f |
| Medical ad | Anuncio médico | m |
| Plastic bag | Bolsa de plástico | f |
| Basic backpack | Mochila básica | f |
| Jumbo backpack | Mochila enorme | f |
| Hiker's rucksack | Macuto de senderismo | m |
| Scavenger bag | Morral de carroñero | m |
| Automatic luggage | Equipaje automático | m |
| book / Science book (Beginner / Intermediate / Advanced) | libro / Libro de ciencias (para principiantes / de nivel intermedio / avanzado) | m |
| Children's book / Fiction book | Libro infantil / Novela | m / f |
| Basic history book / History book / Recent History book | Libro de historia básico / Libro de historia / Libro de historia reciente | m |
| Student's Engineering book / Engineering book / Advanced Engineering book | Manual de ingeniería para estudiantes / Libro de ingeniería / Libro de ingeniería avanzada | m |
| Emergency rations / food rations / Stamped food rations | Raciones de emergencia / raciones de comida / Raciones de comida selladas | fp |
| water rations / Stamped water rations | raciones de agua / Raciones de agua selladas | fp |
| Juice boxes | Briks de zumo | mp |
| Seeds / Old Seeds | Semillas / Semillas viejas | fp |
| Material sample | Muestra de material | f |
| Passenger list | Lista de pasajeros | f |
| Production plans | Planes de producción | mp |
| Government report | Informe del Gobierno | m |
| Research paper | Artículo científico | m |
| machine / Abandoned robot / Broken appliance / Damaged machine / Obsolete computer | máquina / Robot abandonado / Electrodoméstico roto / Máquina dañada / Ordenador obsoleto | f / m / m / f / m |
| Faulty Worker Robot / Robot / Repairable Robot | Robot obrero averiado / Robot / Robot reparable | m |
| Newspaper / paper | Periódico / periódico | m |
| Dated / Recent Waterworks Monthly | Waterworks Monthly atrasado / reciente | m |
| Dated / Recent Highgate Gazette | Highgate Gazette atrasado / reciente | m |
| Old Waterworks / Highgate (districts) | Old Waterworks / Highgate | — |
| Mittens | Manoplas | fp |
| Leather / Work / Good / Quality / Scavenger's / Synthetic / Hazmat gloves | Guantes de cuero / de trabajo / buenos / de calidad / de carroñero / sintéticos / NBQ | mp |
| Sunglasses | Gafas de sol | fp |
| Wool hat | Gorro de lana | m |
| Medical mask | Mascarilla | f |
| Bike helmet / Leather helmet / Scrap metal helmet / Explorer's helmet | Casco de bici / de cuero / de chatarra / de explorador | m |
| Gas mask | Máscara antigás | f |
| Scavenger's hood | Capucha de carroñero | f |
| Respirator | Respirador | m |
| Ragged / Basic / Padded / Scavenger's pants | Pantalones harapientos / básicos / acolchados / de carroñero | mp |
| Factory uniform pants / Guard uniform pants | Pantalones de uniforme de fábrica / de uniforme de guardia | mp |
| Long underwear | Ropa interior térmica | f |
| Warm coat | Abrigo cálido | m |
| Leather jacket / Biker jacket | Chaqueta de cuero / Cazadora de motero | f |
| Lab coat | Bata de laboratorio | f |
| Army jacket / Warm army jacket | Chaqueta militar / Chaqueta militar de abrigo | f |
| Scrap metal armour | Armadura de chatarra | f |
| Kevlar vest / Scavenger vest / Riot police vest | Chaleco de kevlar / de carroñero / antidisturbios | m |
| Exoskeleton | Exoesqueleto | m |
| Hazmat suit | Traje NBQ | m |
| Winter parka | Parka de invierno | f |
| Tattered shirt / Synthetic / Protective / Scavenger's / Explorer's shirt | Camisa andrajosa / sintética / protectora / de carroñero / de explorador | f |
| T-shirt | Camiseta | f |
| Factory uniform shirt / Guard uniform shirt | Camisa de uniforme de fábrica / de uniforme de guardia | f |
| Plastermold spores / plastermold | Esporas de moho de yeso / moho de yeso | fp / m |
| Spray paint can | Bote de espray | m |
| Map sketch / Map piece / Map / Better map | Esbozo de mapa / Fragmento de mapa / Mapa / Mapa mejorado | m |
| Shuriken | Shuriken | m |
| Poison dart | Dardo envenenado | m |
| Stun switch | Aturdidor | m |
| Smoke Bomb | Bomba de humo | f |
| Diary / Expedition Diary | Diario / Diario de la expedición | m |
| documents / Documents | documentos / Documentos | mp |
| Recruitment leaflet | Folleto de reclutamiento | m |
| Lockpick | Ganzúa | f |
| Sleeping bag | Saco de dormir | m |
| Lucky coin | Moneda de la suerte | f |
| First aid kit / Basic / Official / Stamped / Full | Botiquín / básico / oficial / sellado / completo | m |
| Glowstick | Barra luminosa | f |
| Lantern / Flashlight / Ghost light | Farol / Linterna / Luz fantasma | m / f / f |
| Elastic bands | Gomas elásticas | fp |
| Plastic bottle | Botella de plástico | f |
| Glowbug | Luciérnaga | f |
| Hairpin | Horquilla | f |
| Leather | Cuero | m |
| Spider silk | Seda de araña | f |
| Duct tape | Cinta americana | f |
| Improvised flip-flops | Chanclas improvisadas | fp |
| Worn trainers | Zapatillas gastadas | fp |
| Hiking boots / Explorer's boots / Rubber boots | Botas de montaña / de explorador / de goma | fp |
| Rejuv shot | Chute de vigor | m |
| Pearl / Chocolate bar / Jar of honey / Diamond / Mini terrarium | Perla / Tableta de chocolate / Tarro de miel / Diamante / Miniterrario | f / f / m / m / m |
| Shiv | Pincho | m |
| Knife / Sharp knife | Cuchillo / Cuchillo afilado | m |
| Bone walking stick / Bone club | Bastón de hueso / Garrote de hueso | m |
| Spear | Lanza | f |
| Heavy axe / Scrap metal waraxe | Hacha pesada / Hacha de guerra de chatarra | f (*el hacha*) |
| Crossbow / Improved crossbow | Ballesta / Ballesta mejorada | f |
| Pistol / Revolver | Pistola / Revólver | f / m |
| Crude shotgun | Escopeta tosca | f |
| Custom smg | Subfusil artesanal | m |
| Improvised bazooka | Bazuca improvisada | f |
| Rifle | Rifle | m |

### 2.12 Explorer abilities (ui.party)

| English | Spanish |
|---|---|
| fight (attack) / fight (defence) / fight (flee) | combate (ataque) / combate (defensa) / combate (huida) |
| trapping | trampeo |
| lock-picking | apertura de cerraduras |
| trekking | marcha |
| scouring | batida |
| scouting | reconocimiento |
| surveying (hazards / ingredients / poi / supplies) | prospección (peligros / ingredientes / puntos de interés / provisiones) |
| mapping | cartografía |
| scavenging (general / blueprints / ingredients / supplies / valuables) | rebusca (general / planos / ingredientes / provisiones / objetos de valor) |
| pack animal | animal de carga |
| animal handling | trato con animales |
| decoding (evidence / hope / rumours) | descifrado (indicios / esperanza / rumores) |
| carry capacity | capacidad de carga |
| movement / scavenge / scout cost -{value} | coste de movimiento / rebusca / reconocimiento -{value} |
