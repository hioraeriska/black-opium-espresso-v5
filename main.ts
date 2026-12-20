import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Espresso Vanilla — 50g batch, 15% concentrate",
  "Every amount weighs on a 0.1g kitchen scale. Coffee CO2 extract 2.0g, vanillin 2.0g, jasmine absolute 1.0g, orange blossom absolute 0.8g, pear accord 0.5g, pink pepper oil 0.3g, patchouli oil 0.5g, cedarwood oil 0.4g, perfumer's alcohol 42.5g. Total 50.0g.",
  "1) Gloves on. Put vanillin in a clean amber bottle, add alcohol, swirl 2 minutes until dissolved.",
  "2) Add patchouli, cedarwood, coffee, jasmine, orange blossom, pear, pink pepper. Cap, shake 30 seconds.",
  "3) Macerate 14 days dark at 20-25C, shake 10 seconds daily. Cure 7 more days, then test on paper.",
  "Fixes: coffee bitter, next batch coffee 1.7g, vanillin 2.3g. Too sweet, next batch vanillin 1.7g, jasmine 1.3g.",
  "Safety: follow supplier/IFRA limits. Patch-test 1 drop inside elbow, wait 24 hours, stop if red or itchy. Keep from eyes, broken skin, flame, children.",
].join("\n");

const grams = [2.0, 2.0, 1.0, 0.8, 0.5, 0.3, 0.5, 0.4, 42.5];
const total = grams.reduce((a, b) => a + b, 0);
if (Math.abs(total - 50.0) > 0.001) throw new Error(`total ${total}g != 50.0g`);
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry ${recipe.length} chars outside 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
