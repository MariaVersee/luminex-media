/**
 * json-server-ის ლოკალური ბაზის მართვა.
 * server/seed.json - „საწყისი“ მონაცემები (Git-ში); server/db.json - „ცოცხალი“ ბაზა (.gitignore-ში).
 *
 *   node scripts/db.js init   → db.json-ის შექმნა seed.json-იდან, თუ ჯერ არ არსებობს
 *   node scripts/db.js reset  → db.json-ის გადაწერა seed.json-ის მონაცემებით
 *
 * Node-ზეა დაწერილი (და არა `cp`-ით), რომ Windows-ზე, macOS-სა და Linux-ზე ერთნაირად იმუშაოს.
 */
import { copyFileSync, existsSync } from 'node:fs';
import process from 'node:process';

const SEED = 'server/seed.json';
const DB = 'server/db.json';
const command = process.argv[2];

if (command === 'init') {
  if (existsSync(DB)) {
    console.log(`✓ ${DB} უკვე არსებობს`);
  } else {
    copyFileSync(SEED, DB);
    console.log(`✓ ${DB} შეიქმნა ${SEED}-იდან`);
  }
} else if (command === 'reset') {
  copyFileSync(SEED, DB);
  console.log(`✓ ${DB} დაბრუნდა ${SEED}-ის მონაცემებზე`);
} else {
  console.error('გამოყენება: node scripts/db.js <init|reset>');
  process.exit(1);
}
