#!/usr/bin/env node
// Usage: node check.js "ground beef" 158F     or     node check.js salmon 64C
const table = require("./temperatures.json");

function find(food) {
  const q = food.toLowerCase();
  const hits = table.filter(row => row.match.some(word => q.includes(word)));
  // When a name fits several rows ("turkey burger"), use the highest minimum. "ground beef" also fits "beef", so this covers that too.
  return hits.sort((a, b) => b.min_f - a.min_f)[0] || null;
}

function check(food, reading) {
  const row = find(food);
  if (!row) return { found: false };
  const m = String(reading).trim().match(/^(\d+(?:\.\d+)?)\s*°?\s*([fc])$/i);
  if (!m) throw new Error("Give the reading with its unit, such as 160F or 71C");
  const f = m[2].toLowerCase() === "f" ? +m[1] : +m[1] * 9 / 5 + 32;
  return { found: true, ...row, reading_f: Math.round(f * 10) / 10, reached: f >= row.min_f };
}

module.exports = { table, find, check };

if (require.main === module) {
  const [food, reading] = process.argv.slice(2);
  if (!food || !reading) { console.log('Usage: node check.js "ground beef" 158F'); process.exit(1); }
  const r = check(food, reading);
  if (!r.found) { console.log("Not in the table. Look it up before serving."); process.exit(2); }
  const rest = r.rest_minutes ? ` Then rest ${r.rest_minutes} minutes before cutting.` : "";
  console.log(r.reached ? `Reached: ${r.food} needs ${r.min_f}F (${r.min_c}C).${rest}` : `Not yet: ${r.food} needs ${r.min_f}F (${r.min_c}C), reading is ${r.reading_f}F.`);
  process.exit(r.reached ? 0 : 3);
}
