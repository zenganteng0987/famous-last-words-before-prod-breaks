import { mkdirSync, writeFileSync } from "node:fs";

// Said seconds before production breaks.
const entryText =
  "I dropped all 12 old tables first, since keeping a rollback only encourages doubt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText + "\n", "utf8");
