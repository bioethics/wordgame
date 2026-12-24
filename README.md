# GREAT WORK ❦

*A word-forging roguelike.* You run a small print house: draw letter tiles from
the bag, compose words, and **PRINT** them to meet each page's quota. Clear
pages, survive each chapter's **Deadline**, spend your coins at **the Market**,
and finish all ten chapters of the folio.

## Running it

Any static server from the project root works:

```
python -m http.server 8431
# then open http://localhost:8431
```

(ES modules don't run from `file://`, and the bundled `wordlists/wordlist.txt`
— 72k words — is fetched over HTTP. A custom list can be loaded in Settings.)

`node tools/build-single.mjs` bundles the whole game — wordlist included — into
one HTML file, `great-work-single.html` by default; pass a path to override.

**The Daily Proof** — one word from sixteen sorts, ranked against every word
the case could have set — is at `/daily/` on the same server. It has its own
section at the foot of this file.

### Playing on a phone

The game is touch-native: tap a rack tile to play it, tap a word tile to take it
back, drag to reorder (tiles on the board, patron cards on the shelf), and
long-press any tile or patron for its details — also how you flip a dual tile on
touch. The narrow board puts the patrons above the page and Print hard right of
the verbs, and it spends whatever height the phone has **between** its rows
(`align-content: space-between`) rather than centring the board and leaving a
band of bare bench under the sign. It only ever spends height it has: the board
grows to the screen but never shrinks below its own rows, so a phone shorter
than the board (about 850px of page, on a 390px-wide phone) scrolls rather than
sliding the stick and the case up under the readout, as it once did.

**Nothing on it resizes as you compose.** The case holds every row the hand
fills, from the first frame, so moving a sort into the stick never collapses it
under your thumb; it is built from the row count `reserveHandHeight` measures
(`--rack-rows` in `js/render.js`). The stick stays **one course deep** whatever
you set in it: a word too long for the measure is set in a smaller size instead
of turning onto a second line — `fitWord` in `js/render.js` hands down the size
and the factor, and `css/bench.css` takes the sort's own details (its letter,
its corner figure, its nick) down by the same factor, so a long word is smaller
type rather than squashed type. The scale is cut to the size the line is
actually set at, and the knee still closes on the last sort. To test on a device, serve on your LAN:

```
python -m http.server 8431 --bind 0.0.0.0
# on the phone: http://<your-computer's-ip>:8431
```

### The two looks

The board has two looks, chosen in Settings. **The Bench** is the default: one
working surface with the game's objects on it, each object being the
information it carries. The composing stick is the groove, and it is a ruler —
the measure is cut along its edge (`renderRule` in `js/render.js`), a tick per
sort and the multiplier each length earns from the sixth, so how far a word
reaches *is* the length multiplier, and the steel knee closes on the word's
end. The marks are re-cut for the word in the groove rather than engraved once,
because the measure counts letters where the stick holds tiles: a þ or a CH is
one sort of two letters, so every tick says what the word would be worth if it
ended there. The knee is also where the next sort is set (since 21 November):
it rests at the word's end, and it can be taken hold of and drawn back along
the stick — by a thumb, a mouse, or ← → Home End — so a word can be built from
its ending. Set IED, draw the knee to the head of the line, and TR goes in
before it, the knee stepping on after each sort; Backspace lifts the sort
behind it. It moves only between sorts, a notch at a time, and the word parts
to let it in. The place is kept as the tile it stands before (`state.caretId`,
`caretIndex` in `js/state.js`; the gesture is `initKneeDrag` in `js/drag.js`),
so a print or a clear returns it to the end without being told. Retro has no
knee and always sets at the end. The manuscript sheet is the status — chapter, folio, quota, and
the words of the page on ruled lines, with the word pips as the lines' bullets.

**The gloss** (since 7 November). Once a word is printed and gone to the page,
the emptied stick reads what it meant, in the placeholder's own faint italic —
*bluefin: large pelagic game fish…*, an inflection by its root (*bid: propose a
payment*, for BIDS) — and keeps it until the next sort is set: the definition
waits for the reader, never the print for it, and costs the board no room it
wasn't already leaving empty. Two lines at most; a tap on it reads the whole.
A printed word on the page's ruled lines answers a tap with the same line, for
as long as the page is open (`glossLine`, `setStickGloss`, `renderPageLines` in
`js/render.js`). The meaning goes into the manuscript with the word
(`recordWord`'s `gloss`), by the door the word came in at: the dictionary's
word, defined from `wordlists/definitions/` through `js/defs.js` (the loader
the Daily Proof shares); the word a licence let it stand for (DOOVNFIELD is
glossed as DOWNFIELD); a name (*a given name*); a Roman numeral, as its number
(*XIV: fourteen*); a Stenographer's acronym, spelled out (`ACRONYM_GLOSSES` in
`js/glosses.js` — a new acronym wants a line there); the Binder's coinage, as
its two nouns. A build that carries no definitions (the single-file one) shows
no gloss, and the stick says *compose a word…* as ever. It was weighed against
two other places and kept out of both: under the ruler while composing, where
there is no room on a phone and the line would flicker through every prefix
under the player's fingers; and in the print, which is already busy and holds
its total for under a second.

The proof strip is the readout, above the stick: Points, then the measure and
the four paints as stamps — struck blind while they are ×1, so the eye knows
what could light, and inked solid in their colour when they apply, with the
rarer tracks (purple, cursed, a squib, bold, primed) appearing only when they
have something to say — then the total at the right, in grey while the word on
the stick would be refused and in orange once it would print (since 16
November; `judgeWord` in js/main.js, the same judgement PRINT makes, licences
and pardons included, so the colour never promises a word the press then
turns away; the daily asks its own `judge` the same way). A print does not clear
them and light them again one by one: every stamp that will count is on the
slip from the first frame, **outlined in its colour and not yet struck**, and
each fills as the print reaches it, its ink blooming into the paper and drying
back — retro's glow in a medium that cannot glow. (Retro does the same in its
own terms: a chip due to count sits between its dim and its lit state until
its turn comes.) What each *patron* adds stays on
its own calling card, in the order the seats speak, because seat order is a
rule of the game and a bar would flatten it. The type case is the hand, one
socket per place, so a wider hand is more sockets — and the case is sized to
those places exactly, because `auto-fill` cuts a column only where a whole one
fits and two pixels short drops the last sort to a second row with the space
for it still showing.

The desk is retro's column with the manuscript sheet standing beside its top:
the shelf across the whole press, then the proof strip, then the stick, the
case, and the buttons with the workbench at their left, all at full width.
The sheet spans the shelf and the proof row and is stretched to them — a page
is ruled to its foot, so any slack is empty lines inside the paper rather
than a hole beside it. The shelf keeps its whole width whatever the seat
count, and the stick and the case keep theirs whatever the hand; the
workbench leads the last row from the desk's own left edge, cut from the
buttons' wood, with Discard, Shuffle and Clear beside it and Print at the end,
because a sundry is the same gesture (arm it, then tap the tiles), and because
the button row is the one place nothing competes with the tray for width as
its slots grow — it is the larger object, so it goes first. Its slots hold a
glyph and a name and nothing else, now that the ratchet asks for its step in a
popover, so the tray stands about as tall as Print rather than half again. On a Deadline the editor's slab is
the proof strip's header, set flush on its top (and on an ordinary page that
row is not there at all, switched on the slab's own `hidden` with `:has()`),
so the editor reads the proof and a spike strikes the total right beneath. A
lamp — a pool of candlelight, `body::before` — follows the pointer over the
bench (`initLamp` in `js/appearance.js`), and stays put on touch and under
reduced motion.

The bench's buttons say what they do and stop: no shortcut printed under each
one, and no "swap tiles for new" under Discard. The keys are listed in Settings
instead, and the one caption that was guidance rather than a shortcut — what to
do once a discard is armed — is already said in the status bar (`discardArmed`
in `js/text.js`). Retro keeps its captions.

**Retro** is the board as it was — panels, chips and pips. It is `css/style.css`
untouched: every rule of the bench lives in `css/bench.css` (the board) and
`css/bench-sheets.css` (the sheets), each scoped to `html[data-look="bench"]`,
so the two cannot bleed into one another, and a piece of furniture only the
bench has (the scale, the knee, the sheet's lines, the rule on a card) is put
away by one line in `style.css` and brought out in `bench.css`. The rooms tint
the bench top — the Baize is green felt under the paper — and the Deadline
still pulls it to ember. The layouts belong to retro; the bench holds the Folio
column underneath and puts the picker away.

The sheets follow the same idiom. The Market is a fair: a trestle of scrubbed
deal under a striped awning, the calling cards as they were, the sorts in the
hand's own type case with swing tags, the sundries as things on the table, the
stalls as signs hung from a rail, each under its own awning. The Black Market
is the same trestle at night — a tarpaulin, one lantern, a black cloth, and
chalk where the fair has type. The Colophon is a printed leaf with three picks
on it, the manuscript a bound book with its initials rubricated, and the
banner a broadside. The Testing Chamber and the graveyard keep their own
skins in both looks: a dev bench has no idiom to honour, and the ghosts'
darkness is the point of them.

### What a run opens on

A new run opens on **the prospectus** — the thing a printer put out before a
book existed: this is the edition we mean to print, this is what it will look
like, subscribe if you like the sound of it. Three things are settled on it: the
board's **look**, the room's **theme**, and the run's **difficulty**.

The first two are preferences. They live in `settings`, they are the same
buttons Settings lays out (built once, in `js/appearance.js`, so the two sheets
cannot drift apart), and they can be changed at any point in a run. The third
belongs to the RUN. It is fixed when the first page is dealt, saved with the
run, and named on the end screen whenever it was not the standard book — a
score on an eased climb is a different number, and the end screen is the one
place that is worth saying.

**Large Print** is the gentler edition: every quota a fifth lower, and a third
Discard on every page. Those two are what a run is actually lost to — the quota
climbing at a rate set for a press you have not built yet, and a hand that will
not spell against it. Nothing else moves; the Market's prices, the editors, the
reward and the Colophon are the same book either way. The dials are `quotaMult`
and `discards` on `DIFFICULTIES` (`js/constants.js`), and both are read where a
page is counted out in `startPage` — the quota BEFORE it is rounded, so an eased
target is still a round number to aim at rather than 28. An editor who bans
Discards still bans them.

The Testing Chamber opens *from* the prospectus rather than in front of it, and
says what it is on the way in: a playtest bench, where seats, sorts and sundries
cost nothing and the run begins from there. Somebody who pressed "New run" did
not ask for one. The walk goes both ways — the chamber's foot hands the
prospectus back — and `atStart` survives it, so the chamber a run opened on
still ends in "Begin the run" however many times you go between the two.

## How a word scores

```
score = Points × Mult
```

- **Points** — every tile's value (after trims and nicks) plus everything the
  patrons add. It is a *running* figure: patrons act one seat at a time, and a
  ×Mult multiplies it where it stands.
- **Mult** — the length multiplier times the five colour multipliers. Length is
  the one multiplier every press owns from its first page: 6 letters earns ×2,
  +0.5 per letter beyond, counted in letters, so ligatures and dual faces are
  length cheats (`LENGTH_MULT_*` and the milestone copy `LENGTH_FLOURISHES` in
  `js/constants.js`). Each colour starts at ×1 and every painted *tile* of that
  colour raises it by 1; purple trims raise a fifth multiplier in half-steps.
  Colours multiply together, so one tile each of two colours is ×4 where two of
  the same colour is ×3.

Tiles, not letters: a `CH` or `QU` tile spells two letters but wears one coat of
paint and lifts its multiplier once. Everything counting what is *in* a word
counts tiles — paint, nicks, the colour patrons. Only a word's *shape* counts
letters: length, spelling, order. Editors judge shape, so they count letters —
except the two that don't judge words at all, the Redactor (which wraps tiles)
and the Hoarder (which rearranges the hand).

When the Deadline's editor changes what a word is worth — a spike, or the
Reviewer's temper — the readout **strikes the figure through and writes the
editor's beside it**, so a spike reads as a thing done *to* a score rather than
as the score. The print shows it happening: the number the word was worth lands
whole, and then the desk reaches over and crosses it out.

The readout shows a live projection with a chip per colour — plus the measure,
the purple trims, a cursed tile, a bold word, and a **primed** multiplier armed
against this word before it was set, each of which appears only while it has
something to say — and **everything that does something explains itself where it
sits**: hover with a mouse,
long-press on touch, wherever the thing appears. Nothing is summarised beneath
market cards. What a sundry does is written once, in `js/text.js` →
`SUNDRY_TEXT`, and looked up through `sundryTip` in `js/constants.js`. On print the score replays in the order it happens: *the Twins*
recast the doubled pairs, patrons write bonuses onto the tiles, the tiles pay,
the nicks read their side, the patrons weigh in seat by seat, and only then does
each colour's multiplier fill in from its outline.

The colours coming **last** is the arithmetic, not a flourish. `total = Points ×
Mult`: the patrons build the Points figure and the multiplier is applied to the
finished figure, so a seat adding +16 at the far end of the shelf has that +16
multiplied by everything the word's colours are worth. The replay used to fill
the chips first, which said the opposite — that a late +16 arrived after the ×6
and was worth sixteen. It is worth ninety-six.

### Seat order

Patrons act **in the order they sit**, and one rule follows from it:

> A ×Mult multiplies everything the table has said in front of it, and nothing
> behind it.

So seats that *add* are worth more in front, seats that *multiply* worth more
behind. Drag a card along the shelf to reseat it, on the board or on **Your
table** at the top of the Market. (Additive Mult and ×Mult commute; it is the
Points that care.)

**The seats that multiply last are stamped.** The readout reads Points × Mult =
total, and a ×Mult seat folds into the Points at its turn — but the seats at
the *end* of the shelf that only multiply, with nothing adding Points behind
them, multiply the finished figure. Those stand in the multiplier row after the
colours, one stamp each wearing the patron's face (the Rubricator's spike in
red), the way the Daily Proof shows its seat; the Points figure stops where they
begin, and they ink in after the colours as the word prints. A ×Mult with an
adder seated behind it isn't a factor of the total, so it stays folded into the
Points as before — which is the seat-order rule made visible: the multipliers
you seat last are the ones that multiply everything. Presentation only (pass 4
in `js/scoring.js` marks the steps `stamped`; `renderSeatStamps` in
`js/render.js` draws them). Each seat still rounds as it speaks, so with a
fractional ×Mult the sheet can sit a point off the total.

The one documented exception is a seat that **cleans up after the table**
(`speaksLast` on its behaviour — currently only *The Lye Boy*). Its `onPrinted`
runs after every other seat's, wherever you sit it: it would otherwise be
scrubbing a forme the other seats are still painting, and seating it in front of
a painter would be strictly better than seating it behind. Everything else obeys
seat order, which is a promise to the player.

Two things happen before the table speaks. Patrons whose promise reads
*"such-and-such tiles gain +N Points"* write that number onto the tile itself,
so **the nicks read it and the Monogrammists double it**; where it is written in for
keeps the groove shows it in **jade** rather than brass. And the tongs' heat
lands first, so any multiplier seated at all catches it. (The toll for a curse
left in hand landed there too until 7 November; it then came off last of all,
from the finished score, and since 16 November a curse left in hand sets the
score outright — below.)

### The Quoin — the seat that reads position

Colour multipliers pay for **spreading** colour (one of each is ×16) and punish
**stacking** it (four of one is ×5), so nobody stacks a colour on purpose. **The
Quoin** (rare, 11 Coins) is named for the wedge that locks a forme of type tight,
and it pays for type that sits tight: **×3 Mult when two tiles of one colour
stand side by side in the word**. That makes two of a colour beat two spread (×9
to ×4) and four of a colour pull level with four spread (×15 to ×16) — the dead
build opens, the live one is untouched.

It is the only patron in the game that reads **position**, and the constraint is
real because *a word's order is its spelling*: you cannot shuffle the tiles to
suit. So the build is to paint letters that turn up adjacent — a doubled letter
(21% of words hold one) or both halves of a bigram you keep drawing (ER, IN, ES,
ED). Nothing else asks you to think about paint that way.

It reads `countsAsColour` rather than `getActiveColour`, deliberately: a rainbow
tile counts as *every* colour, so one beside any painted neighbour locks the
forme. That is a real job in the multiplier game for a metal that has never had
one — rainbow lifts no multiplier of its own.

### The Powdermonkey — a charge that moves

He keeps **one tile of your hand primed**, and marks a fresh one every time the
hand changes. A primed tile scores and goes off exactly as squib lead does
without being cast in it: ×2 Mult, then destroyed, each neighbour on a 1-in-2.
The seat has no score hook at all — a primed tile *is* a squib to everything that
asks (`isSquib` in `js/state.js`), so scoring pays its ×Mult and `detonatePrinted`
sets it off, neither knowing he exists.

The mark **moving** is the design. Held until spent it would settle on your best
tile and sit there being a dead seat until you gave in; moving, it is a fresh
offer every hand — junk worth cashing, or a tile to step around. He also has a
shape over a run worth keeping: early your bag is ballast and feeding him costs
nothing, and late every tile you own is dressed and grown, so the same ×Mult asks
a real price. A seat that gets *dearer* as the run goes on is rare.

### Four seats that pay outside the word

**Fifteen-fingered Frank** (azure, uncommon, 7 Coins) is the plainest of them and
the easiest to feel: **every word printed grows him a finger — and widens your
hand by one — for the rest of the page**, and the page turn takes them all back.
Nothing on the first word, +1 on the second, +4 by the fifth — so he pays most
exactly where the length multiplier does, and a page you are already winning is a
page he makes easier. He rides `state.rackBonus`, the one term in
`effectiveRackSize` that is neither permanent nor the editor's, which is why the
reset is free: `startPage` already clears it.

He is bounded by the press. A hand of fifteen needs fifteen sorts left in the bag,
so a slim collection feels him less than a fat one — the right way round for a
seat you buy to make a big hand bigger. A **spiked** word still counts: it is a
word printed, an editor's page is where a wide hand is worth most, and letting the
toll take the fetch as well would be two punishments for one word.

His name is arithmetic rather than a round number: `RACK_SIZE` (10) +
`WORDS_PER_PAGE` (5) × `DEVIL_STEP` (1) lands him on **fifteen fingers exactly**
on the last word of an ordinary page — the same fifteen the paragraph above
arrives at from the bag's side. Nothing enforces the pun: a patron's name can't
carry a `{KNOB}` the way its `desc` can, so retuning any of the three quietly
makes him a liar.


Most patrons are paid at the moment a word scores. These four are not, and each
one attaches to a number the game already keeps but never spent.

**The Gardener** (jade, rare, 10 Coins) brings the **bar down** instead of
pushing the score up — the only seat in the game that does. Every jade sort
printed shaves a slice off *every quota for the rest of the run*, and each slice
is smaller than the last: `gardenerRelief` in `js/constants.js` takes
`GARDENER_RATE` of whatever slack is left, so the first print is worth about 1%,
twenty-five prints reach 20%, and the whole approaches `RELIEF_CAP` (50%) and
never arrives inside a run. A relief that could reach 100% would end the game;
one that climbed straight would make the last chapters a formality. This one is
generous early, when a page is a fight, and decorative late, when it is not —
which is the opposite of how it reads, and the reason it is worth a rare seat.
It is read where the quota is *set* (`startPage` in `js/state.js`), so it is
permanent and never has to be re-applied.

**The Father of the Chapel** (jade, uncommon, 7 Coins) is the same axis, bought
in a different currency. The chapel was the printing house's own society — every
workman in the shop belonged to it — and its Father settled the day's stint with
the master; this one settles yours, and counts **the case** to do it. Every sort
past `CHAPEL_BASE` (50) takes `CHAPEL_RATE` (1%) of the remaining slack, and it
approaches the same 50%:

| case | 50 | 54 | 70 | 100 | 150 | 200 |
|---|---|---|---|---|---|---|
| off every quota | — | 2% | 9% | 20% | 32% | 39% |

The line sits a few sorts *under* the 54 you are dealt, so an untouched press
opens about 2% ahead — small enough to be a nudge rather than a reason to hire
him. A press that has been **thinning** has already spent that and walks back
under the line to nothing, which is the point: he is not indifferent to the
smelter, he is against it. (`CHAPEL_RATE` is the knob if he turns out too slow to
be worth a seat; 1.5% and 2% are the same curve pulled forward, a case of 100
reaching 27% and 32%.)

He is the one seat that pays for a **fat** collection, and everything else that
touches the case wants it thin — the Smelter, the tongs, the Stoker, the squib —
because a slim bag brings your painted jewels round every page. So he does not
break deck-building, he opens the other end of it, and he is honest about the
price: the sorts you buy to feed him are the sorts diluting every draw you make.
A case of 100 is a fifth off every quota and a bag twice as hard to find anything
in.

**The two share one ceiling.** Each takes a share of whatever slack the other
left rather than a slice of the quota (`combineRelief`), so a table holding both
approaches half from two directions and never passes it: 40% and 30% come to 46%,
not 70%. Both cards quote the table's *total* rather than their own account
(`totalQuotaRelief` in `js/state.js`), so the two can never promise a quota the
page then doesn't set. Their reliefs differ in where they live: the Gardener's is
banked in `state.quotaRelief` and survives him, the Chapel's is worked out live
from the size of the case and leaves with the seat.

A note on what any of this is worth. A flat percentage against a curve that grows
×2.5 a chapter does the most where the game is already easiest: halving chapter
X's quota only sets it back to about chapter IX, while halving chapter II's makes
it easier than chapter I. Both seats are generous early, decorative late, and
that is the shape, not a bug in it.

**The Spendthrift** (amber-jade, uncommon, 6 Coins) is the reward's other half.
The page reward already pays interest on Coins **held**, so nothing in the game
rewarded spending them. He does: every `SPENDTHRIFT_STEP` Coins out of the purse,
one random sort of your collection gains Points **for good**, as many as the
chapter you are on. He is worth more the deeper you are, which is the right way
round for a seat you buy early. He could only be written because every purchase
in the game goes through one door — `spendCoins` in `js/state.js` — which keeps
`state.coinsSpent`; a new shop that debits `state.coins` directly would be
invisible to him, and that is the reason to route it through the door.

**The Beadle** (amber, rare, 9 Coins) keeps the guilds' books, *and their doors*.
The Alderman pays Mult for **breadth** of livery; the Beadle pays favours for
**depth**. `BEADLE_THRESHOLD` (2) seats of a colour and that guild's stall works
once a visit for nothing — crimson opens the smelter, azure the punchcutter,
jade the gilder — and two ambers put `BEADLE_PAGE_COIN` on the end of every page.
Two is the threshold because it is the first count that cannot happen by
accident. The favours are read live at the price (`stallPrice` in `js/market.js`),
so hiring a second crimson mid-Market opens the smelter *that same visit*, and
`stall.uses` makes it once per visit rather than once per stall.

**The Quartermaster** now flies **crimson *and* azure**, because a discard is both
halves at once: it **dismisses** tiles, which is crimson's whole business, and
what it buys you is **flexibility** — a second look at the hand — which is
azure's. He was crimson alone and read as a destruction seat that never destroyed
anything. He gives +1 Discard, and a second while two of your seats fly azure,
*himself counted* — which is what makes the second discard a thing you build for
rather than a thing you find, and is the mechanical half of the same argument: a
dual livery is what lets him count towards his own threshold.

### The Lye Boy — selling the paint engine

Paint is the game's *multiplicative* half: each painted tile is +1 to its
colour's multiplier and the colours multiply **across** one another, so a
well-dressed word reaches ×12 and past it. **The Lye Boy** (crimson, uncommon)
is the one seat that spends that engine instead of feeding on it. Every painted
tile in a word he sees is scrubbed bare — permanently, written through to the
collection — and he keeps **+0.25 Mult for each coat**, for good.

What makes it a decision rather than a one-time cost is that the ramp is paid
**per coat, not per word**. Once your tiles are bare he pays nothing, so keeping
him fed means buying paint — a tube, a pot, a wash. He is a sink that turns
Coins into permanent Mult, which is the thing a rich late run has nowhere to
put. A committed run feeds him forty or fifty coats and lands near +12 Mult:
about what a good colour build was worth, only permanent, and drawn from every
word instead of the lucky ones.

A **wash** counts (`getActiveColour` reads a wash as paint, so anything that can
see a coat can take one), and so does a coat laid *mid-word* by a painting seat
— read off the script rather than the tile, since scoring's pass ½ paints a
copy. Which makes the painters his feeders rather than his rivals: an
Illuminator lays a colour, the word scores with it, and he drinks it. A tile's
**metal** is untouched, so a rainbow tile survives the bucket still reading as
every colour.

His curve is `LYE_BOY_BANDS` in `js/constants.js` — deliberately **one band**,
because this is meant to be played with before it is capped. The Beekeeper and
the Abecedarian both needed slowing in the end; when this one does, it is a row
in that table and nothing else, and the card quotes the whole of it.

### The Sesquipedalian — the record the run keeps

**The Sesquipedalian** (uncommon, 6 Coins) is paid for the longest word the run
has set: `SESQUIPEDALIAN_STEP` (0.1) Mult per letter of it, added on every word
thereafter. He keeps no tally of his own. The manuscript already holds every
word printed this run, so he reads that, as *the Copyist* does — which means a
word set before he was hired counts, a save needs nothing new, and there is no
second record that can drift from the book. The word in the groove counts too,
read live off the same letters the measure counts, so the preview and the print
agree and the record word is paid itself rather than only every word after it;
a seat that paid for the *last* long word would ask you to set your best word
twice.

Letters, not tiles, like every rule about a word's shape: þORN is five, BALLOON
is seven whoever struck the second L, and a trailing mark is not counted. Ten
letters is +1 Mult for the rest of the run — about what one long word's measure
is worth, paid again on every word — which is generous in the first chapters,
where +1 is a third of the multiplier, and small by the last, where the colour
engine stands at ×12 and a seat that only adds is a seat you sell. A record is
announced once, over his card, when a word breaks it; the tap-through says what
the record is and what it pays. `SESQUIPEDALIAN_STEP` in `js/constants.js`; the
reading of the book is `longestPrinted` in `js/patrons.js`.

**Ghosts.** *The Ripper* kills one of your other patrons when you print one of
his watchwords — KILL, MURDER, SLAY, DIE, STAB, SLASH, REAP, KNIFE, SMITE or
SEVER — and then that word is **spent**: it is struck through on his card and
never calls him again. He keeps his seat through all ten, so he is a magazine
rather than a single shot, and what he leaves behind at the end is a patron
whose rule is entirely crossed out and whose seat you may now want back. The
match is exact, so SLAYER walks past him. A refusal — nobody else at the table,
no room among the ghosts — spends nothing.

A **dead** Ripper is a different seat, and the card rewrites itself to say so.
None of the living words reaches him — he is past the knife — and he answers
instead to HAUNT, GHOST, WRAITH, PHANTOM or SEANCE, which **never wear out**:
the spending is a debt of the body and his is in the ground. Dying is therefore
a promotion he cannot choose and you cannot arrange, since which patron dies is
blind; you reach it only by his knife turning on *the Revenant*, or by the
Market dealing him dead. It is paid for in the case rather than in uses, every
spectral word asking more of the hand than KILL or DIE does. The victim moves off the
shelf into your **ghosts**, in a drawer that pulls out over the patron row
from the door on its edge (and pulls itself out when a ghost speaks), keeping its
whole effect — score turn, hooks, laurels — and giving up only its seat, which
is the entire payment. Ghosts speak **after every living patron**, so a killed
×Mult that sat late keeps its worth and a killed +Points that sat early loses
it; which patron dies is not yours to choose. They still count for the
Innkeeper's headcount and the Alderman's guilds. The Market lays out a patron
already dead about **1 card in 100**: a ghost for hire needs no seat, so a full
table is no bar to taking one, but it asks **3 Coins over** the living price
and its contract still pays nothing back. The contributor's rule:
anything asking what your patrons *do* reads `allSeats()` in `js/state.js`
(which spans `state.ghosts`); only the seat limit, the shelf and the reordering
read `state.patrons`.

*The Revenant* is the other half: every tile destroyed anywhere has a 1-in-2
chance of walking back out of the hellbox in **ghost metal**, whole — paint,
trim, nick, grown Points, both faces of a dual — with only the metal
overwritten. It needs no hook: every road to permanent destruction runs through
`trashFromCollection`, and the rite is performed from inside it, as *the
Dabbler* is heard from inside `paintTile`. Nothing caps it, so a press that
keeps feeding it plays out of a hand of thirty and the rack wraps — intended.
And the knife turns on it: the dead cannot be murdered, so *the Revenant* takes
*the Ripper* instead, and every watchword thereafter kills again, free.

### The Twins

A doubled letter is two of the same thing, and *the Twins* hold the press to it.
Every doubled letter pays **+5 Points**, and where the double is two whole tiles
showing the same face, **the second is struck again from the first** — paint,
trim, nick, metal, grown Points and both faces of a dual, overwriting whatever
it wore before, **and keeping it for good**. Two plain Ls are unchanged by that
and paid anyway; one gorgeous L beside a plain one is the whole point, and the
reason the seat wants your pairs *lopsided* rather than tidy. The recasting
lands in scoring's **pass ⅓**, before the word is so much as read, so everything
downstream sees two identical tiles: the colour multipliers count the coat
twice, a gold trim pays a second Coin, a Monogrammist finds two of its letter —
and then the seat's `onPrinted` lays the same mould into the collection, so the
tile carries it into every word after this one.

It is a clone, which means it can cost you: **the mould is whichever tile you
set in front**, so a plain L laid down first will strip the good one behind it.
That is the decision the seat is made of, so it is never taken blind — the
groove **brackets every pair the Twins can see** while the word is still being
composed, a gap either side and a dashed rule that breathes, and the second tile
already shows what it is about to become. Set the good tile first.

That gives the seat a shape over a run: at the first Market your tiles are all
bare and it is worth its +5 and nothing more; through the middle it is the
cheapest way there is to spread one good tile across a collection; by the end
most of what you own is dressed already and it has little left to give — bar the
one extraordinary tile you are trying to make copies of.

The pair has to be two whole tiles because a recasting rewrites what a tile
*spells*. Striking the H of `CH`·`H` again as a CH would print CHCH, a
different word than the one you set, so a double that straddles a ligature — or
a tile that spells its own double, like `OO` — is **paid and left alone**. A
wrapped tile is neither copied nor copied onto: the paper is over it.

And with *the Haplographer* seated, the third case, which is the loud one. Her
licence lets a word be read as though one letter were doubled (BALOON reads as
BALLOON); *the Twins* make it so. The missing letter is **struck** — a real
tile, cast from the one it doubles and wearing its coat — and joins the word.
It is the only thing in the game that changes what *prints*: BALOON goes to the
manuscript as BALLOON, seven letters long, and the length multiplier follows.
The struck tile belongs to nobody, though: it was never in your hand, so when
the word is done it goes out with it rather than filing into the pile. The
groove shows it as a phantom from the moment the word is composed, so the
projection and the board agree about how long the word is, and the print is
where it turns solid.

### The Counterfeiter

Once a page, tap his card and the **plate** opens: the whole case, forged. Take
**one** sort — any letter you like — and the plate is cold until the next page.
One is the whole of the limit, and it has to be: a free letter is a small
kindness, a free hand is a different game.

A counterfeit sort **spells, and does nothing else**: no Points, no paint, trim,
metal or nick, and nothing can be written on one (`spellsOnly` and `isImmutable`
in `js/state.js` — the same reading the Redactor's manuscript tiles get, on
bank-note stock rather than draft paper). It takes a place in your hand while it
is there, and the page takes it back.

So what a forgery buys is **length**, and whatever your table can make of a
letter that is merely *there*: a doubled pair for *the Twins* to strike from, a
fourth colour for *the Illuminator* to find, a shape an editor will pass.

**Unless the Twins get to it.** A twin struck onto a forgery makes it **real** —
it stops being counterfeit, stops being page-only, and is adopted into the
collection wearing the mould. The worthless letter you took this morning goes
into the bag tonight as a copy of your finest tile, and that is the seat at its
best. The rule cuts one way only, though: **a forgery is never a mould.** Set
your gorgeous L and *then* the counterfeit L and you keep a second gorgeous L
for good; put the forgery in front and nothing happens to the good tile behind
it — there is nothing to strike from a fake.

### The Corrector — the seat that sits on the dice

Every chance the game rolls that a player would *want* to win goes through one
function: `luckyRoll` in `js/state.js`. The Goldsmith's amber coming up gold, the
Dabbler's splash, a register's parcel, the Nudist's found trim, the Gambler's
coin, the Revenant at the graveside, the tile that survives the squib beside it —
all of them ask the same question in the same place. Misfortune deliberately does
not: the Arsonist's fire is rolled raw, since a dial that also softened the
game's few punishments would be pulling in two directions at once.

**The Corrector** (azure, rare, 8 Coins) is that function's second branch and
nothing else. A roll that comes out wrong is pulled again, once, so *p* becomes
1−(1−*p*)²: a 1-in-4 lands 7 times in 16, and the Gambler's coin comes down heads
three times in four. Once, never a loop — retrying until it works is a certainty
with extra steps, and a certainty is not luck.

He is named for the office: the corrector of an early press read the proof
against the copy, marked what the compositor had got wrong, and sent the forme
back to the stone to be pulled again. The seat does to the dice what the office
did to the sheet.

He stacks with `state.luck`, the dial the roll was built around and which has sat
at ×1 since it was written. Luck scales the odds of each roll; the Corrector adds
the second one. Two ×2 dials would have been one dial twice; these compose
without collapsing into each other.

The design problem the seat has is that **it is invisible**. Every roll it
touches is hidden inside something else — a windfall that didn't come, a splash
that didn't land — so a player could hold him a whole chapter and see nothing
happen. So he counts: how many rolls he has pulled again, and how many came good
the second time, kept on the seat's own `data` and shown in the card's
tap-through (`tally`). It is the only evidence the seat produces, which is why it
is not optional furniture here the way it is on a seat that speaks in the
readout. Nothing writes to `data` during scoring, either — every roll in the list
above is thrown in an `onPrinted` or at a page turn, never in the live preview,
which is what makes counting from inside `luckyRoll` safe.

### The Rubricator — a ×Mult you pay for in letters

The rubricator was the hand that went through a finished manuscript painting
the initials red. **The Rubricator** (crimson, uncommon, 5 Coins) reads one
thing about a word, its first letter, and arrives with one letter he refuses,
rolled at the Market so the calling card names it. Every other word gets
**×1.2** at his seat; a word starting with a struck letter is **spiked** there
instead, at the editors' own ×0.2 (`SPIKE_MULT`). Both answers are taken at his
seat, so seat order cuts both ways: sat in front, his ×1.2 multiplies only the
tiles, and so does his spike.

Tap his card to **upgrade**: a Coin, and another random letter is struck, and
his ×Mult rises by 0.1. The letters never come back. The Coin is a toll, flat
on purpose; the real price is the alphabet. Strike all twenty-six and every word
is spiked, so the seat prices itself, and how far to take him is how much of
the alphabet you can live without. Which letter each Coin costs you is the
gamble: an X is nothing, an S is felt every page.

A blind sort in the word means he never reads the initial, as it means for every
editor. The metal's tooltip says its word can't be spiked, and he keeps that
promise rather than breaking it.

What a solver says the letters cost, for whoever tunes him next: on plain
ten-tile racks against the whole dictionary, the best word avoiding one banned
initial is worth 97–100% of the best word overall (S costs most, about 2½%; X
and Y nothing), because a rack almost always holds another word nearly as good
that starts elsewhere. At +0.1 a letter every press still pays a solver until
about sixteen letters (×2.7 on the card, ×2.1 in effect). A player has to
*think of* the word that starts elsewhere, which a solver never does, so the
turn at the table should come well before that, the way the Obscurantist's bar
is set by playing rather than simulating. If players run him to sixteen,
`RUBRICATOR.step` is the knob.

### The Joker — a hand of named cards

A nod to Balatro, where the jokers begin with one called Joker. **The Joker**
(jade, uncommon, 5 Coins) does nothing until you print the name of a card: TWO
to TEN, JACK, QUEEN, KING or ACE. Each one adds its value to a total the seat
keeps for good, at Balatro's own counting (the pips at face value, the court at
10, the ace at 11), and the whole total is paid in Points at its seat on every
word, so it wants to sit in front of the multipliers. The card being named pays
on its own print, so KING shows +10 from the Joker on KING itself, which is how
a player learns what the seat does.

Any other word from the card table adds +1 (`JOKER_THEME`): the games, the
gambling, the tarot, the fortune-telling and the conjuring, from ANTE and
BLACKJACK to HIEROPHANT and PRESTIDIGITATION, 2,143 words in
`wordlists/playing-cards.txt`. A card name pays its value and not the +1 as
well, so the court stays at ten. It was +3: a table word costs about 20 Points
the turn you take it (the best one on a rack scores 42% of the best word), and
+3 on every word after paid that back eighteen times over, so every run's first
pages were SET and RED. The list was also struck of some fifty forms inflected
from the wrong word (WINED is WINE's, not WIN's; RAN is the verb, and RUN is on
the table as a noun); its header says which. The list is not named `theme-*.txt` because
`tools/theme-list.mjs` reads those as the ×3 registers' lists and would strike
its words from the pool the registers are read from. Tap the seat for what it
holds ("Holding 10 A K and 4 card-table words: +35 Points on every word").

What it costs is words. A card name is rarely a word worth printing for its own
sake, and racks seldom offer one: of fresh ten-tile racks from the starting bag,
37% can spell any card, TEN alone 20%, ACE and NINE 6%, the court 1% or less.
The mean best card on a rack is worth 3.3, and 1.8 with TEN taken out, so TEN is
the card that makes the seat go. The table is the other way round: 96% of racks
can spell some word on it, but it is the best word on only 4% of them and within
80% of the best on 8%, because what a rack offers is SET, RED or BET. Either way
the seat grows on words you would not otherwise have printed. The values are `JOKER_CARDS` in
`js/constants.js`; the card quotes the court and the ace as knobs, since a
player might count them 11-12-13.

### The Expectant Parents' child

*The Expectant Parents* (uncommon, 4 Coins) pay +15 Points for a name and
vouch for names at the dictionary check, so ELSIE and MILO are words while they
are seated. They now do one thing more: **they name the baby after the last
name you print**, and the child goes looking for a seat of its own.

**What counts as a name** is two files read as one (`isName` in
`js/themes.js`). `wordlists/names.txt` is the birth charts: some 5,000 names
that reached the top thousand in the US or England & Wales for three years or
more, regenerated with `tools/build-names-list.mjs`. Parents also name children
after things that never chart, so `wordlists/names-borrowed.txt` adds about
1,350 more by hand: every country whose name is one word, the capitals that
are, states and regions (Dakota had charted already; Tuscany, Avalon and Siberia
had not), the cities a reader would know, the gods and heroes of some twenty
traditions, from Zeus and Anubis to Oshun, Inti and Ukko, the bright stars,
moons, planets and constellations, the saints of the calendar (Cuthbert,
Hildegard, Wenceslas, Dymphna), and characters in books, from Shakespeare and
Malory to Austen, Dickens, Tolstoy and Tolkien. A saint or a character goes in
by the name they are known by, surname or not, so HOLMES and KARENINA count.
The charts had already let in whatever was fashionable (ATHENA, FREYA, PARIS,
BROOKLYN, ORION, INDIA, JULIET, ATTICUS), so the second file is mostly the rest
of the pantheon, the atlas, the calendar and the shelf.

They are kept apart for two reasons. A rebuild of `names.txt` from the charts
would erase anything written into it by hand; and **The Generic** takes his first
name from `names.txt` alone, because "Doreen the Nondescript" is the joke and
"Quetzalcoatl the Middling" is a different one. The borrowed list's header says
what was struck and why — a handful of names whose everyday word would turn the
+15 on for ordinary play (TYRE, OPS, BALDER, MALE, MORE, HERO, BOO), FANNY for
being rude in British and Australian English, and SHYLOCK and FAGIN for
carrying their authors' antisemitism into the language — and what was kept
although it is also a word, because the set is a promise: every one-word
country counts, TURKEY included, and HAMLET is Hamlet first. The Daily Proof's port reads both files too.

The register is `state.babyName`, and it holds exactly one child. Print another
name and the parents change their minds — the name in the register is replaced,
and so is the card waiting at the Market. Printing the same name twice says
nothing the second time: one baby, announced once.

**The child is a patron** (`baby`), free, ubiquitous, jade and amber, and
`locked()` out of every pool until there is a name in the register. Hiring it
empties the register (`onHired`, the mirror of `onOffer` — every door onto the
shelf calls it, so a love potion cannot smuggle one in), and **dismissing it does
not put the name back**: a child you gave up does not come round again. Another
name printed is the only door to another child, which is also the door to a
younger one.

Each page it survives, it grows a stage:

| | pays | dismissed for |
|---|---|---|
| 👶 Baby *[name]* | +1 Point every word | 1 Coin |
| 🍼 Toddler *[name]* | +2 | 2 |
| 🧒 Child *[name]* | +3 | 3 |
| 🧑 Teenager *[name]* | +5 | 5 |
| 🎓 *[name]* | +10 | 10 |

The same number in both columns is the whole seat. It is free to take, so there
is no decision at the Market; the decision is *when to stop keeping it*, and
every page makes both halves of that harder — the Points you would lose and the
Coins you would gain rise together, and on the fifth page the growing stops
whether you have made up your mind or not. It grows on a page **survived**, not a
page begun (`onPageComplete`), so the run that ends on a Deadline ends with the
child the age it was.

GRACE in the forme, **Grace** on the calling card: `titleCase` in
`js/constants.js` is used for this and nothing else. Every other word in the game
is type and is shown as type; a name is a person.

## The pieces

A tile is a **letter** (or ligature, or mark), optionally **painted** a colour,
plus an optional **trim** and **nick**.

| Layer | Options |
| --- | --- |
| Paint | crimson / azure / jade / amber — each raises its colour's multiplier by 1 |
| Trim | **Gold** pays 1 Coin · **Silver** +5 Points, counted into the tile's corner number wherever it appears · **Cobalt** refreshes 1 Discard · **Purple** raises the fifth multiplier by 0.5 |
| Nick | A notch in one edge; the notched side is the direction. The nick reads every tile on that side and **adds their Points to its own** — a right nick on the first letter scores the rest of the word twice over. Nicks *do* stack, but a tile that carries a nick of its own is read at its **resting value** (the number it wears in the hand), so no nick ever reads another nick's winnings. While you compose, the nicked tile's corner number already shows what it will take |
| Letterform | Dual tiles hold two letters (flip to switch; paint, trim and nick belong to the tile, so both faces wear them) · Ligatures ING · CH · CK · TH · WH · QU spell several letters from one tile (RAT too, but only from the Rat Catcher) · **Medieval sorts** þ · ȝ · Æ · Ƿ and **marks** ? · ! — below · the lone **Q**, which no bag holds and no shop sells: the ratchet is the only door to one |
| Material | What the tile is cast from, under everything else: ordinary lead, or **cursed** / **ghost** / **rainbow** / **rose** / **blind** / **explosive** |
| Growth | Permanent +1s a patron (The Grafter) writes into a tile, worn as a jade corner number |

**Materials** — most type is lead. A **wrapped tile** (4 Coins at the Market) is
tapped once to unwrap: out comes one tile of a random letter struck in something
stranger, straight into your hand and collection for good. The material isn't
decided until the paper comes off — two of the three are gifts and the third a
curse, so it is a parcel you open rather than a metal you buy. A wrapper may
instead hold a **mark** under a purple trim, which is the only way marks come.
Material sits *under* everything else, so a cursed or rainbow tile still takes
paint, trims and nicks.

- **Cursed** (hellbox iron) — ×2 Mult when printed, and never discardable: the
  only way out of your hand is to play it. While it waits, every word set
  *without* it scores −666, flat — however many curses, however good the word
  — and the page's tally goes down by 666 (the quota bar stops at empty). The
  readout shows −666 as soon as a curse is in the hand, before anything is on
  the stick, and lifts it the moment the curse is set into the word; with a
  word set around a curse it strikes the figure the word made and writes −666
  beside it, as for a spike. (Until 7 November the 666 came off the Points,
  before the multipliers; until 16 November it came off the finished score,
  once per curse, never below zero, and a big enough word cleared it.) Two in
  one word compound to ×4.
- **Ghost** (ghost metal) — holds no place in your hand, so you effectively draw
  one more, but nothing can ever be done to it: no paint, trim, nick, second
  letter or growth, and the Stereotyper can't copy it.
- **Rainbow** (rainbow roll) — reads as *every* colour to your patrons, waking a
  whole guild, though it lifts no colour multiplier until painted. It counts as
  azure to *the Fountain*. Mind the Stoker, who reads it as crimson and burns it.
- **Rose** (rose metal) — print a sort struck in it and a seated patron is
  crowned with a laurel. Not consumed, so it pays every time you fit it into a
  word. It comes only out of a party bag.
- **Explosive** (squib lead) — a squib is a small charge, and in the trade a
  short explosive piece of writing; this is both. **×2 Mult when printed**, and
  then the charge goes off: the tile is destroyed, and each tile *beside it in
  the word* rolls an independent 1-in-2 to be destroyed with it. Set at either
  end of the word it stands beside only one tile, which is the whole play —
  the multiplier costs the squib and a coin flip, and where the flip lands is
  yours to place. Survival rides luck (the escape is the outcome you'd wish
  for, the Serpent's rule), destruction runs through the same furnace as every
  other (the Composter is fed, the Revenant stands at the graveside), and two
  squibs in one word compound to ×4 — with a wider blast radius. Sold bare and
  cheap at the Black Market, nowhere else.
- **Blind** (blind emboss) — struck into the paper carrying no ink, so the
  letter is felt and never seen. A word set with one in it is **never spiked**:
  the editor cannot read what was never printed. That makes it worth a great
  deal on a Deadline and nothing at all on the other two pages, which is what
  it is priced for. The pardon belongs to the METAL and to nothing else —
  *the Silent Knight* is how blind sorts are made (print a word holding a
  letter that is written and never spoken and he strikes that letter into
  blind emboss, for good, taking a laurel for it) and the alley is where they
  are bought, but neither seat nor shop grants the pardon: the tile in the word
  does. He used to carry a word-level pardon of his own, which made the seat
  and its own product do the same job twice; his loop reads straight through
  now — print a silent letter, gain a permanent tile the editors cannot read,
  and use it on every word after. A blind sort is cast in cool grey against the
  case's warm ivory: the one metal whose point is being unreadable should not
  itself be unreadable at a glance.

**The Editors** — every chapter's third page is its **Deadline**, and the room
knows it: the candles go redder and the wood darkens, fading with the page
(`body.deadline-on` in `css/style.css`). An editor holds the desk, drawn at
random from a roster (`js/bosses.js`) as the page is dealt and never announced
sooner, so the rule is a puzzle for the rack in front of you rather than
something to build against. Almost none bans anything — each warps the *shape*
of the words instead:

- **Padder** — five letters at least, and pays by the word.
- **Columnist** — re-sets an exact measure after every print.
- **Populist** — none but words the common reader knows; **Obscurantist** —
  spikes the commonest 500.
- **Minimalist** — spikes every describing word, off the same list *the Poet* is
  paid from, so the two are exact opposites.
- **Serialist** — each word opens on the letter the last one ended with.
- **Indexer** — files the page alphabetically; **Escalationist** — every word
  must outscore the one before.
- **Enthusiast** — lends a tile of a beloved letter and expects it in every word.
- **Reviewer** — receives each word in a temper (×0.2–×0.95), rolled openly
  before you compose.
- **Bribrarian** — below; the one who reads your purse rather than your prose.
- **Epitaphist** — one line for the whole page: a single word, half the quota to
  meet with it, and a discard more to find it. The only editor who takes the
  *page* apart rather than the words, so you stop composing and start
  assembling. (*The Astronomer*, paid per word already printed, never shares a
  desk with him — there is no such word.)
- **Completist** — deals two extra tiles and permits no discards.
- **Eeeditor** — keeps three places in your hand filled with plain E, restoring
  one the moment you print it; **Editooor** — the same in O.
- **The Incendiary** — below; the lending editor whose loan you have to spend.
- **Economiser** and **Redactor** — below; the two whose rules reach past the
  word in the groove.

A word that breaks the house rule is not refused — it is **spiked**: printed,
filed, counted, but at ×0.2. The editor's bar above the readout carries the live
demand and calls the verdict while you compose, because nothing here scores what
the preview didn't promise; beside it runs the page's record, one mark per word.
Chains and indexes are reset by the spiked word itself, so a sacrificial APPLE
is always a way back in.

**The Abecedarian** is the one seat paid for *breadth*. Everything else in the
game rewards doubling down — one colour, one letter, one shape — and this one
keeps a **case of every sort the press can set**, paying for each the first time
you print it. Every TILE has a place, not merely every letter: the alphabet, all
ten ligatures (`QU` is a QU, not a Q and a U), both marks, the interrobang, the
four medieval sorts, the fleuron, the rule and the batter — **46 places**. A medieval sort
is collected as *itself*, because þ stands for TH but is a letter in its own
right; the interrobang is the one exception, physically cut from a `?` and a `!`
and so filling all three places at once.

**The case quickens as it fills**: +0.03 a sort, +0.05 past fifteen, +0.08 past
thirty, so a complete case is **+2.4 Mult** — the top of what any single seat
pays, which is where the hardest collection in the game belongs and no further.
(The early rate is under the flat +0.05 this seat used to pay, and that is not a
nerf by stealth: the case counts SORTS now, so a ligature or a mark fills a
place a letter alone used to, and the first dozen come in faster than they ever
did.) That shape is the Beekeeper's read
backwards — the hive slows, the case quickens, and both walk the same band table
(`walkBands` in `js/constants.js`). It is the right way round for a collection,
because a collection's last places are its dearest by construction: the alphabet
turns up on its own, but RAT waits on *the Rat Catcher*, OLOGY on *the
Scientist*, `OO` and `FU` on two registers' parcels, the interrobang on a cut,
and the lone **Q** on the ratchet. A flat rate would pay most for the sorts that
cost you nothing; this pays for the ones you went out and got, and turns a
half-filled case from a sunk cost into a reason to go hunting. Add a sort to the
press and the ceiling rises on its own.

(The seat that used to hold this name — three-letter words grow their tiles — is
**The Child** now. An abecedarian is properly a *primer of the alphabet*, which
is what the case is; a child is what learns from one.)

**The notice of dismissal** is the one thing in the game that answers an editor
by removing them. It is a sundry (`dismissal`), six Coins, kept in stock down the
alley and turning up at the fair on `DISMISSAL_OFFER_CHANCE` (1 in 10) of visits
— the rarest thing on the Market's counter by a distance, since a wrapped tile is
five times as likely and any given tube or tool three times again. Rare rather
than dear, deliberately: six Coins is inside a bad page's reward, so the question
is never whether you can afford one but whether the editor in front of you is the
one worth spending it on. Served on a tap: the editor leaves the desk and the rest of
the page is ordinary. Every reader of `state.boss` already handles its absence —
scoring's pass 4¾ skips, the bar hides, `bossOnPrinted` and `bossReplenish` return
at the door, the Economiser stops being asked for its toll — so `dismissEditor`
in `js/state.js` clears the seat and that is the whole act.

What it does *not* undo is what the desk has already done: the quota was counted
out when the page was dealt and stays where it is, the hand is the size it was
drawn to, a discard the desk took is spent, and a sort the Economiser has eaten
is gone. The Redactor's wrapping is the single exception, lifted with him,
because it is not a thing done but a thing being done — he is holding the paper
over those sorts, and it comes off when he goes. The page is still a Deadline
afterwards: the banner reads off the page number rather than off who is sitting
at the desk, so serving notice cannot demote the page you then clear.

**The Bribrarian** is the one editor with nothing to satisfy. He does not read
your words: he penalises every one of them, and the whole of the lever is money
laid across the desk **before the page is set**. Nothing paid is an 80% penalty
— every word at ×0.2 — and each Coin buys a fifth of it back, so four Coins
leave his pen perfectly kind. Which makes him the only editor you beat with the
Market rather than the dictionary, and the only one whose price you pay blind,
since the sheet comes up before you have seen a tile.

You may go **into the red** to pay him, and the game does not stop you — it just
says what it costs. Nothing in the Market will sell to a purse that cannot cover
the price, so a debt shuts the shop until it is worked off, and the real cost of
a big bribe is paid a page later. He rides `mood()` rather than `judge()`,
because he is not spiking a word for breaking a rule; he is taking his cut of
everything, and the bar says so rather than claiming the word passed.

**An editor that inverts a patron you own never takes the desk.** Most editors
merely idle a seat for a page, a fair cost of the roster being a lottery — but a
few would spike the *exact* words a patron is paid for. Those pairs live in
`BOSS_CONFLICTS` (`js/bosses.js`) and are filtered out as the Deadline is dealt:
keep *the Poet* and the Minimalist stays away, *the Lexicographer* and the
Populist does, *the Child* or *the Apprentice* and the Padder does. The
bar is exact inversion — the patron's trigger and the editor's spike condition
being one test read in opposite directions. Adding a pair is one line, and both
directions come with it.

The two frequency editors read `wordlists/common.txt`, the one themed
list whose *order* is data: `js/themes.js` keeps each word's line number as its
frequency rank. The Populist takes the first 8,000 — effectively the whole list,
so a word passes if the list has heard of it — the Obscurantist bars the first
500, and The Lexicographer — a patron, not an editor — pays ×1.5 for words absent
altogether, so its 8,000 entries are a game number too. Rebuild it with
`tools/build-common-list.mjs`, and never sort it alphabetically.

Four editors **lend** tiles. A lent tile is cast from no collection template:
no paint, trim or nick, never discardable or returned to the bag, gone when the
page ends. The Enthusiast's gift rides *above* your hand size; the Eeeditor's
three E's sit *in* the hand and take three of its places, a cage you build
around, the Editooor runs the same cage in O, and the Incendiary's two charges
(below) take two places and go off when you spend them. The two kinds are
coloured apart on the board: warm brass for the gift, cold ink-blue for the
lender's own. A lent tile that is *destroyed* leaves nothing behind — there is no
template to trash — so `detonatePrinted` treats an ephemeral charge as spent
rather than as a dud.

**The Incendiary** lends differently. Two of your places are charged with **squib
lead** — a common letter each, never a dear one, so a charge you dare not print
is never just a place gone — and **every word must carry one**, or it is spiked.
Printing it sets it off: the charge is destroyed, and each tile standing beside
it in the word goes on its own 1-in-2. Which makes every word the same puzzle,
and it is a *placement* puzzle rather than a spelling one: at either end of the
word the charge stands beside one tile, in the middle beside two, so the question
is never only "what can I spell" but "what am I willing to stand next to it".

Both charges come **double-faced**, cut with a second letter within two Points of
the first, because half the puzzle is where the thing will *fit*. And they are
topped straight back up — `bossReplenish` restores a lent tile the instant one
leaves the hand — so the supply never runs out and the toll is paid on every
word of the page. Two, not three: three leaves nothing of the hand to protect,
and the protecting is the fun. `POWDER_CHARGES` and `POWDER_DEAR` in
`js/bosses.js` are the whole of the tuning.

He asks for **his** charges specifically, not for anything explosive: *the
Powdermonkey*'s mark is free and re-marked every hand, so counting it would let
one seated patron answer the editor for nothing and the puzzle would go away.
The two read apart on the desk — hazard stripes against the primed mark.

**The Economiser** is the only editor whose cost outlives its page: after each
word you set, one tile you *didn't* is destroyed for good. It reaches only into
the rack (so the word you just built is safe by construction, and a longer word
is a smaller offering), takes one sort per word, and goes through
`trashFromCollection` like every other destruction — so the Smelter's floor
holds it at twelve tiles, the Composter is fed by it, and *the Revenant* walks
half of it back out. It never spikes: the toll is the whole editor.

**The Redactor** writes its rule on the tiles rather than the words, wrapping a
third of the **collection** — not of the hand, which is the point: discard a
wrapped tile and you draw from a bag still a third wrapped, so the condition
lasts the page. A wrapped tile keeps its letter and loses everything else. That
promise is kept in one place: `isWrapped` in `js/state.js` sits inside
`getActiveColour`, `countsAsColour`, `getActiveGrowth` and `restingPoints`, so
nothing else had to learn the word; scoring's pass 0 strips what is read
straight off the tile (trim, nick, metal, face value), on a copy.
`REDACTOR_SHARE` in `js/bosses.js` sets the share, and the wrapping is laid and
cleared in `startPage`, so it cannot outlive the editor that laid it.

**Postnoms** — now and then a patron calls at the Market already lettered. *The
Scholar* arrives as **Dr Scholar, PhD**: the same patron, plus a ×1.2 Mult of
its own paid at its own turn, so it is worth most late. The card is struck on
foiled stock and names its letters, since the multiplier is nowhere in the
description. It costs 3 Coins over the odds, half of which comes back if you
dismiss it. `POSTNOM` in `js/constants.js`.

**Misspellings** — three patrons forgive a word the dictionary turns away, and
none of them corrects it: what you set is what prints. *Titivillus* takes one
wrong or transposed vowel (WIERD for WEIRD) if the word holds an azure letter;
*the Skimmer* takes the middle letters in any order, provided first and last are
right. *The Bloodless Bohemian Bookbinder* has two licences and they are one
voice: he cannot say W, so a **V may be read as a W** (VORD stands as WORD, never
the other way about), and any **run of O's may be read as any shorter run**, so a
word may be howled to whatever length you like — BOB set as BOOOOOB, DOOM as
DOOOOOOM. Since the word prints as you set it, every howled O counts for the
measure, which turns a pile of cheap O tiles into a length engine and is the
whole of why he is worth seven Coins. Your book fills with misprints, which is
the point of them.

He is also the one patron the Market will not offer you on request: he is
**locked** until a ghost has turned up in the run — one dealt dead at the
counter, one the Ripper made, one a merger left with nowhere to sit. A ghost
calls a ghost. The condition lives on the behaviour as `locked()` and is read
live, so the seat starts being dealt at the next spread; the Testing Chamber
ignores the lock and prints the card's `unlockNote` beside it.

**Compounds** — *the Binder* licenses a construction English makes freely: any
two nouns set end to end count as a word, so DOOM and HAT make DOOMHAT (its
nouns are `wordlists/nouns.txt`). What it coins is a noun like any other,
so *the Sculptor* pays ×2 for it — one seat makes the word legal, the other pays
for what it is. The halves stay singular, so CATS and HAT still don't.

**Numbers** — *the Centurion* reads a roman numeral as a word, so XIV, MMXXVI
and LIX are all settable, and every sort that spells one gains **+1 Point for
good**. Notation is strict: the subtractive pairs only where they belong and
nothing repeated past three, so IIII and VX are not numbers and the seat is a
puzzle rather than a licence to lay M's. The overlap with ordinary English is
the pleasure of him — MIX is 1009 and pays, DIM is not a number at all — and
because the growth is permanent he is a jade seat as much as an azure one,
which is why he flies both. `isRomanNumeral` in `js/constants.js`; he vouches
for the word at the dictionary gate in `js/main.js`, beside the Stenographer.

**Marks** — `?` and `!` spell nothing. A mark is appended to a finished word:
one `?`, one `!`, or `?!` — never doubled, reversed or mid-word. The dictionary
and your patrons only ever see the letters in front, so `CAT?` is still a
three-letter word and `ANNA!` is still a palindrome. A mark is worth a point,
but the point of it is that marks take paint, trims and nicks like any tile and
sit at the *end* of the word, exactly where a **left nick** wants to be. The
**interrobang ‽** is the only sort you *make*: hold a `?` and a `!` and the
Punchcutter cuts the pair into one tile that closes a word by itself, worth
**50 Points** — the most in the case — with nothing consumed.

**The Medieval sorts** — four letters English gave up, sold only at *the
Medievalist's* stall. Each **stands for** ordinary letters: **þ** thorn is TH
(10 Points), **Ƿ** wynn is W (8), **ȝ** yogh is Y, GH or Z (5), **Æ** ash is AE,
A or E (1). They print as themselves and score their own Points, but the
dictionary, your patrons, the editor and the measure all see the letters they
stand for, so þORN is judged as THORN: five letters of measure from four tiles.
Every reading is tried in order and the first that makes a word wins. They take
paint, trims and nicks, but never a second face. `MEDIEVAL` in
`js/constants.js`.

**Hidden things** — the game has a few, and this is the only place they are
written down. Set **CAT** and *the Domestic Shorthair* waits at the head of the
patrons at the next Market — and only the next — **free**. The offer is spent
the instant that Market rolls, bought or not, until you spell CAT again. Any
word spelling out R-A-T pays her a Coin and earns her a laurel (PIRATE and
GRATIS count). What she EATS is narrower: only a **RAT ligature tile**, which
comes from *the Rat Catcher* and nowhere else.

The two seats now want opposite things from the same pile. *The Rat Catcher*
strikes one RAT into the case a page and pays `RATCATCHER_MULT` (0.05) Mult for
every RAT the case holds — read live off the collection, so a rat that leaves
stops paying. The cat's step is four times his (`SHORTHAIR_MULT`, 0.2) and takes
the tile out of the case to get it, so a table holding both wants the rats
**eaten**: he is the feeder, she is the engine. His own trickle is deliberately
small, because the rats are ballast while they wait — one a page, thickening the
bag against every jewel in it — and that dilution, not the number, is what keeps
the seat honest.

**The opening draft** — before page 1 you kit out the press from a free spread:
2 paints of 4, 4 tiles of 10, no coins involved. The starting collection ships
unpainted, so those two paints are where colour enters the run. No patron is
drafted: the first is hired at the first Market, once you know what the press
needs.

**The Market** (between pages) keeps a fixed layout with churning contents:
4 patrons, 4 tiles (5 with the Medievalist's stall), 3 **sundries** and 2
**stalls** from a roster of six. (The sundry slots went from two to three when
the shop's own stock reached eight kinds — four tubes, the reshuffle, the
ratchet, the toolbox and the bodkin — because two slots showed only a quarter of
the range a visit, which is too thin to build towards. The workbench still holds
`SUNDRY_SLOTS`, so a third offer widens the choice without widening the pocket.) *New offers* re-rolls everything, and its own
price doubles with each press. Tiles live in your **collection**; each page the
whole collection shuffles into the **bag**, and printed or discarded tiles wait
in the **discard pile**. *Your collection* opens the case read-only, headed by a
tally by colour — rainbow metal tallied apart, since it counts as every colour
and would otherwise be counted four times over.

**No two Markets price a patron alike.** A calling card's price is rolled as it
is laid out: half the time the price on the tin, a quarter a Coin cheaper, a
quarter a Coin dearer, and the card says which so a bargain can be spotted while
scanning the row. It rides on the offer, so *New offers* re-rolls it too; the
cat, being found rather than bought, is never haggled over, and no card asks
less than a Coin. `PATRON_HAGGLE` in `js/constants.js`.

**Sundries** are consumables kept on the **workbench** (two slots to start, and
the Colophon can add two more). Arming a tool is one tap and picking its target
is the second, which also spends it. The **paint tube**: tap it mid-page and two
random unpainted tiles from your hand light up; tap one and the paint is
permanent — the candidates are the tube's to choose, the pick is yours. The
**ratchet** asks for the letter FIRST and the step second: tap the tool, tap a
letter in your hand, and the choice opens **on that tile** — the letter it would
become, large, with a step either way named for where THAT one would land.
Confirm and it is stepped, for good. It walks the press's own alphabet rather
than A-Z, which now includes Q: no bag holds a lone Q and no shop sells one, so
stepping a P forward or an R back is how a Q gets made at all — and ligatures
and marks can't be stepped. How far it may walk is `RATCHET_RANGE`, or a
`range` on the tool itself, so a rarer ratchet that goes two or three places is
that one field and nothing else: `shiftTile` has always taken any offset. (It
used to want the direction set blind beforehand, which meant its two arrows sat
on the bench at rest, reading as two tools sharing one slot, and asked you to
carry the press's alphabet in your head, Q-shaped hole and all. Then the two
destinations became chips inside the slot, named at last — but a chip needs
room, so the one tool with a choice in it set the height of every slot on the
workbench.) The **tongs** are the one other tool that wants a
confirming tap on itself, because they destroy the tile.
The **reshuffle** is banked until spent, on the Market's own offers (free, and
it doesn't touch the escalating reroll price) or on a Colophon pick.

**The registers' packages.** The six register patrons — *the Sexton* (spooky),
*the Paramour* (romantic), *the Poppet* (cute), *the Vulgarian* (rude), *the
Seadog* (nautical, the author's own list, 4 November), *the Schoolmarm*
(education, the author's own list, 6 November) — pay ×3
Mult for a word on their list, which plays like a lottery ticket: their lists
run 3–9% of the dictionary, so a seat fires by accident about one word in
fourteen. So the ×3 has a parcel behind it. Print a word one of them likes and
there is a 2-in-3 chance (`PACKAGE_ODDS`) a **package** lands on the workbench — one roll per
firing register, so a word both spooky and romantic rolls twice, and a full
bench turns the gift away and says so. A package is a sundry like any other,
sold back for a Coin, and opens on a tap:

| | holds one of |
|---|---|
| 💌 **A billet-doux** | a two-faced X\|O in crimson · a **love potion** (a random patron takes an empty seat, free — and nothing at all if your table is full) · a tube of crimson |
| ⚰️ **Grave goods** | an azure **OO** in ghost metal · the same in cursed iron (rarer) · a tube of azure |
| 🎁 **A party bag** | a tile struck in **rose metal** (weighted highest — the Poppet's list is the smallest of the four) · a **rainbow applicator** · a pot of ink wash |
| 📦 **A plain brown wrapper** | a pair of tongs · a **curse applicator** · a silver-trimmed **FU** |
| 🍾 **A message in a bottle** | a tube of azure · a pot of ink wash · a gold **doubloon**, which does nothing but sell: the Market buys it for 3 Coins (`DOUBLOON_PRICE`) |
| 🎒 **A school satchel** | a laurel · a loupe · a pot of ink wash (a stand-in, until the Schoolmarm has prizes of her own) |

The **applicators** are the tube's gesture pointed at the metal: each lays out
two tiles from your hand and strikes the one you pick in rainbow or hellbox
iron, refusing any tile already wearing a material. **OO** and **FU** are
ligatures no shop will sell you — OO counts as a doubled letter by itself, so it
quietly pays *the Twins* (though it is one tile, so there is nothing for them to
recast — see below).

The **toolbox** opens into two *different* tools — the first in the box's own
slot, the second only if the bench has room, else it rolls away. No shop sells
four of the five, one per guild's temperament; the box is the only door to three
of them, *the Ragman* pays the fourth for a crimson rag, and the odd ratchet
rattles around in there at half the rate:

- **Loupe** (jade) — a tile's value doubles, to a maximum of 30, written in for
  good. It doubles the whole corner number, so raising a common letter first (a
  silver trim, the Grafter's growth) and *then* doubling beats doubling the
  jewel already near the cap.
- **Bodkin** — the compositor's needle, for picking one sort out of the case.
  Tap it and the bag lays itself out; take any tile in it straight to hand. The
  dearest sundry at 5 Coins, and deliberately: every other one improves a tile
  you happened to draw, where this decides *which* tile you draw. It answers a
  Columnist's measure, finishes the Prince's cypher, feeds the Wordler his own
  word — and walks straight past *the Magpie* and *the Shortfin Mako*, the two
  seats that weight the draw. It may put you over your hand size; nothing is
  drawn to replace it until you are back under. Sold at the Market, not in the
  toolbox.
- **Laurel** (amber) — crowns a random seated patron: +3 Points on every word
  while they keep their seat, stacking if it lands twice. The crown pays at its
  own seat's turn, so a laurel in front of your multipliers is multiplied and
  one behind is not — and a dismissed patron takes their laurels with them. The
  tool is not the only source: *the Laureate* crowns himself for a word holding
  a gold-trimmed and a silver-trimmed tile at once, *the Frontispiece* each time
  his opening word clears a page single-handed, *the Cellarer* for every page he
  ages through.

  **While *the Laureate* is at the table every laurel is worth more**: each one
  also pays its wearer +0.1 Mult, at that wearer's own turn, beside the Points
  it already pays. His own crowns count like anybody else's, and a murdered
  Laureate keeps the trade — a ghost is still at the table. So the seat is worth
  nothing on a bare shelf and a great deal on a decorated one, and it makes the
  order of a crowned shelf matter twice over.
- **Tongs** (crimson) — grip a tile and it goes to the furnace for good; the
  next word printed gains +8 Points. Grips stack; the heat expires with the page.
- **Ink wash** (azure) — up to four unpainted tiles take a faint wash, one of
  each colour. A washed tile counts as its colour to patrons *and* to the
  multiplier, and keeps the promise until it prints. Real paint replaces a wash.

A **quire** — a gathering of sheets, and here a gathering of sorts — is added to
the Market's tile row at `QUIRE_OFFER_CHANCE`, the same door the fleuron uses. It
sits as a band across the foot of the row rather than in a slot, so the grid of
four keeps its shape whether a quire turns up or not: the pack is a **bonus lot**,
never a tile you lost the chance to buy. Three
sorts sold as one lot at a flat 8 Coins: **one well dressed** (three of the four
features the fair deals in — paint, trim, nick, a second face), **one with a
single feature**, and **one bare**. Never a metal: `addRandomFeature` does not
deal in them, so rare materials stay the alley's alone.

Bought separately the three run to about 14 Coins, so the price is a real
discount — and what you pay for it with is *choice*, since you pick neither the
letters nor which features land. And with the **ballast**: every other road in
the game takes tiles *out* of a press (the smelter, the tongs, the Serpent's
meal, a squib), so a run trends slimmer and cleaner the longer it goes. The quire
is the one road that puts junk back in, which is what makes the smelter's fee and
the Composter's heap matter again. The dilution is milder than it sounds — two
dressed tiles ride in with the one dud, so a pack buyer ends a run with *more*
dressed tiles per hand than someone buying singles, at the same value per Coin.

The **fleuron** ❧'s mirror, ☙, is a tile rather than a sundry: a printer's
ornament in gold that sets no word at all. It can only be printed alone, for its
single Point, and pays 1 Coin every time a page completes, wherever it is.

The **batter** ▨ is its opposite number and the alley's booby prize: type broken
past printing. Worth **no Points**, spelling nothing, and — like the fleuron —
settable only alone, so printing one spends a whole word of the page to put a
ruin on the paper. What redeems it is that it is still a *sort*, and the
Abecedarian's case has a place for it: set it once, ever, and the place is
filled for good. So the right move with a batter is to print it the moment a
cheap page can spare the word, and never think about it again. It comes out of
the Shell Game and nowhere else. Both sorts go through one gate (`SOLO_SORTS`
in `js/constants.js`), so a third would need no new law.

**The compost heap** appears at the Market while the Composter is seated: every
tile destroyed anywhere rots down into a jade tile with complications of its
own. The heap holds the freshest six, older rot is turned under, and you may
lift one free each visit.

**Stalls** are services. The **Smelter** (trash a tile) and the **Stereotyper**
(clone any tile) work off your whole case. Four are *proposal stalls* — they lay
out six of your own tiles, each paired with a proposed change, and you
commission the one you like: the **Gilder** offers trims, the **Punchcutter**
cuts a second letter into a tile, the **Dresser** cuts a nick into an edge, and
the **Painter** proposes colours for six unpainted tiles, every pot guaranteed a
showing. (Choosing your own colour, and repainting a coated tile, is the paint
tube's trade.) The Gilder and the Painter lean towards your rarer letters, so a
Z is about twice as likely to be laid out as any one of your Es. Every purchase
doubles that stall's price for the rest of the visit; prices reset when the next
market opens. The Dresser starts at 3 Coins, every other stall at 2.

**Patrons** grant standing boons — five seats to start (the Colophon can add
more), dismissable for half their cost. The roster is built around **colour
guilds**, each paint keeping a family that makes committing to it an archetype:
amber pays coins, jade compounds forever, crimson burns tiles for power, azure
bends the rules of spelling — plus neutral wildcards and the word-shape
classics. A guild member's card wears its livery, and so does its seat — a
ribbon over the card's top edge on the bench, a small enamel pin in retro;
neutral patrons stay plain ivory. *The Alderman* reads the liveries:
**+0.5 Mult per guild** represented on your shelf, counted once each and
whether or not it fires. He ADDS rather than multiplies — a full table of
liveries is +2 Mult, not ×5. He used to compound, and a shelf flying four
flags turned one seat into the whole run; the seat is paid for breadth, and
breadth should be worth a great deal without being worth everything. Some patrons act after a word prints (burning, growing, painting) or
as a chapter turns, not only while it scores. While you compose, every patron
whose condition the word already meets wakes up and wears a badge of exactly
what it stands to add, while the rest dim away. It reads off the same score
script as the readout, so what a patron promises is what it pays.

**The star-crossed lovers.** One pair of patrons cannot be held at the same
time. *Romeo* (amber) and *Juliet* (jade) each pay ×1.5 for a word wearing their
own house's colour and none of the rival's — crimson and azure are nobody's
business in this quarrel — so the two can never fire on the same word.
Hire both and neither keeps a seat: they leave the shelf together and **The
Star-Crossed Lovers** takes the place between them — ×2 Mult for any word
carrying *both* liveries, which one rainbow tile satisfies alone. That seat is
`unlisted`, so the wedding is the only door to it, and its `supersedes` keeps
Romeo and Juliet off the Market afterwards, so no run marries twice. Ghosts
count as held — a murdered Romeo goes on working, and can still fall in love —
and if both halves were already dead the merged seat haunts the graveyard rather
than taking a place it has no claim on. The marriage is `marryLovers` in
`js/state.js`, checked wherever a patron arrives.

**Editing the roster.** Every patron's name, emoji, rarity, cost, guild and card
text lives in one flat table at **`js/patron-cards.js`**, keyed by patron id —
that is the single place to rename, reword, reprice, or re-rarity a patron. What
a patron *does* lives against the same id in `js/patrons.js`. The two are
married at the bottom of `js/patrons.js`, and a card with no behaviour (or a
behaviour with no card) throws on load naming the id.

Rarity decides how thick the Market's pool is with a card — `RARITY_WEIGHT` at
the foot of `js/patrons.js`, `{ ubiquitous: 9, common: 3, uncommon: 2, rare: 1 }`.
**Ubiquitous** is not a lesser tier but a more frequent one, and it belongs to
the two patrons that are *rolled* rather than written — the Monogrammist and
the Generic. What makes those worth meeting is the roll, and one card a run
teaches you nothing about a table of them, so they turn up three times as often
as a common patron.

### The Generic — a patron rolled from a table

One trigger about the **word**, one about the **tiles or the page**, ANDed, and
an effect worth exactly what the two conditions are worth together. *Alice the
Generic: a word that ends in R, with a gold-trimmed tile in it — ×2 Mult.* The
price is flat, so the pairing does all the work: a cheap condition married to a
cheap effect is a poor buy and an awkward one married to a rich effect is a
windfall, and reading which is which at the counter is the whole decision.

Everything it can be lives in one file meant to be edited between playtests —
**`js/patron-generic.js`**: `GENERIC_TRIGGERS_A` (the word, weights 1–4),
`GENERIC_TRIGGERS_B` (the tiles and the page, weights 2–4), `GENERIC_EFFECTS`
(each with the `cost` it must be paired against, 3–8), `GENERIC_EPITHETS` and
`GENERIC_FACES` (what it goes by — the name itself comes off
`wordlists/names.txt`), and `GENERIC_PRICE`. Move a weight and it re-pairs with
a different band of effects at once; the file checks itself at load and refuses
to start if a pairing exists that no effect can pay.

Anything that leaves something **permanent** behind — a nick, a laurel, growth,
a gift on the bench — carries `oncePerPage`, because those compound over a run
where Points and Mult decay against a climbing quota. Points, Coins, Mult and
the echo are uncapped on purpose: they are paid for the word and gone with it.

A seat that has *accumulated* something says so in its **tally** — the strip
under the desc in the tap-through, fed by `tally(data)` on the behaviour and by
the laurels every patron may wear. That is not the same as `instDesc`, which is
for what a seat **is** rather than what it has **done**: the Monogrammist's
rolled letters, the Generic's rolled clause, the Prince crowned, the Usurer's
book. Put a running count in `instDesc` and the card stops explaining its own
rule the moment the seat is used — which is exactly when a player asks it to.

A `desc` may contain `{KNOB}` placeholders, filled as the module loads —
`{ESPALIER_STEP}` for the value itself, `{1/NUDIST_TRIM_CHANCE}` for "a 1-in-4
chance" — so retuning a number retunes the card text with it. New knobs are
exposed by adding a line to the `KNOBS` object at the foot of `js/constants.js`,
which the rest of the game's writing shares.

## Where the writing lives

Every word a player reads sits in a copy file, separate from the code that acts
on it. **`js/text.js`** is the door: it holds the things you own and the sheets
you use, and its header is a map of the rest.

| Writing | Where |
| --- | --- |
| Trims, nicks, colours, metals, tools, parcels, stalls, the Colophon's picks, and the headings and buttons of the Market, the Black Market and the Colophon | `js/text.js` |
| **Every line the status log speaks** — plus the banners, the board's refusals, and the end screens | `js/text.js` → `LOG_TEXT`, one keyed table with `{0}` slots for the moving parts; the code only decides *when* a line is said |
| Every patron — name, portrait, price, rarity, guild, card text | `js/patron-cards.js` (behaviour: `js/patrons.js`; the one-line notes a patron's own hooks report — "3 Coins collected" — stay beside the hook that computes them) |
| The Generic's trigger and effect clauses, its epithets and its faces | `js/patron-generic.js` — the sentence on its card is built from them, so the writing and the tuning are the same edit |
| Every editor — name, portrait, the house rule in their own voice, **the live bar line (`demand`/`demandFirst`) and the spike reason (`spike`)** | `js/boss-cards.js` (behaviour: `js/bosses.js`) — the bar re-reads these on every render, so an edit shows the moment the page reloads |
| The unsolicited opinions patrons pop after a good word | `js/quips.js` |
| Chapter titles | `js/chapters.js` |
| The themed word lists | `wordlists/` — beside the dictionary and the barred-words list |

`js/text.js` imports nothing, so there is never a question of what may safely be
said in it. Copy may quote a tuning number rather than repeating it, with the
same `{KNOB}` syntax the patron cards use; a knob that does not exist throws at
load naming the line that wants it, rather than shipping a card reading
`{TONGS_BONS}`. Both card files and `js/text.js` fill from the one `KNOBS` table
at the foot of `js/constants.js`, so a knob means the same thing everywhere.

**Letting things go** — the top of the Market restates **Your table** and **Your
workbench**, so what you hold is never out of sight while you shop: the ✕ on a
seat dismisses its patron for half their cost, the ✕ on a bench slot sells the
sundry back for 1 Coin. Selling is about freeing the slot, not the coin — and a
tool you will never spend can be thrown away on the board's own bench for
nothing. (Touch has no hover: long-press a slot for the same act.)

**The Colophon** — when a chapter's Deadline is cleared, and *before* the Market
opens, choose one of three permanent upgrades: +1 hand size, +1 discard, +1 patron
seat, +1 workbench slot, or a paint pot of a colour of your choice. At least one
non-paint option is always offered while one remains, and each of the eight
picks caps at 2 takes across a run. *Skip* declines all three for 2 Coins.

A ninth card is not an upgrade at all: **The Black Market** opens a door in the
alley behind the fair, once, before the ordinary Market. It is the only pick with
no repeat cap — the alley is open however many times you have been down it — and
the only one with an entry requirement: it is not dealt at all under 10 Coins,
since a door you cannot afford to walk through is a wasted card rather than a
choice.

**The Black Market** — sixteen tiles on one long table, one to two of them cast
in each of the rare metals (rainbow, ghost, rose and hellbox iron) and *chosen*
rather than gambled for out of a wrapper, plus punctuation, which comes no other
way. Four patrons in the back room, every one of them rare — the Market's own
list is weighted three-to-one towards commons, so this is the only place a rare
build can be assembled on purpose. Four sundries under the counter, drawn from
the four guild tools, the two applicators, the love potion, the notice of
dismissal and the four registers' parcels: things a patron may give you and no
stall will sell — bar the notice, which the fair does stock, one visit in ten, at
the same price. What the alley sells there is knowing where to find one.

Nothing there is a bargain. Tiles carry a surcharge, patrons a markup that rides
on the seat itself — so dismissing one refunds half of what you actually paid,
not half a list price you never saw — and there is no re-roll. The alley shows
you what it has, once. `js/blackmarket.js`, and the constants beginning `BLACK_`
in `js/constants.js`.

The alley also keeps **two stalls, always open**.

**The Tile Hacker** deals six of *your own* sorts, and for a price the number in
the corner is struck **double** — permanent growth, written to the collection,
capped hard at 50 (the ceiling every tile in the game answers to; the
interrobang sits exactly on it). The price starts at 2 Coins and doubles with
every strike this visit, so the road from 1 to 50 costs 62 Coins walked end to
end. A fresh six is dealt after every strike, so the bench is a new decision
each time rather than the same spread growing dearer.

**The Shell Game** deals three shells off a table of four prizes — 5 Coins, a
sundry from the whole game, a sort (contraband as often as `SHELL_RARE_ODDS`,
ballast the rest of the time), and a **batter**. Each shell is resolved **whole**
when the crate is laid out and shows you the *actual* prize under it: the tool by
name, the sort drawn in its own metal. Which of the three you get is the only
thing decided when you pay, and it is not yours to decide — so the question is
never "which do I want" but "is this spread worth two Coins", which is a real one
when a ruin is under one of them.
Every dealt shell is equally likely to be the one you get, so the odds of any
outcome are its share of the deal ÷ 3. A sundry with nowhere to go pays out in
Coins instead, so a full workbench can never eat a prize outright. Both stalls
double their price with use, and the Fence's cut applies to both.

Unless you have hired **The Fence** (rare, amber), who is the alley what *The
Chapman* is to the fair, and built the same way — a guarantee and a price, both
read live off `owns` rather than baked into the offers. The Black Market becomes
one of the Colophon's picks **every chapter** rather than a card you hope for,
and everything down there — tiles, sundries and the rare patrons alike — asks
`FENCE_DISCOUNT` less, rounded up and floored at a Coin. The entry requirement
comes down with the prices, since a door is only unaffordable at the prices
behind it. Because it is live, hiring him off the alley's own counter re-prices
the rest of the visit in front of you, and dismissing him puts it back up. Every
price in the alley goes through one function, `alleyAsks` in `js/blackmarket.js`
— the three buys and both halves of the sheet — so the figure on the button is
always the figure you are charged. He scores nothing at all, which is the
company he keeps: a seat you buy for what it does to the *shape* of a run.

**Discarding** — press *Discard* to arm it, tap the tiles to throw away, then
press it again to confirm (press with nothing selected to cancel).

**Patron reactions** — after a genuinely big word, a seated patron may pop up a
one-line, often gleefully wrong reaction. Purely cosmetic. The bar is half the
WHOLE PAGE'S quota in a single word: nothing below that, then the per-patron
chance climbs to a certainty at twice the quota — measured against the quota
rather than a page-fifth of it, so the curve never needs retuning as quotas
climb.

**Run structure** — 10 chapters × 3 pages; the third page of each chapter is a
Deadline with a steeper quota and a coin bonus. 5 words and 2 discards per page.
Clearing chapter X wins the run; the appendices (endless mode) continue beyond.
Each chapter draws its title at random from `js/chapters.js` and keeps it.

The climb is not a fixed rate — the rate itself grows, so each chapter is a
bigger step than the last and a built press has to multiply rather than add:

| | ch 1 | ch 4 | ch 7 | ch 10 | App. II |
| --- | --- | --- | --- | --- | --- |
| page 1 | 40 | 230 | 2,100 | 30,000 | 210,000 |
| Deadline | 80 | 470 | 4,300 | 59,000 | 420,000 |

## Where to tune the design

| Knob | Where |
| --- | --- |
| Quota curve | `js/constants.js` → `quotaFor`, `QUOTA_BASE`, `QUOTA_GROWTH_START`, `QUOTA_GROWTH_RAMP`. The rate itself grows: chapter 2 asks ×1.7 of chapter 1, chapter 3 ×1.8 of chapter 2, and so on. START makes the whole run harder; RAMP makes the ending harder without touching the opening — a harder mode is a bigger pair |
| The difficulty dials, and a new edition | `js/constants.js` → `DIFFICULTIES` (a `quotaMult` and a `discards` per row; the copy is `DIFFICULTY_TEXT` in `js/text.js`, and `{LARGE_PRINT_CUT}` is filled from the multiplier itself so a card cannot quote a cut the page does not take). A third edition is a row here and nothing else — the prospectus lays out whatever the table holds |
| A single chapter that plays too easy or too hard | `js/constants.js` → `CHAPTER_1_EASE` and `CHAPTER_EASE` (a per-chapter multiplier on that chapter's quota only, either way: chapters 2–3 sit under 1 to soften the opening, 4–5 over it to answer a compounding press) |
| Trim effects & prices | `js/constants.js` → `TRIMS` (effects live in `js/scoring.js`); silver's Points are `SILVER_BONUS`, read by scoring, the trim's card and the tile's own number alike |
| Materials, the cursed ×Mult, wrapped-tile price & how often one is offered | `js/constants.js` → `MATERIALS`, `CURSED_MULT`, `CURSED_MAX_POINTS`, `WRAPPED_PRICE`, `WRAPPED_OFFER_CHANCE` |
| What is inside a wrapped tile | `js/constants.js` → `WRAPPED_CONTENTS`, a flat list rolled evenly — repeat an entry to make it likelier — and `MARK_TRIM` for what a wrapped mark wears |
| Letters only one patron can hand you | `js/constants.js` → `EXCLUSIVE_LETTERS` (RAT belongs to the Rat Catcher; shop, draft and heap all skip them) |
| Compost heap size & what you may take a visit | `js/constants.js` → `COMPOST_HEAP_MAX`, `COMPOST_PER_MARKET` |
| The Descender's Mult per step, in the game and on the daily | `js/constants.js` → `DESCENDER` (`step`, `dailyStep`); the daily's card says its figure in `daily/text.js` |
| Purple trim step size | `js/constants.js` → `PURPLE_TRIM_STEP` |
| Nick prices & the resting rule | `js/constants.js` → `NICKS`; the reading itself is pass 2 in `js/scoring.js` |
| The length multiplier — threshold, base, step, and the milestone copy | `js/constants.js` → `LENGTH_MULT_MIN`, `LENGTH_MULT_BASE`, `LENGTH_MULT_STEP`, `LENGTH_FLOURISHES` |
| Tube price / tiles per tube / workbench slots / sell-back | `js/constants.js` → `TUBE_PRICE`, `TUBE_TILES`, `SUNDRY_SLOTS`, `SUNDRY_SELL` |
| Reshuffle sundry price | `js/constants.js` → `RESHUFFLE_PRICE` |
| Bodkin price | `js/constants.js` → `BODKIN_PRICE`. What it reaches into is `pluckFromBag` in `js/state.js`, and the sheet it opens is `openBagPicker` in `js/render.js` — the bag inspector's own grid, made choosable |
| How many sundries a shop lays out | `js/constants.js` → `SUNDRY_OFFERS` (the pool is `SUNDRY_PRICES` plus one tube per colour, in `js/market.js`) |
| Ratchet sundry price | `js/constants.js` → `RATCHET_PRICE`; how far it steps, `RATCHET_RANGE` there or a `range` on the tool (the alphabet it walks is derived from `TILE_POINTS` — see `SHIFT_RING` in `js/state.js`) |
| Toolbox price and what is inside it | `js/constants.js` → `TOOLBOX_PRICE`, `TOOLBOX_POOL` (repeat an entry to make it likelier; the box always yields two *different* tools) |
| Tool tuning — doubling cap, laurel step, tongs bonus, wash count | `js/constants.js` → `LOUPE_CAP`, `HONORIFIC_STEP`, `TONGS_BONUS`, `WASH_COUNT` |
| The notice of dismissal — its price, and how often the fair has one | `js/constants.js` → `DISMISSAL_PRICE`, `DISMISSAL_OFFER_CHANCE` (it displaces a Market sundry slot last, in `rollSundryOffers`, `js/market.js`, so a commoner offer can never paint over it; the alley's own stock is `BLACK_SUNDRY_STOCK` and the shell game's pool `everySundry`). What it does is `dismissEditor` in `js/state.js`, spent in `useSundry` in `js/main.js` |
| The child's stages — what each is called, wears, and pays | `js/constants.js` → `BABY_STAGES` (the same number is Points every word and Coins at the ✕). The register it waits in is `state.babyName`; the seat is `baby` in `js/patrons.js` |
| The luck dial, and what rides on it | `js/state.js` → `luckyRoll` and `state.luck`. Every roll a player would want to win goes through it; misfortunes deliberately do not. *The Corrector* is its second branch — one reroll of a failed roll, counted on his own seat |
| What a laurel is worth in Mult while The Laureate is seated | `js/constants.js` → `LAUREATE_MULT_STEP`. Paid in `js/scoring.js` pass 4 beside the laurel's Points; the badge copy is `laurelWorth` in `js/patrons.js`, which the shelf, the graveyard and the Market's shelf strip all read |
| Where the patrons' turns happen, and what a ×Mult reaches | `js/scoring.js` → pass 4. Points that must be multiplied by the table have to land before it (the tongs' heat does, in pass 3½). The curse's toll comes off the finished total, after the desk |
| Patrons that improve the tiles rather than the word | `js/patrons.js` → the `tileBonus` hook (pass 1½ in `js/scoring.js`); the number goes onto the tile, so nicks read it and Monogrammists carry it. The hook's ctx carries `letters` as well as `tiles`, for a seat paying per tile for a property of the word's *shape* |
| The Apprentice's four | `js/constants.js` → `APPRENTICE_LENGTH`, `APPRENTICE_STEP`. Paid through `tileBonus` per LETTER, so a ligature carries its share and a four-letter word is worth 16 however it is spelled; a mark takes nothing, not being part of the shape |
| The Wordler — the secret's length, how far down the list its answer may sit, how many guesses his board keeps | `js/constants.js` → `WORDLER`. **Every** word printed is a guess: a short one is marked as far as it reaches, a long one on its first `length` letters with the tail shown unjudged (`markGuess` in `js/patrons.js`, and `WORDLE_MARKS` for the four squares). Only an exact match solves him |
| Patrons that PAINT a tile rather than pay it | `js/patrons.js` → the `tilePaint` hook (pass ½ in `js/scoring.js`, before anything is counted). The colour lands on a copy of the word, so the multipliers count it and the groove shows it under a dashed edge while you compose; the seat's own `onPrinted` makes it permanent when the word prints |
| The quire — price, how often it is offered, and how dressed its sorts are | `js/constants.js` → `QUIRE_PRICE`, `QUIRE_OFFER_CHANCE`, `QUIRE_DRESSED`, `QUIRE_MIDDLING` (the roll is `rollQuire` in `js/market.js`) |
| The fleuron — price, page rent, how often it is offered | `js/constants.js` → `FLEURON_PRICE`, `FLEURON_PAGE_COIN`, `FLEURON_OFFER_CHANCE` (the glyph itself is `FLEURON`) |
| Stall roster, base prices, spread size | `js/constants.js` → `STALL_DEFS`, `STALLS_PER_SHOP`, `PROPOSAL_RANGE`, `SMELT_MIN_COLLECTION` |
| Marks: which ones exist, legal tails, and what they arrive wearing | `js/constants.js` → `MARKS`, `MARK_RUNS`, `MARK_TRIM` (and `TILE_POINTS`). How often one turns up is `WRAPPED_CONTENTS`, since a wrapper is the only source |
| What a proposal stall works on & offers | `js/market.js` → `PROPOSAL_STALLS` (one `eligible`/`propose` pair per stall — a new one is a few lines) |
| Letters per draft paint pot | `js/constants.js` → `PAINT_PER_POT` |
| How loaded offered tiles are | `js/constants.js` → `FEATURE_CHAIN_CHANCE`, `MAX_FEATURES` (one feature free, then keep rolling); generation in `js/market.js` → `randomSpecialTile` |
| Rewards & interest | `js/constants.js` → `REWARD` |
| Squib lead — the ×Mult and the blast radius's odds | `js/constants.js` → `EXPLOSIVE_MULT`, `EXPLOSIVE_SPREAD_ODDS`; the ×Mult pays in scoring's pass 3, the charge goes off in `detonatePrinted` (`js/main.js`) |
| The Tile Hacker — base price, cap, spread size | `js/constants.js` → `HACKER_BASE_PRICE`, `HACKER_CAP`, `HACKER_OFFERS` |
| The Shell Game — what is under the shells and how often | `js/constants.js` → `SHELL_PRIZES` (a `weight` per kind — how often it is among the three dealt), `SHELL_BASE_PRICE`, `SHELL_SHOWN`, `SHELL_COINS`, `SHELL_RARE_ODDS` |
| The Fence's cut, and the alley's entry requirement | `js/constants.js` → `FENCE_DISCOUNT`, `BLACK_MARKET_MINIMUM` (the minimum is discounted by the same fraction; both go through `alleyAsks` in `js/blackmarket.js`) |
| Colophon roster, offer count, repeat cap, skip grant | `js/constants.js` → `UPGRADE_OFFERS`, `MAX_UPGRADE_REPEATS`, `SKIP_COIN_GRANT`; definitions in `js/upgrades.js` |
| Everything the Generic can roll — triggers, weights, effects, epithets, faces, price | `js/patron-generic.js`, the whole file. `GENERIC_TRIGGERS_A/B` carry the weights, `GENERIC_EFFECTS` the `cost` each must be paired against |
| The Lye Boy's ramp — what a scrubbed coat is worth, and where it should slow | `js/constants.js` → `LYE_BOY_BANDS` (one band today; add a row to slow it, and `lyeBoySteps()` rewrites the card with it) |
| The Rubricator — his ×Mult, what each letter adds, and the toll | `js/constants.js` → `RUBRICATOR` (`base`, `step`, `price`, a flat Coin a letter). The spike is the editors' own `SPIKE_MULT`, so retuning theirs retunes his. The solver's figures for what the letters cost are in the comment beside the knobs |
| The Joker's cards and what each is worth | `js/constants.js` → `JOKER_CARDS` (a word and its value; add DEUCE or KNAVE here and the seat reads them), and `JOKER_THEME` for any other word on `wordlists/playing-cards.txt`. The card quotes `{JOKER_FACE}`, `{JOKER_ACE}` and `{JOKER_THEME}` |
| The Quoin's lock | `js/constants.js` → `QUOIN_MULT`. Set against the colour engine: ×3 makes stacking a colour pull level with spreading it |
| The Goldsmith's purse — the Points, the odds and the prize | `js/constants.js` → `GOLDSMITH_POINTS`, `GOLDSMITH_ODDS` (rolled **per amber tile**, so the seat scales with commitment), `GOLDSMITH_PURSE`. The run-level arithmetic is in the comment beside them; if a run stops caring about Coins by chapter seven, the odds are the knob, not the purse |
| The Serpent — what an S is worth, and how often he swallows the last one | `js/constants.js` → `SERPENT_POINTS` (paid on every S in the word, written onto the tile so a nick reads it and his own ×2 doubles it), `SERPENT_EAT_ODDS`. The ×2 is paid either way, so this is the whole of the bet; the card quotes it through the `SERPENT_EAT_CHANCE` knob and can never drift from it |
| What unlocks a locked patron | the `locked()` predicate on its behaviour in `js/patrons.js` (read live off `state`, checked by every pool that deals a card), with the sentence explaining it on the card as `unlockNote` |
| How often the Market offers each tier | `js/patrons.js` → `RARITY_WEIGHT` (`ubiquitous` is 3× `common`) |
| Patron reaction odds | `js/constants.js` → `REACTION` (`floor`/`ceil` as fractions of the page's whole quota: silence below `floor`, a certainty at `ceil`); the lines themselves in `js/quips.js` — a flat array, add more any time |
| How far a patron's asking price can drift | `js/constants.js` → `PATRON_HAGGLE` (`spread` Coins each way, `chance` per side) |
| How long a line stays up to be read | `js/anim.js` → `READ_BASE` / `READ_PER_CHAR` / `READ_MAX`. Every bubble, floater and bar message holds for a span measured off its own length, so a long line is given longer, not read faster |
| Words / discards / seats per page | `js/constants.js` |
| Where every word list lives | `wordlists/` — the dictionary (`wordlist.txt`), every themed list, the dummy-letter list (`silent.txt`) and `excluded-slurs.txt`, in one folder. The paths are `THEME_FILES` and `SILENT_FILE` in `js/themes.js`, which is also where `tools/build-single.mjs` reads the folder name from, so moving them is a change to that one file (plus `js/dict.js` and `js/excluded.js`, which fetch their own). The dictionary descends from 12dicts' `3of6game` list (version 6.0.2), the one 12dicts list whose entries carry exactly these five marks, as its README defines them: `+` a signature word, added though fewer than three of the six source dictionaries list it; `!` a neologism; `&` the British spelling of an American word or the reverse, admitted because its counterpart is in three sources; `^` one of a set of close variants (hyphenated, spaced or capitalised forms) none of which reached three sources; `$` any other word in fewer than three sources — uncommon inflections, plurals and comparatives only two sources allow. The game matches entries exactly, so a marked entry was never playable; all five marks have been stripped, and `wordlist.txt` should hold plain a–z only. Added by hand since, kept in `LC_ALL=C sort` order: 125 words of the card table that 3of6game lacked (EUCHRE, FARO, CROSSRUFF, CARTOMANCY, THIMBLERIG), for the Joker |
| The Silent Knight's dummy letters | `wordlists/silent.txt` — one `word index` pair per line, the index naming the letter that is written and not spoken (`knot 0`). Read into a Map by `adoptSilent` in `js/themes.js` |
| The Ripper's watchwords | `js/constants.js` → `RIPPER_WORDS`. Matching is exact and the Ripper's card quotes the whole list, so a long one is a long card |
| Patron names, emoji, rarities, costs, guilds and card text | `js/patron-cards.js` — one flat table keyed by patron id; `{KNOB}` braces in a `desc` are filled from the `KNOBS` object at the top of the file |
| What a patron *does* | `js/patrons.js`, against the same id |
| Patron tuning that reaches beyond a score (growth steps, burn odds, trim chance, dye count, coined-word length) | `js/constants.js` → `GRAFTER_STEP`, `STOKER_BASE`, `STOKER_STEP`, `ARSONIST_ODDS`, `NUDIST_TRIM_CHANCE`, `DIPPER_PAINT_CHANCE`, `GAMBLER_ODDS`, `DYE_TILES_PER_CHAPTER`, `NEOLOGIST_LENGTH` |
| Fifteen-fingered Frank's growth | `js/constants.js` → `DEVIL_STEP` (places per word printed; it rides `state.rackBonus`, so the page turn takes it back for free). His name quotes `RACK_SIZE + WORDS_PER_PAGE × DEVIL_STEP` at authoring time — retune any of the three and re-check the sum by hand |
| The Beekeeper's curve | `js/constants.js` → `BEEKEEPER_BANDS` — `{ upTo, step }` in order, so the hive slows as it fills (+0.2 to ×2, +0.1 to ×3, +0.05 thereafter) instead of climbing for ever at one rate. `beekeeperMult()` walks it a bee at a time, so crossing a threshold never jumps; `beekeeperSteps()` writes the card's own sentence from the same table, so the words cannot drift from the arithmetic |
| The Alderman's guild step | `js/constants.js` → `ALDERMAN_STEP` (added per guild, not multiplied — see pass 4½ in `js/scoring.js`) |
| The Sesquipedalian's rate | `js/constants.js` → `SESQUIPEDALIAN_STEP`, per letter of the run's longest word. The record is read off `state.manuscript` by `longestPrinted` in `js/patrons.js` (the word in the groove counts), and `sesquipedalianMult` rounds the sum so the badge never shows a floating-point tail |
| What the alley may ask for a tile | `js/constants.js` → `BLACK_TILE_MAX_PRICE`, the ceiling every black-market tile is clamped to, plus `BLACK_MATERIAL_STOCK` and `BLACK_TILE_SURCHARGE`. The Market's own tiles are priced by `tilePrice` in `js/market.js`, off `TILE_BASE_PRICE` and the `price` on each entry of `TRIMS` / `NICKS` |
| What a seat has ACCUMULATED, shown when you tap its card | `js/patrons.js` → the `tally(data)` hook, gathered with the seat's laurels by `seatTally()`. A number a seat keeps privately in `data` is a number the player is being asked to remember — put it here instead |
| The editor roster, the conflict pairs, the Redactor's share | `js/bosses.js` → `BOSS_CONFLICTS`, `REDACTOR_SHARE` |
| The Incendiary's charges — how many, and how dear a letter he will lend | `js/bosses.js` → `POWDER_CHARGES`, `POWDER_DEAR` (a letter worth this or more is kept out, so the pool is common letters only; each charge is given a second face by `dualPairsFor` in `js/constants.js`) |
| The Gardener's relief — the first slice and how fast it slows | `js/constants.js` → `GARDENER_RATE` (the curve is `gardenerRelief`; his share is banked in `state.quotaRelief`) |
| The Spendthrift's step | `js/constants.js` → `SPENDTHRIFT_STEP` (Coins spent per sort grown; the growth is the chapter number, and the running total is `state.coinsSpent`, kept by `spendCoins`) |
| The Beadle's threshold and page Coin | `js/constants.js` → `BEADLE_THRESHOLD`, `BEADLE_PAGE_COIN`; which stall each guild opens is `BEADLE_STALLS` in `js/patrons.js`, read live by `stallPrice`/`beadleFavour` in `js/market.js` |
| The Father of the Chapel's relief — the slice per sort, and where counting starts | `js/constants.js` → `CHAPEL_RATE`, `CHAPEL_BASE` (the curve is `chapelRelief`, read live off the collection — it banks nothing and leaves with the seat). `STARTING_CASE`, the size of the bag you are dealt, is derived from `BAG_COUNTS` and is what the base is set just under |
| The ceiling both reliefs share, and how they divide it | `js/constants.js` → `RELIEF_CAP` and `combineRelief` (each takes a share of the slack the other left). Both cards and the quota read one door: `totalQuotaRelief` in `js/state.js` |
| The Generic's quota reprieve | `js/constants.js` → `ALMONER_RELIEF` (the `relief` effect at cost 7 in `js/patron-generic.js`; it cuts the live page's quota, where the Gardener's cuts every quota as it is set) |
| Animation step timings | `js/constants.js` → `ANIM` (all divided by the Settings speed slider). A print's steps gather pace as it goes: each beat of the replay is `PRINT_PACE.rate` of the one before, down to `PRINT_PACE.floor` of its own length (`pacer` in `js/anim.js`, one per print, in the game and the daily alike), so a long word with a busy table no longer plods through its last steps at the first one's speed — a ten-letter word with four stamps prints in 5 s rather than 7½ |
| Chapter titles | `js/chapters.js` — a flat array, add as many as you like; each run draws its own and won't repeat until the list runs out |
| The Stenographer's acronyms | `wordlists/acronyms.txt` — one per line, `#` comments; letters only. A lone Q is settable now (the ratchet makes one), but it is rare enough that an acronym leaning on it will mostly go unset |
| Finding words the dictionary is MISSING | `tools/find-dictionary-gaps.mjs` — three modes, none of which writes anything. `derived` (we hold PULMONOLOGY but not PULMONOLOGIST) is the highest-yield; `paradigm` finds a word whose rhyme-neighbours all inflect where it doesn't; `frequency` wants a corpus and is the only one that can find a word with no foothold here at all, but its head is thick with proper nouns. Every mode prints candidates for a human to read, never a list to paste |
| The Expectant Parents' baby names | `wordlists/names.txt` — same format; regenerate from the US and England & Wales charts with `tools/build-names-list.mjs`. The gods, saints, places, stars and characters in books are `wordlists/names-borrowed.txt`, written by hand; add a line to it, and leave out anything `names.txt` already holds |
| Words barred from the game entirely | `wordlists/excluded-slurs.txt` — one per line, `#` comments. Enforced at load by `js/excluded.js` against the dictionary, every themed list, and The Neologist's coining sheet, so an entry here can't come back through a word list, a custom dictionary or a coined word. Whole-word matches only |
| The six registers' word lists (the Sexton, the Paramour, the Poppet, the Vulgarian, the Seadog, the Schoolmarm) | `wordlists/theme-*.txt` — one word per line, edit freely; loading in `js/themes.js`. How to make a new one or grow these: `wordlists/MAKING-LISTS.md`, with `tools/theme-list.mjs` for the mechanical steps, or the Register Foundry page (`tools/foundry/`), which runs the whole recipe through Claude from a phone |
| The three parts of speech (the Sculptor, the Poet, the Athlete) | `wordlists/noun-forms.txt` (the Sculptor's: every word whose ordinary meaning is a noun, by WordNet's tagged-corpus counts, and its plurals — regular, Latin and Greek, irregular), `adjectives.txt`, `verbs.txt`. `wordlists/nouns.txt` is The Binder's: singular, recognisable nouns (any word WordNet's corpus has met as a noun) for him to stack two of, so MUSICWORLD and PENNYECHO. Both noun lists are built by `tools/build-nouns.mjs` from WordNet 3.1 (the `wordnet-db` npm package) |
| The Frontispiece's opening multiplier & growth | `js/constants.js` → `FRONTISPIECE` |
| The star-crossed lovers — who marries whom, and for how much | `js/constants.js` → `LOVERS` (`pair`, `merged`, `apart`, `united`); the wedding itself is `marryLovers` in `js/state.js` |

## Architecture

| File | Role |
| --- | --- |
| `js/state.js` | game state, save/load (`folio_save_v1`, schema v12), settings, tile ops, painting, sundries, effective hand/seat/workbench sizes, the manuscript |
| `js/scoring.js` | pure score computation — returns a step-by-step *script* the UI replays |
| `js/patron-cards.js` | the patron roster as data: name, emoji, rarity, cost, guild and card text, keyed by id |
| `js/patrons.js` | what each patron does, against the same ids — and the merge that marries the two |
| `js/patron-generic.js` | the Generic's whole roster: the triggers it can ask for, the effects it can pay, the weights that marry the two, and the names it goes by. Pure data plus the roller — the tuning table |
| `js/bosses.js` | the editors: the Deadline roster, `BOSS_CONFLICTS`, `REDACTOR_SHARE` |
| `js/upgrades.js` | the Colophon's upgrade definitions (pure data, no logic) |
| `js/colophon.js` | the Colophon's ephemeral screen state: rolling, capping, applying, reshuffling |
| `js/quips.js` | patron reaction lines — a flat, editable array; no logic beyond `{word}` substitution |
| `js/chapters.js` | chapter titles — a flat, editable array; a run draws one per chapter and keeps it |
| `js/market.js` | market state: offers, buying, sundries, stalls, rerolls |
| `js/start.js` | the prospectus a run opens on: the sheet's own flag, and the difficulty pick that writes to both the run and the remembered default |
| `js/chamber.js` | the Testing Chamber: coins, seats, sundries and struck sorts written straight into the run, through the game's own doors |
| `js/render.js` | board-side DOM: tiles, shelf, workbench, status, readout, popovers, overlays |
| `js/sheets.js` | the full-screen sheets — the prospectus, Market, stalls, Colophon, the chamber — HTML and click handling, with game flow injected from main.js |
| `js/anim.js` | flights, floaters, tweens, sparkles, WebAudio sfx — every duration respects the speed setting |
| `js/appearance.js` | the look (the Bench or Retro), the room (theme), the table's layout, and the UI scale — `LOOKS`, `THEMES`, `LAYOUTS`, auto-fit, and `uiZoom()`, the factor every rect-to-style write divides by |
| `css/bench.css`, `css/bench-sheets.css` | the Bench look — the board, and the sheets — every rule scoped to `html[data-look="bench"]` over `css/style.css`, which is Retro whole |
| `js/main.js` | orchestration: submit cinematic, page/chapter flow, input, settings |
| `js/drag.js` | pointer input: tap / drag / long-press for rack, word and the patron shelf (where a drag reseats a patron, changing the order effects fire in), and the stick's knee (where a drag moves the place the next sort is set), mouse and touch alike |
| `js/dict.js` | dictionary loading/caching (also reads a `window.FOLIO_WORDLIST` global, for single-file bundles) |
| `js/themes.js` | the themed lists in `wordlists/` — registers, parts of speech, acronyms and names — as Sets, and the one table of paths every list is found through (also reads a `window.FOLIO_THEMES` global, for single-file bundles) |
| `js/excluded.js` | the barred-words list, loaded before any word list and applied by `dict.js` and `themes.js` as they build their Sets |

Scoring is deliberately pure (`computeScore` never mutates state), so the same
function powers the live preview, the tooltips and the replayed cinematic — they
can't disagree.

**Single doors.** Three things happen in exactly one place, on purpose, and every
route to them goes through it: destruction through `trashFromCollection` (which
is where *the Revenant*'s rite and the Composter's heap are performed, so neither
needs a hook), paint through `paintTile` (where *the Dabbler* is heard), and Coins
leaving the purse through `spendCoins` (which keeps `state.coinsSpent` for *the
Spendthrift*). A new shop that debits `state.coins` directly would be invisible to
the seat that watches it — the reason to route it through the door is that the
door is where the game listens.

**Checked as the module loads.** A patron or an editor whose card and behaviour
don't marry throws by name, in both directions; so does a `{KNOB}` in a card with
nothing to fill it, an effect the Generic can roll and cannot pay, and **two
patrons wearing the same emoji**. A portrait is how a seat is recognised at a
glance — on the shelf, on the card, in the ticker — and the jade guild alone has
four growing things in it, so a clash is a real bug and the only other way to
find it is to notice it in a screenshot.

The **manuscript** is the strip under the board: every word printed this run,
set as one long line of type, newest last, the earlier ones running off the left
edge under a fade. Messages (a rejected word, a purchase, a hint) borrow the
strip for a few seconds and it settles back on its own.

The **manuscript** proper (❦ in the header) is the same words bound as a book,
with the tally in the button's tooltip rather than a badge. Inside: a heading
and title for each chapter, ruled off with its word count and score, and beneath
it the words of each page set as running prose — small caps, each score riding
after its word as a raised figure the way a footnote mark does. Every page keeps
its folio number in the margin in lower-case romans, except a Deadline, which is
marked with a fleuron rather than numbered. The first word of each chapter takes
a drop cap, and the best word of the run is illuminated.

**Appearance** — Settings holds the room, the layout and the UI size, all
persisted in `folio_settings_v1` and applied before first paint by an inline
script in `index.html`. The **UI scale** is a plain CSS zoom on `<body>`
driven by `--ui` — auto-fit sizes the board to the window (high-res monitors
finally get a board that fills them), a fixed factor is there for taste. Two
consequences run through the code: rects and pointer events arrive in
*visual* coordinates while a px written into the page is re-multiplied on
the way out, so everything that positions FX from `getBoundingClientRect`
divides by `uiZoom()` (`js/appearance.js`); and viewport units are *not*
divided by the zoom, so lengths meant as a share of the real window are
written in the compensated units `--vwu`/`--vhu`/`--vmu` (`css/style.css`).

**Themes** repaint the ROOM — page, watermark, wood, leather, groove,
readout, the Market's tint — through the tokens at the top of `css/style.css`,
one `html[data-theme=…]` block per room at the foot of the file: *Candlelit*
(the original), *Foolscap* (daylight), *Hellbox* (embers), *Moonstone* (the
night shift), *The Baize* (green felt). The objects standing in the room —
parchment cards, ivory tiles, paints, trims, liveries — keep their colours in
every theme, because their colours mean things; surfaces that stay dark
everywhere (the readout, the editor's bar, the candlelit sheets) re-pin the
dark room's ink so no theme can strand their text; and `body.deadline-on`
pins every room dark, so the third page always feels like the third page.
A new theme is one block of token overrides plus a `THEMES` entry in
`js/appearance.js`.

**Layouts** — the board's sections sit in two wrappers, `.rail` (chapter,
quota, pips, the editor's bar, the log) and `.board` (shelf, readout,
groove, rack, actions). In the classic **Folio** column the wrappers
dissolve (`display: contents`) and explicit `order` keeps the original
interleaving; the **Workshop** layout makes them real columns on wide
screens — ledger left, press right — and collapses back to Folio below
1200px.

A *Developer* section in Settings has shortcuts: +20 Coins, open the Market,
clear the current page. The console exposes `window.folio = { state, settings }`.

## The Daily Proof

`/daily/` — one word, from one case of sixteen sorts, printed once. What comes
back is not a score so much as a place: the page has counted every word in the
game's dictionary that those sixteen sorts could have set, scored each one at
its best, and tells you where yours stands among them — *top 0.5%, #4 of 1,412
words*. The brackets are fine at the top and broad underneath (0.1, 0.25, 0.5,
1, 2, 3, 5, 7.5, 10, 15, 20, 30, 40, 50, 65, 80, 100 — `BRACKETS` in
`daily/score.js`), because the difference between first and tenth is the
whole story and the difference between 900th and 1,000th is no story at all.
The best word in the case is said in words rather than as a percentage: on a
field of 400, first place is "top 0.25%", which undersells it.

Three days a week it is the base game with an empty table. No patrons, no
editors, no Market — just the arithmetic every press owns from its first page:
Points × the measure × the paints × purple × the metals. The other four seat
somebody, or ask for two words (*The week*, below). Every sort is the game's
sort, drawn with the game's classes and explained in the game's words
(`TRIMS`, `NICKS`, `colourDesc`), and every patron and editor is the game's
own, scored by the game's own passes.

The hands are the game's too (`js/drag.js`, ported into `daily/main.js`): tap a
sort to set it or lift it, drag it between the case and the stick or to a new
place in either, hold it to read it and flip a dual, right-click to flip. Sorts
toss to wherever they are going and the sounds are the game's own
(`snapTiles`/`flipTiles` and `sfx` from `js/anim.js`), following the full
game's sound setting where the two share a site.

The ❦ before the title opens the modes menu (the Daily Proof, the Campaign)
and **How to play**: a short sheet with Points × Mult, length and paint, and
one worked example, GARDEN with two crimson sorts and one azure,
set in real sorts and scored by `scoreWord`, so its chips and its sum (10 ×
12 = 120) are the game's own and move if the arithmetic does (`openHowto`;
the words are `HOWTO` in `daily/text.js`). In the artifact build there is no
Campaign to go to, so the menu keeps the Daily Proof and How to play.

The board is the bench's, cut down to one word. Each sort in the stick wears
what it pays in the word being set — its own figure plus whatever its nick
reads, in brass when that beats its resting value, popping when it changes —
so a nick's reach is read off the tiles as the word is built. The stick is a
ruler (`renderRule`): a tick per place along its foot, the length multiplier
each place would earn from the sixth letter, and a steel knee that closes on
the word's end. The knee is where the next sort is set, and is drawn back along
the stick as on the full board (`wireKnees`, `caretOf`, `syncCarets` in
`daily/main.js`); on a two-word day each stick has its own. A day's tool
pulses from the deal until it is first taken up, and not again on that day
(`helloTool`). Under the word the ticks sit at the sorts' edges; ahead of it
they are a full-size sort apart, where the next sort will land before a long
word is shrunk to fit, so the stick is ruled from the start. (A phone's stick
holds four sorts at full size, so there the multipliers, which start at the
sixth letter, come into view as the word reaches them.) The readout carries a stamp for every multiplier the CASE could
light — the measure, each paint the case holds, purple and the metals where a
sort carries them — blind until the word lights it, so what there is to reach
for is on the sheet before a sort is set.

Printing replays the score the way the full game does (`submitWord`'s passes):
each sort pays in turn, a note higher up the scale and voiced by its metal;
each nick reads its side and the sum lands back on it; the stamps fill one at
a time on the finished Points, the measure with its cheer (`lengthFlourish`);
and the press comes down on the total, and a curse left in the case sets it to
−666. A tap or a key
hurries it through. The floaters and sparkles are `js/anim.js`'s own, drawn
into a `#fx` layer, with `--aspd` set from the game's speed setting so the
copied keyframes run at the game's pace. Space shuffles and Escape empties the
stick, as on the full board.

And it says almost nothing. The readout is three figures and the chips that
make the middle one; the stick has no prompt; the almanac's day is a name,
and the tool a glyph. What each of those means is a tap, a hold or a hover
away, never printed on the board — a player learns the page in one word, and
the words that would have taught it are the ones they would have stopped
reading by the second.

### The luck

Each challenge is dealt from a seed (`dealChallenge` in `daily/deal.js`), so
everyone who opens № 12 gets the same sixteen sorts. The dressing comes in two
layers.

**The almanac.** Before a tile is drawn, the challenge draws one page of the
printer's almanac (`OMENS`), which tilts the whole case. The page itself is
never shown: the label under the masthead names what the case turned out to
be (*What the day is*, below), and most of the time that is the page's own
trait, under the page's own name. Most nudge the odds
— *Wet Ink* paints more of it, *A Fresh Blade* nicks more, *Purple Passage*
trims more in purple, *Double-Struck* cuts more second faces, *Fat Matter* and
*Lean Matter* dress far more or far fewer tiles. A few put something in the
case outright — *Tied Letters* three ligatures, *Old Stock* two medieval sorts,
*From the Hellbox* a sort in Hellbox iron, *The Tool Chest* a tool on the
bench. *Fair Copy*, the
commonest, does nothing at all, and a plain case is a perfectly good puzzle.
(A "fat" take, in the trade, was easy copy that paid the compositor well by
the piece; "lean" was the reverse. The almanac uses them the same way.)

**The sorts.** Then each tile rolls for itself, the way the Market dresses its
tiles: a 42% chance of one feature, and while a 40% chain holds, another, up
to three, never two of a kind (`LUCK`). So most of the case is plain lead, a
handful is dressed, and once in a while one sort comes up loaded. On the days
no patron sits (plain days and two-word days), the dressing is all that makes
the case this game's, so it has a floor (`LUCK.plainFloor`, since 5
November): such a case dressed on fewer than three sorts is dressed up to
three, one feature on each sort added. One or two dressed sorts on an
unseated day is what felt thin in play; a seated day may be as thin as the
dice deal it. A case at the floor or over it draws nothing for it, so it is
dealt as it was; on the deal of 5 November it moved four days in a year, all
Lean Matter pages (two two-word days with two dressed sorts and one, two plain
days with one and none). The letters
are drawn without replacement from one press's bag (`BAG_COUNTS`), redrawn
until five to seven of them are vowels, so every case can spell without the
deal ever consulting the dictionary — the same number deals the same case
even if the word list changes.

Only features that change ONE word's score are in the pool. Gold pays a Coin
and cobalt refunds a Discard; in a game of one word there is nothing to buy
and nothing to discard, so those trims never appear. Neither do the metals
that speak only to patrons and editors (rainbow, rose, blind, ghost). Nor do
marks or squib lead: a mark only rides on the end of a word, so it is a flat
Point or two whatever you set, and squib lead's game is the blast after the
print, which one word never sees — leaving a plain ×2 with no decision in it.
Hellbox
iron keeps its whole rule: it is ×2 in the word, and a word set without it
scores −666, which makes a hellbox day the one where a single letter belongs
in whatever you print — a mandatory letter, arrived at by the game's own
mechanics rather than bolted on. (From 7 to 16 November the 666 came off the
finished score and a big enough word cleared it, so it was mandatory in
practice rather than in arithmetic; now it is mandatory outright, and every
word without the iron ranks together at the foot of the field.)

### What the day is

The label under the masthead names the one thing most worth knowing about the
case before a sort is set, read off the case as dealt rather than off the
almanac page that tilted the dice — a Fair Copy page can deal a lean case, and
a Purple Passage page an ordinary one. `traitsOf` in `daily/deal.js` lists
every trait the case has, most salient first; the label shows the first and a
tap lists the rest. The order is how much each changes the way a case is
played: who sits (*Two-Up*, *A Choice of Patrons*, *A Patron Calls*,
*Deadline*), then Hellbox iron (a letter every good word must hold), then how
dressed the case is (*Lean Matter*, *Fat Matter*), then a tool, then strange
letterforms (*Old Stock*, *Tied Letters*), then one dressing far commoner than
usual (*Wet Ink* and the rest), and *Fair Copy* when none of those holds. The
bars (`TRAIT_BARS`) sit at about the tenth and ninetieth percentile of a Fair
Copy deal, per sixteen sorts, so a label marks a case that looks unusual. The
share line carries the label.

### The tool

About a third of cases (`LUCK.tool`) put one tool on the bench, on the days
without a choice of patrons (a choice day, Friday or Sunday, has its decision
already, and a two-word day has no tool either): the
**Ratchet** (the wrench: step one letter to its neighbour in the alphabet,
either way, A round to Z) half the time, and otherwise, a tenth each, the
**Loupe** (double one tile's value, to 30) or a **tube** of crimson, azure,
jade or amber paint. A tube offers three unpainted tiles (`TUBE_OFFER`; the
game's offers two) and paints the one you pick. The offer is dealt with the
case, so every reader is offered the same three, of different letters where
the case allows, and the decision is where the colour goes: on a word that
already holds that paint it lifts the chip a step (×2 to ×3), on one that
doesn't it starts a chip (×1 to ×2), and only a word that uses an offered
tile can have it at all. (Until 5 November there were only the ratchet and
the loupe, 55 to 45.)

Those are the sundries that pose a *decision* inside a single word. The
others do not: the tongs would be a flat +8 on every word, the ink wash free
paint on everything, the laurel and the potion need patrons, and the bodkin
reaches into a bag this mode doesn't have. Until you print, tapping the tool
again takes it back, so it is something to think with rather than something
to spend. A tool is easy to miss, so a day that opens with one, unprinted,
greets you with it: three pulses of brass once the case is dealt
(`helloTool`), or a still ring for a moment with reduced motion.

The ranking takes the tool into account, which is what makes it fair. The
field is every word the case could set *with the tool used as well as it can
be* — a ratchet day's field is much larger (it makes a near-wildcard of every
letter), and a loupe day's top scores higher.

### The week

Each day of the week has its own kind of case, by the calendar date of the
challenge (`WEEK` in `daily/deal.js`; № 1 is a Friday):

| Day | Case |
| --- | --- |
| Sunday | **A choice of two patrons**, from the rich tier (the six registers, the Limner, the Turnkey, the Glossator and, from № 59, the Descender). Tap a card to seat it (and read it); the readout re-prices the word under whoever is seated. In the results, a word either patron would pay the same carries both their emoji. |
| Monday, Wednesday | Plain. |
| Tuesday | **The day's patron**, seated for everyone. |
| Thursday | **An editor at the desk.** The card carries the day's rule on its face; a word that breaks it is spiked — scored at ×0.2, exactly as at a Deadline, never refused. The card is not a patron's: it is the bench's editor slab (black ink, a red edge, the name in red), and it runs hot while the word in hand would be spiked. |
| Friday | **A choice of two patrons**, from the plain tier. |
| Saturday | **Two words** from a case of twenty, each five letters or more, their scores added. |

Every patron's card carries its rule in small type under the name (since 7
November), as the editor's carries the day's: on a Tuesday beside the emoji,
on a choice day centred under each of the two. The rules were cut down for it
to the fewest words that still say the whole rule (`PATRON_TEXT` in
`daily/text.js`): *×3 Mult for cute words*, not *for words The Poppet finds
cute*, under a name that already says whose words they are. A tap still opens
the card's popover, which says the same.

Who sits is chosen by turn rather than by chance: each roster is shuffled once
per lap of it (`turn` in `daily/deal.js`), so every patron and every editor
comes round before any comes round twice. The seat is rolled on a seed stream
of its own, so a case is the same sixteen sorts whoever sits at it. A patron
who brings a tile (The Counterfeiter's blank) or an editor who lends one (the
Enthusiast's letter) puts it at the end of the case, which is then
seventeen.

The ranking is always against the field *as that day prices it*. On a patron
day every word is scored with the patron seated; on an editor day every word
is scored under the desk, spike and all, so a spiked word is in the field at a
fifth of its worth rather than missing from it; on a choice day every word is
scored under each patron on offer and kept at whichever pays it most. So a
choice-day reader who seats the wrong patron for their word is ranked
against readers who seated the right one.

### The table

`daily/table.js` holds every patron and editor the daily can seat, each a port
of the same id in `js/patrons.js` or `js/bosses.js` cut down to what it does
to ONE word. Coins, laurels, packages, permanent growth and anything that
waits for the next word are gone, because there is no next word.
`tools/daily-check.mjs` seats each one in the game's own `computeScore` and
fails on any difference, so a daily patron is the game's patron, not a
paraphrase of its card.

The roster is a cull, and it was cut by measurement rather than by reading the
cards. `node tools/daily-table.mjs 1-60` solves sixty cases once with every
candidate priced at each leaf and reports, per seat: how much it lifts the best
score (*power*), how often the best word becomes a different word (*moved*),
how often it touches the best word at all (*fired*), and how often nothing in
the field triggers it (*dead*). The question a daily seat must answer is
*moved*: a patron that only multiplies the word you were already going to set
poses no question, however generous it is.

**The day's patron** (`DAY_PATRONS`). Since 7 November no patron offered on a
choice day sits on Tuesday too: weighing a patron against another on Friday or
Sunday is one puzzle, meeting him alone on Tuesday another, and meeting him on
both was the same puzzle twice a week. As nobody chooses on Tuesday, a Tuesday
patron need not pay as the others do: Points, ×Mult, a licence and a lent sort
sit side by side. Measured on sixty cases, each dealt as its own Tuesday deals
it (`node tools/daily-tuesday.mjs 1-60`), with how often the best word is a different word with him seated
(*moved*), then the share of the hundred best words he pays on — the first
says whether he poses a new puzzle, the second whether he is a bonus on
whatever you set (near 100%) or seldom matters (near 0):

| | moved | pays on | | moved | pays on |
|---|---|---|---|---|---|
| The Izzard | 92% | 80% | The Monogrammist | 28% | 98% |
| The Counterfeiter | 87% | 87% | The Jeweller | 20% | 53% |
| The Bookbinder | 80% | 59% | The Typesetter | 18% | 66% |
| The Bookends | 62% | 59% | The Siren | 18% | 100% |
| The Domestic Shorthair | 60% | 16% | Juliet | 15% | 27% |
| The Elegant Variationist | 58% | 65% | The Haplographer | 10% | 20% |
| The Athlete | 57% | 65% | The Expectant Parents | 8% | 18% |
| The Sculptor | 52% | 68% | Romeo | 8% | 30% |
| The Serpent | 48% | 92% | The Firebrand | 8% | 86% |
| The Twins | 45% | 26% | The Novelist | 0% | 91% |
| The Quoin | 43% | 71% | | | |
| The Capitalist | 43% | 100% | | | |

None is ever dead. The Monogrammist's figure is low, but he changes *which
tiles* the best word is set from (his letters print twice, paint and all),
which the figure doesn't see. The Counterfeiter lends a blank, any letter,
worth 0 — the wildcard the ratchet is a cramped version of.

**Six more**, 7 November:

- *The Izzard* (⚡, the game's): any Z may be set as an S, and keeps its own
  Points — ZHOWGIRLS for SHOWGIRLS, a Z worth 8 where the S was worth 1. His
  day deals a Z (`SEAT_SHAPES`), and his spellings are a licence as the
  Haplographer's are (`spell`), bounded by the case's Z's. In the results a
  licensed spelling's definition is that of the word it stands for, headed
  by it (`reads` in `daily/table.js`, `headOf` in `daily/main.js`; the
  Haplographer's and the Bookbinder's too: DOOVNFIELD is defined as DOWNFIELD).
- *The Quoin* (🔩, the game's, adapted): ×2, where the game's pays ×3, when two
  sorts of one colour stand side by side. Dealt two pairs of colours, drawn
  at random each day (`paint.pairs`), without which he found nothing on 45% of
  cases.
- *The Domestic Shorthair* (🐈, the game's, adapted): ×2 for words containing
  RAT (PIRATE, EXHILARATED), where the game's cat pays a Coin and a laurel,
  and a RAT sort joins the case (`seatFor`), the one the game's Rat Catcher
  casts: three letters on one sort, worth 3. Undealt, half of all cases
  couldn't spell RAT. He was ×3 with an R, an A and a T dealt as three sorts
  for his first afternoon (65% moved, 13% paid on); ×3 with the RAT sort
  lifted the best word ×1.89 and put RAT in 23% of the hundred best, the sort
  doing half his work, since the measure counts its three letters; painted a
  colour, as the Rat Catcher's are, ×2.90, and the best word ran through it on
  88% of cases. At ×2 with the sort he plays as the hunt he was: RAT is in 16%
  of the hundred best words, and when one is there it is the best word most
  of the time.
- *The Elegant Variationist* (🦢, the daily's own): ×2 for words with no
  repeated letter. Fowler's elegant variation is the writer's dread of saying
  a word twice; his is of a letter.
- *The Bookends* (🔖, the daily's own): ×2 when the word's first and last
  sorts are both painted, any colours. Dealt two pairs of colours at random,
  as the Quoin is (undealt, nothing to pay on in 18% of cases). The puzzle is
  where the sorts stand, not only which.
- *The Capitalist* (🧐, the daily's own): the word's first sort prints twice,
  as the Monogrammist's letters do — Points, nick, trim and paint alike (an
  `echo` hears the tile's place as well as the tile since then). He pays on
  every word and moves the best one on 43%: lead with your dearest sort.

Left Tuesday the same day: the ten patrons offered on Friday or Sunday, and the
Apprentice (moved 0%, paid on 4%: no four-letter word survives the measure).
Measured and not taken: the Mirror (2%), the Lexicographer (2%), the Scientist
(3%), the Marbler, the Alloy and the Lovers (0–5% even dealt their colours),
the Glover (17% dealt pairs), the Harlequin (0% dealt two of every colour), the
Illuminator (18% dealt three colours), and of new rules ×3 for letters in
alphabetical order (2%: almost none past five letters), ×2–3 for one-vowel
words (0–27%, the higher only with a case of four or five vowels), and ×3 for a
word with no sort dressed (0%: a dressed word always won). Dealing a colour
patron his colours mostly puts them into the best word too, since paint
already pays, so he pays on nearly every good word and moves few; it helps a
rule about spelling, as the Shorthair's R, A and T show. Offered and not
taken: the Metronome (×3 for words that alternate consonant and vowel: 55%,
30%) and the Skinflint (+10 Points a sort left in the case: 23%, 100%).

**The Glossator** (👉, the game's and the daily's, 16 November, offered on
Sundays): two plain sorts of the case are marked with a manicule, and a word
that sets both is paid ×3 (×2 in the game, where he marks two tiles of the
hand afresh whenever it changes, as the Powdermonkey moves his charge). The
first mark is a consonant, the second any letter; neither is an S and the
second is not an E. One picker serves both modes (`glossMarks` in
js/constants.js; `glossFor` in daily/deal.js asks it for plain lead, the game
for unpainted letters). The rule was measured on the daily before it was
built, over 364 cases, as beats-the-other-Sunday-patron: a single marked
letter at ×3 won 80% (an E or an S is in nearly every good word, so the mark
paid on the word a reader would set anyway and moved it on a quarter of
cases); a J, X or Z alone won 49% but was on only 148 cases undealt; two
marks, a consonant and any letter, no S, won 59%, and barring the second's E
brought it to 57%, level with the Sexton (×1.91, 57%) and over the Limner
(45%). The second's vowel days run hotter than its consonant days (64% to
54%), since a vowel costs a good word little. By `daily-table` over 120 cases
his median power is ×2.09 and he moves the best word on 58%, the fewest of
the tier: the mark often lands in the word that was best anyway. A marked
sort is not its plain twin's equal, so the solver folds which tables mark it
into its signature (`marks`, beside the Turnkey's `bars`); without that,
`daily-check` fails 18 times in 200 cases. All but two cases in two years
held two plain letters of the kind; on those he marks any two single letters.
The marks show on any day he is offered, whoever is seated (since 24 December;
until then only while he was, as the Turnkey's locks do still): they bar
nothing, and a reader weighing him against the other patron needs to see which
sorts he wants. A sort can be marked and locked at once.

**The Descender** (🪂, the game's and the daily's, 24 December, offered on
Sundays from № 59): +0.1 Mult for each step back through the alphabet from the
word's first letter to its last. TEAKETTLE falls fifteen, T to E, and is worth
×2.5; TELETEXT and BALKIEST are worth nothing. A descender is the tail of a g
or a p. He is the tier's one scale among flat ×3's, and it was the scale that
needed work: over 728 cases (each seat's best word against every other Sunday
patron's, a tie counting half, so 50% is level, where the other nine run
40–64%), paid in *either* direction +0.1 won 71% and +0.2 96%, since he then
paid on nearly every word, and a reader who thinks of 25 common words did
better by him still (76%). Paid only forwards, 60%, and the best word ended in
S on 52% of cases, S being a free letter late in the alphabet. Paid only
backwards, 45%, and 56% for that reader (the other nine, 39–57%): 41% of the
words a case can set run backwards, so he can be missed, and an S pays only a
word that opens on T to Z, so the best word ends in one on 10% of cases, from
40% with nobody seated. He moves the best word on 63% and is worth ×1.64 on
it. Every one of 364 cases held a common word of five letters or more that
falls at least six; the median falls eighteen. Also measured: ×2 at ten apart
and ×3 at twenty (54%), a cliff where this is a slope; an eighth of the
distance with no floor (46%, but it cuts what 52% of words score); and Points
instead of Mult (28% at one a step, 42% at two). On Fridays, among the ×2's, he
would win 70%.

He pays in tenths, and a tenth folded into Points at his seat and rounded there,
as the game does it, left the sum on the sheet short of the total or over it on
70% of his best words. So on the daily his Mult goes in with the word's own
multipliers and is rounded with them (`exact` in `daily/table.js`), which makes
him `adapted`; `daily-check` holds his rule to the game's all the same, and his
sheet to its total. In the campaign he is an uncommon at 7 Coins with a step of
his own (`DESCENDER` in js/constants.js), so either can be tuned without the
other: from a plain hand of ten he lifts the best word ×1.59, beside the
Novelist's ×1.65, and being +Mult he adds to the other adders rather than
multiplying them. Only A to Z is measured, or a fleuron on the stick would read
as a fall of thousands.

**The Turnkey** (🔐, the daily's own, 6 November, offered on Sundays; in the
game too since 16 November, at ×2 for three tiles of the hand, re-locked
whenever the hand changes, `TURNKEY` in js/constants.js — drawn as on the
daily, refused by `moveRackToWord`, never a curse, and asked before the
Glossator and the Powdermonkey mark the hand, so neither marks a lock): ×3 Mult on every word, and four sorts of
the case locked while he is seated. A locked sort is in the case and in no
word: drawn as a sort turned over (dark iron, no face, a brass keyhole), it
neither sets nor drags, a tap says why, and the locked four stand together at
the end of the case, shuffle as you like. The locks are his seat's, not the
case's (`seat.data.locks`, compiled into his table's `bars`): seat the other
patron on a Sunday and they lift where they stand; seat him and they lock,
go to the end, come off the stick if a word held them, and hand back a tool
used on one (`syncLocks`, `locksToEnd` in daily/main.js). The solver walks a
locked sort but prices no setting that uses it under his table (`bestFor`),
and passes it by entirely when he is the only seat (`prepareCase`); a word no
setting of which he allows scores `null` under him. Three of the four are plain lead and the
fourth any open sort (`turnkeyLocks`): locked at random, four sorts cost the
best word two-thirds of its worth and his ×3 broke even, where sparing the
dressing they cost about a third. Over 240 cases, with his locks as dealt, the
best word with him seated is worth ×1.64 the best unseated, he helps on 81%,
moves the best word on 90%, and leaves a third of the field: an easier puzzle,
which is the point of him. His card says only that four sorts are locked. On a Sunday he is the choice between sixteen sorts for a
themed word and twelve for any word: over 205 cases his best beats the other
patron's on 44%, from 29% against the Paramour to 57% against the Schoolmarm,
near the Limner's 49%, so neither half of the pair is the answer in advance.
(A locked sort is no longer the twin of a free one the same: the solver,
which tries identical sorts once, folds which tables bar a sort into its
signature, or it would miss every word set from the free twin.)
Never Hellbox iron (a locked one would charge its toll on every word), a sort
the tube offers, a lent sort, or more than two vowels.

**The choice of two** (`CHOICE_TIERS`). A pair is only a choice if a player
can weigh it, so a tier is patrons that pay the same way, and the choice is
between two words to look for:

- *rich*, on Sundays — The Sexton, The Paramour, The Poppet, The Vulgarian,
  The Seadog, The Schoolmarm (since 6 November; on sixty cases she lifts the
  best word ×1.53 and moves it on 73%, between the Seadog and the Poppet,
  whose lists are her list's size): ×3 for a word on a themed list. And, since 5 November, the
  daily's own *Limner*: ×3 for a word beginning with the day's letter,
  the one Sunday choice a reader can search for rather than guess at. The
  limner painted the ornate initial at the head of a manuscript; the game's
  Rubricator and Illuminator, who work there too, pay otherwise, so the name
  is his own. His portrait is the day's letter as an illuminated initial, red
  ground and gold edge, where another patron's emoji would be — on his card,
  in the readout's chip, after a word in the results — since the letter is
  the whole of his rule. The letter is one of the case's, from a fixed band, `LIMNER_LETTERS` (A B D E F G H M R S T V W). Over a year of
  cases, a letter freely drawn from the case made him the weakest Sunday
  choice: his best word beat a register's on 42% of cases and on a third
  added nothing, because C, P, M and S open so many of a case's words that
  they won 58–67%, and K, N, X, Y and Z so few that they won 11–28%. From the
  band, his best beats a register's on 49% of cases, and the best word with
  him seated is worth ×1.65 the best unseated (the registers ×1.44–1.92).
  Every case in a year held a letter of the band. And since 6 November the
  Turnkey (above): ×3 on every word, for four sorts locked while he is
  seated. And since 16 November the Glossator (below). And from № 59 the
  Descender (above). The tier is ten, and each is offered on one Sunday in
  five.
- *plain*, on Fridays — ×2 for a word of a given form: The Cartographer
  (vowels in order), The Poet (an adjective or adverb),
  The Yodeller (as many vowels as consonants — made for this, and seated in the
  game as well), and four
  adapted for the daily (`adapted: true` in `daily/table.js`, which
  `daily-check` names and does not hold to the game): The Herald (the first
  letter again, anywhere after it), The Stammerer (a doubled letter), The
  Antiquary (a J, Q, X or Z; a day that seats or offers him deals two,
  `SEAT_SHAPES`), and The
  Commoner, the daily's own (the 8,000
  commonest words and their plurals and tenses, `wordlists/commoner.txt`,
  built by `tools/build-commoner.mjs`).

A tier is a choice only if a player would hesitate, so its members should
pay on a like share of the words a player actually finds. Measured as
*reach* — the share of each day's top 5% of words a patron pays on, over
sixty cases on its own days — the Friday seven run 9–18%: Cartographer 9,
Commoner 14, Stammerer 14, Antiquary 16, Herald, Poet and Yodeller 18. The
Athlete reaches 33% (half of all good words are verbs) and sits on Tuesday,
and so does the Sculptor, at 43% once his list became every word whose
ordinary meaning is a noun; the game's own Herald (first and last the same) reached 3%, and
dealing him doubled letters only 5%, hence the daily's ear for the first
letter anywhere. The Sunday registers run 5–13% (the Seadog's list is the
smallest).

Until 4 November the tiers were cut by measurement instead: over sixty cases,
which patron of a pair gave the better *best* word, a tier admitting a
patron only if the weaker of every pair holding it still won about a third of
the time. That put the Twins (+5 Points a doubled letter) among the ×2's, and
the Serpent (Points for every S) and the Monogrammist (its letters print
twice) among the ×3's, and it asked the wrong question: the best word is the
solver's, and no player is reliably setting it. What a player can't do is
weigh +Points against ×Mult, so those three went to Tuesday, where nobody is
choosing — the Serpent's Tuesday deals him an S (`SEAT_LETTERS`), since a
case without one leaves him nothing. Sunday offered three at a time until the
same day; two is quicker to weigh on a phone.

**The weaker seats**, on Tuesdays since 4 November: the Jeweller, the
Novelist, the Typesetter, Romeo, Juliet, the Siren and the Firebrand (and the
Apprentice and the Stammerer, until 7 November). On a day nobody chooses, a patron need not move the
best word, only pay, and each day is dealt what its seat reads
(`SEAT_SHAPES`): azure for the Siren, one of it on a vowel; three crimson for
the Firebrand; three amber and one jade for Romeo, and the reverse for Juliet;
two ligatures for the Typesetter; a J, X, Z or QU for the Jeweller. Measured on
their own days, every one has something to pay on, and they pay on 8–100% of
the top 5% of words.

**Licences** (4 November), on the Tuesday rotation: three patrons that change
what counts as a word rather than what it scores, as the game's pardons and
lexicons do (`pardonWord` and the lexicon patrons in `js/main.js`). The
Expectant Parents let common baby names stand as words and pay +15 Points for
any name, dictionary word or not; the Haplographer lets one letter of a
doubled pair be set once (BALOON for BALLOON; never a word of its own, so MATE stays MATE); the Bloodless Bohemian Bookbinder
reads a V as a W and lets a run of O's be howled as long as the case allows
(BOOOOB); and the Binder lets two nouns stacked stand as one word (MUSICWORLD,
PERSONBUS) in the campaign, but not in the daily: the daily must list every word a
case could set before it can rank one, and any two of his 12,000 nouns is
half a million; bounded to common nouns it ran to 42,000 compounds and
still ranked the field against a list a rarer compound wasn't on. He was
tried on Tuesdays on 4 November and cut. What is set is what prints and scores — BOOOOB counts six letters
on the measure. Each lists the spellings it admits beyond the dictionary
(`spell` in `daily/table.js`, bounded by the case's V's and O's for the
Bookbinder, whose day always deals at least two of each — `SEAT_LETTERS` in
`daily/deal.js`), and on its day the page judges and the solver counts with the
dictionary and those together, so the field is the one the patron allows.
`daily-check` counts a licence's day the same way, its spellings in the field
and in the naive search's sample (since 7 November; until then it checked
licence days against the dictionary alone).
Measured over sixty cases the Parents and the Haplographer rarely move the
single best word (under a tenth) but widen the field by a sixth and a third;
on his own days, with his letters dealt, the Bookbinder widens it by three
fifths and sets the best word nine times in ten (NEVSVOOMAN, OOOVERVALUED), which is the point: the yardstick above is a solver's, and a player is
rarely setting the best word. The names list is a lexicon, so the build keeps
it whole rather than cutting it to the dictionary (`LEXICONS`), and
`daily-check` scores three hundred real names under the Parents against the
game.

**Left out**, and why:

- *Free money.* The Lexicographer (fires on 100% of best words, moves 12%),
  The Novelist (100%, 0%), The Siren (100%, 17%), The Jeweller (82%, 8%),
  The Glover (55%, 7%). Each is a multiplier on whatever you would have set.
- *Usually dead.* The Harlequin (no word in the field reaches four colours on
  93% of cases), The Marbler (78%), The Firebrand (77%), The Alloy (72%), The
  Typesetter (43%); Romeo and Juliet, dead on about 40% and never moving the
  best word when alive.
- *Never wins.* The Mirror (moves 3%: reversible words are short), The
  Apprentice (0%: no four-letter word survives the measure), The Illuminator
  (0%: the word with three colours was already the best word), The Scientist
  (8%: a plain OLOGY tile can't compete with a dressed case).
- *Lopsided.* The Quoin was dead on 45% of cases and enormous when alive — too
  unreliable for a Tuesday, too strong for a trio — until 7 November, when he
  came to Tuesday at ×2 with his pairs dealt (above). The Stammerer wins almost
  no trio and makes any it sits in a two-horse race.
- *Not about one word at all*: everything paid in Coins, re-rolls, hand size,
  discards, chapters, laurels or the Market, and the misspelling licences
  (Titivillus, the Skimmer, the Binder, the Haplographer), which would each
  need the solver to search a different dictionary.

**The editors** (`EDITOR_DAYS`), with how often the best word under them is a
different word: The Populist 87% (common words only), The Redactor 55% (five
sorts dealt as drafts; below), The Columnist 78–92%
(an exact measure, rolled 6, 7 or 8), The Serialist 80% (open with a rolled
letter), the #1 Specific Letter Enthusiast 45% (use a rolled letter, lent as
an extra tile), The Minimalist 28% (no adjectives or adverbs). Two of them
were tuned by the measurement. At a measure of 4 or 5 the Columnist is
toothless — a spiked long word beats every word of the right length 80–90% of
the time — so his measure starts at the sixth letter, where the spike is a
real trade: at 6 the spiked word still wins about a fifth of the time, which
is the tension the soft spike exists for. And the Enthusiast's letter is drawn
from the case's dearer letters (worth 3 or more), which nearly doubles how
often he bites (45% against 23%), since the long words a case can set mostly
hold its cheap letters already. The Padder and the Obscurantist never bit
once (long words are seldom short or common), and the rest of the masthead
reshapes a page or a run rather than a word.

**The Redactor** joined on 5 November, the masthead's one editor who changes
the case rather than judging the word: five of the sixteen sorts, a third as
in the game, are dealt as drafts (`REDACTOR_WRAPS`, `deskFor`), wrapped in
grey paper with the letter written by hand. A draft spells and nothing else,
as the game's wrapped tile does (`spellsOnly`): no Points, paint, trim, nick
or metal, and no tool takes it. He never wraps a metal or a tile the tube is
offering, and spikes nothing, so his day is priced as a plain one over a
wrapped case. Wrapping three sorts moved the best word on 43% of forty
measured cases, four on 48%, five on 55%, six on 68%; at five, among his
fellows, the best word is worth about half what it was. (Until every day was
dealt afresh on 6 November he sat from № 8, so that the first № 1 kept the
roster it had been dealt; now the editors take one rotation from № 1.)

**The Eeeditor** joined on 6 November, into that rotation (his first day is
№ 28). The game's Eeeditor lends E's to the hand and spikes nothing; the
daily's deals the case's first four sorts as E's, dressed like any others
(`EDITOR_SHAPES`, the band of five to seven vowels counting them), and spikes
a word with no E. He is adapted, so `daily-check` names him and does not hold
him to the game. Four E's in hand, the best word has one anyway: over 120
cases he moves the best word on 5%, though he spikes 29% of the field. At
"two E's" he would move it on 30% (and spike 76% of the field), at three on
66% (96%).

### Definitions

A word in the results list shows its definition, in full, once its row is
opened (a pair's two beneath it), and the Expectant Parents' names read "a
given name". They come from
`wordlists/definitions/a/aa.txt` … `z/zy.txt`, a file per first two letters in
a folder per first letter, "word<TAB>definition", built by
`tools/build-definitions.mjs` from, first match winning:

1. `wordlists/definitions-own.txt`, written for the game: overrides of
   WordNet's choice, and the words WordNet doesn't know (6,600 written on 5
   November, for words like ARVO, CRINGEWORTHY, BIOFILM and CLAFOUTIS, plus
   the function words: THE, THAT, THAN, THEY), and the words whose WordNet
   senses all miss the everyday one (AM, AT, OR; AVATAR, FIGUREHEAD; UTE,
   TUCKER, LOLLY);
2. WordNet's gloss of the word's commonest sense, examples and field labels
   cut. "Commonest" is WordNet's own order, by how often its tagged corpus
   met each sense. For the 8,094 words it never met at all, that order (and
   which part of speech comes first) means nothing: ABACUS came out as the
   slab on a column's capital, SARTORIAL as "of or relating to the sartorius
   muscle", WREN as the architect, PEACH as "cultivated in temperate
   regions". Each of those has its sense chosen in
   `wordlists/definitions-senses.txt`, the everyday one for an Australian or
   British reader, across parts of speech (RUE the verb, NICK a small cut,
   SURREY the carriage, not the county); 4,512 of them differ from the
   first-listed. Words added later that need one are listed, senses and all,
   in `wordlists/definitions-unpicked.txt`; until they're picked, an untagged
   noun whose first sense is a plant takes its food sense. A few animal and
   plant glosses leave the kind of thing to the hypernym ("may reach 400
   pounds; worldwide in tropics"); those get it read back in ("a tuna; may
   reach…");
3. a base form, by WordNet's endings and a table of irregulars, written "STOP:
   come to a halt, stop moving" for STOPPED, and reaching the hand-written
   ones too (TONIER, "TONY: stylish and fashionable");
4. a transparent formation on a defined word: UNMELTED "not melted",
   HORNLESSNESS "the quality of being hornless", EMBELLISHER "one who
   embellishes".

On 5 November that defined all but 273 of the 83,191 words, mostly specialist
or junk; those were written (or the junk cut) the same day, and
`wordlists/definitions-missing.txt`, where the next unwritten ones wait, is
empty. WordNet's definitions are Princeton's, under the WordNet licence, whose
notice travels with them (`wordlists/definitions/WORDNET-LICENSE.txt`). The page
fetches, as soon as the results show, the file for every word they list
(`prefetchDefs`), so a tap finds its definition already there; the artifact
build embeds them all. The loader is `js/defs.js`, which the Campaign's gloss
shares (since 7 November). (Until 6 November there was a file a letter, fetched on
the first tap that needed it: the tap waited on as much as 640 KB, the S's. The
largest now is ST's, 98 KB, and most are a few tens.)

### Your best

The day keeps the highest-scoring setting you have made on it — a word, or
on a two-word day a pair, each a word and long enough — with its faces, the
seat you chose and the tool you used (`noteBest`, kept in the day's draft, so
a reload or a cleared stick doesn't lose it). From the first word made, a
line of small type under the stick on the right reads *Best: BLUEFIN · 450*.
While the stick holds anything else, a tap sets the best again
(`restoreBest`); while it holds the best itself, the line names it and does
nothing, and a better word, once made, takes its place there. It goes once
the day is printed.

### The share

The Share result button, at the foot of the results beside Next (the share
sheet on a phone, the clipboard elsewhere, and failing both the text itself
laid out to copy), gives the day the way Wordle
does, in coloured squares: each word a row of them, a sort to a square in the
order it was set, each in its paint (⬜, the cream of the type, if it wore
none). How the word was set, without a letter of it. Beside each row its
total, the emoji of any patron who paid for it, and ✂️ if an editor spiked
it; then the grade and the place, after the pair's sum on a two-word day:

```
Great Work Daily #2
🟦⬜⬜🟥⬜🟨 1,950
Top 40% · #874 of 2,624
```

No link: the text is the result, not an advertisement. (It said more on 6
November, and was cut back the same day: the whole case as a grid, then each
word's Points × Mult, with a spike's scissors and the tool used.)

A printed day stays printed: there is no second go, since the results set out
the day's best words.

### Two words

Saturday asks for two words from one case, each scored on its own and added.
Added freely, that is not a puzzle: the multipliers compound, so the best pair
was the best single word plus a scrap of what it left — SATURNINE + RUIN for
4,089 against SATURNINE's 4,074 — on thirteen of sixteen measured cases. So
both words must be five letters or more (six, where the length multiplier
begins, until 4 November; five kept the best pair on five of six measured
cases and roughly trebled the field), and the case is twenty sorts rather than sixteen: at sixteen or
eighteen some cases leave fewer than fifteen legal pairs, at twenty the
thinnest of forty measured cases left 617 and the median 68,000. A two-word
day draws no tool and no Hellbox iron, whose rules are written for a single
word.

Ranking a pair means knowing what every PAIR could have scored, and a pair is
not two bests added — two words may want the same sort. So each word of the
measure is solved for every set of tiles that can spell it (`plansFor`, a
bitmask of sorts and the best score that set allows; identical sorts are kept
apart here, since the second word may need the E the first one left), and a
pair is the best sum over two sets that don't overlap (`pairBest`, which
stops as soon as no later setting could win). `solvePairs` walks every pair a
slice at a time and keeps the sums in a typed array — a few hundred thousand
on an ordinary case, about a second on a desktop — and the best dozen with
their settings for the slip.

Two sticks: a tap on one takes it in hand, a sort dragged between them moves
across, and Enter on a finished first word moves to the second. The stick in
hand is edged in lit brass and the other stands back, faded and greyed (the
spotlight follows the print too, from the replayed word to the plop). Each stick
wears its word's total; the sum is under them. Print checks both words, then
replays the higher-scoring one in full, and the other's total drops into the
sum with a single plop (since 5 November; both were replayed before, which
took twice as long to say the same thing).

On any day, once the word is printed and scored, the case and the bench go:
the result stands under the stick.

### Counting the field

`solveCase` in `daily/score.js` walks every word of the dictionary against the
case — every tile that could fill each place, every face of a dual, every
ligature and medieval reading, every legal tail of marks, every place the tool
could go — and keeps each word at its best. Tiles identical in every respect
are tried once per step, and a cheap count of which letters the case can
supply (generously, so it can only ever rule out the impossible) sets most of
the dictionary aside before the walk is asked anything. It runs a dozen
milliseconds at a time from the moment the case is dealt, so by the time a
word is printed the field is usually already waiting; on a desktop a case
averages well under 100 ms, and a big ratchet day can take most of a second.

Your place is one more than the number of words that score strictly more than
yours, so ties go your way. The best of the case is listed under the slip,
each word with its own setting a tap away, and your word sits among them as
you printed it — your place, your score, your setting — with the case's
better setting of the same word beneath it when there was one.

The list is the top ten, and a word in the top ten is seen against what beat
it. A word further down sees only the ten and a long jump, so between them
and yours the list puts up to three stepping stones, in a tinted panel with
a dashed edge, apart from the ten and from yours. Each is chosen by score, the lowest-scoring setting worth
at least three-quarters, half and a quarter of the way from your score up to
the tenth best. A stone is a target nearer to hand than the best, and score
spacing keeps the three from bunching at the steep head of the field, as
spacing by place would. On a two-word day the pairs are too many to keep, so
`solvePairs` remembers the first pair to reach each score as it counts, and a
stone names that pair.

On an editor's day a row whose word the desk spiked carries the share's
scissors before its score (`spikeMark`, since 25 November), on the head of the
row rather than in its opened setting, so the ten, the stones and your own
word can be read for spikes without opening any; the title names the rule it
broke. A spiked word is in the field at a fifth of its worth, and a long one
can outscore the case's obedient words even so: № 7's Serialist (open with
O) let POLARIZATION and RATIONALIZE into the ten, № 21's Populist let in
EARTHMOVER, and of the first six Thursdays, three put a spiked word among
the stones a mid-field reader is shown. The Redactor spikes nothing, so his day shows none;
his drafts show in the opened settings, wrapped.

The field is drawn as one curve, score against place, the best word at the
right, so the curve climbs as the words improve. The place runs on a
log axis anchored at the top 1%, log(1 + place ÷ one per cent of the field).
Below 1% it reads like a log axis, fine at the top and broad underneath;
above it, it turns linear, so the top 1% takes about the right-hand sixth.
On a plain log axis that 1% took two fifths, so a word in the top 1.5% sat
halfway along and looked far down the field. The marks are 1%, 10%, 50% and
100%; the slip's grade keeps its finer brackets. The field is gray,
your word is the one red mark, and the two inks were run through the dataviz
validator against the paper (ΔE 18.9 for normal vision, 11.9 deutan).

### Holding it to the game

The scorer in `daily/score.js` is `computeScore` re-written for speed — the
solver calls it tens of thousands of times a case, and the real one builds a
whole replay script every call. So it is checked against the real one:

```
node tools/daily-check.mjs 1-40
```

scores thousands of random arrangements from real deals both ways and fails
on any difference in Points, Mult or total — once with an empty table, then
again with every patron and every editor in `daily/table.js` seated in the
game's own state; runs the solver against a naive search with no shortcuts on
a sample of every case, under each table the day prices words with; holds the
Descender's rule to the game's, and the sum on his sheet to its total; checks
the two-word pair search against brute force on a sample of pairs; replays
every plan the solver reports; and prints a table of what the luck dealt,
field sizes and solve times. **Run it after any change to the base arithmetic** — a trim's
value, the measure, a metal — since the daily will otherwise quietly keep the
old rule.

### Numbering, and the playtest switch

Challenge № 1 is 6 November 2026 (`EPOCH` in `daily/deal.js`; every day was
dealt afresh then, `DEAL_SALT` v5, and № 1 had been 5 November; and again on
16 November, v6, for the Glossator, № 1 staying put) and every day
after is one more; the number is the URL's hash (`/daily/#12`). While the mode
is being tried out, `PLAYTEST` at the top of `daily/main.js` lets you walk to
any number and set a printed case again. Turn it off and the page is a daily:
today's case and the ones before it, printed once each. Bumping `DEAL_SALT`
re-deals every challenge, for when the luck's tuning changes enough that old
numbers shouldn't keep their old cases. Printed proofs are kept in
`localStorage` under the salt (`PROOF_STORE`, now `great-work-daily-v6`), so
a re-dealt case never reopens on an old proof.

A patron can join a choice day without all that (`JOINED` in `daily/deal.js`,
since 24 December). Every pair of a tier comes round once a lap, so a longer
roster shuffles every pairing afresh, past ones included; a newcomer is given
the number they join on, the tier starts a new rotation there, which they open,
and every challenge before it keeps the pair it had. The date has to be one
nobody has played yet when it goes live.

### One site, one front door

Both games live on one site, from this one repository: the Campaign at the
root, the Daily Proof at `/daily/` (`/daily/#12` for a given number). Opened at
its root, the site asks which, every time (*Daily*, alpha, and *Campaign*,
pre-alpha), with what each has waiting
(`js/door.js`, drawn in `index.html` so it is up before the board paints):
today's number and whether it is printed, and the run in hand, *Continue:
Chapter II, page 3*, or *Begin a run*. The Campaign boots behind it, so
choosing it is instant.

Each game's menu crosses straight to the other, and neither loses its place.
The daily's sends `?play=campaign`, which the head of `index.html` reads to keep
the door shut, tidying the address back to the root. The Campaign saves its run
as it goes (`saveState`), and the daily keeps a word being set, day by day,
until it is printed (`saveDraft`, under the proofs' key plus `-drafts`; the last
few days are kept).

`node tools/build-daily.mjs` still bundles the daily into one page: with
`--artifact`, `dist-daily/daily-proof.html`, the page as a claude.ai artifact
(contents only, the host supplies the skeleton), the quickest way to playtest
from a phone. A republish mid-game keeps the case being set (the
`window.claude.hot` snapshot in `daily/main.js`). There, with no Campaign to go
to, the ❦ menu keeps the Daily Proof and How to play. (Until 5 November a
workflow could also publish the bundle to a subdomain of its own, from a second
repository; it was never switched on, and one site with a front door replaced
it.)

| File | Role |
| --- | --- |
| `daily/deal.js` | the seeded deal: the almanac, the per-sort luck, the tool, the week and who sits, the numbering |
| `daily/score.js` | the scorer, the tools' effects, the solver, the pair search, the ranking and its brackets |
| `daily/table.js` | the patrons and editors a day can seat, and the lists they read |
| `daily/main.js` | the page: composing, the tool, printing, the slip, the saved proofs and drafts |
| `daily/chart.js` | the field, drawn |
| `daily/text.js` | every word the page shows a player |
| `daily/daily.css` | the page, and the game's sorts re-cut in em |
| `tools/daily-check.mjs` | the daily held to the game |
| `tools/daily-table.mjs` | every candidate seat measured against real cases — the evidence for the rosters |
| `tools/build-daily.mjs` | the one-page bundle: the artifact for playtesting |
