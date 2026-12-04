import {
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

// One-star review, written by the cat, of its owner's work-from-home setup.
// 108 characters, no trailing newline.
const ENTRY =
  "One star. The desk has one chair, zero laps, and a keyboard he guards like it’s his — it is mine, obviously.";

// Expected byte length of ENTRY in UTF-8 (108 chars; the curly apostrophe
// and the em-dash are 3 bytes each).
const EXPECTED_BYTE_LENGTH = 112;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
writeFileSync("entry.txt", ENTRY, "utf8");

// Self-verification: read the file back and assert it is exactly the entry.
const bytes = readFileSync("/output/entry.txt");
const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
if (bytes.length !== EXPECTED_BYTE_LENGTH) {
  throw new Error(
    `entry.txt byte length ${bytes.length}, expected ${EXPECTED_BYTE_LENGTH}`,
  );
}
if (text !== ENTRY) {
  throw new Error("entry.txt content does not match ENTRY");
}
const charCount = [...text].length;
if (charCount < 1 || charCount > 130) {
  throw new Error(`entry.txt has ${charCount} characters, expected 1–130`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt is only whitespace");
}
if (text.endsWith("\n")) {
  throw new Error("entry.txt has a trailing newline");
}
console.log(
  `entry.txt verified: ${charCount} characters, ${bytes.length} bytes, no trailing newline`,
);
