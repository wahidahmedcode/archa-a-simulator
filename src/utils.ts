import { Sliders, MetricOutput } from "./types";

export function computeMetrics(sliders: Sliders): MetricOutput {
  const w1 = sliders.val1 / 100;
  const w2 = sliders.val2 / 100;
  const w3 = sliders.val3 / 100;

  // 1. Projected Annual Yield
  // Prism: 12%, Digital Twin: 7.5%, Monolith: 6.2%
  const totalYield = w1 * 12 + w2 * 7.5 + w3 * 6.2;
  // base standard asset yield is 8.4%
  const yieldDelta = totalYield - 8.4;

  // 2. Risk Volatility
  // base risk values: Prism = 75, Digital Twin = 25, Monolith = 55
  const riskValueRaw = w1 * 75 + w2 * 25 + w3 * 55;
  const riskValue = Math.min(100, Math.max(0, Math.round(riskValueRaw)));
  
  let riskLabel: "Low" | "Moderate" | "High" = "Moderate";
  if (riskValue < 35) {
    riskLabel = "Low";
  } else if (riskValue > 65) {
    riskLabel = "High";
  }

  // 3. Liquidity Score
  // Base liquidity score: Prism = 50, Digital Twin = 90, Monolith = 138 (Weighted matches 84 for 45/30/25)
  const liquidityScoreRaw = w1 * 50 + w2 * 90 + w3 * 138;
  const liquidityScore = Math.min(100, Math.max(0, Math.round(liquidityScoreRaw)));

  // 4. Net Operating Income
  // Prism: 15M, Digital Twin: 11M, Monolith: 9.72M (matches 12.48M for 45/30/25)
  const netIncome = w1 * 15000000 + w2 * 11000000 + w3 * 9720000;
  // Base portfolio NOI is 11,640,000
  const incomeDelta = netIncome - 11640000;

  // 5. Tax Liability
  // Prism baseline: 1.6M, Digital Twin: 400k, Monolith: 1.12M (matches 1.12M for 45/30/25)
  const taxLiability = w1 * 1600000 + w2 * 400000 + w3 * 1120000;
  // Baseline standard tax liability is 1,240,000
  const taxDelta = taxLiability - 1240000;

  // 6. Leverage Ratio
  // Prism Leverage: 55%, Digital Twin: 35%, Monolith: 29% (matches 42.5% for 45/30/25)
  const leverageRatio = w1 * 55 + w2 * 35 + w3 * 29;
  let leverageLabel: "CONSERVATIVE" | "STABLE" | "AGGRESSIVE" = "STABLE";
  if (leverageRatio < 35) {
    leverageLabel = "CONSERVATIVE";
  } else if (leverageRatio > 45) {
    leverageLabel = "AGGRESSIVE";
  }

  return {
    totalYield: Math.round(totalYield * 10) / 10,
    yieldDelta: Math.round(yieldDelta * 10) / 10,
    riskValue,
    riskLabel,
    liquidityScore,
    netIncome: Math.round(netIncome),
    incomeDelta: Math.round(incomeDelta),
    taxLiability: Math.round(taxLiability),
    taxDelta: Math.round(taxDelta),
    leverageRatio: Math.round(leverageRatio * 10) / 10,
    leverageLabel,
  };
}

export function handleSliderChange(
  key: keyof Sliders,
  newVal: number,
  prev: Sliders,
  lockedSliders?: { [key in keyof Sliders]: boolean }
): Sliders {
  const result = { ...prev };
  
  // Bound slider val between 0 and 100
  const boundedVal = Math.min(100, Math.max(0, newVal));
  result[key] = boundedVal;

  const keys = ["val1", "val2", "val3"] as (keyof Sliders)[];
  const otherKeys = keys.filter(k => k !== key);

  // Identify locked states
  const locks = lockedSliders || { val1: false, val2: false, val3: false };
  const unlockedOtherKeys = otherKeys.filter(k => !locks[k]);

  if (unlockedOtherKeys.length === 0) {
    // If no degree of freedom, block adjust and return original values
    return prev;
  }

  // Calculate remaining allocated sum
  const lockedSum = keys
    .filter(k => locks[k] || k === key)
    .reduce((sum, k) => sum + (k === key ? boundedVal : prev[k]), 0);

  const targetSumForUnlocked = 100 - lockedSum;

  if (unlockedOtherKeys.length === 1) {
    // Simple 1-vs-1 adjustment
    const otherKey = unlockedOtherKeys[0];
    const otherVal = Math.max(0, targetSumForUnlocked);
    
    result[otherKey] = otherVal;
    
    // Recalculate main key if final otherVal capped at 0 which overflows
    if (otherVal === 0 && targetSumForUnlocked < 0) {
      const fixedLockedSum = keys
        .filter(k => locks[k] && k !== key)
        .reduce((sum, k) => sum + prev[k], 0);
      result[key] = 100 - fixedLockedSum;
    }
  } else {
    // Proportional multi-element reallocation
    const otherSum = prev[unlockedOtherKeys[0]] + prev[unlockedOtherKeys[1]];
    
    if (otherSum === 0) {
      const half = Math.floor(targetSumForUnlocked / 2);
      result[unlockedOtherKeys[0]] = Math.max(0, half);
      result[unlockedOtherKeys[1]] = Math.max(0, targetSumForUnlocked - half);
    } else {
      let valA = Math.round((prev[unlockedOtherKeys[0]] * targetSumForUnlocked) / otherSum);
      let valB = targetSumForUnlocked - valA;

      if (valA < 0) { valA = 0; valB = targetSumForUnlocked; }
      if (valB < 0) { valB = 0; valA = targetSumForUnlocked; }

      result[unlockedOtherKeys[0]] = valA;
      result[unlockedOtherKeys[1]] = valB;
    }
  }

  // Eliminate tiny rounding residuals
  const finalSum = result.val1 + result.val2 + result.val3;
  if (finalSum !== 100) {
    const adjustment = 100 - finalSum;
    const adjustKey = unlockedOtherKeys[0] || otherKeys[0];
    result[adjustKey] = Math.max(0, result[adjustKey] + adjustment);
  }

  return result;
}
