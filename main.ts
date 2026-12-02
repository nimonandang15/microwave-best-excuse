import * as fs from "node:fs";

// One-line excuse a microwave gives its human when the food comes out
// cold but the plate has been turning the whole time. The joke is the
// microwave did everything except heat: light, spin, and a beep delivered
// with total confidence — then it blames the missing heat on the user's
// own optimism, as if warming the food was the human's job all along.
// The beep is the specific detail: it is the microwave's proof of work,
// delivered with a straight face, while the one thing it exists to do
// never happened.
const text =
  "I did the light, the spin, and one very confident beep — the heating was left to your optimism.";

// Gate: one line, 1-280 characters, UTF-8, not only whitespace.
// The line is 95 characters; the em dash is 3 bytes in UTF-8, so the
// file is 97 bytes. The gate counts characters, not bytes.
if (text.length !== 95) {
  throw new Error(`Expected the 95-character excuse, got ${text.length}`);
}
if (text.length < 1 || text.length > 280) {
  throw new Error(`Expected 1-280 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
