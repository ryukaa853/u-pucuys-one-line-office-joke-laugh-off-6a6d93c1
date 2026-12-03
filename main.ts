// One-Line Office Joke Laugh-Off — entry program.
// Writes one joke about office life (1-200 characters, one line)
// to /output/entry.txt. The joke: the roadmap only ever fails
// at the worst possible moment — during the demo, in front of
// the client, with everyone watching.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our roadmap is like the office Wi-Fi: it only drops out during the demo, in front of the client, with everyone watching.";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
