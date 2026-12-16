// Pure adapter. No file, network, emulator or memory access.
export function* opening(observations, cycle) {
  if (!Number.isInteger(cycle) || cycle < 1 || cycle > 26) throw Error('No paired plan');
  const pads = observations[cycle].plans.map(plan =>
    plan.flatMap(([frames, buttons]) => Array.from({length: frames}, () => buttons.map(b => b.toUpperCase()))));
  if (pads.length !== 2 || pads.some(p => p.length !== 120)) throw Error('Incomplete plan');
  for (let frame = 0; frame < 120; frame++) yield [pads[0][frame], pads[1][frame]];
}

// Evidence of matching state only. The caller must confirm the visual cue separately.
export function compare(observations, cycle, live) {
  const ref = observations[cycle];
  if (!ref || !live?.players || live.players.length !== 2) return 'unknown';
  if (ref.room !== live.room) return 'room mismatch';
  for (const [i, player] of ref.players.entries()) {
    for (const key of ['lives','hearts','held_item','hands_up','x','y']) {
      const value = live.players[i]?.[key];
      if (!Number.isFinite(value)) return 'unknown';
      if (Math.abs(value-player[key]) > (['x','y'].includes(key) ? 2 : 0)) return 'replan';
    }
  }
  return 'check screen';
}
