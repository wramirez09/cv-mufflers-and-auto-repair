// Fails while anything on the site still needs the owner's approval.
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../app/data/shop.ts', import.meta.url), 'utf8');
const open = source.split('\n').filter((line) => /confirmed: false/.test(line) && !line.trim().startsWith('*'));
const problems = open.map((line) => `Not confirmed by the owner: ${line.trim()}`);

if (problems.length) {
  console.error(`Not ready to launch:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Prices, the emission test guarantee, review counts and quotes are confirmed.');
