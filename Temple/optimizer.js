const CHARACTER_COSTS = RANK_COSTS.map((_, index) => getUpgradeCost(0, index + 1));
const MATERIALS = Object.keys(CHARACTER_COSTS[0]);

function applyCost(resources, rank, count) {
  for (const material of MATERIALS) {
    resources[material] += CHARACTER_COSTS[rank][material] * count;
  }
}

function rankShortfalls(required, owned) {
  const missing = [];
  let surplus = 0;
  for (let i = required.length - 1; i >= 0; i--) {
    if (required[i] === null || surplus === null) {
      missing[i] = required[i] === 0 ? 0 : null;
      surplus = null;
      continue;
    }
    const difference = owned[i] + surplus - required[i];
    missing[i] = Math.max(0, -difference);
    surplus = Math.max(0, difference);
  }
  return missing;
}

function findMinimumResets(required, owned, resources) {
  const resets = required.map(() => 0);
  let best;
  let bestCount = Infinity;

  function search(rank, carry, balance, count) {
    const difference = owned[rank] + carry - required[rank];
    const surplus = Math.max(0, difference);
    const maxResets = Math.min(owned[rank], surplus);
    // 先記下必須製作的成本。重置到本階不足只會多一次原階重做。
    if (difference < 0) applyCost(balance, rank, difference);

    // 低階退款不會高於本階，故即使全用本階退款也至少要重置這麼多次。
    const needed = Math.max(0, ...MATERIALS.map(material =>
      Math.ceil(-balance[material] / CHARACTER_COSTS[rank][material])
    ));
    if (count + needed >= bestCount) return;

    const lowerDemand = required.slice(0, rank).reduce((sum, value) => sum + value, 0);
    const unused = Math.min(maxResets, Math.max(0, surplus - lowerDemand));
    if (surplus >= lowerDemand && needed <= unused) {
      bestCount = count + needed;
      best = resets.slice();
      best[rank] = needed;
      return;
    }
    if (rank === 0) return;

    // 連所有低階缺口都用不到的角色，優先重置一定不比重置低階角色差。
    for (let n = unused; n <= maxResets && count + n < bestCount; n++) {
      resets[rank] = n;
      const next = { ...balance };
      applyCost(next, rank, n);
      search(rank - 1, surplus - n, next, count + n);
    }
    resets[rank] = 0;
  }

  search(required.length - 1, 0, { ...resources }, 0);
  return best;
}

function optimizeTemple(required, owned, resources) {
  const balance = { ...resources };
  for (let i = 0; i < required.length; i++) {
    applyCost(balance, i, owned[i] - required[i]);
  }
  if (MATERIALS.some(material => balance[material] < 0)) {
    const shortages = {};
    for (const material of MATERIALS) shortages[material] = Math.max(0, -balance[material]);
    return { shortages };
  }

  const resets = findMinimumResets(required, owned, resources);
  const available = { ...resources };
  const remaining = owned.slice();
  const finalCounts = owned.slice();
  const steps = [];
  let nextId = 1;
  const freeIds = [];
  let missing = rankShortfalls(required, remaining);
  const pending = missing.slice();

  function create(rank, id) {
    applyCost(available, rank, -1);
    finalCounts[rank]++;
    steps.push({ action: "create", rank, id });
  }

  function useAvailableResources() {
    for (let i = 0; i < pending.length; i++) {
      while (pending[i] > 0) {
        if (MATERIALS.some(material => available[material] < CHARACTER_COSTS[i][material])) return;
        create(i, freeIds.shift() ?? nextId++);
        pending[i]--;
      }
    }
  }

  useAvailableResources();
  for (let i = resets.length - 1; i >= 0; i--) {
    for (let n = 0; n < resets[i]; n++) {
      const id = nextId++;
      steps.push({ action: "reset", rank: i, id });
      applyCost(available, i, 1);
      remaining[i]--;
      finalCounts[i]--;

      // 若此角色原本抵用低階需求，先用同一編號補回那一階，再動用餘款。
      const after = rankShortfalls(required, remaining);
      const replacement = after.findIndex((amount, index) => amount > missing[index]);
      if (replacement >= 0) create(replacement, id);
      else freeIds.push(id);
      missing = after;
      useAvailableResources();
    }
  }
  return { steps, finalCounts, resetCount: resets.reduce((sum, n) => sum + n, 0) };
}
