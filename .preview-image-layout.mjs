import { writeFileSync } from 'node:fs';
const pages = await fetch('http://127.0.0.1:9333/json/list').then(r => r.json());
const page = pages.find(p => p.type === 'page' && (p.url === 'about:blank' || p.url.startsWith('http://localhost:3000')));
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }));
let nextId = 0;
const pending = new Map();
ws.addEventListener('message', event => {
  const data = JSON.parse(event.data), request = pending.get(data.id);
  if (!request) return;
  pending.delete(data.id);
  if (data.error) request.reject(new Error(JSON.stringify(data.error))); else request.resolve(data.result);
});
function call(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => { pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
}
async function evaluate(expression) {
  const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function open(path, selector) {
  await call('Page.navigate', { url: 'http://localhost:3000' + path });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate(`Boolean(document.querySelector(${JSON.stringify(selector)}))`)) { await pause(500); return; }
    await pause(200);
  }
  throw new Error('Page did not load');
}
async function capture(file) {
  const screenshot = await call('Page.captureScreenshot', { format: 'png' });
  writeFileSync(file, Buffer.from(screenshot.data, 'base64'));
}
try {
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await open('/catalogue', '.product-card .product-photo img');
  const productPath = await evaluate('document.querySelector(".product-photo").getAttribute("href")');
  console.log('Catalogue', await evaluate('getComputedStyle(document.querySelector(".product-photo img")).objectFit'));
  await evaluate(`(() => {
    const grid = document.querySelector('.listing-grid');
    const example = grid.querySelector('.product-card');
    const cards = [[360,720,'Portrait'],[720,360,'Paysage'],[600,600,'Carré']].map(([width,height,label]) => {
      const card = example.cloneNode(true);
      const photo = card.querySelector('.product-photo').cloneNode(true);
      photo.removeAttribute('href');
      photo.replaceChildren();
      const img = document.createElement('img');
      img.style.cssText='position:absolute;inset:0;width:100%;height:100%';
      img.alt=label;
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><rect width="100%" height="100%" fill="#e7eee8"/><rect x="4" y="4" width="'+(width-8)+'" height="'+(height-8)+'" fill="none" stroke="#a95a3d" stroke-width="8"/><text x="50%" y="50%" text-anchor="middle" font-size="35" fill="#243c31">'+label+'</text></svg>');
      photo.append(img);
      card.replaceChildren(photo);
      return card;
    });
    grid.replaceChildren(...cards);
    window.scrollTo(0, window.scrollY + grid.getBoundingClientRect().top - 30);
  })()`);
  await pause(300);
  await capture('.image-formats-desktop.png');
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await pause(300);
  await evaluate('window.scrollTo(0, window.scrollY + document.querySelector(".listing-grid").getBoundingClientRect().top - document.querySelector(".listing-sticky").getBoundingClientRect().height - 16)');
  await capture('.image-formats-mobile.png');
  await open(productPath, '.detail-photo img');
  console.log('Product detail', await evaluate('JSON.stringify({fit:getComputedStyle(document.querySelector(".detail-photo img")).objectFit,frame:document.querySelector(".detail-photo").getBoundingClientRect().height,wrapper:!!document.querySelector(".detail-gallery"),overflow:document.documentElement.scrollWidth > window.innerWidth})'));
  await open('/', '.hero-slide img');
  console.log('Hero', await evaluate('getComputedStyle(document.querySelector(".hero-slide img")).objectFit'));
  await capture('.image-hero-mobile.png');
} finally { ws.close(); }
