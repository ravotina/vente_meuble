const fs = require('node:fs');
const assert = require('node:assert/strict');
const ts = require('typescript');
const oldFr = JSON.parse(fs.readFileSync('message/fr.json', 'utf8'));
const oldMg = JSON.parse(fs.readFileSync('message/mg.json', 'utf8'));
const oldKeys = Object.keys(oldFr);
const paths = new Map(fs.readFileSync('.message-keys.txt', 'utf8').trim().split(/\r?\n/).map(line => {
  const [index, path] = line.split(' ');
  return [oldKeys[Number(index)], path];
}));
assert.equal(paths.size, oldKeys.length);
assert.equal(new Set(paths.values()).size, oldKeys.length);
function nest(source) {
  const result = {};
  for (const [oldKey, path] of paths) {
    const segments = path.split('.');
    const leaf = segments.pop();
    let parent = result;
    for (const segment of segments) {
      if (!parent[segment]) parent[segment] = {};
      assert.equal(typeof parent[segment], 'object');
      parent = parent[segment];
    }
    assert.ok(!Object.hasOwn(parent, leaf));
    parent[leaf] = source[oldKey];
  }
  return result;
}
const files = fs.readdirSync('src', { recursive: true }).filter(f => /\.tsx?$/.test(f));
for (const file of files) {
  const normalizedFile = file.replaceAll('\\', '/');
  const filename = 'src/' + file;
  const source = fs.readFileSync(filename, 'utf8');
  const sf = ts.createSourceFile(file, source, 99, true);
  const changes = [];
  function walk(node) {
    if (ts.isStringLiteral(node) && paths.has(node.text)) {
      let preserve = false;
      if (ts.isPropertyAssignment(node.parent) && node.parent.name === node) preserve = true;
      if (normalizedFile === 'features/catalog/data.ts') {
        if (ts.isPropertyAssignment(node.parent) && node.parent.name.getText(sf).replaceAll('"', '') === 'category') preserve = true;
        if (ts.isArrayLiteralExpression(node.parent) && ts.isVariableDeclaration(node.parent.parent) && node.parent.parent.name.getText(sf) === 'categories') preserve = true;
      }
      if (['features/catalog/catalog-view.tsx', 'app/catalogue/page.tsx'].includes(normalizedFile) && node.text === 'Tous') preserve = true;
      if (!preserve) {
        const value = JSON.stringify(paths.get(node.text));
        changes.push({ start: node.getStart(sf), end: node.end, value });
      }
    }
    ts.forEachChild(node, walk);
  }
  walk(sf);
  let updated = source;
  for (const change of changes.sort((a, b) => b.start - a.start)) updated = updated.slice(0, change.start) + change.value + updated.slice(change.end);
  if (updated !== source) fs.writeFileSync(filename, updated);
}
const fr = nest(oldFr), mg = nest(oldMg);
// Save a snapshot for checking that every value survives this structural migration.
fs.writeFileSync('.message-migration-check.json', JSON.stringify({ fr: oldFr, mg: oldMg, paths: Object.fromEntries(paths) }));
fs.writeFileSync('message/fr.json', JSON.stringify(fr, null, 2) + '\n');
fs.writeFileSync('message/mg.json', JSON.stringify(mg, null, 2) + '\n');
console.log(`Migrated ${paths.size} translations per language to semantic nested keys.`);
