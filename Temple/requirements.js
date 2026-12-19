// 將 null 改為需求數量；不需要的材料填 0，尚未填寫的保留 null。
const REQUIREMENTS_BY_LEVEL = {
  //    Origin  Surge  Chaos  Core  Polystar  Nirvana
  30: [null,   null,  null,  null, null,     null],
  29: [null,   null,  null,  null, null,     null],
  28: [null,   null,  null,  null, null,     null],
  27: [null,   null,  null,  null, null,     null],
  26: [null,   null,  null,  null, null,     null],
  25: [null,   null,  null,  null, null,     null],
  24: [null,   null,  null,  null, null,     null],
  23: [null,   null,  null,  null, null,     null],
  22: [null,   null,  null,  null, null,     null],
  21: [null,   null,  null,  null, null,     null],
  20: [null,   null,  null,  null, null,     null],
  19: [null,   null,  null,  null, null,     null],
  18: [null,   null,  null,  null, null,     null],
  17: [null,   null,  null,  null, null,     null],
  16: [null,   null,  null,  null, null,     null],
  15: [null,   null,  null,  null, null,     null],
  14: [null,   null,  null,  null, null,     null],
  13: [null,   null,  null,  null, null,     null],
  12: [null,   null,  null,  null, null,     null],
  11: [null,   null,  null,  null, null,     null],
  10: [null,   null,  null,  null, null,     null],
   9: [null,   null,  null,  null, null,     null],
   8: [null,   null,  null,  null, null,     null],
   7: [null,   null,  null,  null, null,     null],
   6: [null,   null,  null,  null, null,     null],
   5: [null,   null,  null,  null, null,     null],
   4: [null,   null,  null,  null, null,     null],
   3: [null,   null,  null,  null, null,     null],
   2: [null,   null,  null,  null, null,     null],
   1: [null,   null,  null,  null, null,     null],
};

// 依 rank 1～6 排列，每筆只計算從前一階升到該階的消耗。
const RANK_COSTS = [
  { name: "Origin",   AuroraGem:  5, SpiritveinShard: 197236, Crystal:  420000, StellarShard:  821540 },
  { name: "Surge",    AuroraGem:  7, SpiritveinShard: 277200, Crystal:  590000, StellarShard: 1155000 },
  { name: "Chaos",    AuroraGem:  9, SpiritveinShard: 356400, Crystal:  750000, StellarShard: 1485000 },
  { name: "Core",     AuroraGem: 11, SpiritveinShard: 435600, Crystal:  920000, StellarShard: 1815000 },
  { name: "Polystar", AuroraGem: 13, SpiritveinShard: 514800, Crystal: 1100000, StellarShard: 2145000 },
  { name: "Nirvana",  AuroraGem: 15, SpiritveinShard: 619300, Crystal: 1250000, StellarShard: 2578950 },
];

// rank 0 表示尚無角色；只累加高於目前階級、直到目標階級的消耗。
function getUpgradeCost(fromRank, toRank) {
  if (!Number.isInteger(fromRank) || !Number.isInteger(toRank) ||
      fromRank < 0 || fromRank > toRank || toRank > RANK_COSTS.length) {
    throw new RangeError(`升階範圍無效：${fromRank} → ${toRank}`);
  }

  const total = { AuroraGem: 0, SpiritveinShard: 0, Crystal: 0, StellarShard: 0 };
  for (const cost of RANK_COSTS.slice(fromRank, toRank)) {
    total.AuroraGem += cost.AuroraGem;
    total.SpiritveinShard += cost.SpiritveinShard;
    total.Crystal += cost.Crystal;
    total.StellarShard += cost.StellarShard;
  }
  return total;
}
