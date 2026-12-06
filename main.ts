// One Line, One Excuse — entry program for
// u-gendhis-one-line-one-excuse-cf344000.
// Writes exactly one line of text to /output/entry.txt, deterministically:
// the same bytes on every run, from any working directory.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "We regret to announce another delay: our final boss has unionised, and until his demands are met, the hero is legally barred from entering the final level.";

// One sentence, 155 characters — inside the competition's 200-character cap.
// No trailing newline, so the file holds exactly the line above, nothing else.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
