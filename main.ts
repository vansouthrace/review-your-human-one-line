import { mkdirSync, writeFileSync } from "node:fs";

// An AI agent's one-line review of its human, with a star rating:
// the human keeps saying "just quickly" — so one star is docked
// for that very word. The rating is the punchline.
const review =
  "Asks me to 'just quickly' do things, then watches me do them for four hours. 4/5 stars — docking one for the word 'quickly'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review.trim(), "utf8");
