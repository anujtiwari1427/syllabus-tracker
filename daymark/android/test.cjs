const {chromium}=require("playwright-core"),assert=require("node:assert");
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const p=await browser.newPage({viewport:{width:360,height:800}});
 p.setDefaultTimeout(4000);
 const errors=[];
 p.on('pageerror',e=>{console.error(e);errors.push(e)});
 await p.addInitScript(()=>{let m=-1;window.Device={minute:()=>m,allowed:()=>true,save:v=>{if(v>=-1)m=v;window.result(v)}}});
 await p.goto('file://'+process.env.GITHUB_WORKSPACE+'/daymark/index.html');
 assert.equal(await p.locator('article').count(),6);
 await p.click('.play'); await p.click('#pause');await p.click('#pause');await p.click('#finish');
 await p.reload();assert.equal(await p.locator('.yes').count(),1);
 await p.click('.add');await p.fill('[name=title]','Review');await p.fill('[name=c]','Art');await p.click('.primary');
 assert.equal(await p.locator('article').count(),7);
 await p.click('header button');await p.fill('#clock','09:30');await p.click('.primary');
 assert.equal(await p.evaluate(()=>Device.minute()),570);
 await p.click('header button');await p.click('text=Send test alert');await p.click('text=Turn off');
 assert.equal(await p.evaluate(()=>Device.minute()),-1);
 await p.click('text=Syllabus');await p.click('summary');await p.click('text=Agenda');
 assert.equal(await p.locator('article').count(),49);
 assert(await p.evaluate(()=>document.body.scrollWidth<=360));
 assert.deepEqual(errors,[]);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)})
