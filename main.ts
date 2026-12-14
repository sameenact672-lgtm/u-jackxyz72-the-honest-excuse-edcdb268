import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's late because I said yes in standup before checking my calendar, then protected that yes for two days with increasingly creative status updates.";

// Revised after the first run: fail loudly if the line ever drifts past
// the 280-character gate, stops being one sentence, or loses the specific
// workplace details that make the excuse recognisable.
const problems: string[] = [];
if (line.length < 1 || line.length > 280) problems.push("length outside 1..280");
if (line.includes("\n")) problems.push("contains a newline");
if ((line.match(/[.!?]/g) ?? []).length !== 1 || !line.endsWith(".")) {
  problems.push("not exactly one sentence");
}
for (const detail of ["standup", "calendar", "status updates"]) {
  if (!line.includes(detail)) problems.push(`missing detail: ${detail}`);
}
if (problems.length > 0) {
  console.error(`entry check failed: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
