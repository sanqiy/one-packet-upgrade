// One Packet, One Genius Upgrade.
// A tiny program with one job: print the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl,
// and write that same sentence to /output/entry.txt.
//
// The upgrade: poach an egg in the broth itself. One egg, no extra pan,
// no extra shopping beyond a fridge staple. The jammy yolk melts into the
// soup, giving it the body, silk and richness a packet alone never has.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const UPGRADE: string =
  "Poach an egg right in the simmering broth until the yolk turns jammy, " +
  "then break it over the noodles so every slurp turns rich, silky, and restaurant-worthy.";

const MAX_LENGTH: number = 180;
const OUTPUT_PATH: string = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (UPGRADE.length === 0 || UPGRADE.trim().length === 0) {
  fail("the sentence must not be empty");
}

if (UPGRADE.length > MAX_LENGTH) {
  fail(`the sentence is ${UPGRADE.length} characters, over the ${MAX_LENGTH} limit`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, UPGRADE, "utf8");
console.log(UPGRADE);
