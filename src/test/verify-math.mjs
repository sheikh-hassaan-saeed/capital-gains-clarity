/**
 * Math verification script for all 11 Phase-1 calculator worked examples.
 * Run with: node src/test/verify-math.mjs
 */

function round2(n) {
  return Math.round(n * 100) / 100;
}

let passed = 0;
let failed = 0;

function test(name, got, expected) {
  if (Math.abs(got - expected) < 0.005) {
    console.log(`  ✓  ${name}: ${got}`);
    passed++;
  } else {
    console.error(`  ✗  ${name}: got ${got}, expected ${expected}`);
    failed++;
  }
}

// ---------------------------------------------------------------------------
// 3.1 Texas Overtime — 46h @ $22
// ---------------------------------------------------------------------------
console.log("\n3.1 Texas Overtime:");
{
  const rate = 22, hours = 46, threshold = 40;
  const otHours = Math.max(0, hours - threshold);
  const regHours = hours - otHours;
  const regPay = round2(regHours * rate);
  const otPay = round2(otHours * rate * 1.5);
  const total = round2(regPay + otPay);
  test("Regular pay (40h×$22)", regPay, 880.00);
  test("Overtime pay (6h×$33)", otPay, 198.00);
  test("Total gross pay", total, 1078.00);
}

// ---------------------------------------------------------------------------
// 3.2 New York Overtime — 45h @ $17 downstate
// ---------------------------------------------------------------------------
console.log("\n3.2 New York Overtime:");
{
  const rate = 17, hours = 45, threshold = 40;
  const otHours = Math.max(0, hours - threshold);
  const regHours = hours - otHours;
  const regPay = round2(regHours * rate);
  const otPay = round2(otHours * rate * 1.5);
  const total = round2(regPay + otPay);
  test("Regular pay (40h×$17)", regPay, 680.00);
  test("Overtime pay (5h×$25.50)", otPay, 127.50);
  test("Total gross pay", total, 807.50);
}

// ---------------------------------------------------------------------------
// 3.3 Florida Overtime — 48h @ $20
// ---------------------------------------------------------------------------
console.log("\n3.3 Florida Overtime:");
{
  const rate = 20, hours = 48, threshold = 40;
  const otHours = Math.max(0, hours - threshold);
  const regHours = hours - otHours;
  const regPay = round2(regHours * rate);
  const otPay = round2(otHours * rate * 1.5);
  const total = round2(regPay + otPay);
  test("Regular pay (40h×$20)", regPay, 800.00);
  test("Overtime pay (8h×$30)", otPay, 240.00);
  test("Total gross pay", total, 1040.00);
}

// ---------------------------------------------------------------------------
// 3.4 Colorado Overtime — 3×14h @ $25
// ---------------------------------------------------------------------------
console.log("\n3.4 Colorado Overtime:");
{
  const rate = 25;
  const dailyHours = [14, 14, 14];
  const dailyThreshold = 12;
  const weeklyThreshold = 40;
  let dailyOT = 0;
  let dailyReg = 0;
  dailyHours.forEach(h => {
    const dOT = Math.max(0, h - dailyThreshold);
    dailyOT += dOT;
    dailyReg += h - dOT;
  });
  const totalHours = dailyHours.reduce((a, b) => a + b, 0); // 42
  const weeklyOT = Math.max(0, totalHours - weeklyThreshold); // 2h
  // Non-pyramiding: take the greater of daily or weekly OT
  const otHours = Math.max(dailyOT, weeklyOT); // 6 daily OT
  const regHours = totalHours - otHours;
  const regPay = round2(regHours * rate);
  const otPay = round2(otHours * rate * 1.5);
  const total = round2(regPay + otPay);
  test("Daily OT hours (3×2h)", dailyOT, 6);
  test("Regular pay (36h×$25)", regPay, 900.00);
  test("Overtime pay (6h×$37.50)", otPay, 225.00);
  test("Total gross pay", total, 1125.00);
}

// ---------------------------------------------------------------------------
// 3.5 Night Shift Differential — base $35, flat $5 diff, 16 night hrs, 40 total
// ---------------------------------------------------------------------------
console.log("\n3.5 Night Shift Differential for Nurses:");
{
  const baseRate = 35, diffFlat = 5, nightHours = 16, totalHours = 40;
  const diffPay = round2(diffFlat * nightHours);
  const basePay = round2(baseRate * totalHours);
  const totalPay = round2(basePay + diffPay);
  const blendedRate = round2(totalPay / totalHours);
  test("Differential pay ($5×16)", diffPay, 80.00);
  test("Base pay ($35×40)", basePay, 1400.00);
  test("Total pay", totalPay, 1480.00);
  test("Blended rate", blendedRate, 37.00);
}

// ---------------------------------------------------------------------------
// 3.6 Healthcare 8-and-80 — 6×12h in 14 days @ $35
// ---------------------------------------------------------------------------
console.log("\n3.6 Healthcare 8-and-80:");
{
  const rate = 35;
  const dailySchedule = [12, 12, 12, 12, 12, 12]; // 6 days × 12h
  const dailyThreshold = 8;
  const periodThreshold = 80;
  let dailyOTHours = 0;
  let totalHours = 0;
  dailySchedule.forEach(h => {
    totalHours += h;
    dailyOTHours += Math.max(0, h - dailyThreshold);
  }); // totalHours=72, dailyOT=24
  const periodOTHours = Math.max(0, totalHours - periodThreshold - dailyOTHours); // 72-80=-8 → 0
  // Non-pyramiding: total OT = max of daily vs period
  const totalOTHours = Math.max(dailyOTHours, Math.max(0, totalHours - periodThreshold));
  const regHours = totalHours - totalOTHours;
  const regPay = round2(regHours * rate);
  const otPay = round2(totalOTHours * rate * 1.5);
  const total = round2(regPay + otPay);
  test("Total hours", totalHours, 72);
  test("Daily OT hours (6×4)", dailyOTHours, 24);
  test("Regular hours", regHours, 48);
  test("Regular pay (48h×$35)", regPay, 1680.00);
  test("Overtime pay (24h×$52.50)", otPay, 1260.00);
  test("Total pay", total, 2940.00);
}

// ---------------------------------------------------------------------------
// 3.7 Nurse Overtime — 3×12 and 4×12 @ $38
// ---------------------------------------------------------------------------
console.log("\n3.7 Nurse Overtime (12-hour shifts):");
{
  const rate = 38;
  // 3×12 = 36h
  const h1 = 3 * 12;
  const ot1 = Math.max(0, h1 - 40);
  const reg1 = h1 - ot1;
  test("3×12: total hours", h1, 36);
  test("3×12: OT hours", ot1, 0);
  test("3×12: total pay", round2(reg1 * rate + ot1 * rate * 1.5), 1368.00);
  // 4×12 = 48h
  const h2 = 4 * 12;
  const ot2 = Math.max(0, h2 - 40);
  const reg2 = h2 - ot2;
  test("4×12: total hours", h2, 48);
  test("4×12: OT hours", ot2, 8);
  test("4×12: regular pay", round2(reg2 * rate), 1520.00);
  test("4×12: OT pay (8h×$57)", round2(ot2 * rate * 1.5), 456.00);
  test("4×12: total pay", round2(reg2 * rate + ot2 * rate * 1.5), 1976.00);
}

// ---------------------------------------------------------------------------
// 3.8 California Final Paycheck — $30/hr, 8h/day, 10 days late; 30 days; salary $78k
// ---------------------------------------------------------------------------
console.log("\n3.8 California Final Paycheck:");
{
  // Hourly $30, 8h/day, 10 days late
  const dailyRateHourly = round2(30 * 8);
  const penalty10 = round2(dailyRateHourly * 10);
  test("Hourly daily rate ($30×8)", dailyRateHourly, 240.00);
  test("Penalty 10 days late", penalty10, 2400.00);
  // 30 days (cap)
  const penalty30 = round2(dailyRateHourly * 30);
  test("Max penalty 30 days", penalty30, 7200.00);
  // Salaried $78,000
  const dailyRateSalary = round2(78000 / 260);
  test("Salary daily rate ($78k/260)", dailyRateSalary, 300.00);
  const maxSalaryPenalty = round2(dailyRateSalary * 30);
  test("Max salary penalty 30 days", maxSalaryPenalty, 9000.00);
}

// ---------------------------------------------------------------------------
// 3.9 Illinois PTO Payout — $30/hr × 80h
// ---------------------------------------------------------------------------
console.log("\n3.9 Illinois PTO Payout:");
{
  const rate = 30, hours = 80;
  const gross = round2(rate * hours);
  const federal = round2(gross * 0.22);
  const ss = round2(gross * 0.062);
  const medicare = round2(gross * 0.0145);
  const net = round2(gross - federal - ss - medicare);
  test("Gross payout", gross, 2400.00);
  test("Federal (22%)", federal, 528.00);
  test("Social Security (6.2%)", ss, 148.80);
  test("Medicare (1.45%)", medicare, 34.80);
  test("Net before state tax", net, 1688.40);
}

// ---------------------------------------------------------------------------
// 3.10 No Tax on Overtime — $20/hr, 10 OT hrs/wk, 52 wks, single, MAGI $80k, 22%
// ---------------------------------------------------------------------------
console.log("\n3.10 No Tax on Overtime:");
{
  const rate = 20, otHours = 10, weeks = 52;
  const filingStatus = "single", magi = 80000, bracketRate = 22;
  const premiumPerHour = round2(rate * 0.5);
  const annualPremium = round2(premiumPerHour * otHours * weeks);
  const cap = filingStatus === "single" ? 12500 : 25000;
  const threshold = filingStatus === "single" ? 150000 : 300000;
  const excess = Math.max(0, magi - threshold);
  const phaseOutReduction = Math.floor(excess / 1000) * 100;
  const effectiveCap = Math.max(0, cap - phaseOutReduction);
  const cappedDeduction = Math.min(annualPremium, effectiveCap);
  const taxSaved = round2(cappedDeduction * (bracketRate / 100));
  const totalOTpay = round2(rate * 1.5 * otHours * weeks);
  test("Premium per hour", premiumPerHour, 10.00);
  test("Annual premium ($10×10×52)", annualPremium, 5200.00);
  test("No phase-out (MAGI $80k < $150k)", phaseOutReduction, 0);
  test("Capped deduction", cappedDeduction, 5200.00);
  test("Tax saved (22%)", taxSaved, 1144.00);
  test("Total OT pay ($30×10×52)", totalOTpay, 15600.00);
}

// ---------------------------------------------------------------------------
// 3.11 PTO Accrual — 120 hrs, biweekly 26, 10 periods, 16 used, 0 carryover
// ---------------------------------------------------------------------------
console.log("\n3.11 PTO Accrual:");
{
  const annual = 120, payPeriods = 26, elapsed = 10, used = 16, carryover = 0;
  const perPeriod = round2(annual / payPeriods);
  const accrued = round2((annual / payPeriods) * elapsed) + carryover;
  const balance = round2(accrued - used);
  test("Per period (120/26)", perPeriod, 4.62);
  test("Accrued after 10 periods", accrued, 46.15);
  test("Balance (46.15 - 16)", balance, 30.15);
}

// ---------------------------------------------------------------------------
console.log(`\n${"=".repeat(50)}`);
console.log(`Results: ${passed} passed, ${failed} failed out of ${passed + failed} tests`);
if (failed > 0) process.exit(1);
