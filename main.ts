import { mkdirSync, writeFileSync } from "node:fs";

// Standup Alibi Sprint: the funniest one-line excuse for missing the
// morning standup — a toaster sets off the smoke alarm at 8:59, and the
// alarm itself joins the call in my place and beeps out the update.
const ENTRY =
  "Sorry I missed standup — my toaster set off the smoke alarm at 8:59, and the alarm joined the call in my place and has been beeping my update for the last forty minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
