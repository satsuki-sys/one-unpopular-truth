import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Nobody's too busy to reply; they're just deciding whether you're worth the effort.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
