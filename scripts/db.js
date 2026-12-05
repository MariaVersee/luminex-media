/**
 * Управление локальной базой json-server.
 *
 * server/seed.json — «эталонные» данные, хранятся в Git.
 * server/db.json   — «живая» база: json-server меняет её при каждом POST/PATCH/DELETE,
 *                    поэтому она в .gitignore.
 *
 *   node scripts/db.js init   → создать db.json из seed.json, только если его ещё нет
 *   node scripts/db.js reset  → перезаписать db.json данными из seed.json
 *
 * Написано на Node, а не через `cp`, чтобы одинаково работало на Windows, macOS и Linux.
 */
import { copyFileSync, existsSync } from 'node:fs';
import process from 'node:process';

const SEED = 'server/seed.json';
const DB = 'server/db.json';
const command = process.argv[2];

if (command === 'init') {
  if (existsSync(DB)) {
    console.log(`✓ ${DB} уже существует`);
  } else {
    copyFileSync(SEED, DB);
    console.log(`✓ ${DB} создан из ${SEED}`);
  }
} else if (command === 'reset') {
  copyFileSync(SEED, DB);
  console.log(`✓ ${DB} сброшен к данным из ${SEED}`);
} else {
  console.error('Использование: node scripts/db.js <init|reset>');
  process.exit(1);
}
