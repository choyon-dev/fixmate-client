import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const cssPath = fileURLToPath(new URL("../src/app/globals.css", import.meta.url));
const css = readFileSync(cssPath, "utf8");

function readBlock(selector) {
  const start = css.indexOf(`${selector} {`);
  const end = css.indexOf("}", start);
  const block = css.slice(start, end);
  const tokens = {};
  for (const match of block.matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g)) {
    tokens[match[1]] = match[2];
  }
  return tokens;
}

function luminance(hex) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const linear = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function ratio(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const textPairs = [
  ["ink", "canvas"],
  ["ink", "surface"],
  ["ink", "sunken"],
  ["muted", "canvas"],
  ["muted", "surface"],
  ["muted", "sunken"],
  ["brand", "canvas"],
  ["brand", "surface"],
  ["brand", "brand-soft"],
  ["ink", "brand-soft"],
  ["muted", "brand-soft"],
  ["on-brand", "brand"],
  ["on-brand", "brand-hover"],
  ["red", "surface"],
  ["red", "red-soft"],
  ["on-red", "red"],
  ["on-yellow", "yellow"],
  ["ink", "yellow-soft"],
  ["yellow-ink", "yellow-soft"],
  ["on-deep", "deep"],
  ["on-deep-muted", "deep"],
  ["yellow", "deep"],
  ["status-requested", "status-requested-fill"],
  ["status-accepted", "status-accepted-fill"],
  ["status-progress", "status-progress-fill"],
  ["status-done", "status-done-fill"],
  ["status-rejected", "status-rejected-fill"],
  ["status-neutral", "status-neutral-fill"],
];

const uiPairs = [
  ["line-strong", "canvas"],
  ["line-strong", "surface"],
  ["brand", "canvas"],
  ["focus", "canvas"],
  ["focus", "surface"],
  ["focus", "sunken"],
];

let failures = 0;

for (const theme of [":root", ".dark"]) {
  const tokens = readBlock(theme);
  for (const [pairs, minimum] of [
    [textPairs, 4.5],
    [uiPairs, 3],
  ]) {
    for (const [fg, bg] of pairs) {
      if (!tokens[fg] || !tokens[bg]) {
        process.stdout.write(`MISSING ${theme} ${fg} on ${bg}\n`);
        failures += 1;
        continue;
      }
      const value = ratio(tokens[fg], tokens[bg]);
      const ok = value >= minimum;
      if (!ok) failures += 1;
      process.stdout.write(`${ok ? "pass" : "FAIL"} ${theme.padEnd(5)} ${`${fg} on ${bg}`.padEnd(44)} ${value.toFixed(2)} (min ${minimum})\n`);
    }
  }
}

process.stdout.write(failures ? `\n${failures} contrast check(s) failed\n` : "\nAll contrast checks passed\n");
process.exit(failures ? 1 : 0);
