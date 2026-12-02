// Drama Queen Houseplant — make.fun entry
// Writes one dramatic line, in the voice of a houseplant nobody watered,
// to /output/entry.txt (no trailing newline). Node built-ins only.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I wrote my own eulogy this morning. It is one sentence long: 'You never watered me.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
