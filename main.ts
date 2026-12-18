// JSON Cleanup Sprint: first record per id wins, numeric-id order, fields preserved.
import fs from 'node:fs';

const raw = fs.readFileSync(0, 'utf8').trim();
const records = raw ? JSON.parse(raw) : [];
const byId = new Map();
for (const record of records) {
  if (!byId.has(record.id)) byId.set(record.id, record);
}
const ordered = [...byId.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(ordered));
