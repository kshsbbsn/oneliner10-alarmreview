// Funniest One-Line Alarm Clock Review — make.fun entry.
// Drafts considered in-session:
//  1. "Woke me at 6:30, judged me for snoozing, then repeated the beep like a smoke alarm with a grudge."
//  2. "Its 6:30 shriek could raise the dead, yet the snooze button sits exactly where my dignity used to be."
//  3. The hostage-negotiation line below — most specific to this clock's
//     shriek-then-snooze routine, so it wins.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after first run: 142 chars was over the 140 gate — cut "it" and
// "of sleep" so every word earns its place.
const entry =
  "One star: screams at 6:30 like the house is on fire, then lets me negotiate nine more minutes like a hostage with a snooze button.";

const outPath = "/output/entry.txt";
try {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}

console.log(entry);
console.log(`chars: ${entry.length}`);
