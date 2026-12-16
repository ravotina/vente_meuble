const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '../../vente_meuble_admin');
const updates = [];
function prepare(file, content) {
  const target = path.join(root, file);
  const original = fs.existsSync(target) ? fs.readFileSync(target) : null;
  updates.push({ file, before: original ? createHash('sha256').update(original).digest('hex') : null, content });
}
for (const file of fs.readdirSync(__dirname, { recursive: true })) {
  if (!file.endsWith('.ts.txt') && !file.endsWith('.tsx.txt')) continue;
  prepare(file.slice(0, -4), fs.readFileSync(path.join(__dirname, file), 'utf8'));
}
let schema = fs.readFileSync(path.join(root, 'lib/db/schema.ts'), 'utf8');
schema = 'import { sql } from "drizzle-orm";\n' + schema.replace('  boolean,', '  boolean,\n  check,');
schema += fs.readFileSync(path.join(__dirname, 'schema.append.txt'), 'utf8');
prepare('lib/db/schema.ts', schema);
let sidebar = fs.readFileSync(path.join(root, 'components/app-sidebar.tsx'), 'utf8');
sidebar = sidebar.replace('  { title: "Commandes", icon: ShoppingCart },\n', '').replace('  { title: "Commandes", icon: ShoppingCart },\r\n', '');
sidebar = sidebar.replace('              {futureItems.map', `              <SidebarMenuItem>
                <SidebarMenuButton render={<Link href="/requests" />} isActive={pathname.startsWith("/requests")} tooltip="Commandes et devis">
                  <ShoppingCart /><span>Commandes et devis</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {futureItems.map`);
prepare('components/app-sidebar.tsx', sidebar);
let dashboard = fs.readFileSync(path.join(root, 'app/(admin)/page.tsx'), 'utf8');
dashboard = dashboard.replace('    </main>', `      <section className="flex flex-col gap-4 rounded-xl border bg-card p-6 text-card-foreground sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-medium">Commandes et demandes de devis</h2><p className="mt-2 text-sm text-muted-foreground">Lisez les demandes de la boutique et contactez les clients.</p></div>
        <Button nativeButton={false} render={<Link href="/requests" />}>Consulter les demandes <ArrowRight /></Button>
      </section>
    </main>`);
prepare('app/(admin)/page.tsx', dashboard);
fs.writeFileSync(path.join(__dirname, 'updates.json'), JSON.stringify(updates, null, 2));
console.log('Prepared admin changes:', updates.map(item => item.file));
