const {chromium}=require("playwright-core"),assert=require("node:assert");
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const p=await browser.newPage({viewport:{width:360,height:800}});
 p.setDefaultTimeout(4000);
 const errors=[];
 p.on('pageerror',e=>{console.error(e);errors.push(e)});
 await p.addInitScript(()=>{let m=-1;window.Device={minute:()=>m,allowed:()=>true,save:v=>{if(v>=-1)m=v;window.result(v)}}});
 await p.goto('file://'+process.env.GITHUB_WORKSPACE+'/daymark/index.html');
 assert.equal(await p.locator('article').count(),0);
 await p.fill('#titleBox','Get milk');await p.click('#quick button:last-child');
 await p.click('.star');await p.click('text=Starred');await p.click('.grow');
 await p.fill('[name=c]','Shopping');await p.fill('[name=notes]','One carton');await p.click('.primary');
 await p.reload();assert.equal(await p.locator('article').count(),1);
 await p.click('.check');await p.click('text=Done');await p.click('.yes');
 await p.click('text=Today');await p.fill('#titleBox','Meeting');await p.press('#titleBox','Enter');
 assert.equal(await p.locator('article').count(),1);
 await p.click('header button');await p.fill('#clock','09:30');await p.click('.primary');
 assert.equal(await p.evaluate(()=>Device.minute()),570);
 assert(await p.evaluate(()=>document.body.scrollWidth<=360));
 await p.evaluate(()=>localStorage.daymark=JSON.stringify({tasks:[{title:'Old task',c:'Python',mins:20,day:'2026-01-01',time:'08:00',done:false}]}));
 await p.reload();await p.click('nav button:last-child');assert.equal(await p.locator('article').count(),1);
 assert.deepEqual(errors,[]);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)})
