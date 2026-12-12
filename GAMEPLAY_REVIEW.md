# Solarnaughts combat review

Keep the drop-pod entry, two-lane pushes, Relic economy, branching builds and tower-to-core win condition. The strongest moments happen when a player can read an opening, commit to a move and see how it changed a fight.

## What changed

- Both skills accept a press up to 140 ms early. Watch the thin cooldown bar and the white icon near readiness. The simulation uses your current aim when the cast fires.
- Release Jump and tap Down, S or controller B in the air to dive. On a platform the same input still drops through glass. Fast descents leave streaks and harder landings throw a wider dust ring.
- Each champion has a personal emblem. Chains, wings, rifts, orbits and thorns distinguish spell families. The first skill now thrusts on release. The second lifts and settles instead of snapping out of its pose.
- When hitting enemy champions, gold numbers show health lost, cyan diamonds show absorption, and BREAK marks a depleted shield. Rapid hits combine briefly. These numbers already account for armor and overkill.

## Highest-value next work

1. **Refine the hand poses.** All nineteen champions now have a separate moving layer for a limb or machine part. Follow the [roster review](ROSTER.md) with painted elbow and wrist poses for close-up attacks.
2. **Make hostile spells readable in a crowd.** The new fields use a fixed perimeter and a growing timer ring. Extend that convention to older area effects. Test Caldris against a moving player on glass. Keep decorative particles behind the warning. Preserve instant-cast timing.
3. **Teach the first match through play.** Give new players one short prompt at a time for spending Relics, following a wave, and exposing the core. Clear each prompt when the corresponding action happens. Keep repeat matches quiet.
4. **Test decisions under pressure.** Play a full six-hero fight with keyboard and controller, then two clients with latency. Check that fast fall cannot skip a landing unintentionally, that buffered casts use the expected aim and that shield breaks remain legible over allies. Check frame times with all six players casting before adding more effects.
5. **Measure progression.** Track first upgrade time, time between tower losses and the frequency of comebacks after first tower. Change wave scaling only if playtests show long stalls or unavoidable snowballs.

The automated tests cover simulation behavior. The cast art was checked on a headless canvas. Live match pacing, sound mix, touch controls and multiplayer latency still need playtesting.

## Fair play and cosmetics

Keep the full champion roster, talent choices and gameplay information available to everyone. Earn Relics inside the match. Every player starts a new match under the same rules. Purchases must never grant resources, faster progression, stronger abilities, extra vision, shorter cooldowns or earlier access to a stronger champion.

All nineteen default themes are free. If a shop is added, start with portrait frames, alternate costumes, victory poses and banners. Keep cosmetic ownership outside the combat simulation and use the same rules for a future Roblox version.

For alternate spell effects, keep the original warning, timing, footprint, team colours, brightness envelope and audio cues. Preserve silhouettes and visibility during cloaking. Check both teams at low graphics settings and allow players to show default combat effects. Reject a cosmetic if it makes a cast harder to spot or easier to aim.

## Attack and support pass

- Left click or RT uses the primary. Right click or LT fires the secondary once per press. Q or LB and E or RB cast the two skills. Shift still works for the second skill.
- The attack row modifies both attacks. Its three choices add secondary damage, reduce the secondary cooldown or extend range. Overclock opens the row again after the fourth distinct row is forged.
- Neris’s Black Pearl heals teammates within 240 pixels of her for each champion damaged (14 HP) and each smaller unit hit (5 HP). Blood Pearl raises those amounts to 20 and 7. Drowned Choir heals 48 plus 18 per champion caught. Undercurrent heals teammates directly along the shot.
- Korak’s bolts heal for 21 and the totem heals for 22 per pulse. Seraph’s group heal restores 66. Both can heal with their secondary attacks before forging any talents.
- Test wave healing in crowded lanes and the timing of secondary attacks between primary shots with human players. Check that combat cues remain clear over the [new music](music/README.md).
