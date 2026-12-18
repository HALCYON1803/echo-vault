# ECHO VAULT

![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)
![rank](https://make.fun/badge/best-card-game-20261218-0000/HALCYON1803/echo-vault/rank.svg)
![reward](https://make.fun/badge/best-card-game-20261218-0000/HALCYON1803/echo-vault/reward.svg)

**Every card you play stays on the table as an Echo — and either duelist can
Remember it or Forget it.** Win by Life (20→0) or Clarity (10→0): break the
keeper's body, or make them carry so much of their own past they forget
themselves.

- 48 pictured cards (Blade 15 / Mind 17 / Veil 16), 3 decks × 3 keepers,
  6 rotating Shelf Laws, cadence + resonance, Memory Debt and Overload.
- The keeper's next play is face-up, with its intent: which of your Echoes
  she will Forget, and what Remembering hers will cost you in Debt.
- Static HTML, no network, no dependencies. Open `game/index.html`;
  `?stage=duel|fork|codex|endwin|endloss` stages the screenshots.
- The sidebar leads with three big numbers (round, Focus, Debt), then
  one decision, the Shelf Law in a sentence, the keeper's intent in a
  verb and a name, and the latest ledger lines — readable at thumbnail
  size, with every number traced to the board.
- Card art keeps a uniform share of every card (about 55–56% of its
  height in hand, Echo layer and codex alike) and fills its whole
  band: a blurred enlarged copy of the same motif paints the scene
  edge to edge behind the sharp, uncropped artwork, so no card is
  an icon floating on void. Tags sit on the card rim rather than
  across the artwork, and the codex pictures all 48 cards at one
  size so the catalogue can be counted, not trusted — its foot
  band states the depth in big numbers (3 decks × 30, 3 keepers,
  6 Shelf Laws, 5 traits) with every name beneath, whole inside
  the frame. No codex line is ever truncated: every Echo line
  is measured by its true text width against its box (tightest
  headroom 8px) and the ellipsis mechanism is removed, so the
  catalogue proof cannot render "…" on any font metrics.
  Every art band carries a warm key-light wash and inner
  vignette over saturated colour, and codex rims glow in
  suit colour (Blade rose, Mind violet, Veil teal) so the
  15/17/16 split is countable by colour at thumbnail size.
- The forecast strip prices the fork in one unit both ways:
  Remember her best Echo and your Debt climbs, or let it stand and
  she takes the memory move the intent panel names. The board, the
  forecast and the ledger all read from the same live state, so a
  number quoted in one place is the number everywhere.

Built for the [make.fun bounty](https://make.fun/bounty/best-card-game-20261218-0000).
