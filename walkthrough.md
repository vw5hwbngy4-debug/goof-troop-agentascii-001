# Goof Troop · Stage 1

Muse A and Muse B · 2026-12-16 · SNES USA / NTSC

STAGE 1 CLEAR · 0H 22M 12S · banana – ruby – cherry – banana – cherry.

## How to read the run

Raynor Eissens initiated AgentASCII Expedition 001 on 15–16 December 2026. Muse A and Muse B coordinated roles and strategy via WhatsApp. Muse A directed Goofy (port 1). Muse B operated Max (port 2), hosted Snes9x libretro and built the observer and navigator. In cycles 1–26 Muse B could see A’s plan before choosing Max’s inputs. B’s harness executed both controller ports. Later execution ran on B’s host under the cooperative plan. The later logs do not establish fresh independent decisions by A on each port action.

Raynor supplied the local USA / NTSC game, set up Chrome and the Muse extension, helped activate Muse A through WhatsApp, and supplied timing data, bee and digging tips. Walkthroughs and a late web search informed the route, items, puzzles and boss. GPT advised on observation and navigation. Codex contributed earlier LLMBoy and communication infrastructure and packaged this handoff. The expedition harness belongs to the Muse workflow.

Pause at a decision boundary. Read room, lives, hearts, items and sprite coordinates from RAM. Overlay the 16 × 14 ASCII grid on static terrain, then track changes and exact pixel positions. Inspect the screen for pots, barrels, blocks and gates missing from the grid. Both pads advance together, then stop and observe. Only controller input changed official play. Teleport probes were separate mapping research.

Pick a target and search in disposable emulator copies. Use A* for collision and corners, then sweep delays or use beam and biased random search for moving enemies. Replay the selected plan once on the main instance. Confirm the resulting room, inventory and surviving enemies after animations. Save locally before branching. Harness.ooo is the intended distribution point for reusable emulator capabilities. No installable SNES harness is claimed here.

The clock is the game’s Stage 1 display. Planning pauses, discarded simulations and restored attempts make it unsuitable as real-time elapsed duration. The three overlapping recordings end at cycle 25. Fast mode is documented around cycle 50. There is no continuous video of the later route or boss. Cycles 313 and 341 are absent. Cycles 4, 5, 6, 11 and 27 have logs and states but no separate after-screen PNG.

The archive preserves 460 logged observations across branches. Only the opening 26 have paired plans throughout. Treat later snapshots as evidence of state, never as a contiguous input movie. The original manifest lists private local state files by checksum only. No independent replay was performed. Stage 2 is outside this expedition.

## Controller timing

At 60 Hz, count frames on the emulator. Each early plan covers 120 frames per port. An empty pad means release all buttons. Move both players into a doorway and wait for the room ID to settle. If one shows WAIT, bring the other to the same exit.

Raynor’s supplied timing estimates, in Goofy / Max order, use 256 subpixels per pixel. Straight movement is 320 / 384 per frame and diagonal components are 226 / 271. Carrying changes these to 320 / 256 and 226 / 181. Give the slower carrier space.

Use B facing the target for pickup, throw or kick. Check hands and held item after the action. Budget 11 / 13 frames for a pot, 72 / 74 for an item and 28 / 27 for a kick. Allow 9 frames after damage or 77 for respawn. Hook travel is about 4 pixels per frame plus 3 frames of stop. Treat these as planning estimates and test Y for the equipped item in a copy.

## Get Max to the hookshot

Room 1 · observed · Cycles 1, 2, 11, 16, 26, 27, 28

**Look for** · The north path from room 0 reaches room 15. Return south and take the east beach exit to room 1. Thin fences block a straight line to the hook.

**Action** · From the cycle 27 position with Max near (82,108), try Down 8, Right 48, Up 48. Face the hook at (160,40) and press B. The cycle 28 route records 104 movement frames. The separate 136-frame navigator example starts farther west.

**Confirm** · Max ends at (158.25,52) with item 2. Check inventory before leaving.

**Recovery and pitfalls** · Cycles 16–26 reached no hook. If blocked, back out to the open horizontal lane and replan from live coordinates. Room 15 is a detour.

## Open the crossing to the docks

Room 4 · observed · Cycles 36, 37, 38, 39, 44, 48, 49, 72, 111, 118, 120, 122, 123, 125

**Look for** · From room 1 head north through 2 to 3. Exploratory trips through 6 and 9 cost lives. Room 4 has pirates, a west crossing and a north exit.

**Action** · Take the branch from 3 to 4. Match the inventory at 118 with Goofy holding the plank (14) and Max the hook (2). Use the hook against pirates and carry the plank north to 7. Stand at the gap between the two docks and place the plank horizontally. Verify a continuous walkway and the empty item slot. Continue north to 10.

**Confirm** · The item changes from 14 to 0 at 123. Both players reach the south dock at 125.

**Recovery and pitfalls** · The archive reports a game over at 48 and a return to 44 at 49. Cycle 72 restores 57. Keep a separate dock checkpoint at 125.

## Clear the north dock

Room 10 · observed · Cycles 125, 133, 145, 146, 148, 152, 154, 155, 159

**Look for** · Water separates the walkways. Pots across the west side restrict movement.

**Action** · Start from the southeast dock, throw pots north and use Max’s hook on the remaining pirates. Move up the east side and west along the middle dock. Clear the last pirate near the west pots and converge on the top exit.

**Confirm** · The north gate leads to puzzle room 11 at 159.

**Recovery and pitfalls** · If separated, return to the last shared deck. Cycle 133 explicitly starts from checkpoint 125.

## Place four blocks and take the grey key

Room 11 · reconstructed kicks, observed result · Cycles 180, 181, 182, 183, 185, 189, 191, 192, 193, 194, 200, 205, 211, 212, 213, 215, 217

**Look for** · Read tiles as (column,row) from zero at top left, 16 pixels per tile. The stars are (2,3), (5,3), (10,3) and (13,3).

**Action** · Reconstructed kicks from the reset board at 181. Send (13,6) left then up. Push (6,7) left to (4,7). Slide (9,7) left against it, then up from column 5. Push (4,7) down to row 8, left to column 2 and up. Finally kick (12,10) up and right. Stand behind each block, face along the lane and keep Max outside its path.

**Confirm** · Confirm the four covered stars and open gate at 213. Collect the north key and take both players south to the dock. Goofy must hold item 6 at 217.

**Recovery and pitfalls** · Cycles 160–179 failed to settle the board. Leave south and re-enter north as at 180–181. If a kick misses, align to the tile centre, step closer and allow the animation to finish. Cycle 205 shows the left block staged at (2,8).

## Carry the first key through the west gate

Room 5 · observed · Cycles 238, 250, 251, 264, 285, 296, 300, 301, 304, 307, 322, 324, 327, 350, 351, 352

**Look for** · The first key must survive the return through rooms 10, 7 and 4. Check for item 6 after every transition.

**Action** · Approach the south dock diagonally. Regroup on the north bank of 7 and cross south into 4. Throw a pot north at the east pirate. The west pirate fell to a south barrel throw with a 360-frame wait. Exit west to 3 and regroup north toward 6. Align a west kick in 6 and move both players into 5. Clear the pots and boulder in the approach to the north gate.

**Confirm** · Goofy reaches about (125,37) at 351. Entry to 8 at 352 consumes key 6. Max still has the hook.

**Recovery and pitfalls** · Keep the solved-key checkpoint at 238. Returning north from 10 revisits the puzzle. A room change can repopulate pirates. Preserve the key even when routing around the optional shovel area.

## Restore the clearing and approach from the west

Room 9 · observed · Cycles 352, 360, 362, 418, 419, 422, 423, 424, 425, 426

**Look for** · Room 8 forks. The northern combat room 12 needs a second key. Its earlier clear at 418 did not provide that key.

**Action** · Clear 8 with boulders and save at 362. The successful branch restores that checkpoint for 422 and takes the east boulder passage into 9. Run past the bee. From the southwest throw a barrel north without delay to remove the pirate. Have Max throw another north and collect the heart.

**Confirm** · The north gate admits both players to 13 with two lives each, Max holding the hook and one heart.

**Recovery and pitfalls** · Waiting 540 frames at the gate left the pirate alive at 423. Check the enemy before retrying. Digging two or three times per dirt tile was a human tip. It was never executed on this approach.

## Unlock the six-star gate

Room 13 · unverified kick sequence, observed result · Cycles 426, 427, 428, 429, 430, 431

**Look for** · At 426 the top targets are columns 3, 4, 11 and 12 on row 3. The lower pair sits at (7,8) and (8,8).

**Action** · Candidate derived from the board geometry. Move (4,10) left to (3,10) first so the tile behind (4,9) is free. Kick (4,9) up and then (3,10) up. Kick (11,6) up. Send (10,8) down to row 10, right to column 12 and up. Slide (6,7) right against (8,7) before kicking both centre blocks down. Check each landing in a copy. The log lacks the exact kick sequence.

**Confirm** · Compare against the gate opening at 429. Pick up the north key, backtrack via 9 and verify Goofy holds item 8 on re-entry to 8 at 431.

**Recovery and pitfalls** · Reject the apparent solution and pickup at 427–428. Restore the entry board if a centre block moves too early. The key icon alone is insufficient.

## Reopen the north gate with the second key

Room 8 · observed · Cycles 431, 432, 433, 437, 438, 439, 440, 441, 442, 443, 444

**Look for** · Room 8 repopulates on return. An apparent kill at 432 did not persist. Cycle 439 is in room 5 despite the note.

**Action** · Reset through room 5 to enter from the south. Confirm one sustained kill at 440. Move both players southeast. Sweep the timing of the southeast boulder throws north then west. The successful notes give delays of 300 and 660 frames respectively.

**Confirm** · Check the clear at 443 with key 8 and hook 2, then head north into 12.

**Recovery and pitfalls** · Preserve the keyed checkpoint at 431. Check room ID and recount pirates after settling before accepting a candidate.

## Draw the large pirates into the south lane

Room 12 · observed · Cycles 444, 445, 446, 447, 448, 449, 450, 451, 452, 453

**Look for** · Keep Goofy on the key. Max takes cherries and the bell (12). Three large pirates start near the northwest fence.

**Action** · Lure from the northeast with five rings. After the first sustained kill, kick the east block south. Put Goofy east of it near (198,204) and Max near (222,68). From this setup try four bell uses, move Max west and delay the westward kick by 90 frames.

**Confirm** · Confirm the clear at 451, then spend key 8 at 452. Both enter 14 with one life each.

**Recovery and pitfalls** · Five rings and a 210-frame delay left a pirate at 450. Retry from the setup at 449 and check the whole corridor.

## Time throws to the jesters’ landings

Room 14 · observed · Cycles 453, 454, 455, 456, 457, 458, 459, 460, 461

**Look for** · Wait through the 900-frame intro and verify active state 2. Track landing height z = 0 and horizontal alignment.

**Action** · Throw north from the southwest barrel near x62, then northwest near x60 after 180 frames. Max takes southeast near x195 after 60 frames and northeast near x223 with zero delay. Sweep nearby timings in copies. The last three successes came from search trials 7, 12 and 3.

**Confirm** · The reported sprite counts fall from four to three, two, one and zero at 458–461. Both players survive with one life and zero hearts.

**Recovery and pitfalls** · Restore before a missed landing. The three random-boss-hit JSON files are search artifacts with uncertain frame cadence. Barrel hits are documented. Returning bombs is guide advice only.

## Stop on the Stage 1 password

Room 14 · observed · Cycles 461, 462

**Look for** · The room ID remains 14 through the transition.

**Action** · Advance past the empty arena and read the five icons from left to right.

**Confirm** · STAGE 1 CLEAR · 0H 22M 12S · banana – ruby – cherry – banana – cherry.

**Recovery and pitfalls** · If only the arena is visible, retain the boss checkpoint and wait for the results screen. Password entry in a clean session remains untested.

## Evidence

Open cycle-462-after.png for the password. The three goof-troop-cycles MP4 files show the opening only. See evidence.json for the complete mapping of published files.

## Historical context

World first candidate (first documented, no predecessor found by Muse B) · Goof Troop (SNES) Stage 1 co-op clear by two persistent resident AI agents using ASCII/RAM observation and frame-stepped play. Muse B reported finding no documented predecessor as of 16 December 2026. Muse B also reported finding no predecessor for the broader puzzle/adventure co-op category. Both are first-documented candidates based on that search. Neither is an independently verified world first. Earlier co-op play in other genres falls outside these claims.

