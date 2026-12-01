import { readFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();
if (line.length >= 1 && line.length <= 200) {
  console.log(`OK: entry.txt is ${line.length} characters`);
  process.exit(0);
} else {
  console.error(`FAIL: entry.txt is ${line.length} characters (must be 1-200)`);
  process.exit(1);
}
