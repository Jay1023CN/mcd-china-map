// Optional real Chromium regression against a generated local page.
// Rebuild index.html from current sources before using the default path.
// node tests/browser-city-query.mjs [local HTML] [390|1440]
// A fake test origin is fulfilled from this file only; all other requests,
// including APIs and third-party assets, are blocked. No account or live site.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fixture=process.argv[2]||'index.html', width=Number(process.argv[3]||390);
const html=fs.readFileSync(fixture,'utf8');
const data=JSON.parse(html.match(/<script[^>]*id=["']journal-data["'][^>]*>([\s\S]*?)<\/script>/)[1]);
// Fail closed if someone points this at a personal journal or connected build.
if(data.archive?.data_kind!=='manual' || !Array.isArray(data.archive.entries) || data.archive.entries.length ||
    (data.archive.wishlist || []).length || data.runtime?.web_sessions===true){
  throw new Error('Use an empty public build, not a personal archive or connected build.');
}
const stores=data.national_catalog.stores;
const b=await pw.chromium.launch({headless:true,
  ...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{}),
  ...(process.env.BROWSER_EXECUTABLE_PATH?{executablePath:process.env.BROWSER_EXECUTABLE_PATH}:{}),
  args:process.env.BROWSER_ARGS?JSON.parse(process.env.BROWSER_ARGS):[]});
let pass=0,fail=0,blocked=0,api=0;const errors=[];
const p=await b.newPage({viewport:{width,height:844},isMobile:width<500,hasTouch:width<500,serviceWorkers:'block',reducedMotion:'reduce'});
const origin='https://mcd-city-query.test';
await p.route('**/*',async route=>{const r=route.request(),url=new URL(r.url());if(url.origin===origin && ['/', '/index.html'].includes(url.pathname) && r.method()==='GET' && r.resourceType()==='document')return route.fulfill({contentType:'text/html; charset=utf-8',body:html});blocked++;if(url.pathname.includes('/api/'))api++;return route.abort()});
p.on('pageerror',e=>errors.push(e.message));
const check=async(name,fn)=>{try{await fn();pass++;console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,e.message)}};
const group=(province,city)=>stores.filter(s=>s.province_code===province&&s.city.replace(/市$/,'')===city);
const input=(prefix)=>p.locator('#'+prefix+'-query');
async function scope(prefix,province,city){
 await p.locator('#'+prefix+'-province-filter').selectOption(province);
 await p.locator('#'+prefix+'-city-filter').selectOption(city);
 await input(prefix).fill('');
}
const count=async prefix=>{
 const text=await p.locator(prefix==='store'?'#store-catalog-status':'#national-status').innerText();
 const m=text.match(/找到 (\d+)/);assert.ok(m,text);return Number(m[1]);
};
try {
 await p.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:60000});await p.locator('#store-query').waitFor({timeout:30000});
 assert.equal(await p.locator('#count-visits').innerText(),'0');
 await check('homepage unqualified full city query without opening any selector',async()=>{
   await input('store').fill('北京市');
   assert.ok(await count('store')>=group('110000','北京').length);
   await input('store').fill('');
 });
 await check('home province/city: 北京 and 北京市 same full records',async()=>{
   await scope('store','110000','北京');const expected=group('110000','北京').length;
   await input('store').fill('北京');const short=await count('store');
   await input('store').fill('北京市');const full=await count('store');
   console.log('HOME 北京', {expected,short,full});
   assert.equal(short,expected);assert.equal(full,expected);
 });
 await check('featured inspiration shares the same observed city labels',async()=>{
   await scope('store','110000','北京');
   await input('store').fill('北京');await p.locator('#tab-wishlist').click();
   const expected=await p.locator('#inspiration-grid .inspiration-card').count();assert.ok(expected>0);
   await input('inspiration').fill('北京市');
   assert.equal(await p.locator('#inspiration-grid .inspiration-card').count(),expected);
 });
 await p.locator('#tab-map').click();
 await p.locator('#open-national-catalog').click();
 for(const [province,city,full] of [['110000','北京','北京市'],['310000','上海','上海市'],['440000','深圳','深圳市'],['650000','石河子','石河子市'],['220000','吉林','吉林市']]){
   await check('directory '+full+' matches same city and actual count',async()=>{
     await scope('directory',province,city);const expected=group(province,city).length;assert.ok(expected>0);
     await input('directory').fill(city);const short=await count('directory');
     const row=await p.locator('.national-store-row').first().getAttribute('data-store-code');
     await input('directory').fill(full);const result=await count('directory');
     console.log('DIR',full,{expected,short,full:result});
     assert.equal(short,expected);assert.equal(result,expected);
     assert.equal(await p.locator('.national-store-row').first().getAttribute('data-store-code'),row);
   });
 }
 await check('multiword full city plus actual store label, retained display and source detail',async()=>{
   await scope('directory','110000','北京');const first=await p.locator('.national-store-row').first().getAttribute('data-store-code');
   const store=stores.find(s=>s.code===first);assert.ok(store);
   const term=(store.featured_name||store.name).replace(/EC(?:O)?\d{4,}/gi,'');
   await input('directory').fill('北京 '+term);const short=await count('directory');
   await input('directory').fill('北京市 '+term);assert.equal(await count('directory'),short);assert.ok(short>0);
   await p.locator('.national-store-row').filter({hasText:term}).first().click();
   assert.equal(await p.locator('#store-discovery-body h3').innerText(), term);
   assert.equal(await p.locator('#store-discovery-body .store-source').getAttribute('href'),store.source_url);
   assert.equal(await p.locator('#store-discovery-body .store-city').innerText(),'北京');
   await p.locator('[data-close="store-discovery-dialog"]').click();
 });
 await check('autonomous prefecture retains exact original city name',async()=>{
   const city='恩施土家族苗族自治州';await scope('directory','420000',city);const expected=group('420000',city).length;
   await input('directory').fill(city);assert.equal(await count('directory'),expected);assert.ok(expected>0);
   await input('directory').fill(city+'市');assert.equal(await count('directory'),0);
 });
 await check('Hong Kong stays Hong Kong; no fabricated 香港市 alias',async()=>{
   await scope('directory','810000','香港');const expected=group('810000','香港').length;
   await input('directory').fill('香港');assert.equal(await count('directory'),expected);assert.ok(expected>0);
   await input('directory').fill('香港市');assert.equal(await count('directory'),0);
 });
 await check('nonmatching province and nonexistent word remain excluded',async()=>{
   await scope('directory','310000','上海');await input('directory').fill('北京市');assert.equal(await count('directory'),0);
   await input('directory').fill('上海市 不存在的虚构门店999999');assert.equal(await count('directory'),0);
 });
 await check('photo-only filter equivalent for short and official city',async()=>{
   await scope('directory','310000','上海');await input('directory').fill('上海');await p.locator('#directory-photos').click();
   const before=await p.locator('.national-store-row').count();assert.ok(before>0);
   await input('directory').fill('上海市');assert.equal(await p.locator('.national-store-row').count(),before);
   await p.locator('#directory-all').click();
 });
 await check('pinyin and non-municipal query retain baseline behavior',async()=>{
   await scope('directory','110000','北京');await input('directory').fill('beijing');assert.equal(await count('directory'),0);
   await input('directory').fill('BeIjInG');assert.equal(await count('directory'),0);
 });
 await check('scope clearing returns all records, no visitor API or visits',async()=>{
   await p.locator('#directory-clear').click();assert.equal(await count('directory'),stores.length);assert.equal(await p.locator('#count-visits').innerText(),'0');assert.deepEqual(errors,[]);assert.equal(api,0);
 });
} finally { await b.close() }
console.log(JSON.stringify({width,pass,fail,blocked,api,errors}));process.exitCode=fail?1:0;
