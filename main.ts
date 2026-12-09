import { mkdirSync, writeFileSync } from "node:fs";

// Famous last words, delivered with total confidence.
const line =
  "I pointed the 10,000-user load test at prod because staging kept giving us unrealistic numbers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
