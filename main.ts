import { mkdirSync, writeFileSync } from "node:fs";

const lastWords = [
  "I deleted every backup to save $4.17",
  "production had been stable for almost nine minutes",
].join(" — ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${lastWords}.\n`, "utf8");
