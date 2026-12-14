import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
const origin='http://127.0.0.1:39176';
const server=spawn(process.execPath,['server/origin.mjs'],{env:{...process.env,PORT:'39176'},stdio:'inherit'});
let browser;
try{
 for(let i=0;i<30;i++){try{if((await fetch(origin+'/healthz')).ok)break}catch{} await new Promise(r=>setTimeout(r,200))}
 browser=await chromium.launch({headless:true,channel:'chrome'});
 const context=await browser.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']});
 let externalRequests=0;
 await context.route('https://www.googletagmanager.com/**',r=>{externalRequests++;return r.fulfill({contentType:'application/javascript',body:''})});
 const page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 for(const slug of ['', '/long-distance-birthday','/group-birthday','/birthday-website','/anniversary','/last-minute-gift']){
  const r=await page.goto(origin+'/celebrate'+slug);
  assert.equal(r.status(),200);
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://www.thedigitalgifter.com/celebrate'+slug);
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 assert.equal(externalRequests,0,'no GA request before consent');
 await page.goto(origin+'/celebrate');
 await page.locator('#name').fill('Alex');
 await page.locator('#occasion').selectOption('anniversary');
 await page.locator('#apply').click();
 await page.locator('#next').click();
 assert.match(await page.locator('#scene').innerText(),/Happy Anniversary, Alex/);
 await page.locator('#allowAnalytics').click();
 await page.locator('#restart').click();
 await page.locator('#apply').click();
 for(let i=0;i<4;i++) await page.locator('#next').click();
 await page.locator('.pick').nth(1).click();
 const events=await page.evaluate(()=>window.dataLayer.map(x=>Array.from(x)));
 assert(events.some(e=>e[1]==='celebrate_demo_complete'));
 assert(events.some(e=>e[1]==='celebrate_plan_interest'&&e[2].plan==='unforgettable'));
 assert(!JSON.stringify(events).includes('Alex'),'recipient name not sent to analytics');
 await page.locator('#copyLink').click();
 const link=await page.evaluate(()=>navigator.clipboard.readText());
 assert(link.startsWith(origin+'/celebrate/demo#'));
 await page.locator('#cookieSettings').click();
 await page.locator('#denyAnalytics').click();
 const count=await page.evaluate(()=>window.dataLayer.length);
 await page.locator('#next').click();
 assert.equal(await page.evaluate(()=>window.dataLayer.length),count);
 const privateResponse=await page.goto(link);
 assert.match(privateResponse.headers()['x-robots-tag'],/noindex/);
 await page.locator('#next').click();
 assert.match(await page.locator('#scene').innerText(),/Happy Anniversary, Alex/);
 assert.equal(await page.evaluate(()=>location.hash),'');
 assert.equal(await page.evaluate(()=>!!window.gtag),false);
 assert.deepEqual(errors,[]);
 console.log('PASS 6 routes, canonicals, responsive mobile, consent gate, 4-step demo, plan interest, private share, no name in analytics, no analytics on demo.');
 const cover=await context.newPage();
 await cover.setViewportSize({width:1200,height:630});
 await cover.goto(origin+'/celebrate/cover.svg');
 await cover.locator('svg').screenshot({path:'public/celebrate/cover.png'});
 console.log('PASS generated raster social preview.');
}finally{await browser?.close();server.kill();}
