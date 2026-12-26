const fs = require("fs");
global.window = {};
global.document = { readyState: "loading", addEventListener() {}, querySelectorAll() { return []; } };
require("./public/assets/js/calc.js");
const C = global.window.CalculatorshipCalcs;
const inputs = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const out = {};
for (const slug of Object.keys(inputs)) {
  const res = C[slug].compute(inputs[slug]);
  out[slug] = { rows: res.rows, note: res.note, working: res.working || [] };
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log("defaults for", Object.keys(out).length, "calculators");
