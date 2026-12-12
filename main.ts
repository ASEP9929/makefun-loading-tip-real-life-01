import { mkdirSync, writeFileSync } from "node:fs";

const tip =
  "Tip: Floss until your gums bleed before the dentist; a stranger can still tell you only floss before the dentist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
