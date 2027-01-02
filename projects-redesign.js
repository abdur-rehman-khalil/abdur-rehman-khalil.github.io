/* Approved Project redesign — outside card + inside case-study detail. Preserves all other sections. */
(function(){
'use strict';
function init(){
var sec=document.getElementById('projects');
if(!sec||sec.dataset.prjDone)return;
sec.dataset.prjDone='1';
var live='https://abdur-rehman-khalil.github.io/home-soc-dashboard/';
var gh='https://github.com/abdur-rehman-khalil/home-soc-dashboard';
var css='
#projects .prj,#projects .prj *,.prj-modal,.prj-modal *{box-sizing:border-box}
#projects .prj-head{max-width:900px;margin-bottom:28px}
#projects .prj-tag{letter-spacing:.28em;font-size:12px;font-weight:900;color:#22d3ee;text-transform:uppercase}
#projects .prj-head h2{margin:10px 0 12px;color:#fff;font-size:clamp(34px,4.5vw,54px)!important;line-height:1.08!important}
#projects .prj-head p{margin:0;color:#b6c9dd;line-height:1.7;font-size:17px}
#projects .prj-card{background:linear-gradient(145deg,#081d33,#04101f 58%,#062033);border:1px solid rgba(34,211,238,.45);border-radius:26px;padding:clamp(20px,3.5vw,40px);box-shadow:0 24px 60px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.06);color:#dbeafe;overflow:hidden;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
#projects .prj-card:hover{transform:translateY(-6px);border-color:rgba(103,232,249,.85);box-shadow:0 34px 74px rgba(0,0,0,.5),0 0 0 1px rgba(34,211,238,.18),0 18px 44px rgba(8,145,178,.22)}
#projects .prj-top{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(22px,3.5vw,42px);align-items:start}
#projects .prj-shot{position:relative;margin:0;background:#010711;border:1px solid rgba(103,232,249,.38);border-radius:18px;overflow:hidden;min-width:0}
#projects .prj-shot img{display:block;width:100%;height:auto;object-fit:contain;background:#010711}
#projects .prj-live{position:absolute;top:14px;left:14px;display:inline-flex;align-items:center;gap:8px;padding:8px 13px;border-radius:999px;background:rgba(2,20,16,.88);border:1px solid rgba(52,211,153,.75);color:#6ee7b7;font-size:11px;font-weight:900;letter-spacing:.16em}
#projects .prj-live i{width:8px;height:8px;border-radius:50%;background:#34d399;box-shadow:0 0 12px #34d399}
#projects .prj-kicker{letter-spacing:.24em;font-size:12px;font-weight:900;color:#67e8f9;text-transform:uppercase}
#projects .prj-card h3{margin:12px 0 14px;color:#fff;font-size:clamp(30px,3.6vw,46px)!important;line-height:1.12!important;letter-spacing:-.02em}
#projects .prj-desc{margin:0;color:#c3d6e8;line-height:1.72;font-size:16px}
#projects .prj-proves{margin-top:22px;padding:18px 20px;border:1px solid rgba(103,232,249,.26);border-radius:16px;background:rgba(8,47,73,.42)}
#projects .prj-proves h4,#projects .prj-features h4{margin:0 0 12px;color:#67e8f9;letter-spacing:.16em;font-size:13px!important;text-transform:uppercase}
#projects .prj-proves ul{margin:0;padding-left:20px;color:#d7e7f5;line-height:1.65;font-size:14.5px}
#projects .prj-proves li{margin:6px 0}
#projects .prj-chips{display:flex;flex-wrap:wrap;gap:9px;margin-top:20px}
#projects .prj-chip{padding:8px 13px;border-radius:999px;border:1px solid rgba(103,232,249,.4);background:rgba(8,47,73,.55);color:#cffafe;font-size:13px;font-weight:750}
#projects .prj-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid rgba(103,232,249,.3);border-radius:16px;overflow:hidden;background:rgba(2,12,24,.6);margin-top:30px}
#projects .prj-stat{padding:20px 14px;text-align:center;border-right:1px solid rgba(103,232,249,.2);min-width:0}
#projects .prj-stat:last-child{border-right:0}
#projects .prj-stat b{display:block;color:#fff;font-size:clamp(22px,3vw,34px);line-height:1.1;overflow-wrap:anywhere}
#projects .prj-stat span{display:block;margin-top:7px;color:#93b4cc;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;line-height:1.45}
#projects .prj-features{margin-top:28px}
#projects .prj-feat-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
#projects .prj-feat{padding:17px;border-radius:15px;background:rgba(8,32,54,.75);border:1px solid rgba(103,232,249,.24);min-width:0}
#projects .prj-feat b{display:block;color:#fff;font-size:14.5px;line-height:1.4;margin-bottom:7px}
#projects .prj-feat span{color:#a9c2d8;font-size:13px;line-height:1.55}
#projects .prj-btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}
#projects .prj-btn,.prj-modal .prj-btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:13px 24px;border-radius:12px;font-weight:850;text-decoration:none!important;cursor:pointer;font:inherit;transition:transform .2s,filter .2s}
#projects .prj-btn.primary,.prj-modal .prj-btn.primary{background:linear-gradient(90deg,#0891b2,#06b6d4);color:#fff!important;border:1px solid #67e8f9}
#projects .prj-btn.outline,.prj-modal .prj-btn.outline{background:rgba(8,47,73,.55);color:#a5f3fc!important;border:1px solid rgba(103,232,249,.6)}
#projects .prj-btn:hover,.prj-modal .prj-btn:hover{transform:translateY(-2px);filter:brightness(1.13)}
.prj-modal{position:fixed;inset:0;z-index:9999;display:none;align-items:flex-start;justify-content:center;padding:22px;background:rgba(1,6,14,.82);backdrop-filter:blur(6px);overflow-y:auto}
.prj-modal.open{display:flex}
.prj-dialog{position:relative;width:min(1180px,100%);margin:auto;background:linear-gradient(155deg,#081d33,#04101f 55%,#062033);border:1px solid rgba(34,211,238,.55);border-radius:26px;padding:clamp(22px,4vw,46px);color:#dbeafe;box-shadow:0 34px 90px rgba(0,0,0,.65)}
.prj-close{position:sticky;top:0;float:right;z-index:2;width:44px;height:44px;border-radius:50%;border:1px solid rgba(103,232,249,.65);background:#06263d;color:#cffafe;font-size:24px;cursor:pointer;line-height:1}
.prj-dialog .prj-tag{letter-spacing:.28em;font-size:12px;font-weight:900;color:#22d3ee}
.prj-dialog h3{margin:12px 54px 14px 0;color:#fff;font-size:clamp(30px,4.4vw,50px);line-height:1.1}
.prj-dialog .prj-intro{max-width:920px;color:#c3d6e8;line-height:1.72;font-size:16.5px;margin:0 0 26px}
.prj-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.prj-panel{background:rgba(8,32,54,.75);border:1px solid rgba(103,232,249,.26);border-radius:17px;padding:21px;min-width:0}
.prj-panel h4{margin:0 0 11px;color:#67e8f9;letter-spacing:.15em;font-size:13px;text-transform:uppercase}
.prj-panel p,.prj-panel li{color:#c9dcee;line-height:1.68;font-size:14.5px}
.prj-panel p{margin:0}.prj-panel ul{margin:0;padding-left:19px}.prj-panel li{margin:7px 0}
.prj-sec-title{margin:34px 0 16px;color:#fff;font-size:22px}
.prj-arch{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr auto 1fr;align-items:center;gap:10px}
.prj-step{text-align:center;padding:17px 8px;border-radius:14px;background:linear-gradient(145deg,rgba(8,145,178,.3),rgba(8,47,73,.7));border:1px solid rgba(103,232,249,.38);color:#fff;font-weight:850;line-height:1.35;min-width:0}
.prj-arrow{color:#22d3ee;font-size:22px;font-weight:900}
.prj-mstats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:1px solid rgba(103,232,249,.3);border-radius:16px;overflow:hidden;background:rgba(2,12,24,.6);margin-top:26px}
.prj-mstats .prj-stat{padding:19px 12px;text-align:center;border-right:1px solid rgba(103,232,249,.2);min-width:0}
.prj-mstats .prj-stat:last-child{border-right:0}
.prj-mstats b{display:block;color:#fff;font-size:clamp(21px,3vw,32px)}
.prj-mstats span{display:block;margin-top:6px;color:#93b4cc;font-size:11px;letter-spacing:.07em;text-transform:uppercase;line-height:1.45}
.prj-shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.prj-shot2{margin:0;background:#020b16;border:1px solid rgba(103,232,249,.34);border-radius:17px;overflow:hidden;min-width:0}
.prj-shot2 a{display:block;background:#010711}
.prj-shot2 img{display:block;width:100%;height:auto;object-fit:contain;background:#010711}
.prj-shot2 figcaption{padding:15px 17px 17px}
.prj-shot2 figcaption b{display:flex;justify-content:space-between;gap:10px;color:#fff;font-size:15px;line-height:1.4}
.prj-shot2 figcaption b em{font-style:normal;color:#67e8f9;white-space:nowrap;font-size:12px}
.prj-shot2 figcaption span{display:block;margin-top:8px;color:#9db8cf;font-size:13px;line-height:1.58}
.prj-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.prj-note{border-left:4px solid #f59e0b;background:rgba(120,53,15,.2)}
.prj-note h4{color:#fcd34d}
.prj-dialog .prj-btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}
@media(max-width:1020px){#projects .prj-top{grid-template-columns:1fr}#projects .prj-feat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.prj-shots,.prj-grid3{grid-template-columns:1fr}.prj-mstats{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:680px){#projects .prj-stats{grid-template-columns:1fr 1fr}#projects .prj-stat{border-bottom:1px solid rgba(103,232,249,.2)}#projects .prj-feat-grid,.prj-grid2{grid-template-columns:1fr}#projects .prj-btn,.prj-modal .prj-btn{flex:1 1 100%}.prj-arch{grid-template-columns:1fr}.prj-arrow{transform:rotate(90deg);text-align:center}.prj-mstats{grid-template-columns:1fr 1fr}.prj-modal{padding:10px}.prj-dialog{border-radius:19px}}
';
var st=document.createElement('style');st.id='projects-redesign-style';st.textContent=css;document.head.appendChild(st);
sec.innerHTML=
'<div class="prj"><div class="prj-head"><div class="prj-tag">Featured Project</div><h2>Live Case Study</h2><p>One flagship build, presented honestly as a professional case study: what it monitors, how the training simulator works, where the evidence is — and where its limits are.</p></div>'+
'<article class="prj-card" aria-label="Featured project: Home SOC Dashboard and SOC Simulator"><div class="prj-top">'+
'<figure class="prj-shot"><img src="01_home_soc_dashboard_overview.jpg" alt="Home SOC Dashboard overview, full uncropped screenshot" loading="lazy"><span class="prj-live"><i></i>LIVE PROJECT</span></figure>'+
'<div><div class="prj-kicker">★ Featured Project</div><h3>Home SOC Dashboard &amp; SOC Simulator</h3>'+
'<p class="prj-desc">A live home-network monitoring dashboard paired with a separate SOC operations simulator. The live side surfaces real home-network and Windows security signals in one place; the simulator provides a safe queue of training incidents to practise the full Level L1 analyst workflow — triage, investigation, containment decisions and reporting — without touching real systems.</p>'+
'<div class="prj-proves"><h4>What this project proves</h4><ul><li>Real values from my own home network and Windows logs, presented live.</li><li>Local, rule-based AI-assisted triage — not an external LLM and not a cloud model.</li><li>A training simulator kept clearly separate from live monitoring.</li><li>Verifiable evidence: a live dashboard and a public GitHub repository.</li></ul></div>'+
'<div class="prj-chips"><span class="prj-chip">Python</span><span class="prj-chip">HTML/CSS</span><span class="prj-chip">JavaScript</span><span class="prj-chip">GitHub Pages</span><span class="prj-chip">Leaflet Map</span><span class="prj-chip">Windows Logs</span><span class="prj-chip">Local AI Rules</span></div></div></div>'+
'<div class="prj-stats"><div class="prj-stat"><b>100</b><span>Training Incidents</span></div><div class="prj-stat"><b>5,052</b><span>Simulator Assets</span></div><div class="prj-stat"><b>L1</b><span>Local AI Triage</span></div><div class="prj-stat"><b>Triage→Report</b><span>Full Workflow</span></div></div>'+
'<div class="prj-features"><h4>Key Features</h4><div class="prj-feat-grid">'+
'<div class="prj-feat"><b>Live Monitoring</b><span>Home-network and Windows signals in one live dashboard.</span></div>'+
'<div class="prj-feat"><b>Simulator Queue</b><span>100 training incidents with priority and SLA-style handling.</span></div>'+
'<div class="prj-feat"><b>SIEM Explorer</b><span>Search and review security events to support investigation.</span></div>'+
'<div class="prj-feat"><b>AI Triage</b><span>Local, rule-based L1 guidance — no external LLM.</span></div>'+
'<div class="prj-feat"><b>Report Generation</b><span>Turn triage notes into a clear SOC report.</span></div></div></div>'+
'<div class="prj-btns"><button type="button" class="prj-btn primary" id="prj-open">Open Project →</button><a class="prj-btn outline" href="'+live+'" target="_blank" rel="noopener">▶ Live Dashboard</a><a class="prj-btn outline" href="'+gh+'" target="_blank" rel="noopener">View on GitHub ↗</a></div>'+
'</article></div>';
var modal=document.createElement('div');
modal.className='prj-modal';modal.id='prj-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Home SOC Dashboard and SOC Simulator — project detail');
modal.innerHTML='<div class="prj-dialog"><button type="button" class="prj-close" id="prj-close" aria-label="Close project detail">×</button>'+
'<div class="prj-tag">Featured Project · Inside the Build</div><h3>Home SOC Dashboard &amp; SOC Simulator</h3>'+
'<p class="prj-intro">A live home-network monitoring dashboard with a separate SOC training simulator, built to practise real Level L1 analyst work: monitor, triage, investigate, decide on containment, and report — with the evidence published live.</p>'+
'<div class="prj-grid3">'+
'<div class="prj-panel"><h4>Objective</h4><p>Build one demonstrable project that shows the complete SOC analyst workflow on real signals from my own home network, while giving myself a safe place to practise incident handling at volume.</p></div>'+
'<div class="prj-panel"><h4>Problem</h4><p>Home networks generate more signals than one person can review manually, and real SOC practice needs incidents to work — but practising on live systems is neither safe nor repeatable.</p></div>'+
'<div class="prj-panel"><h4>Solution</h4><p>Two clearly separated parts: a live dashboard for home-network and Windows visibility, and a simulator with 100 training incidents and 5,052 simulator assets for repeatable triage practice.</p></div></div>'+
'<h4 class="prj-sec-title">Architecture Workflow</h4><div class="prj-arch"><div class="prj-step">Home Network</div><div class="prj-arrow">→</div><div class="prj-step">Python Collector</div><div class="prj-arrow">→</div><div class="prj-step">Live Dashboard</div><div class="prj-arrow">→</div><div class="prj-step">AI Triage</div><div class="prj-arrow">→</div><div class="prj-step">SOC Report</div></div>'+
'<div class="prj-mstats"><div class="prj-stat"><b>100</b><span>Training Incidents</span></div><div class="prj-stat"><b>12</b><span>Open Incidents</span></div><div class="prj-stat"><b>48</b><span>SIEM Alerts</span></div><div class="prj-stat"><b>5,052</b><span>Simulator Assets</span></div><div class="prj-stat"><b>L1</b><span>Analyst Level</span></div></div>'+
'<h4 class="prj-sec-title">Screenshots — click for full size</h4><div class="prj-shots">'+
'<figure class="prj-shot2"><a href="01_home_soc_dashboard_overview.jpg" target="_blank" rel="noopener" aria-label="Open full-size image: Live Dashboard Overview"><img src="01_home_soc_dashboard_overview.jpg" alt="Live Dashboard Overview, full uncropped screenshot" loading="lazy"></a><figcaption><b>01 · Live Dashboard Overview <em>Full size ↗</em></b><span>Monitored assets, alert summary and home-network security posture at a glance.</span></figcaption></figure>'+
'<figure class="prj-shot2"><a href="02_soc_operations_simulator.jpg" target="_blank" rel="noopener" aria-label="Open full-size image: SOC Operations Simulator"><img src="02_soc_operations_simulator.jpg" alt="SOC Operations Simulator, full uncropped screenshot" loading="lazy"></a><figcaption><b>02 · SOC Operations Simulator <em>Full size ↗</em></b><span>100 training incidents for practising triage, investigation and response decisions.</span></figcaption></figure>'+
'<figure class="prj-shot2"><a href="03_siem_explorer_workflow.jpg" target="_blank" rel="noopener" aria-label="Open full-size image: SIEM Explorer and Workflow"><img src="03_siem_explorer_workflow.jpg" alt="SIEM Explorer and workflow, full uncropped screenshot" loading="lazy"></a><figcaption><b>03 · SIEM Explorer &amp; Workflow <em>Full size ↗</em></b><span>Searching and reviewing security events to support investigation and reporting.</span></figcaption></figure></div>'+
'<h4 class="prj-sec-title">How It Works</h4><div class="prj-grid3">'+
'<div class="prj-panel"><h4>Live Monitoring</h4><ul><li>Python collector gathers home-network and Windows security signals.</li><li>Windows logon events such as 4625 (failed logon) and 4624 (successful logon) feed the alert view.</li><li>Leaflet map and status panels present posture in one live page.</li></ul></div>'+
'<div class="prj-panel"><h4>SOC Simulator</h4><ul><li>100 training incidents in a prioritised queue with SLA-style handling.</li><li>5,052 simulator assets — a training figure, kept separate from live data.</li><li>Safe, repeatable practice for triage and containment decisions.</li></ul></div>'+
'<div class="prj-panel"><h4>AI Triage &amp; SIEM</h4><ul><li>Local, rule-based AI-assisted triage at Level L1 — no external LLM.</li><li>SIEM Explorer searches events to support each investigation.</li><li>Findings are written up into a downloadable SOC report (.txt).</li></ul></div></div>'+
'<h4 class="prj-sec-title">Outcome</h4><div class="prj-grid2">'+
'<div class="prj-panel"><h4>Results</h4><p>One live, demonstrable project covering the full workflow from first alert to a clear report, with a public dashboard and repository anyone can inspect.</p></div>'+
'<div class="prj-panel prj-note"><h4>Honest Limits</h4><p>The simulator is separate from live monitoring; its 100 incidents and 5,052 assets are training figures. The public dashboard shows no live IP addresses, there is no public upload endpoint, and some device names are inferred rather than confirmed.</p></div>'+
'<div class="prj-panel"><h4>Lesson Learned</h4><p>Separating live data from simulated data — and labelling each honestly — matters as much as the monitoring itself. Clear evidence and clear limits build trust.</p></div>'+
'<div class="prj-panel"><h4>SOC Relevance</h4><p>Directly practises the L1 core: monitoring, alert triage, SIEM searching, escalation judgement, containment decisions and incident reporting.</p></div></div>'+
'<div class="prj-btns"><a class="prj-btn primary" href="'+live+'" target="_blank" rel="noopener">▶ Live Dashboard</a><a class="prj-btn outline" href="'+gh+'" target="_blank" rel="noopener">View on GitHub ↗</a></div>'+
'</div>';
document.body.appendChild(modal);
var openBtn=document.getElementById('prj-open');
var closeBtn=document.getElementById('prj-close');
function open(){modal.classList.add('open');document.body.style.overflow='hidden';modal.scrollTop=0;closeBtn.focus();}
function close(){modal.classList.remove('open');document.body.style.overflow='';openBtn.focus();}
openBtn.addEventListener('click',open);
closeBtn.addEventListener('click',close);
modal.addEventListener('click',function(e){if(e.target===modal)close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))close();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
