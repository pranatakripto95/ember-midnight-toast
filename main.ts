// SPDX-License-Identifier: MIT
// Ember Midnight Toast — make.fun: The Midnight Toast Recipe Contest.
// This program writes one short toast recipe to /output/entry.txt:
// one thick slice of white bread with just four pantry ingredients
// (salted butter, honey, cinnamon, flaky salt), pan-fried so the
// honey bubbles into a thin caramel. Three drafts were weighed.
// Draft B (peanut butter + honey + cinnamon, 373 chars) was tasty
// but ordinary, with no twist. Draft C (soy + honey butter, 361
// chars) was surprising but risky — soy on toast can read salty
// and odd to a hungry judge. Draft A won: the pan-fry is the twist,
// the honey-caramel and churro-crisp edges are vivid, and the three
// numbered steps need only a small pan and three minutes.
// Final text: 507 characters, inside the 1-600 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const RECIPE = `Midnight Honey-Cinnamon Crunch Toast
1 thick slice white bread, 1 tbsp salted butter, 1 tsp honey, 1/4 tsp cinnamon, a pinch of flaky salt.
1. Melt butter in a small pan over medium heat.
2. Fry the bread 1 minute a side until deep gold and crisp at the edges.
3. Drizzle honey over the hot toast so it bubbles into a thin caramel, then dust with cinnamon and scatter the salt.
Eat at once, while it crackles: buttery, warmly spiced and salty-sweet, edges crisp like a churro, honey melting into every bite.`;

const DEST = resolve("/output", "entry.txt");
const MIN_CHARS = 1;
const MAX_CHARS = 600;

function countChars(text: string): number {
  return [...text].length;
}

function gateError(text: string): string | null {
  const chars = countChars(text);
  if (chars < MIN_CHARS) return "entry is empty";
  if (chars > MAX_CHARS) return `entry is ${chars} chars, over the ${MAX_CHARS} cap`;
  if (text.trim().length === 0) return "entry is only whitespace";
  return null;
}

function writeEntry(text: string): number {
  const failure = gateError(text);
  if (failure) {
    throw new Error(`Gate failed: ${failure}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(DEST, text, "utf8");
  return countChars(text);
}

console.log(`Wrote ${writeEntry(RECIPE)} chars to ${DEST}`);
