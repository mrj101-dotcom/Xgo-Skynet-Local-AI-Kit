// Xgo Skynet Local AI Kit tests — run: node test.js
const fs=require('fs'),path=require('path');
const dir=__dirname;
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const readme=fs.readFileSync(path.join(dir,'README.md'),'utf8');
let pass=0,fail=0;const fails=[];
function t(name,cond){if(cond){pass++}else{fail++;fails.push(name)}}
function has(s){return html.includes(s)}
function rhas(s){return readme.includes(s)}
// structure
['<!DOCTYPE html>','lang="en-AU"','viewport','<title>Xgo Skynet Local AI Kit v1000.0</title>','class="rail"','id="home"','id="step1"','id="step2"','id="step3"','id="step4"','id="done"','</html>','v1000.0','US$19'].forEach(s=>t('html has '+s,has(s)));
// rail nav
['data-go="home"','data-go="step1"','data-go="step2"','data-go="step3"','data-go="step4"','data-go="done"','STEP 1','STEP 2','STEP 3','STEP 4'].forEach(s=>t('rail '+s,has(s)));
// step1
['Regulation watch','NOT LEGAL ADVICE','Gemini','cryptanalysis','post-quantum','tightening access','rumour, proposal, and law'].forEach(s=>t('step1 '+s,has(s)));
// step2
['TRACE Act','PROPOSED — NOT LAW','government ID','KYC','Back up model','licence','phishing','does not help evade law'].forEach(s=>t('step2 '+s,has(s)));
// step3
['Run AI locally','ollama.com/download','ollama.com/library/qwen3','Hardware checker','id="ram"','id="vram"','Recommend my model','data-os="windows"','data-os="linux"','data-os="mac"','ollama pull qwen3:4b','ollama run qwen3:4b','ollama list','ollama show qwen3:4b','qwen3:8b','Test prompts','Offline verification','Wi-Fi/ethernet OFF','install.ps1','install.sh','ollama --version'].forEach(s=>t('step3 '+s,has(s)));
// step4
['Hermes agents','Security review','Everyday tasks','Agent config','ask-before-action','never-request','11434','Safety rules','does not run agents'].forEach(s=>t('step4 '+s,has(s)));
// honesty / no fake claims
['Honest limits','not legal advice','no literal Skynet','All Rights Reserved','moelzy merges','Ask first'].forEach(s=>t('honest '+s,has(s)));
['guaranteed profit','military-grade','100% safe','download Skynet now','crack','bypass the law'].forEach(s=>t('no fake claim: '+s,!html.toLowerCase().includes(s)));
// interactive JS
['recommend(','qwen3:1.7b','qwen3:14b','localStorage','xgo-skynet-checks','clipboard','addEventListener','setOS','wireCopy'].forEach(s=>t('js '+s,has(s)));
// checklists count
const checks=(html.match(/type="checkbox"/g)||[]).length;
t('at least 20 checklist boxes ('+checks+')',checks>=20);
const copies=(html.match(/class="copy"/g)||[]).length;
t('at least 8 copy buttons ('+copies+')',copies>=8);
// files
['README.md','LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','test.js','index.html'].forEach(f=>t('file exists '+f,fs.existsSync(path.join(dir,f))));
const lic=fs.readFileSync(path.join(dir,'LICENSE'),'utf8');
t('license ARR',lic.includes('All Rights Reserved')&&lic.includes('Joel Garland'));
const contrib=fs.readFileSync(path.join(dir,'CONTRIBUTING.md'),'utf8');
t('contributing ask-first',/permission/i.test(contrib)&&/pull request/i.test(contrib));
const owners=fs.readFileSync(path.join(dir,'CODEOWNERS'),'utf8');
t('codeowners moelzy',owners.includes('@mrj101-dotcom'));
// readme + new specs
['New Xgo specifications','v1000.0','Left-hand scrolling icon rail','Phone-first','Local/offline-first','ask-first','moelzy merges','guide picture','promo video','ollama pull qwen3:4b','Honest limits','US$19'].forEach(s=>t('readme '+s,rhas(s)));
// size sanity
t('index.html > 10KB',html.length>10000);
t('index.html < 200KB single file',html.length<200000);
// no external scripts/styles (offline-first)
t('no external script src',!/<script[^>]+src=/.test(html));
t('no external stylesheet',!/<link[^>]+stylesheet/.test(html));
console.log(`Xgo Skynet Local AI Kit: ${pass}/${pass+fail} tests passed`);
if(fails.length){console.log('FAILURES:');fails.forEach(f=>console.log(' - '+f));process.exit(1)}
