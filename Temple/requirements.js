// 將 null 改為需求數量；不需要的材料填 0，尚未填寫的保留 null。
const REQUIREMENTS_BY_LEVEL = {
  //    Origin  Surge  Chaos  Core  Polystar  Nirvana
  30: [ 0,   0,   0, 22, 22, 16],
  29: [ 0,   0,   0, 22, 20, 16],
  28: [ 0,   0,   0, 20, 20, 14],
  27: [ 0,   0,   0, 20, 18, 14],
  26: [ 0,   0,   0, 18, 18, 12],
  25: [ 0,   0,   0, 18, 16, 12],
  24: [ 0,   0,   0, 16, 16, 10],
  23: [ 0,   0,   0, 16, 14,  8],
  22: [ 0,   0,   0, 16, 12,  8],
  21: [ 0,   0,   0, 14, 10,  6],
  20: [ 0,   0,   0, 12,  8,  6],
  19: [ 0,   0,   0, 12,  8,  5],
  18: [ 0,   0,   0, 10,  6,  5],
  17: [ 0,   0,   0,  8,  6,  4],
  16: [ 0,   0,   0,  6,  4,  4],
  15: [ 0,   0,   0,  5,  4,  3],
  14: [ 0,   0,   0,  4,  3,  3],
  13: [ 0,   0,   1,  3,  3,  2],
  12: [ 0,   0,   1,  3,  3,  1],
  11: [ 0,   0,   2,  2,  2,  1],
  10: [ 0,   0,   3,  2,  2,  0],
   9: [ 0,   0,   2,  3,  1,  0],
   8: [ 0,   0,   2,  2,  1,  0],
   7: [ 1,   1,   2,  2,  0,  0],
   6: [ 0,   2,   2,  1,  0,  0],
   5: [ 2,   1,   1,  1,  0,  0],
   4: [ 0,   1,   2,  0,  0,  0],
   3: [ 2,   2,   0,  0,  0,  0],
   2: [ 3,   0,   0,  0,  0,  0],
   1: [ 1,   0,   0,  0,  0,  0],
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
