# Making a themed list

The five register lists — `theme-spooky.txt`, `theme-romantic.txt`,
`theme-cute.txt`, `theme-rude.txt`, `theme-nautical.txt` — each pay ×3 Mult
when the printed word is on them (the Sexton, the Paramour, the Poppet, the
Vulgarian, the Seadog). This is how to
make another, or grow these when the dictionary grows. The mechanical steps
are `tools/theme-list.mjs`; the step that matters is reading, and no script
does it.

## What the lists are for, and so what "good" means

A player never sees the list. They steer by intuition: *this word feels
spooky, so the Sexton should pay for it.* A good list is one whose verdicts a
player would have guessed, so the two failures are opposites and not equally
bad:

- **A word missing** that a player is sure belongs (PHANTASMS, POLTERGEISTS and
  BROOMSTICKS were missing from spooky; FARTS, in the plural, from rude). This
  feels like being cheated, and it is the commoner failure.
- **A word present** that nobody would have guessed. This is harmless unless it
  is a clanger: a slur, a function word, or a word in the wrong register.

Hence the rule every round so far has run on, in the original brief's words:
*"a low barrier for additional admissions, but a high barrier against removal;
just get rid of the really glaring mistakes."*

How big a list is decides how often its patron fires. The five cover 6–13%
of the playable dictionary (`node tools/theme-list.mjs check`). At that
coverage the register patrons change the Daily Proof's best word on 73–88% of
cases
(`tools/daily-table.mjs`, 48 cases), the most of any patron measured. A list
of 1–2% would be a patron that rarely fires; one of 30% would be a ×3 on every
word.

## The recipe

### 0. Write the brief

One paragraph: what the theme is, what it is not, and which nearby registers
belong to some other list. Then ten clear ins, ten clear outs, and five
borderline words with a ruling on each. Register rulings matter most, and they
are made per list rather than once for all four. Sexual vocabulary is struck
from cute but kept in romantic, where STREETWALKER sits beside HARLOT and
COURTESAN. The brief is what every reader in step 3 is handed, so it has to
stand on its own.

### 1. Seed

Two ways in, and the four lists used both (*Where the four came from*, below):

- **A cluster brainstorm.** Brainstorm by sub-topic, in clusters, with every
  inflection: *kitten kittens kitty kitties cat cats puppy puppies pup pups…*
  is how cute begins. A few hundred to a few thousand words. Clusters are cheap
  to produce and easy to check for gaps, since a missing member of a cluster
  stands out.
- **A ranked related-words list.** Ask a word-similarity tool for everything
  near the theme word, closest first. It is wide and fast, and it is how
  spooky, rude and romantic seem to have begun. Cut it where it stops being on
  theme. Its tail is association and then noise: the first spooky list carried
  SKANK, BITCH and YOU until a review struck them.

Check them in with a dry run, which reports anything the dictionary doesn't
hold, and anything barred:

```
node tools/theme-list.mjs add NAME seed.txt          # dry run
node tools/theme-list.mjs add NAME seed.txt --write
```

(A new list starts as an empty `wordlists/theme-NAME.txt`.)

### 2. Inherit

Every word the dictionary holds whose base is already on the list:

```
node tools/theme-list.mjs inherit NAME > inherit.tsv
```

Plurals, verb forms, -ly and -ness can mostly be taken in bulk after a skim.
Two kinds are flagged for a proper read, because both went wrong before:

- **-er words that aren't comparatives.** These can name a different thing:
  COTTER is not a COT, a BORER is not a BORE, a MOONLIGHTER does not work by
  MOONLIGHT, an ARCHER has nothing to do with ARCH. Twenty-two were cut for
  this in the August sweep.
- **Comparatives.** A spell-checker accepts AWFULLER and TRANQUILLEST; nobody
  says them. Thirty-eight were cut. The tool tells comparatives from agentives
  by the pair: a comparative has an -est beside it, an agentive (REVILER,
  SQUEALER) does not. Cutting by "-er" alone wrongly took those two.

Put the keepers in a file, one per line, and `add` them.

### 3. Sweep the dictionary — by reading it

```
node tools/theme-list.mjs pool --lists spooky,romantic,cute,rude --out pool/
```

This writes everything on none of the lists, minus the block list and minus
what step 2 already proposed, alphabetically, in files of 1,900 words. With
the current four lists that is about 52,000 words in 28 files.

**Read them.** In August nothing mechanical worked.

- Matching on thematic roots put ASSAILABLE and DEMITASSE in rude (both contain
  "ass") and BROTHERLINESS in spooky ("rot"). No threshold fixes that rate of
  false positives.
- A word-frequency cut was tried in the same session and dropped. Frequency
  doesn't decide whether a word belongs, and the rare words (BESOM, PONIARD,
  MIASMATA, THRALLDOM) are the best finds.

One reader per file, with the brief. Read once for every list at a time: a
reader picking for all four themes at once costs little more than one. The
reader can be you, a Claude session reading the files one after another (as
in August), or parallel agents, one per file. That last is the only practical
way to sweep a whole dictionary for a brand-new theme. Ask each reader for:

> You are choosing words for the **NAME** list of a word game: a word on it
> pays ×3 when a player sets it, and players guess what is on the list by
> feel. Brief: *(paste step 0)*. Read every word in the file. List each word a
> player would plausibly expect to count, erring towards inclusion: a word
> that clearly belongs to the theme in at least one ordinary sense is in.
> Leave out function words, words in a register the brief excludes, and
> anything offensive about a group of people. Return the picks one per line,
> under a heading for each list, and nothing else.

Every pick still goes through `add`, which checks it against the dictionary and
the block list, so a reader's slip can't put an unplayable word on a list.

### 4. Review: high barrier out

Read the list once more, top to bottom, for clangers only:

- **Slurs and hate symbols.** `excluded-slurs.txt` is the single place that
  decides what is playable. It is enforced at load on the dictionary and on
  every list, so a barred word on a list simply never scores; `check`
  reports any.
  - A new slur found in the dictionary goes on the block list, not out of the
    files: one file to read to know what is barred, one line to unbar.
  - Contested words (CHINK, GYP, SPASTIC…) are the author's call. Flag them;
    don't settle them.
  - Sweeps find slurs the block list missed under another spelling. NIGGAZ and
    the one-g FAGOT came in with the Debian word list in August.
- **Function words**: THE, YOU, or FINANCE in romantic.
- **Register violations**, against the brief's rulings.
- **Split phrases.** "roly poly" read as two words once let POLY into cute. A
  list holds single words; drop or close up anything with a space.

### 5. Check and measure

```
node tools/theme-list.mjs check
```

This gives each list's size, its coverage, and anything that won't load:
duplicates, block-listed entries, words the dictionary lacks. It also shows how
much the lists overlap, since a word on two lists pays both. Today 85 entries
across the four can't be set because the dictionary doesn't hold them (GOLEM,
ARCANA, BONEYARD…). Those are dictionary gaps (`tools/find-dictionary-gaps.mjs`)
rather than list errors.

Then measure the patron in play: `node tools/daily-table.mjs` reports how often
it moves the best word and how often it is dead.

### 6. When the dictionary grows

Run steps 2–4 on the new words only, with `--from` set to the words the update
added:

```
node tools/theme-list.mjs inherit NAME --from added.txt
node tools/theme-list.mjs pool --from added.txt --out pool/
```

In August that was 6,307 new words. Inheritance kept 663; the remaining 5,584
were read by eye in three files and gave 677 picks: spooky 176, rude 185,
cute 230, romantic 86. Romantic gains least from any dictionary sweep, because
what a spell-checker adds is mostly birds, plants, food and tools.

### 7. Wiring in a new theme

A new register patron needs:

- `wordlists/theme-NAME.txt`, and its path in `THEME_FILES` (`js/themes.js`);
- a behaviour, `registerPatron('id', 'NAME')` in `js/patrons.js`;
- a card in `js/patron-cards.js`;
- a parcel in `PACKAGES` (`js/constants.js`), with its label as a `PARCEL_*` knob.

For the Daily Proof, it also needs:

- the file in `LIST_FILES` and a `register('NAME')` entry in `PATRONS` (`daily/table.js`);
- a rule line in `PATRON_TEXT` (`daily/text.js`);
- a run of `tools/daily-check.mjs` and `tools/daily-table.mjs` before it goes in
  a roster.

## The Register Foundry

`tools/foundry/register-foundry.html` is the recipe above as one page,
published as a private claude.ai artifact so it can be run from a phone. It
asks Claude through the page itself, keeps every run in the artifact's
database (so a run survives reloads and a Claude session can read the result
back from `runs/{id}/parts/final`), and offers the finished list as a
download. It has five routes in, each meant to catch what the others miss:

1. **Brainstorm by facet**: Claude splits the theme into 10–16 facets and
   lists words for each (step 1's cluster brainstorm).
2. **Sweep the dictionary**: two readers with differently worded instructions
   each read every word, 2,000 to a call (step 3).
3. **Neighbours**: words linked to the ones found so far in WordNet and in two
   thesauruses (step 1's ranked related-words list, with no network).
4. **Inflections** of everything found (step 2, by rule rather than by
   inheritance).
5. **The audit**: the 150 words a player would most surely expect, checked
   against the kept list.

Words from routes 1, 2 and 5 go straight to three judges, who score 0–3 blind:
one asks whether a player would expect the word, one checks its everyday
sense, and one argues against it. Neighbours and inflections are far noisier,
so a fast model screens them first, 400 to a call, and only survivors reach
the judges. A keep rule (expansive, balanced or strict) turns the scores into
kept, cut and disputed words, and you settle the disputed ones by tapping.

### Its sources

An artifact page can't fetch from the web, so anything beyond Claude and the
dictionary has to be published with the page. Three open word resources are,
all taken from the npm registry, which a Claude Code session can reach when
other hosts are blocked:

| Package | What it is | Licence |
| --- | --- | --- |
| `wordnet-db@3.1.14` | WordNet 3.1's database | WordNet's own (BSD-style) |
| `moby@1.1.2` | Grady Ward's Moby thesaurus | public domain |
| `thesaurus@0.0.1` | OpenOffice's en_US thesaurus (MyThes) | LGPL |

To rebuild the folder the page is published from:

```
mkdir -p ~/sources && cd ~/sources
npm pack wordnet-db@3.1.14 moby@1.1.2 thesaurus@0.0.1
for t in *.tgz; do mkdir -p "${t%.tgz}" && tar -xzf "$t" -C "${t%.tgz}"; done
cd -  # back to the repo
python3 -I tools/foundry/build.py ~/sources /some/out/dir
```

The script reads the packages only as data. It writes the page, `dict.txt`
(`wordlist.txt` minus the block list), `lists/` (the current theme lists, for
the page's comparison), and the link data: `rel/a.txt`…`rel/z.txt` (17.8 MB
in all) and `rel/deg.txt`. Of the 82,105 dictionary words, 45,152 have links:
about half a million from WordNet and 1.9 million from the thesauruses. Then
republish `register-foundry.html` from that folder with every other file
passed as `files`.

### What the neighbours are worth

Measured on the four lists: seed with a random half of a list, then see how
much of the other half the links find.

- **Counting links ranks hubs first.** The best-connected words on no list are
  UPSET, BAD, TURN, RUN, SET and GO. Within the dictionary RUN has 886 links
  and SET 1,187, so a list of ten thousand words reaches each over a hundred
  times. Taking every word
  linked to two or more seeds gives 15,000–18,000 words, 8–12% of them on the
  list.
- **So the page ranks by share**: links to seeds ÷ (all the word's links + 4).
  The +4 stops a word with three links, all to seeds, from outranking
  LOVESOME (38 of 42 links into romantic). Taking the best 5,000 by share
  recovers 23–31% of the hidden half, and 18–29% of the 5,000 are on the
  list. That understates them, since a good word the old list lacks counts
  as a miss. The page's default is 5,000; screening them costs 13 quick calls.
- **About half of each list can't be reached by links at all.** Recall stays
  under 50% whatever the threshold, which is why this is a route and not a
  method.
- **The best-share words on no list are mostly finds.** WITCHY, BUGABOO,
  FOETID and JIMJAMS for spooky; LOVESOME, TWINKLY, BEJEWELLED and HONIED for
  romantic; GNOMISH, DOLLISH, PAPOOSE and PREEMIE for cute; NETTLESOME, POOH,
  UNLADYLIKE, EARFUL and COWPIE for rude.

## Where the four came from

What the session history, the commits and the author's Drive show:

- **15 August, before any session saw them.** Spooky, rude and romantic each
  began as one long ranked list: closest to the theme at the top, then looser
  associations, then noise. A Drive document made at 09:39 that morning opens
  *creepy, ghastly, spooky, ghostly, eerie, ghoulish, haunted, demon…* and
  drifts down to *comforting, skank, orgy*. `spooky-words.txt` (09:43–11:07)
  ends in *could, you, download, database, investors*. The first committed
  spooky list (d152116, 4,754 lines) keeps that order and carries the tail's
  noise: ARTIFACT at line 2,507, SKANK at 2,842, BITCH at 2,990. It closes on
  a hand-made cluster (*bellows, tinderbox, bolted, barred, shutters,
  hinges…*). Cute began differently, as clusters by sub-topic with every
  inflection: *kitten kittens kitty kitties cat cats puppy…*.
- **15 August, review.** A Claude session read all four in full on the "low
  in, high out" brief. It struck the tails' noise and the slurs, deduplicated
  cute (160 repeats), and added 81 of about 350 brainstormed candidates that
  passed the dictionary check (5fe6de6). The author declined an offer to
  draft further themes the same way: they had "a different workflow for the
  word lists".
- **17 August.** The author added inflections of existing entries by hand
  (POLTERGEISTS, MANACLING, BROOMSTICKS). They also sorted the week's 5,595
  new dictionary words into the four themes, and started the block list.
- **21–26 August.** Longer cute and romantic lists ("merged"), then v3 and v4
  of the rest, replaced the originals wholesale (67bba18, 1152258, 7afa065).
  Their additions were pasted into Drive documents and uploaded. Some are
  words no dictionary holds (*batpup, bearling*), the mark of a generator
  rather than a dictionary.
- **27 August.** The sweep in step 6, with the slur findings and the decision
  to bar at the block list only (489cc17, 8159cfd).
- **4 November.** The recipe's steps 2 and 6, with `tools/theme-list.mjs`.
  Eighty-five list entries the dictionary couldn't set were made playable.
  The four lists' 6,693 inflection proposals were read by five parallel
  readers, one per list and two for romantic. They kept 4,352 and cut drift
  (MATERS, LETTERING), wrong bases (DINS from DINE, HEROINS from HEROINE),
  comparatives nobody says (SPLENDIDER), and -er words that name a device
  (TUNER, BOILER). Romantic grew most, from 5,668 to 8,560: it had held most
  of its words in one form only, DRAGON without DRAGONS. The 487 words the
  dictionary gained when its 12dicts marks were stripped were swept by hand,
  and 45 joined a list.
- **4 November, later.** The Foundry's link ranking (*What the neighbours are
  worth*, above), run with each whole list as its seeds. The 350 best-share
  candidates for each list were read against the list's rulings. 346 were
  kept, and 212 of their inflections: spooky +118, romantic +174, cute +124,
  rude +142. The read also filled gaps in the lists' own rulings: IDOLISE
  beside IDOLIZE and VALOR beside VALOUR on romantic, CHILD and CHILDREN on
  cute, SARCASM beside SARCASTIC on rude. MONGOLOID came up for rude and was
  barred instead, with MONGOLOIDS: its race-science sense is NEGROID's,
  and its other senses are slurs. MONGOLISM, the old clinical term, stays
  playable.
  A ruling followed: general luxury belongs on romantic (POSH, RITZY,
  CAVIAR, OYSTERS, PENTHOUSE, LIMOUSINE, BALLROOM, JEWELLERY), with
  the kings and princes its queens and princesses lacked: +178 with
  inflections.

- **4 November, the fifth.** `theme-nautical.txt`, the author's own (v5),
  for the Seadog: 5,332 words, 247 of them not yet in the dictionary (mostly
  fish and rigging: WRASSE, LUGSAIL, XEBEC) and unplayable until they are;
  6.2% of the dictionary, the smallest list, so the Seadog is priced like the
  Poppet. 306 of the author's nautical words (AFTERDECK to YELLOWFIN, with
  CTHULHU and JABBERWOCKY) joined the dictionary with it.

- **5 November.** The dictionary measured against SCOWL (wordlist-english
  1.2.1 on npm, read as data), which grades English by size: it held almost
  all of sizes 10–50, then 87% of 55, 44% of 60, 10% of 70. The gaps were
  sorted into families and read word by word, and 513 words joined: 127
  British and Australian spellings of words already playable (COLOURWAY,
  SANITISER, HAEMATOMA); 242 UN- words on a playable base (UNWORN, UNFUSSY,
  UNSEASONAL, UNCLENCH, and the UNMELTED that started it), never where the
  language has the standard negative with another prefix (UNPOLITE beside
  IMPOLITE, UNADVISABLE, UNEATABLE), nor archaic, jargon or merely possible
  (UNMEET, UNLIMBER, UNATTENUATED), nor UNCHARTERED, mostly a slip for
  UNCHARTED; twelve -LY words a reader meets often (DEAFENINGLY,
  CRIPPLINGLY, GRANDMOTHERLY), most of that family having a standard noun
  instead (BRAVENESS, CRUELNESS); and 132 of SCOWL's commonest Australian
  words (ARVO, ESKY, SMOKO, SHONKY, STICKYBEAK, FOSSICK, YOUSE). Each went to
  the Poet's, the Athlete's or the Sculptor's list as it reads; the Sculptor's
  through `noun-extras.txt`, since WordNet knows few of them. PARCHMENTED was
  weighed and kept: rarer than UNMELTED, but attested, regularly formed,
  readable on sight, and one of the Sexton's.
- **5 November: cute, read whole.** In play SMITTEN didn't pay the Poppet,
  while UNIQUEST did, and the Daily Proof's best-of list showed her bear
  beside SUBSEQUENT. SUBSEQUENT was a display fault, not the list: on a
  choice day a word neither patron pays is filed under the first seat, and
  the list marked it. `daily/main.js` now marks a seat only where it paid,
  as it already did on patron days. The list itself was read top to bottom,
  then the cuts, then what was left.
  - **2,917 cut, from 7,759.** A first pass cut 3,708; the author's rulings
    below sent 791 of them back over three rounds, to the places they had held.
    Most of the cuts came from three places. A 518-word
    associative drift sat right after the seed clusters (GRANITE, CYRILLIC,
    UVULAR, WIDOW, TRANSLITERATION), and an 84-word one further down
    (SAVOURY, WORN, SOUND, PETTY). The alphabetical generator batch carried
    misfires among its finds (CELLULAR, CACHED, DEPTH, FINGERPRINT). And the
    4 November inflection pass had faithfully inflected every noise base:
    SMOOTH came with SMOOTHER, SMOOTHEST, SMOOTHING, SMOOTHLY and SMOOTHNESS,
    and UNIQUE with UNIQUER, UNIQUEST, UNIQUELY and UNIQUENESS. Day 4's top
    five under the Poppet were QUIETNESS, UNIQUENESS, SUBTEENS, SUBTEEN and
    NUTTINESS. The read also found function words (DOING; DOES came back later) and
    clangers: COTTAGING (cruising slang), NECKLACING (the execution), COLOUREDS,
    GOLLIES.
  - **The rulings, for the next sweep.** The list embraces the word's
    polysemy, in the author's words. Cute is small, young, soft, round, sweet,
    cosy, playful, silly, shy, whimsical, or fond in the innocent way. It is
    also pretty or handsome (a cute guy): BEAUTIFUL, GORGEOUS, DASHING,
    PHOTOGENIC, HEARTTHROB. And it is chic (a cute outfit, a cute café). The
    seed's fashion cluster is the author's own (CHIC, SUAVE, COUTURE, BESPOKE),
    and words of its kind join it: STYLISH, CLASSY, KICKY, PREPPY, the fabrics
    (TAFFETA, ORGANDIE, SEERSUCKER), hats and hair (PILLBOX, FASCINATOR,
    BOUFFANT, QUIFF), and CAFES, BISTROS, BOUTIQUES. The rough synonyms for
    cute-as-fashionable are in (SHARP, SNAPPY, DRESSY, SWISH, JAZZY, DANDY);
    SPORTY is not. Where a word is ambiguous, the author's rule is to err on
    inclusion if one sense supports it: TITS, BOOBY and DICKY the birds, PUSSY
    and COUGAR the cats, MULE the animal, COCK the rooster, FOXY the fox, WIENER
    the dog, MUFF the hand-warmer, SAUCY the cheeky, NUTTY the kooky, POP the
    dad, MINT the sweet, FIT the attractive, FRY as in small fry. The rule
    reaches function words too: DOES the deer, DOWN the feathers (DOING, with
    no such sense, stays off). Two exceptions: VIXEN (the author's call, made
    before the rule), and slurs, which are the author's to rule on one by one
    (COON is waiting). Words with no cute sense at all stay off however rude
    their other one: TITTIES, WILLY, NUBILE, BUXOM, SEDUCTIVE, WEES. Love's giddy end is cute as
    well as romantic; desire is romantic only. Cute is also clever, in the
    old sense (a cute trick): CLEVER, CUNNING (which in older American usage
    meant cute outright), CRAFTY, WILY, SLY, CANNY, WITTY, DROLL, QUIP, PUN,
    PRANK, and the cute contraption (GADGET, GIZMO, THINGAMAJIG). It stops at
    the playful end of cunning; DEVIOUS, SCHEMING and DUPLICITOUS stay off.
    Birds and beasts are in down to the borderline: every duck, small deer and
    aquarium fish, and the goofy, the woolly and the merely furry (DODO, EMU,
    FROGMOUTH, SKUNK, WARTHOG, YAK, BISON, DINOSAUR). Birds of prey, snakes and
    spiders are out. Quaint things are in (QUAINT, THATCHED, SUNDIAL,
    WEATHERVANE, MAYPOLE, LYCHGATE, TEAROOM, GRAMOPHONE), as are fruit and
    nuts (GUAVA, PECAN), nursery puddings (JUNKET, POSSET, SAGO), cottagecore
    (RUSTIC, COBBLESTONE, SAMPLER, POMANDER), and baby animals' names (SQUAB,
    ELVER). Not cute in any sense: calm (SERENE, TRANQUIL), adult kin (FATHER,
    WIFE, WIDOW, though GRANDMOTHER, GRANNIE, MAMA and NIECE stay), plant
    anatomy (STAMEN, RHIZOME, UMBEL), herbs and spices (BASIL, THYME,
    CARDAMOM), and function words.
  - **Read and left out, with a thinner case** (next to read if the list wants
    more): STOLE, PERFUME, family and school (MOTHER, BROTHER, SCHOOL,
    TEACHER), CHANGELING, STARLIGHT, FROSTY, GUFFAW, SNICKER, COUNTESS.
  - **1,424 added that the list never had.** The first 519, by facet.
    Infatuation: SMITTEN, BESOTTED, ENAMOURED, CRUSH,
    SWOON, SMOOCH, CANOODLE, SWEETHEART, MUSHY, SOPPY, LOVESICK, GAGA. Shyness:
    SHY, COY, DEMURE, SHEEPISH, GIDDY, AFLUTTER. Silliness: SILLY, GOOFY,
    DORKY, KLUTZ, CLUMSY, DOPEY, ZANY, NINCOMPOOP. Mischief: MISCHIEF, NAUGHTY,
    SCALLYWAG, RAPSCALLION. Baby talk: TUMMY, HORSEY, KIDDO, MOMMY, DADDY,
    GRANDMA, NANA. What small things do: WAG, WIGGLE, POUNCE, PLOP, HICCUP,
    SNEEZE, POUT, MUNCH, SQUISH. Their noises: MOO, QUACK, OINK, NEIGH, CLUCK,
    HOOT, BOWWOW. Animals the list had somehow missed: OWL, MONKEY, DONKEY,
    GOAT, PUG, CORGI, DACHSHUND, GOLDFISH, LEMMING, GROUNDHOG. Parties and
    play: BIRTHDAY, CAKE, CONFETTI, PINATA, SANDCASTLE, TRAMPOLINE. Cosiness:
    COMFY, TOASTY, KNITTED, EARMUFFS, NIGHTLIGHT. And RAINBOW, SUNSHINE,
    FLOWER, MERMAID, OOPS, YIPPEE and WHEE. Most came from a brainstorm by
    facet; the Foundry's link ranking, run on the cleaned list, found COMFY,
    TOASTY, SONGBIRD and the rest of its last 61. Then 905 on the author's
    rulings. Birds and beasts were swept from WordNet's animal file
    (`noun.animal`, lexicographer file 05, read class by class against the
    dictionary): SWAN, PIGEON, QUAIL, KITTIWAKE, BULLDOG, LAPDOG, GUERNSEY,
    BOXFISH, ISOPOD, CRITTER. The clever and quaint facets came from a
    brainstorm, then the link ranking seeded with each facet alone
    (SLYBOOTS, MONKEYSHINES, CRACKERJACK; GRANGE, HAYRICK, HEARTHSTONE).
    The fashion synonyms were brainstormed (DRESSY, SWISH, SPIFFING). The
    ambiguity rule was applied to every word dropped for a second sense and
    to the whole cut list once more (PICKLE, HOTTIE, STOCKING, BLUSHER, NANNY,
    WEAN, GOBBLE, HONK, ROLLER, SKATE, CAFES).
  - **Measured** (`daily-table.mjs 1-48`): at 6,264 words (7.6% of the
    dictionary, down from 9.4%) the Poppet moves the best word on 73% of cases
    (85% before), fires on it on 79% (90%), and is dead on none; at the
    first round's 4,569 words it was 71% and 75%. Some of the old figure was
    noise paying.
  - **The author's calls.** PANSY (the flower, and a slur), PAPOOSE, PIGMY and
    DADDY stay on cute. GOLLIWOG, GOLLIWOGS and GOLLIES are on the block list.

- **5 November: spooky, romantic, rude and nautical, read whole.** On the
  author's rule that the themes are read very broadly, in every sense of the
  theme word, and a word comes off only if even at a stretch it doesn't
  belong. Seven readers proposed 525 cuts; a fresh reader per list argued
  each one back, and kept any word with a case however thin (JOLLIES the
  ship's boat and the Royal Marines, LEST for "lest we forget", ROGERS, a
  COURTHOUSE wedding, "get KNOTTED"); a last read kept SEES (seeing someone)
  and ASSERTION. 66 came off, nearly all function words (KNOW, SEEMS, GONNA,
  REALLY) and spelling accidents (URETHANE, COLONES, LUGES). Every decision,
  with the 54 thinnest keeps listed first, is in
  `theme-review-5-november.md`. Six entries the dictionary had dropped as
  junk went too (CRAYOLA, MADS, ROBER…).

- **6 November, the sixth.** `theme-education.txt`, the author's own, for the
  Schoolmarm (🍎): school from kindy to uni, its people, rooms, games,
  subjects and scholarship, 5,671 words (5,640 after the cut below), 6.8% of the dictionary, 28 of them
  not yet in it (CHEDER, EXEAT, FERULE, SIZAR, STEMMA…). 242 of the author's
  education words joined the dictionary with it (KINDY, TUCKSHOP, DUX,
  CHALKFACE, SCHOOLIES, SCRIPTORIUM, VARIORUM), each defined (59 written for
  `definitions-own.txt`, 12 senses picked). Then 31 cut on the author's
  rule for forms built on the wrong base, "if PENIS isn't in there by itself
  it shouldn't get in via PEN": an inflection stays only if its own base is
  on the list. Out went TESTES and PENES (from TEST and PEN), CASTES,
  COLONES, BELLES, NAPES, FINALES, MUSICALES, FEED (from FEE), DINED, DINES
  and DINING (from DIN), WAGED, WAGES and WAGING (WAG, the truant's), TOTED,
  TOTES and TOTING (TOT), SKITED and SKITING, SICCED, SICCING, SICS, SICKED
  and SICKING ([SIC]), KEENED, KEENING and KEENS (the wailing KEEN, beside
  the eager one), PEND, PENT and BUSS. Spellings of a word on the list
  stayed (NEURONES, INTERNES, PROTEGEES, ALKALIES), and TEXTILES, a school
  subject.

- **5 November, definitions.** Every dictionary word now has a definition
  for the daily's results (`tools/build-definitions.mjs`; README → "The Daily
  Proof" → *Definitions*): WordNet's first sense, a base form's, a transparent
  formation, or one written for the game in `definitions-own.txt`. **After
  adding words, re-run it**, and write whatever it lists in
  `definitions-missing.txt` into `definitions-own.txt`.
- **5 November, senses.** For the 8,094 words WordNet's tagged corpus never
  met, its senses come in no meaningful order, and the first was often the
  wrong one (ABACUS the column slab, WREN the architect). Each now has its
  everyday sense picked in `definitions-senses.txt` (4,512 changed), proper
  nouns passed over for the playable word (SURREY the carriage, COKE the
  fuel), and 68 written by hand where WordNet lacks the everyday sense (AM,
  OR, UTE, TUCKER). New words needing a pick appear in
  `definitions-unpicked.txt`.

- **16 November.** REWATCHING was refused in play, and with it the family it
  belongs to: 142 contemporary words joined, every tense of the verbs (REWATCH,
  RELISTEN, REDOWNLOAD, LIVESTREAM, VLOG, UNFOLLOW, UPVOTE, DOWNVOTE,
  DOOMSCROLL, PHOTOBOMB, CROWDSOURCE, MANSPLAIN, HUMBLEBRAG, GEOTAG,
  AUTOCORRECT, DEPLATFORM, DOX and DOXX, UNMUTE, UPCYCLE, MICRODOSE) and the
  missing tenses of verbs already on the list (COSPLAYED, SCREENSHOTTED,
  CATFISHED, PREORDERED, GASLIT); nouns (CHATBOT, INFLUENCER, SHOWRUNNER,
  EBOOK, WEBCOMIC, FANFICTION, MICROPLASTIC, RIDESHARE, BROMANCE, GIF,
  GLAMPING, LOCKDOWNS, and WIFI and BLUETOOTH); and REWATCHABLE, HANGRY,
  SCROLLABLE, STREAMABLE, BINGEWORTHY. WIFI and BLUETOOTH are trademarks that
  name standards many makers build to, used of the connection whatever the
  device; SKYPE stayed out, being one company's product (now closed) that never
  became the general word for a video call, as GOOGLE did for a search.
  TEXTABLE stayed out too, possible rather than used. Each went to the Athlete's, the Poet's or the
  Sculptor's list as it reads, the nouns through `noun-extras.txt`; 54
  definitions were written, LOCKDOWN's moved from the prison riot to the
  everyday sense, and UNFOLLOW and UNMUTE given theirs rather than "not
  follow". Then RELIT, which showed a second family: RE- verbs whose
  regular tenses were in but not the irregular ones. RELIT, REGREW, REFROZE,
  REFROZEN, REBOUGHT and RELEARNT joined (the first three had been on the
  Athlete's list all along without being playable), with RESHOOT and RETIE
  in every tense.

- **26 December.** BOOLEAN was missing, because 3of6game leaves out whatever
  dictionaries print with a capital, and most of them print Boole's. A net of
  about 900 computing and logic words caught it and 99 more. The rule used, for
  specialised words only: a word joins if its Zipf frequency (the `wordfreq`
  Python package; the base-10 log of uses per billion words) is 2.0 or more and
  it reads as a word rather than a piece of code; or if it completes a family
  already here (WEBPAGE had no WEBPAGES, BREAKPOINTS no BREAKPOINT, FALSIFIABLE
  no FALSIFIABILITY). A word's other forms come with it. BOOLEAN scores 2.95. Out by
  frequency: TRILEMMA, CONTRAPOSITIVE, BICONDITIONAL, ENTHYMEME, SORITES,
  BIJECTION. Out as code, abbreviation or proper name though common enough:
  STRUCT, ENUM, NAND, ASCII, URL, UNICODE, SUBREDDIT, BAYESIAN. Out by judgement,
  as programmers' shop talk: NAMESPACE, SUBNET, BOOTLOADER, PLAINTEXT,
  MULTITHREADING, SERVERLESS. **Not a rule
  for the whole dictionary**: 39% of it scores below 2.0, RUNTY (1.39) and
  TRIFFID (1.45) included.
- **26 December, later.** The same net thrown over everyday words: 1,511 forms of
  890 bases (HEADSHOT, LIGHTBULB, ROADMAP, foods, dogs, dinosaurs, Australian
  plants). Same bar, but 424 of the bases are below it or doubtful for another
  reason, and went in by group: print-shop words, Australian and New Zealand
  words, elements, and so on. TRILEMMA and SORITES came in this time.
  970 of the forms went on themed lists. The doubtful words, the near misses and
  the reasons are in
  [everyday-review-26-december.md](everyday-review-26-december.md), awaiting the
  author's verdict.
- **26 December, wines.** The author wanted every variety in, and all of them
  romantic: 77 wines and wine grapes, CHABLIS to XINOMAVRO, with no frequency bar.
  The older ones (CLARET, SHERRY, MUSCATEL) went on the romantic list too.
  Half-names stayed out: GRUNER, VELTLINER, VERDOT.
- **27 December.** The author's cuts from the two batches above. 28 words of the
  everyday pass went, with their forms: most of the sailing and seabird words
  (FELUCCA, XEBEC, SKUA), the baby talk (BIRB, SMOL, PUPPER), and INCUNABLE and
  RUBRICATE. The nautical list keeps the thirteen it held already, unplayable as
  before. 39 wines went as too obscure (ASSYRTIKO, PICPOUL, XINOMAVRO), which
  leaves 38. The author asked for that cull but not for these particular words, so
  any of them can come back.

Not found anywhere these sessions can reach: the tool or chat that produced
the ranked lists and the later batches. The ranking, the drift into
association and the noisy tails look like a word-similarity tool. The
clusters and the invented words look like a language model. The author's
claude.ai chats are the likeliest place, and they can't be read from here.

So the recipe above keeps both seeds:

- **A ranked related-words list.** It is quick and wide, but it needs cutting
  where it stops being on theme, and step 4 must read its tail.
- **A cluster brainstorm.** It is narrower but cleaner, and still needs step
  1's dictionary check, since a generator will invent words.
