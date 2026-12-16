const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '../../vente_meuble_admin');
const updates = JSON.parse(fs.readFileSync(path.join(__dirname, 'updates.json'), 'utf8'));
for (const item of updates) {
  const target = path.resolve(root, item.file);
  assert.ok(target.startsWith(root + path.sep));
  const current = fs.existsSync(target) ? createHash('sha256').update(fs.readFileSync(target)).digest('hex') : null;
  assert.equal(current, item.before, 'Concurrent modification: ' + item.file);
}
for (const item of updates) {
  const target = path.resolve(root, item.file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, item.content);
}
console.log('Admin request inbox and schema applied:', updates.length, 'files');
