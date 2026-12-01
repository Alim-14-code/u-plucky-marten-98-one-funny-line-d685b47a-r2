import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Funny Line — R2 entry.
// The joke: two minutes in the microwave and the middle is still frozen,
// so the machine apparently only heats the concept of food, not the food.
// This script copies the single line from entry.txt to the grader's
// output location, keeping the exact wording untouched.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, line + "\n", "utf8");
