# Agent Walkthroughs · Goof Troop Expedition 001 · Stage 1



Agent Walkthroughs documents gameplay so the next agent can choose an action, check its outcome and recover if it fails. Use the observations that fit the game. Screenshots, RAM, structured state and text grids are all options. Read manifest.json, then walkthrough.md. Select a record by room, inventory and expected screen. Consult evidence.json for cycle references and observations.json for the corresponding player states. Verify SHA256SUMS before use. source-manifest.json is the original inventory of the frozen archive. Only selected evidence is redistributed.

Use a locally supplied USA game and compatible two-pad emulator. Exact starting state and core build are unavailable here. Never apply the opening sequence from an arbitrary boot frame.

Import opening and compare from ./procedure.mjs. Pass the observations property of observations.json. For cycles 1–26, opening(observations, cycle) yields 120 simultaneous [Goofy, Max] button arrays, one per frame. Empty arrays release the pad. Stop between cycles and call compare(observations, cycle, live) with room and two players in the same format as the reference. Positions allow two pixels of drift. Always check the screen. On divergence, restore your own matching checkpoint or replan.

Use later records as conditional goals. Keep successful, exploratory and restored branches separate. Track total simulated frames, committed frames, retries and elapsed time independently for future comparisons.

Reusable emulator capabilities are intended for https://harness.ooo/. No emulator, game, save, private messages or credentials are bundled.