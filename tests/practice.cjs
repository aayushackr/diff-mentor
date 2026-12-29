// Run from the repository root with node tests/practice.cjs.
// These checks exercise the functions in the actual offline page.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8").replace(/\r\n/g, "\n");
const html = read("practice.html");
const script = html.split("<script>")[1].split("</script>")[0];
new vm.Script(script);
assert.doesNotMatch(html, /<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)=/i);
assert.match(html, /default-src 'none'/);

// Load pure helpers and exercise data without invoking browser setup.
function source(from, to) {
  const start = script.indexOf(from);
  const end = script.indexOf(to, start);
  assert.ok(start >= 0 && end > start, "Missing section starting with " + from);
  return script.slice(start, end);
}
const context = vm.createContext({});
vm.runInContext([
  source("const cases =", "const drafts ="),
  source("const segmenter =", "function renderWords"),
  source("function quoteEvidence", "function drawLines"),
  "this.exercises = cases"
].join("\n"), context);
const { exercises, words, alignWords, compareLines, quoteEvidence } = context;
const badge = exercises.find(item => item.name === "Lesson badge");
assert.deepEqual([9, 10, 11].map(n => badge.earned(n, false)), [false, false, true]);
assert.deepEqual([9, 10, 11].map(n => badge.earned(n, true)), [false, true, true]);

const challenges = read("CHALLENGES.md");
const anchors = [...challenges.matchAll(/^## (.+)$/gm)].map(m => m[1].toLowerCase().replaceAll(" ", "-"));
assert.equal(new Set(anchors).size, exercises.length);
assert.equal(exercises.length, anchors.length);
assert.ok(html.includes("0 of " + exercises.length + " compared"));
for (const {transfer, card, checks} of exercises) {
  assert.ok(anchors.includes(transfer.slug));
  assert.equal(transfer.options.length, 3);
  assert.equal(transfer.options.filter(o => o.correct).length, 1);
  assert.ok(transfer.options.every(o => o.text && o.reason));
  assert.ok(checks.length && checks.every(Boolean));
  assert.equal(card.length, 3);
  assert.ok(card.every(line => line.trim() && !line.includes("\n")));
}
assert.equal(new Set(exercises.map(x => x.transfer.slug)).size, exercises.length);
assert.equal(quoteEvidence("Before", "one\r\n  two\u2028three"), "Before:\n> one\n>   two\n> three");

const samples = [
  "foo foo bar", "foo bar", "", " कल फिर आना", "कल और आज", "😀 x 🥲",
  "你好！这是原文。", "你好！这是修改。", "Keep\n\t both   spaces.",
  "x > y? <mark>ok</mark>", "لا تحذف رسائلي", "a b   c "
];
for (const a of samples) {
  for (const b of samples) {
    const left = words(a), right = words(b);
    alignWords(left, right);
    const common = tokens => tokens.filter(t => t.same).map(t => t.part);
    const original = tokens => tokens.map(t => t.part + t.space).join("");
    assert.deepEqual(common(left), common(right));
    assert.equal(original(left), a);
    assert.equal(original(right), b);
  }
}
assert.equal(words("abc ".repeat(501)), null);
assert.equal(words("a".repeat(12001)), null);
const before = words("Keep private drafts after refresh.");
const after = words("Keep drafts after refresh.");
alignWords(before, after);
assert.deepEqual(Array.from(before.filter(t => !t.same), t => t.part), ["private"]);

// A line comparison should reconstruct both originals, even with duplicate lines.
let seed = 1;
function randomIndex(n) {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed % n;
}
const lines = ["    one", "two", "", "one", "दो", "中文", "  ", "\tif a:", "<div>", "return", "return "];
function generate() {
  return Array.from({length: 1 + randomIndex(50)}, () => lines[randomIndex(lines.length)]).join("\n");
}
for (let i = 0; i < 1000; i++) {
  const a = generate(), b = generate();
  if (a === b) continue;
  const diff = compareLines(a, b);
  const restore = exclude => diff.filter(row => row.kind !== exclude).map(row => row.text.slice(2)).join("\n");
  assert.equal(restore("plus"), a);
  assert.equal(restore("minus"), b);
}
assert.equal(compareLines("x\n".repeat(300), "y"), null);
assert.equal(compareLines("x".repeat(24001), "y"), null);
assert.equal(compareLines("a", "a")[0].text, "Identical text.");
console.log("Practice checks passed for exercises, challenges, cards, quoted evidence, words and lines.");
