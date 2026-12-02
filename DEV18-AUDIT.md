# Dev.18 — acquisition eligibility completion (conditional coverage)

Baseline: dev.17, Beta commit 4f226e3a2636832da8379c69b6d71c9e187b8b19. Scope: acquisition eligibility and browser test correction, no optimization redesign.

## Changes
- Eleven formerly catalog-only legendary/mythical routes now have documented objectives and conservative mission floors. Xerneas/Yveltal: MM40/41; Zygarde: MM42; Diancie/Mewtwo: EX1/EX2 and corresponding Mystery Gifts. Heatran, Darkrai, Groudon, Kyogre, Rayquaza and Zeraora: HM09, HM11, HM13, HM14, HM12 and EX3 respectively, DLC started required. These floors are necessary, not sufficient; the player must explicitly confirm the listed route is unlocked and unclaimed. Ownership blocks a redundant one-time offer. No automatic claim inference from missing Pokémon.
- Special-scan unique encounters require completed SM188 and confirmation; Latias/Latios additionally require SM189. Repeatable five-star routes require completed SM188, not manual claim confirmation. A scan is randomized and costs 25,000 survey points; no guaranteed roll.
- DLC ordinary tiers: start gives tier 1, active SM188 gives a conservative post-Rayquaza tier 4 floor, completed SM188 gives tier 5; optional player-confirmed tiers 2–4. Manual confirmations are session-only and clear on new snapshot, checkpoint change or disconnect. No unsupported save flags fabricated.
- CI: dev.17 run 46838361895 passed engine and synthetic binary tests but both browser projects timed out at a hidden mission selector. Dev.18 opens the checkpoint details again before the second selection, and checks caching the new module. No skipped or forced selector actions.

## Coverage
545 curated records, 482 reviewed (+11), 2,369 reference slots, 242 evolution paths. Structural reviewed route/evolution coverage: 232/232 base, 364/364 combined. Eighteen species rely on manual confirmation. Structural reachability does not establish earliest eligibility, every form, resource availability, or automatic claim recognition.

## References
- https://bulbapedia.bulbagarden.net/wiki/List_of_in-game_event_Pok%C3%A9mon_in_Pok%C3%A9mon_Legends:_Z-A
- https://bulbapedia.bulbagarden.net/wiki/List_of_main_missions_in_Pok%C3%A9mon_Legends:_Z-A
- https://bulbapedia.bulbagarden.net/wiki/List_of_side_missions_in_Pok%C3%A9mon_Legends:_Z-A
- https://www.serebii.net/legendsz-a/legendary.shtml

## Remaining limitations
Automatic DLC intermediate tier and one-time claim decoding, exact portal pool/probability and earliest city traversal gates remain incomplete. EX event redemption is player-confirmed. No actual late-DLC save validation. The locked finale team, nature/move logic and progression-aware training policy are unchanged. See ACQUISITION-GAPS.json, ACQUISITION-COVERAGE.tsv and ACQUISITION-ROUTES.tsv.
