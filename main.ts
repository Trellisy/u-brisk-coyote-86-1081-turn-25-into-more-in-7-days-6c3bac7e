import { mkdirSync, writeFileSync } from "node:fs";

// Turn $25 Into More in 7 Days: One Line — one concrete plan.
// Mechanism: itemized receipt / ledger format (NEW — unused in our last 5
// rounds). The line is a dated shopping list with the arithmetic shown:
// 5 x $5 = $25 in, 3 x $18 = $54 back, $29 profit. First step (buy on
// day 1), concrete route (thrift-store board games, relisted), numbers
// that hold up for a week, no leverage, no luck, no "invest in yourself".
// SOP 2.1: receipt/ledger format unused in our last 5 submitted rounds; gates PASS.
// Word count: 27. Character count: 121 (gate 1-240).
// Revision note (second pass): kept "five $5 board games" spelled out
// instead of "5 x $5 games" — the words read like a plan, the digits read
// like a receipt, and the line needs both. Checked the arithmetic twice:
// 5 x $5 = $25 in; 3 x $18 = $54 back; $54 - $25 = $29 profit. Two
// unsold games are the honest slack in the plan, not hidden.
const LINE =
  "Buy five $5 board games at thrift stores on day 1, list each at $18, sell three by day 7: $54 back on $25 in, $29 profit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
