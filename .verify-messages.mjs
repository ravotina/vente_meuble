import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
const pages = await fetch('http://127.0.0.1:9333/json/list').then(r => r.json());
const page = pages.find(p => p.type === 'page' && (p.url === 'about:blank' || p.url.startsWith('http://localhost:3000')));
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }));
let id = 0;
const requests = new Map(), errors = [];
ws.addEventListener('message', event => {
  const result = JSON.parse(event.data);
  if (result.method === 'Runtime.exceptionThrown') errors.push(result.params.exceptionDetails.text);
  if (!result.id) return;
  const request = requests.get(result.id); requests.delete(result.id);
  if (result.error) request.reject(new Error(JSON.stringify(result.error))); else request.resolve(result.result);
});
function call(method, params = {}) {
  const requestId = ++id;
  return new Promise((resolve, reject) => { requests.set(requestId, { resolve, reject }); ws.send(JSON.stringify({ id: requestId, method, params })); });
}
async function evaluate(expression) {
  const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function waitFor(expression) {
  const start = Date.now();
  while (Date.now() - start < 30000) {
    if (await evaluate(`Boolean(${expression})`)) return;
    await pause(200);
  }
  throw new Error('Timeout: ' + expression);
}
async function navigate(path) {
  await call('Page.navigate', { url: 'http://localhost:3000' + path });
  await waitFor('document.readyState === "complete" && document.querySelector("main h1") && document.querySelector(".language-switcher button")');
  await waitFor('Object.keys(document.querySelector(".language-switcher button")).some(key => key.startsWith("__reactProps"))');
}
async function noLeakedKeys() {
  const visible = await evaluate('document.body.innerText');
  assert.doesNotMatch(visible, /\b(?:home|common|navigation|footer|social|catalog|furniture|products|requestForm|contactForm|carousel|checkout|[a-z]+Page)\.[a-zA-Z]+/);
}
try {
  await call('Page.enable'); await call('Runtime.enable'); await call('Network.enable');
  await call('Network.deleteCookies', { name: 'maison-locale', url: 'http://localhost:3000' });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await navigate('/');
  assert.equal(await evaluate('document.documentElement.lang'), 'fr');
  await noLeakedKeys();
  assert.equal(await evaluate('document.querySelector(".language-switcher").getBoundingClientRect().right <= document.querySelector(".whatsapp-number").getBoundingClientRect().left'), true);
  const screenshot = await call('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1440, height: 170, scale: 1 } });
  writeFileSync('.header-order.png', Buffer.from(screenshot.data, 'base64'));
  await evaluate('document.querySelector(".language-switcher button[value=mg]").click()');
  await waitFor('document.documentElement.lang === "mg" && document.querySelector("main h1").innerText.includes("Ny ao an-tranonao")');
  console.log('PASS header order: FR/MG before WhatsApp; FR/MG switching');
  for (const path of ['/a-propos', '/sur-commande', '/realisations', '/contact', '/selection', '/compte', '/favoris', '/panier', '/commande', '/livraison-commandes', '/catalogue?categorie=Tables']) {
    await navigate(path);
    await noLeakedKeys();
    assert.equal(await evaluate('document.documentElement.lang'), 'mg');
  }
  assert.equal(await evaluate('document.querySelectorAll(".product-card").length'), 1);
  await navigate('/catalogue');
  await waitFor('document.querySelectorAll(".product-card").length === 5');
  await evaluate(`Array.from(document.querySelectorAll('.listing-filter-choice')).find(el => el.textContent.includes('Hazo')).querySelector('[role=checkbox]').click()`);
  await waitFor('document.querySelectorAll(".product-card").length === 4');
  console.log('PASS all pages translated; category and material filters preserved');
  await navigate('/produits/salon-inspiration-exemple');
  await waitFor('Object.keys(document.querySelector(".product-request-actions button")).some(key => key.startsWith("__reactProps"))');
  await pause(300);
  await evaluate('document.querySelectorAll(".product-request-actions button")[1].click()');
  await waitFor('document.querySelector("[role=dialog]")');
  await noLeakedKeys();
  assert.match(await evaluate('document.querySelector("[role=dialog]").innerText'), /Laharana finday/);
  await evaluate('document.querySelector(".product-request-close").click()');
  await call('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
  assert.equal(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), true);
  await evaluate('document.querySelector(".language-switcher button[value=fr]").click()');
  await waitFor('document.documentElement.lang === "fr" && document.querySelector(".product-request-actions").innerText.includes("Commander")');
  await noLeakedKeys();
  assert.deepEqual(errors, []);
  console.log('PASS translated modal, mobile layout, return to French, no runtime exceptions');
} finally { ws.close(); }
