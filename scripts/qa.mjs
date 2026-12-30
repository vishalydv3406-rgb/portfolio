import {chromium} from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import {mkdir,writeFile,readFile} from 'node:fs/promises'
await mkdir("reports",{recursive:true})
const b=await chromium.launch({channel:'chrome'})
const context=await b.newContext({permissions:["clipboard-read","clipboard-write"]})
const p=await context.newPage()
p.setDefaultTimeout(12000)
p.setDefaultNavigationTimeout(40000)
const origin=process.env.PORTFOLIO_URL||"http://127.0.0.1:3291"
const widths=[320,375,390,430,768,1024,1280,1440,1920]
const report={origin,widths,overflow:[],errors:[],axe:{},cases:[],checks:[]}
p.on("pageerror",e=>report.errors.push(e.message))
p.on("console",m=>{if(m.type()==="error")report.errors.push(m.text().slice(0,180))})
async function scan(name){
 // Use the same viewport origin so sticky navigation cannot bisect a target after an automated scroll.
 await p.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}))
 await p.waitForTimeout(300)
 const targets=await p.locator(".case, .lab .tags button").evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().height))
 assert(targets.every(h=>h>=24),name+" target height")
 const result=await new AxeBuilder({page:p}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag21a","wcag22aa"]).analyze()
 report.axe[name]=result.violations.map(v=>[v.id,v.nodes.slice(0,4).map(n=>[n.target,n.failureSummary])])
}
async function sizes(name){
 for (const width of widths){
 await p.setViewportSize({width,height:900})
 await p.waitForTimeout(60)
 const w=await p.evaluate(()=>document.documentElement.scrollWidth)
 if(w>width)report.overflow.push([name,width,w])
 if([1440,390,768].includes(width)&&name==="home"){
 await p.evaluate(async()=>{document.querySelectorAll("img").forEach(i=>i.loading="eager");await Promise.all([...document.images].map(i=>i.decode()));await document.fonts.ready;window.scrollTo({top:0,behavior:'instant'})})
 await p.waitForTimeout(340)
 await p.screenshot({path:"reports/after-"+width+".png",fullPage:true})
 await p.screenshot({path:"reports/top-"+width+".png"})
 if(width===1440&&process.env.REFRESH_OG)await p.screenshot({path:"public/og.png",clip:{x:0,y:0,width:1440,height:756}})
 }
 }
}
const click=async name=>p.getByRole("button",{name,exact:true}).first().click()
try{
 await p.goto(origin,{waitUntil:"networkidle"})
 const stats = await (await p.request.get(origin+"/api/stats")).json()
 assert.equal(stats.github.repositories.length,stats.github.repos)
 assert.equal(stats.leetcode.solved,stats.leetcode.easy+stats.leetcode.medium+stats.leetcode.hard)
 assert.equal(await p.getByText(/Live refresh unavailable/).count(),0)
 report.checks.push("stats API and dashboard")
 await sizes("home")
 const links=await p.locator("article .case").evaluateAll(a=>a.map(l=>l.href))
 assert.equal(links.length,11)
 assert.deepEqual(await p.locator("a[href^='#']").evaluateAll(as=>as.filter(a=>!a.closest('dialog')&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[])
 for(const path of ["/sitemap.xml","/robots.txt","/og.png","/skills.svg"])assert.equal((await p.request.get(origin+path)).status(),200)
 await scan("dark")
 await click("Pause mesh")
 await click("Play mesh")
 await click("Show advanced skills")
 const skills = await p.locator(".skill-row button").allTextContents()
 assert.equal(new Set(skills).size,skills.length)
 for(const skill of skills){
   await p.locator(".skill-row").getByRole("button",{name:skill,exact:true}).click()
   assert.equal(await p.locator("#skill-evidence h3").innerText(),skill)
   const results=await p.locator("#skill-evidence .result").evaluateAll(nodes=>nodes.map(a=>a.href))
   assert(results.length && results.every(url=>links.includes(url)),skill)
 }
 report.checks.push("mesh controls",skills.length+" skill mappings")
 await p.evaluate(()=>history.replaceState(null,"","/"))
 await click("Toggle theme")
 await p.reload({waitUntil:"networkidle"})
 assert.equal(await p.locator("html").getAttribute("data-theme"),"light")
 await scan("light")
 await click("Contests")
 await p.locator(".contest output").waitFor()
 await scan("light contest")
 await p.locator(".contest input").press("Home")
 assert.equal(await p.locator(".contest input").inputValue(),"0")
 await click("Activity")
 await click("Toggle theme")
 assert.equal(await p.locator("html").getAttribute("data-theme"),"oled")
 await scan("oled")
 await click("Toggle theme")
 for(const [name,n] of [["AI & ML",7],["Full stack",8],["Systems",3],["Live demos",8],["All",11]]){
 await click(name);assert.equal(await p.locator("article").count(),n)}
 await p.locator(".quick summary").first().click();await p.locator('.quick p').first().waitFor()
 await click("Topics");await click("Contests");await p.locator(".contest output").waitFor();await scan("contest");await click("Activity")
 await p.keyboard.press("Control+k");await p.locator("dialog[open] input").fill("XGBoost");await p.keyboard.press("ArrowDown");await p.keyboard.press("Enter");await p.locator(".evidence .result").filter({hasText:"Stock Market Analyzer"}).waitFor()
 await p.keyboard.press("Control+k");await p.locator("dialog[open] input").fill("Rangmanch");assert.equal(await p.locator("dialog[open] a").count(),1);await p.keyboard.press("Escape")
 await click("RAG");await p.locator(".evidence .result").filter({hasText:"Text to Learn"}).waitFor()
 await click("Copy email");await p.getByText("Copied ✓",{exact:true}).waitFor()
 const [d]=await Promise.all([p.waitForEvent("download"),p.locator("header a[download]").click()])
 assert.deepEqual(await readFile(await d.path()),await readFile("public/resume.pdf"))
 await p.setViewportSize({width:375,height:812});await click("Open navigation");await p.locator('dialog[open] a[href="#contact"]').click();await p.waitForURL("**/#contact")
 await scan("mobile")
 await p.emulateMedia({reducedMotion:"reduce"})
 assert.equal(await p.locator(".orbit canvas").evaluate(e=>getComputedStyle(e).animationName),"none")
 report.checks.push("anchors","theme persistence","filters","notes","charts","palette and keyboard","skills","email copy","PDF bytes","mobile navigation","reduced motion")
 for(const url of links){
 const response=await p.goto(url,{waitUntil:"networkidle"});assert.equal(response.status(),200)
 assert.deepEqual(await p.locator("main a[href^='#']").evaluateAll(as=>as.filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[])
 assert(links.includes(await p.locator("main .next").evaluate(a=>a.href)))
 assert.equal(await p.locator("main .back").getAttribute("href"),"/#projects")
 await sizes(url.split('/').pop())
 assert.equal(await p.locator("link[rel=canonical]").getAttribute("href"),url.replace(origin,"https://vishal-yadav-3406.vercel.app"))
 await p.locator(".flow button").last().click();assert.equal(await p.locator(".flow button").last().getAttribute("aria-pressed"),"true")
 if(await p.locator("#code").count()){await click("Copy code");await p.getByText("Copied ✓",{exact:true}).waitFor()}
 else assert.equal(await p.locator("main a.source").count(),0)
 const og=await p.locator('meta[property="og:image"]').getAttribute("content")
 const image=await p.request.get(og.replace("https://vishal-yadav-3406.vercel.app",origin))
 assert.equal(image.status(),200);assert(image.headers()["content-type"].includes("image"))
 await scan(url.split("/").pop());if(!report.cases.length){await p.setViewportSize({width:1280,height:900});await p.reload({waitUntil:"networkidle"});await p.evaluate(async()=>{window.scrollTo(0,0);await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});await p.screenshot({path:"reports/case.png",fullPage:true})}
 report.cases.push(url)
 }
 await p.route("**/api/stats",route=>route.fulfill({status:200,body:'{}'}))
 await p.goto(origin);await p.getByText(/Live refresh unavailable/).waitFor();await p.locator(".cp-card strong").first().waitFor()
 report.checks.push("invalid API fallback")
 assert.equal(report.errors.length+report.overflow.length+Object.values(report.axe).flat().length,0)
 report.passed=true
}finally{await writeFile("reports/redesign.json",JSON.stringify(report,null,2));console.log(JSON.stringify(report).slice(0,1400));await b.close()}
