// JSON Cleanup: keep first record per id, sort by numeric id, preserve fields.
import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8').trim();
const records = input ? JSON.parse(input) : [];
const seen = new Set();
const kept = [];
for (const record of records) {
  if (!seen.has(record.id)) {
    seen.add(record.id);
    kept.push(record);
  }
}
kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); // numeric, negatives first
process.stdout.write(JSON.stringify(kept));
