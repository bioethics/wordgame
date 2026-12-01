// ═══ The patron cards ═════════════════════════════════════════════════════════
//
// EVERY patron's name, emoji, rarity, price, guild and card text — the whole
// roster, in one table. This is the file to edit to rename a patron, reword a
// card, reprice one, or move it between rarities. Nothing here is code: what a
// patron DOES lives beside its id in js/patrons.js.
//
//   name     what the card and the popover call it
//   emoji    the portrait
//   rarity   'ubiquitous' | 'common' | 'uncommon' | 'rare' — sets how often the
//            Market offers it (RARITY_WEIGHT in js/patrons.js) and the card's
//            ring colour. 'ubiquitous' is for the two patrons that are ROLLED
//            rather than written (the Monogrammist and the Generic): they turn
//            up three times as often as a common one, because what makes them
//            worth meeting is the roll, and one roll tells you nothing.
//   cost     Coins at the Market, before the day's haggle and any postnom
//   guild    'amber' | 'jade' | 'crimson' | 'azure', or an array for a patron
//            of two liveries; omit for a wildcard. Guild-counting patrons
//            (the Orchardist, the Banker, the Alderman) read this.
//   desc     the rule, plainly. The house style is in CLAUDE.md.
//
// A desc may carry {KNOBS} in braces, filled as the module loads, so tuning a
// number in constants.js retunes the card text with it:
//
//   {ESPALIER_STEP}          the value itself
//   {1/NUDIST_TRIM_CHANCE}   one over it, rounded — for "a 1-in-4 chance"
//
// The knobs available are listed in KNOBS at the foot of js/constants.js, shared
// with the rest of the game's writing in js/text.js. Add a line there to expose
// a new one.
//
// Optional, and rare: `unlisted` keeps a patron out of the Market's pool (the
// cat is found, never sold), `unlockNote` is the sentence a LOCKED patron shows
// in the Testing Chamber saying what opens it (the lock itself is a `locked()`
// predicate on the behaviour, since a card holds no functions),
// `stackable` lets you hold more than one copy,
// `supersedes` lists the patrons this one replaces — holding it keeps them off
// the Market too — and `portrait` takes a path to an image
// ('img/patrons/scholar.png') to show on the calling card in place of the emoji.

// Both the {KNOBS} a desc may quote and the filler that resolves them are shared
// with js/text.js, where the rest of the game's writing lives — so a knob means
// the same thing on a calling card as it does on a tooltip. The list of knobs
// available is KNOBS at the foot of js/constants.js.
import { KNOBS, LOVERS } from './constants.js';
import { GENERIC_PRICE } from './patron-generic.js';
import { fillKnobs } from './text.js';

export const PATRON_CARDS = {
  // ── Amber · the counting-house ────────────────────────────────────────────
  assayer: {
    name: 'The Assayer', emoji: '⚖️', rarity: 'common', cost: 3, guild: 'amber',
    desc: 'Words with an amber tile pay 1 Coin.',
  },
  goldsmith: {
    name: 'The Goldsmith', emoji: '🪙', rarity: 'common', cost: 4, guild: 'amber',
    desc: 'Amber tiles gain +{GOLDSMITH_POINTS} Points. Also, each has a {GOLDSMITH_CHANCE} chance of granting {GOLDSMITH_PURSE} Coins.',
  },
  weld: {
    name: 'The Weld', emoji: '🌼', rarity: 'common', cost: 4, guild: 'amber',
    desc: 'As each chapter ends, {DYE_TILES_PER_CHAPTER} tiles of your collection are painted amber.',
  },
  banker: {
    name: 'The Banker', emoji: '🏦', rarity: 'uncommon', cost: 4, guild: 'amber',
    desc: 'When a page completes: +1 Coin per amber patron on your shelf (including The Banker).',
  },
  factor: {
    name: 'The Factor', emoji: '🤝', rarity: 'uncommon', cost: 5, guild: 'amber',
    desc: 'Every amber tile still in your hand when a page completes earns a free Market re-roll.',
  },
  antiquary: {
    name: 'The Antiquary', emoji: '🏺', rarity: 'uncommon', cost: 6, guild: 'amber',
    desc: 'Words containing a J, Q, QU, X or Z tile pay 2 Coins.',
  },
  scientist: {
    name: 'The Scientist', emoji: '🔬', rarity: 'uncommon', cost: 6, guild: 'amber',
    desc: 'Once a page, you may ask him for a free temporary OLOGY tile with a gold trim.',
  },
  bursar: {
    name: 'The Bursar', emoji: '💰', rarity: 'uncommon', cost: 7, guild: 'amber',
    desc: 'Words with an amber tile: +1 Mult for every 5 Coins you hold (max +5).',
  },
  chapman: {
    name: 'The Chapman', emoji: '🛒', rarity: 'uncommon', cost: 7, guild: 'amber',
    desc: 'At the Market, amber tiles are free. At least one tile at the Market is always amber.',
  },
  fence: {
    name: 'The Fence', emoji: '🗝️', rarity: 'rare', cost: 9, guild: 'amber',
    desc: 'The Black Market is always available via the Colophon. All Black Market merchandise costs {FENCE_OFF} less.',
  },
  usurer: {
    name: 'The Usurer', emoji: '🧾', rarity: 'common', cost: 1, guild: 'amber',
    desc: 'Tap for a loan of {USURER_LOAN} Coins. He will collect {USURER_COLLECT} per page until the debt is paid.',
  },
  magpie: {
    name: 'The Magpie', emoji: '🐦', rarity: 'uncommon', cost: 7, guild: 'amber',
    desc: 'Gold-trimmed tiles are {MAGPIE_WEIGHT}× as likely to be drawn from the bag.',
  },
  shorthair: {
    name: 'The Domestic Shorthair', emoji: '🐈', rarity: 'rare', cost: 0, guild: 'amber', unlisted: true,
    desc: "Any word with the letters R-A-T (e.g., pirate or gratis) give 1 Coin and 1 laurel. Also, this patron eats the ratcatcher's RAT tiles for +{SHORTHAIR_MULT} Mult.",
  },
  medievalist: {
    name: 'The Medievalist', emoji: '🏰', rarity: 'rare', cost: 8, guild: ['amber', 'azure'],
    desc: 'Opens a new stall at the Market.',
  },
  romeo: {
    name: 'Romeo', emoji: '🌹', rarity: 'uncommon', cost: 6, guild: 'amber',
    desc: '×{LOVERS_APART} Mult for words with amber but no jade.',
  },

  // ── Jade · growth and permanence ────────────────────────────────────────────
  dipper: {
    name: 'The Dipper', emoji: '🪣', rarity: 'common', cost: 4, guild: 'jade',
    desc: 'Each tile you discard has a 1-in-{1/DIPPER_PAINT_CHANCE} chance of being painted a random colour.',
  },
  nudist: {
    name: 'The Nudist', emoji: '🧖', rarity: 'common', cost: 4, guild: 'jade',
    desc: 'In a word where no tile has paint, a trim or a nick, each tile has a 1-in-{1/NUDIST_TRIM_CHANCE} chance of gaining a random trim and a 1-in-{1/NUDIST_PAINT_CHANCE} chance of a random colour.',
  },
  seedsman: {
    name: 'The Seedsman', emoji: '🌱', rarity: 'common', cost: 4, guild: 'jade',
    desc: 'Jade tiles score +1 Point per chapter reached.',
  },
  lapidary: {
    name: 'The Lapidary', emoji: '💠', rarity: 'common', cost: 6, guild: 'jade',
    desc: 'Jade tiles score for +1 Point for every jade tile in your collection.',
  },
  verdigris: {
    name: 'The Verdigris', emoji: '🍏', rarity: 'common', cost: 4, guild: 'jade',
    desc: 'As each chapter ends, {DYE_TILES_PER_CHAPTER} tiles of your collection are painted jade.',
  },
  child: {
    name: 'The Child', emoji: '🐣', rarity: 'common', cost: 5, guild: 'jade',
    desc: 'Print a 3-letter word: every tile in it permanently gains +{CHILD_STEP} Point before scoring.',
  },
  // A nod to Balatro, where the deck of jokers began with one called Joker.
  // Jade because the seat is all growth: it starts at nothing and only gains.
  // The values are quoted because a player may count the court 11-12-13. The
  // hand it holds is in the tap-through (`tally`), not here.
  joker: {
    name: 'The Joker', emoji: '🃏', rarity: 'uncommon', cost: 5, guild: 'jade',
    // "Associates with playing cards" in the registers' idiom ("words The
    // Sexton finds spooky"): the list runs from BLACKJACK to TAROT to
    // PRESTIDIGITATION, and the live preview lights the seat on any of them,
    // so the card says there is a list and leaves the inventory to play.
    desc: 'Print the name of a playing card (e.g., TWO, JACK, ACE) and The Joker permanently gains '
        + "that card's Points, faces {JOKER_FACE} and aces {JOKER_ACE}. Also gains +{JOKER_THEME} for "
        + 'other words The Joker associates with playing cards.',
  },
  abecedarian: {
    name: 'The Abecedarian', emoji: '🔠', rarity: 'rare', cost: 8, guild: 'jade',
    desc: 'Gains Mult, for good, the first time you print each different sort — up to a max of +{ABECEDARIAN_CASE_MULT} Mult total.',
  },
  beekeeper: {
    name: 'The Beekeeper', emoji: '🐝', rarity: 'uncommon', cost: 6, guild: 'jade',
    desc: '×1 Mult to begin with, raised for good with every B you print — {BEEKEEPER_STEPS}. The hive fills; it never quite stops.',
  },
  wordler: {
    name: 'The Wordler', emoji: '🟩', rarity: 'uncommon', cost: 7, guild: ['amber', 'jade'],
    desc: 'Amber and jade tiles gain +{WORDLER_BONUS} Points. Every word you print is marked against '
        + 'a secret 5-letter word, and he will reward you for spelling it.',
  },
  cellarer: {
    name: 'The Cellarer', emoji: '🧀', rarity: 'uncommon', cost: 6, guild: ['jade', 'amber'],
    desc: 'When a page ends with a jade tile still in hand: gain a laurel, and +1 sell value.',
  },
  dabbler: {
    name: 'The Dabbler', emoji: '🖍️', rarity: 'uncommon', cost: 6, guild: 'jade',
    desc: 'Whenever a tile is painted, a second unpainted tile has a 1-in-2 chance of taking the same colour.',
  },
  espalier: {
    name: 'The Espalier', emoji: '🪴', rarity: 'uncommon', cost: 6, guild: 'jade',
    desc: 'Print a two-tile word: both tiles permanently gain +{ESPALIER_STEP} Points before scoring.',
  },
  orchardist: {
    name: 'The Orchardist', emoji: '🌳', rarity: 'uncommon', cost: 6, guild: 'jade',
    desc: 'Every word gains +0.5 Mult per jade patron on your bench (including the Orchardist.)',
  },
  frontispiece: {
    name: 'The Frontispiece', emoji: '🖼️', rarity: 'uncommon', cost: 7, guild: 'jade',
    desc: 'The first word of each page gets ×{FRONTISPIECE_MULT} Mult. Also, gains a laurel when the first word meets quota.',
  },
  laureate: {
    name: 'The Laureate', emoji: '👑', rarity: 'uncommon', cost: 5, guild: 'jade',
    desc: 'A word with both a gold-trimmed and a silver-trimmed tile earns a laurel: +{HONORIFIC_STEP} Points on every word, for good. While seated, every laurel at your table also gives +{LAUREATE_MULT_STEP} Mult.',
  },
  grafter: {
    name: 'The Grafter', emoji: '🌿', rarity: 'rare', cost: 8, guild: 'jade',
    desc: 'When a word with a jade tile prints, every tile in it permanently gains +1 Point.',
  },
  juliet: {
    name: 'Juliet', emoji: '🌷', rarity: 'uncommon', cost: 6, guild: 'jade',
    desc: '×{LOVERS_APART} Mult for words with jade but no amber.',
  },
  // The seat no Market sells: `unlisted` keeps it out of the pool, and the only
  // way to it is to hold both lovers at once (marryLovers in js/state.js).
  // `supersedes` then keeps Romeo and Juliet off the Market for good, so the
  // wedding can never happen twice.
  lovers: {
    name: 'The Star-Crossed Lovers', emoji: '💞', rarity: 'rare', cost: 12,
    guild: ['amber', 'jade'], unlisted: true, supersedes: LOVERS.pair,
    desc: '×{LOVERS_UNITED} Mult when the word wears both amber and jade paint — one rainbow tile is both at once.',
  },

  // ── Crimson · sacrifice and fire ────────────────────────────────────────────
  bloodletter: {
    name: 'The Bloodletter', emoji: '💈', rarity: 'common', cost: 4, guild: 'crimson',
    desc: 'Discard exactly two tiles: one is destroyed, the other painted crimson.',
  },
  firebrand: {
    name: 'The Firebrand', emoji: '❤️‍🔥', rarity: 'common', cost: 4, guild: 'crimson',
    desc: '+15 Points for words with 2+ crimson tiles.',
  },
  gambler: {
    name: 'The Gambler', emoji: '🎲', rarity: 'common', cost: 4, guild: 'crimson',
    desc: 'Each word has a 1-in-2 chance of ×2 Mult (determined ahead of scoring).',
  },
  madder: {
    name: 'The Madder', emoji: '🌺', rarity: 'common', cost: 4, guild: 'crimson',
    desc: 'As each chapter ends, {DYE_TILES_PER_CHAPTER} tiles of your collection are painted crimson.',
  },
  ratcatcher: {
    // Priced at 2 while he only handed out tiles — a seat that also thickened
    // your bag, which is a real cost. The standing +Mult per rat in the case is
    // small (a quarter of the cat's step, and the rats are ballast in the
    // meantime), so 3 rather than the 5 an engine would ask.
    name: 'The Rat Catcher', emoji: '🐀', rarity: 'uncommon', cost: 3, guild: 'crimson',
    desc: 'Every page, gain a RAT tile to your hand that is painted a random colour. '
        + '+{RATCATCHER_MULT} Mult for every RAT tile in your collection.',
  },
  quartermaster: {
    // Crimson AND azure, because a discard is both halves at once: it DISMISSES
    // tiles, which is crimson's whole business, and what it buys you is
    // FLEXIBILITY — a second look at the hand — which is azure's. He was crimson
    // alone and read as a destruction seat that never destroyed anything.
    //
    // The azure half is also mechanical: his own threshold counts azure seats,
    // and a dual livery lets him count himself towards it, which is what makes
    // the second discard a thing you build for rather than a thing you find.
    name: 'The Quartermaster', emoji: '🎒', rarity: 'uncommon', cost: 5,
    guild: ['crimson', 'azure'],
    desc: 'Begin each page with an extra Discard — and a second one if you have two azure patrons.',
  },
  arsonist: {
    name: 'The Arsonist', emoji: '🧨', rarity: 'uncommon', cost: 6, guild: 'crimson',
    desc: 'Every tile you print has a 1-in-10 chance of being painted crimson, and a 1-in-100 chance of being destroyed.',
  },
  composter: {
    name: 'The Composter', emoji: '🍂', rarity: 'uncommon', cost: 7, guild: ['crimson', 'jade'],
    desc: 'Tends a compost heap at the Market. Destroyed tiles are composted, and you may take as many as you like.',
  },
  headsman: {
    name: 'The Headsman', emoji: '🪓', rarity: 'uncommon', cost: 7, guild: 'crimson',
    desc: '×1 Mult to begin with, raised by {HEADSMAN_STEP} for good with every patron you dismiss.',
  },
  rubricator: {
    // The rubricator was the hand that went through a finished manuscript
    // painting the initials red — crimson's trade, at the one place in a word
    // he ever looks. This card is the fallback for a seat that arrived with no
    // letter rolled; every seat that has one names them (instDesc in
    // patrons.js). What an upgrade does and costs is on the button itself, so
    // the card only says that there is one.
    name: 'The Rubricator', emoji: '🅰️', rarity: 'uncommon', cost: 5, guild: 'crimson',
    desc: '×{RUBRICATOR_BASE} Mult, but words starting with one random letter are spiked. Can be upgraded.',
  },
  lyeboy: {
    name: 'The Lye Boy', emoji: '🧼', rarity: 'uncommon', cost: 6, guild: 'crimson',
    desc: 'Strips the paint from every painted tile in the word, permanently, and keeps {LYE_BOY_STEPS} Mult for each coat.',
  },
  powdermonkey: {
    name: 'The Powdermonkey', emoji: '🎇', rarity: 'uncommon', cost: 7, guild: 'crimson',
    desc: 'Keeps one tile of your hand primed to act as Squib lead, marking a fresh one whenever the hand changes.',
  },
  turnkey: {
    name: 'The Turnkey', emoji: '🔐', rarity: 'uncommon', cost: 6,
    desc: '×{TURNKEY_MULT} Mult. Locks {TURNKEY_LOCKS} tiles of your hand, afresh whenever it changes; a locked tile can’t be played.',
  },
  glossator: {
    name: 'The Glossator', emoji: '👉', rarity: 'uncommon', cost: 5,
    desc: 'Marks two tiles of your hand, afresh whenever it changes. ×{GLOSSATOR_MULT} Mult for a word using both.',
  },
  serpent: {
    name: 'The Serpent', emoji: '🐍', rarity: 'uncommon', cost: 7, guild: 'crimson',
    desc: 'Every S is worth +{SERPENT_POINTS} Points. A word ending in S gets ×2 Mult as well — and then, a {SERPENT_EAT_CHANCE} chance he swallows that last S.',
  },
  mako: {
    name: 'The Shortfin Mako', emoji: '🦈', rarity: 'uncommon', cost: 6, guild: 'crimson',
    desc: 'Crimson tiles are {MAKO_WEIGHT}× as likely to be drawn from the bag.',
  },
  revenant: {
    name: 'The Revenant', emoji: '💀', rarity: 'rare', cost: 8, guild: 'crimson',
    desc: 'Every tile destroyed has a 1-in-{1/REVENANT_ODDS} chance of being revived in {GHOST_METAL}.',
  },
  ripper: {
    name: 'The Ripper', emoji: '🔪', rarity: 'rare', cost: 9, guild: 'crimson',
    desc: 'Print {RIPPER_WORDS} and one of your other patrons becomes a ghost. Each word works once.',
  },
  typefounder: {
    name: 'The Typefounder', emoji: '⚗️', rarity: 'rare', cost: 10, guild: 'crimson',
    desc: 'Discard exactly two tiles to combine them into one tile with a letter on either face.',
  },
  alloy: {
    name: 'The Alloy', emoji: '🟠', rarity: 'uncommon', cost: 7, guild: ['crimson', 'amber'],
    desc: 'A word with both a crimson and an amber tile pays 2 Coins and gains +1 Mult.',
  },
  stoker: {
    name: 'The Stoker', emoji: '🔥', rarity: 'rare', cost: 11, guild: 'crimson',
    desc: '×{STOKER_BASE} Mult. Also, crimson tiles are destroyed when printed, but raise Mult by {STOKER_STEP}.',
  },

  // ── Azure · ink, flow and latitude ──────────────────────────────────────────
  izzard: {
    name: 'The Izzard', emoji: '⚡', rarity: 'common', cost: 4, guild: 'azure',
    desc: 'Any Z may be played as an S.',
  },
  siren: {
    name: 'The Siren', emoji: '🎶', rarity: 'common', cost: 4, guild: 'azure',
    desc: 'Vowels score +2 Points; azure ones +6.',
  },
  yodeller: {
    name: 'The Yodeller', emoji: '🏔️', rarity: 'rare', cost: 9,
    desc: '×2 Mult for words with at least as many vowels as consonants.',
  },
  woad: {
    name: 'The Woad', emoji: '🪻', rarity: 'common', cost: 4, guild: 'azure',
    desc: 'As each chapter ends, {DYE_TILES_PER_CHAPTER} tiles of your collection are painted azure.',
  },
  lexicographer: {
    name: 'The Lexicographer', emoji: '📚', rarity: 'uncommon', cost: 6, guild: 'azure',
    desc: '×1.5 Mult for words that are not among the 8000 commonest words in English.',
  },
  stenographer: {
    name: 'The Stenographer', emoji: '📟', rarity: 'uncommon', cost: 6, guild: 'azure',
    desc: 'Common acronyms and abbreviations count as words: LOL, BRB, WTF, etc.',
  },
  centurion: {
    name: 'The Centurion', emoji: '🏛️', rarity: 'uncommon', cost: 7, guild: ['azure', 'jade'],
    desc: 'Roman numerals count as words. (E.g., VII, XIV, MMXXVI.) Each sort used to spell one permanently gains +{CENTURION_STEP} Point.',
  },
  fountain: {
    name: 'The Fountain', emoji: '⛲', rarity: 'uncommon', cost: 7, guild: 'azure',
    desc: 'Azure tiles return to the bag after printing (not the discard pile).',
  },
  marbler: {
    name: 'The Marbler', emoji: '🌀', rarity: 'uncommon', cost: 7, guild: 'azure',
    desc: 'Words with 2 or more azure tiles get ×2 Mult.',
  },
  sculptor: {
    name: 'The Sculptor', emoji: '🗿', rarity: 'rare', cost: 9, guild: 'azure',
    desc: '×2 Mult for nouns.',
  },
  titivillus: {
    name: 'Titivillus', emoji: '😈', rarity: 'rare', cost: 9, guild: 'azure',
    desc: 'Words with an azure tile accept one vowel-based spelling mistake (swapped, changed, missing or extra.)',
  },
  chapel: {
    // Jade, not the azure he was drafted in: the seat pays for a case that has
    // GROWN, which is jade's whole business, and it puts him in the same livery
    // as The Gardener, whose ceiling he shares.
    name: 'The Father of the Chapel', emoji: '⛪', rarity: 'uncommon', cost: 7, guild: 'jade',
    desc: 'Every sort in your collection past {CHAPEL_BASE} takes a slice '
        + 'off every quota, approaching {RELIEF_CAP_PCT}. The Gardener draws on the same ceiling, '
        + 'and the discount goes when the seat does.',
  },
  corrector: {
    name: 'The Corrector', emoji: '✏️', rarity: 'rare', cost: 8, guild: 'azure',
    desc: 'Any roll of chance that would have gone your way and didn’t is taken a second time.',
  },
  neologist: {
    name: 'The Neologist', emoji: '📖', rarity: 'rare', cost: 10, guild: 'azure',
    desc: 'Add one six-letter word of your choosing to the dictionary, permanently. Then this patron leaves.',
  },
  poet: {
    name: 'The Poet', emoji: '🪶', rarity: 'rare', cost: 10, guild: 'azure',
    desc: '×2 Mult for adjectives and adverbs.',
  },
  athlete: {
    name: 'The Athlete', emoji: '🏃', rarity: 'rare', cost: 12, guild: 'azure',
    desc: '×2 Mult for verbs.',
  },
  binder: {
    name: 'The Binder', emoji: '🔗', rarity: 'rare', cost: 12, guild: 'azure',
    desc: 'Any two nouns stacked together count as a word. (E.g., DOOM and HAT make DOOMHAT.)',
  },
  blueprince: {
    name: 'The Azure Prince', emoji: '🔷', rarity: 'rare', cost: 5, guild: 'azure',
    desc: 'Rewards you if you do something for him, but will only hint at what this is.',
  },

  // ── No guild · the wildcards ────────────────────────────────────────────────
  apprentice: {
    name: 'The Apprentice', emoji: '🧹', rarity: 'common', cost: 3,
    desc: 'Each letter of a {APPRENTICE_LENGTH}-letter word gains +{APPRENTICE_STEP} Points.',
  },
  winnower: {
    name: 'The Winnower', emoji: '🌾', rarity: 'common', cost: 4,
    desc: 'When you spend a discard, arms your next word with +{WINNOWER_BONUS} Points.',
  },
  scholar: {
    name: 'The Grandiloquent', emoji: '📜', rarity: 'common', cost: 3,
    desc: '+10 points for words of 5+ letters.',
  },
  // The one seat the Market will not offer you until your run has met a ghost —
  // `locked` on the behaviour in js/patrons.js, `unlockNote` here because it is
  // copy. Prague-gothic and played straight: the cape, the coffin and the
  // candelabra need no reconciling with a print shop, because the print shop is
  // where he died.
  bookbinder: {
    name: 'The Bloodless Bohemian Bookbinder', emoji: '🧛', rarity: 'uncommon', cost: 7, guild: 'azure',
    desc: 'A V may stand for a W, and an O may repeat any number of times.',
    unlockNote: 'Calls only once a ghost has been seen in the run — a ghost calls a ghost.',
  },
  ditherer: {
    name: 'The Ditherer', emoji: '🤔', rarity: 'common', cost: 3, guild: 'azure',
    desc: 'Grants a free reroll at the end of every page.',
  },
  copyist: {
    name: 'The Copyist', emoji: '📑', rarity: 'common', cost: 4,
    desc: '×2 Mult for words that have already been printed in your manuscript.',
  },
  monogrammist: {
    name: 'The Monogrammist', emoji: '🪭', rarity: 'ubiquitous', cost: 4, stackable: true,
    desc: 'Arrives with three letters of its own; a tile showing one prints twice.',
  },
  // Rolled, not written: the name, the two conditions and what they pay are all
  // decided when the Market lays the card out. The tables it rolls from are
  // js/patron-generic.js, which is where to go to retune it — nothing about
  // this patron is settled here but its price and how often you meet one.
  generic: {
    name: 'The Generic', emoji: '🧍', rarity: 'ubiquitous', cost: GENERIC_PRICE, stackable: true,
    desc: 'An ordinary person who does ordinary things.',
  },
  twins: {
    name: 'The Twins', emoji: '👯', rarity: 'common', cost: 4,
    desc: 'Each double letter (LL, OO…) scores +{TWINS_POINTS} Points, and its second tile copies the first.',
  },
  silentknight: {
    name: 'The Silent Knight', emoji: '\u2694\ufe0f', rarity: 'rare', cost: 8, guild: 'azure',
    desc: 'Print a word with a silent letter to strike it in Blind emboss, for good, and gain a laurel.',
  },
  innkeeper: {
    name: 'The Innkeeper', emoji: '🍻', rarity: 'common', cost: 5,
    desc: '+5 Points per patron you hold, including The Innkeeper.',
  },
  gardener: {
    name: 'The Gardener', emoji: '🍃', rarity: 'rare', cost: 10, guild: 'jade',
    desc: 'Each jade sort printed permanently cuts the quota — less each time.',
  },
  spendthrift: {
    name: 'The Spendthrift', emoji: '💸', rarity: 'uncommon', cost: 6, guild: ['amber', 'jade'],
    desc: 'Every {SPENDTHRIFT_STEP} Coins spent, one sort in your collection permanently gains Points equal to the current chapter.',
  },
  beadle: {
    name: 'The Beadle', emoji: '🎖️', rarity: 'rare', cost: 9, guild: 'amber',
    desc: 'Any guild with {BEADLE_THRESHOLD} seats opens its stall, free once a visit: crimson the smelter, azure the punchcutter, jade the gilder. {BEADLE_THRESHOLD} amber also pays +{BEADLE_PAGE_COIN} Coin a page.',
  },
  quoin: {
    name: 'The Quoin', emoji: '🔩', rarity: 'rare', cost: 11,
    desc: '×{QUOIN_MULT} Mult when two tiles of one colour stand side by side in the word.',
  },
  purveyor: {
    // The card states the shape; the six exact numbers are in the tap-through
    // (the `popover` on this patron's def in js/patrons.js), where a list can be
    // read properly and a calling card cannot.
    name: 'The Purveyor', emoji: '🏪', rarity: 'rare', cost: 9,
    desc: 'Widens every choice: more tiles, patrons and stalls at the Market, more cards at the Colophon. Tap for the terms.',
  },
  glover: {
    name: 'The Glover', emoji: '🧤', rarity: 'uncommon', cost: 4,
    desc: 'Each colour worn by exactly two tiles in the word gives +{GLOVER_STEP} Mult.',
  },
  jeweller: {
    name: 'The Jeweller', emoji: '💎', rarity: 'uncommon', cost: 5,
    desc: 'Tiles worth 8+ Points score 50% more.',
  },
  mirror: {
    name: 'The Mirror', emoji: '🪞', rarity: 'uncommon', cost: 5,
    desc: '×4 Mult for words that also spell any valid word backwards (including itself).',
  },
  expectants: {
    name: 'The Expectant Parents', emoji: '🤰', rarity: 'uncommon', cost: 4,
    // "Baby names", and no list of kinds: ZEUS, TUSCANY and HEATHCLIFF are on
    // the register because a parent could name a child after them, so they
    // are baby names, and the player is trusted to think the same way. Not
    // "common" baby names any more, which would warn a player off exactly
    // those.
    desc: 'Baby names count as words. +{EXPECTANTS_BONUS} Points for baby names, '
        + 'and the baby is named after the last one printed — the child then looks for '
        + 'a seat of its own at the Market.',
  },
  baby: {
    // Dressed on the board rather than here: the whole card is a placeholder
    // until the parents print a name, and instName / instEmoji / instDesc make
    // the seat whichever child is waiting. `emoji` still has to be unique across
    // the roster — the load check reads this field, never instEmoji.
    //
    // Ubiquitous because a child that is not offered is not a child: it comes
    // and goes with one name, and a weight that showed it every third Market
    // would make naming one a lottery rather than a decision.
    name: 'The Baby', emoji: '👶', rarity: 'ubiquitous', cost: 0, guild: ['jade', 'amber'],
    unlockNote: 'Print a name while The Expectant Parents are seated.',
    desc: '+{BABY_POINTS} Point on every word. Dismissed for {BABY_COINS} Coin. Still growing.',
  },
  devil: {
    // Uncommon at 7 because it does NOTHING on the first word of a page and is
    // bounded by the bag besides — a hand of fifteen needs fifteen sorts left to
    // put in it. If it plays too strong the knob is DEVIL_STEP, not the price.
    //
    // The name is exact today and only today: RACK_SIZE (10) + WORDS_PER_PAGE (5)
    // × DEVIL_STEP (1) lands him on fifteen fingers on the last word of an
    // ordinary page. Nothing enforces that — unlike the desc, a name can't carry
    // a {KNOB}. Retune any of the three and Frank starts lying; re-check the sum
    // by hand before you do.
    name: 'Fifteen-fingered Frank', emoji: '🖐️', rarity: 'uncommon', cost: 7, guild: 'azure',
    desc: '+{DEVIL_STEP} hand size per word printed this page.',
  },
  counterfeiter: {
    name: 'The Counterfeiter', emoji: '💵', rarity: 'uncommon', cost: 7, guild: 'azure',
    desc: 'Once per page, you may ask the Counterfeiter to loan you a tile with a letter of your choice.',
  },
  haplographer: {
    name: 'The Haplographer', emoji: '🔂', rarity: 'uncommon', cost: 6,
    desc: 'Single letters can stand for doubled letters: BALOON for BALLOON.',
  },
  herald: {
    name: 'The Herald', emoji: '📯', rarity: 'uncommon', cost: 6,
    desc: '×2 Mult for words that start and end with the same letter.',
  },
  skald: {
    name: 'The Skald', emoji: '🎵', rarity: 'uncommon', cost: 6,
    desc: '×2 Mult for words starting with the same letter as the last word played.',
  },
  typesetter: {
    name: 'The Typesetter', emoji: '🔣', rarity: 'uncommon', cost: 6,
    desc: '+{TYPESETTER_STEP} Mult per non-standard tile (QU, RAT, medieval glyphs…).',
  },
  alderman: {
    name: 'The Alderman', emoji: '🎩', rarity: 'uncommon', cost: 7,
    desc: '+{ALDERMAN_STEP} Mult for each guild with a patron at your table.',
  },
  calligrapher: {
    // Cheap on purpose. +3 a painted tile is a modest thing that stops mattering
    // once the multipliers are running, so it wants to be an easy early yes and
    // an easy later sale rather than a seven-Coin commitment.
    name: 'The Calligrapher', emoji: '✒️', rarity: 'common', cost: 2,
    desc: '+3 Points for painted tiles.',
  },
  closer: {
    name: 'The Closer', emoji: '🌒', rarity: 'uncommon', cost: 7,
    desc: '×3 Mult on the final word of each page.',
  },
  harlequin: {
    name: 'The Harlequin', emoji: '🎭', rarity: 'uncommon', cost: 7,
    desc: '×2 Mult for words containing all four colours.',
  },
  novelist: {
    name: 'The Novelist', emoji: '🖋️', rarity: 'uncommon', cost: 7,
    desc: '×2 Mult for words of 7+ letters.',
  },
  sesquipedalian: {
    // "Counting the word being set" is the one clause that earns its place: the
    // seat reads the groove as well as the book, so the record word is paid
    // itself. Left out, a player would set a ten-letter word, see +1 Mult land
    // at once, and wonder what the card meant by "printed".
    name: 'The Sesquipedalian', emoji: '📏', rarity: 'common', cost: 6,
    desc: '+{SESQUIPEDALIAN_STEP} Mult per letter of the longest word printed this run.',
  },
  ragman: {
    name: 'The Ragman', emoji: '🧺', rarity: 'uncommon', cost: 7,
    desc: 'Discarding painted tiles has a 1-in-{1/RAGMAN_ODDS} chance of paying a prize. Crimson: gain the tongs. Amber: +{RAGMAN_COINS} Coin. Jade: +1 hand size for the page. Azure: +1 discard.',
  },
  stammerer: {
    name: 'The Stammerer', emoji: '🦜', rarity: 'uncommon', cost: 8,
    desc: '+0.5 Mult for every doubled letter ',
  },
  poppet: {
    name: 'The Poppet', emoji: '🧸', rarity: 'rare', cost: 7,
    desc: '×3 Mult for words The Poppet finds cute — and a {PACKAGE_CHANCE} chance of {PARCEL_CUTE} for the workbench.',
  },
  illuminator: {
    name: 'The Illuminator', emoji: '🎨', rarity: 'rare', cost: 8,
    desc: 'Before scoring: when a word holds exactly three colours, its first bare tile is painted the remaining colour.',
  },
  paramour: {
    name: 'The Paramour', emoji: '💘', rarity: 'rare', cost: 8,
    desc: '×3 Mult for words The Paramour finds romantic — and a {PACKAGE_CHANCE} chance of {PARCEL_ROMANTIC} for the workbench.',
  },
  sexton: {
    name: 'The Sexton', emoji: '⚰️', rarity: 'rare', cost: 8,
    desc: '×3 Mult for words The Sexton finds spooky — and a {PACKAGE_CHANCE} chance of {PARCEL_SPOOKY} for the workbench.',
  },
  seadog: {
    name: 'The Seadog', emoji: '⚓', rarity: 'rare', cost: 7, guild: 'azure',
    desc: '×3 Mult for words The Seadog finds nautical — and a {PACKAGE_CHANCE} chance of {PARCEL_NAUTICAL} for the workbench.',
  },
  // School from kindy to the dons' high table, the author's list
  // (wordlists/theme-education.txt, 6 November). Priced like the Seadog and the
  // Poppet, whose lists are the size of hers.
  schoolmarm: {
    name: 'The Schoolmarm', emoji: '🍎', rarity: 'rare', cost: 7,
    desc: '×3 Mult for words The Schoolmarm finds educational — and a {PACKAGE_CHANCE} chance of {PARCEL_EDUCATION} for the workbench.',
  },
  vulgarian: {
    name: 'The Vulgarian', emoji: '🍑', rarity: 'rare', cost: 8,
    desc: '×3 Mult for words The Vulgarian finds rude — and a {PACKAGE_CHANCE} chance of {PARCEL_RUDE} for the workbench.',
  },
  astronomer: {
    name: 'The Astronomer', emoji: '🔭', rarity: 'rare', cost: 9,
    desc: '+{ASTRONOMER_STEP} Mult for each word already printed this page.',
  },
  overseer: {
    name: 'The Overseer', emoji: '📋', rarity: 'rare', cost: 9,
    desc: 'Print one more word each page.',
  },
  cartographer: {
    name: 'The Cartographer', emoji: '🗺️', rarity: 'rare', cost: 12,
    desc: '×{CARTOGRAPHER_MULT} Mult when the word’s vowels (2+) run in alphabetical order, none repeated unless one tile spells the pair.',
  },
  // A set of encyclopaedias runs A to Z; a word that spans more of the shelf
  // pays more (ENCYCLOPAEDIST in js/constants.js). The card shows the scale
  // by its first two rungs rather than as a formula ("×Mult of 1 + 0.1 per
  // letter…" was hard to parse), and "after its first" carries the direction:
  // a word running backwards reads as the rung below one. Every figure is a
  // knob, computed from the rule, so retuning it retunes the card.
  encyclopaedist: {
    name: 'The Encyclopaedist', emoji: '🔤', rarity: 'rare', cost: 9,
    desc: '×{ENCYCLOPAEDIST_ONE} Mult when a word’s last letter is one after its first in the alphabet (A…B), ×{ENCYCLOPAEDIST_TWO} when two after (A…C), and so on, up to ×{ENCYCLOPAEDIST_CAP}. A…S: ×{ENCYCLOPAEDIST_AS}.',
  },
  skimmer: {
    name: 'The Skimmer', emoji: '👓', rarity: 'rare', cost: 12,
    desc: 'Words are accepted with their middle letters in any order, so long as the first and last letters are right.',
  },
};

// Fill a card's {KNOBS} the moment the module loads, so nothing downstream has
// to know templates exist. An unknown knob is a typo — fillKnobs says so loudly
// rather than shipping a card reading "{ESPALER_STEP}".
for (const [id, card] of Object.entries(PATRON_CARDS)) {
  card.desc = fillKnobs(card.desc, KNOBS, `patron-cards: ${id}`);
}
