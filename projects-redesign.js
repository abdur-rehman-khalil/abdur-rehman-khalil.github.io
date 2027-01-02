/* Final approved Project design (2027-01-02) — ultra to-the-point centered outside + detailed inside. Pictures click to enlarge full-size (Project + Labs), no zoom labels. Preserves rest of page. */
(function(){
'use strict';
if(window.__pfFinal)return;window.__pfFinal=1;
var LIVE='https://abdur-rehman-khalil.github.io/home-soc-dashboard/';
var GH='https://github.com/abdur-rehman-khalil/home-soc-dashboard';
var css=`
.pf,.pf *,.pf-modal,.pf-modal *,.pf-light,.pf-light *{box-sizing:border-box}
.pf{max-width:980px;margin:0 auto;text-align:center}
.pf-card{background:linear-gradient(160deg,#081d33,#04101f 60%,#062033);border:1px solid rgba(103,232,249,.45);border-radius:28px;padding:clamp(28px,4vw,48px) clamp(20px,4vw,52px) clamp(30px,4vw,46px);box-shadow:0 24px 60px rgba(0,0,0,.45),0 0 0 1px rgba(34,211,238,.08),0 18px 44px rgba(8,145,178,.22);transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease}
.pf-card:hover{transform:translateY(-8px);border-color:rgba(103,232,249,.9);box-shadow:0 36px 80px rgba(0,0,0,.55),0 0 34px rgba(34,211,238,.28)}
.pf-eyebrow{display:flex;align-items:center;justify-content:center;gap:14px;letter-spacing:.3em;font-size:12px;font-weight:900;color:#67e8f9;text-transform:uppercase}
.pf-live{display:inline-flex;align-items:center;gap:7px;letter-spacing:.18em;padding:6px 13px;border-radius:999px;border:1px solid rgba(52,211,153,.55);background:rgba(6,40,32,.75);color:#6ee7b7;font-size:11px}
.pf-live i{width:8px;height:8px;border-radius:50%;background:#34d399;box-shadow:0 0 12px #34d399}
.pf h3{margin:18px 0 10px;color:#fff;font-size:clamp(30px,4.2vw,50px)!important;line-height:1.08;letter-spacing:-.02em}
.pf-tiny{margin:0;color:#a9c2d8;font-size:16px;letter-spacing:.04em}
.pf-frame{max-width:860px;margin:30px auto 0;text-align:left;background:#010711;border:1px solid rgba(103,232,249,.4);border-radius:18px;overflow:hidden;box-shadow:0 22px 50px rgba(0,0,0,.5)}
.pf-bar{display:flex;align-items:center;gap:8px;padding:11px 16px;background:linear-gradient(180deg,#0b2742,#071a2e);border-bottom:1px solid rgba(103,232,249,.25)}
.pf-dot{width:11px;height:11px;border-radius:50%}
.pf-url{margin-left:10px;flex:1;padding:5px 14px;border-radius:999px;background:rgba(2,16,30,.85);border:1px solid rgba(103,232,249,.22);color:#93b4cc;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pf-frame img{display:block;width:100%;height:auto;cursor:zoom-in;background:#010711}
.pf-open{margin-top:32px;display:inline-flex;align-items:center;gap:10px;padding:15px 38px;border:0;border-radius:999px;background:linear-gradient(90deg,#0891b2,#06b6d4,#22d3ee);color:#fff!important;font-size:16px;font-weight:800;letter-spacing:.02em;cursor:pointer;box-shadow:0 14px 34px rgba(8,145,178,.45);transition:transform .25s ease,filter .25s ease}
.pf-open:hover{transform:translateY(-2px);filter:brightness(1.14)}
.pf-modal{position:fixed;inset:0;z-index:9998;display:none;overflow-y:auto;padding:26px 16px;background:rgba(1,7,17,.9);backdrop-filter:blur(6px)}
.pf-modal.open{display:block}
.pf-dialog{position:relative;width:min(1120px,100%);margin:0 auto;background:linear-gradient(155deg,#081d33,#04101f 58%,#062033);border:1px solid rgba(103,232,249,.5);border-radius:26px;padding:clamp(24px,4vw,46px);box-shadow:0 34px 90px rgba(0,0,0,.65)}
.pf-close{position:sticky;top:0;float:right;z-index:3;width:44px;height:44px;border-radius:50%;border:1px solid rgba(103,232,249,.5);background:rgba(8,47,73,.85);color:#cffafe;font-size:22px;cursor:pointer}
.pf-dialog .pf-eyebrow{justify-content:flex-start}
.pf-dialog h3{margin:16px 54px 10px 0;color:#fff;font-size:clamp(29px,4.2vw,48px);line-height:1.1}
.pf-intro{max-width:900px;color:#c3d6e8;line-height:1.72;font-size:16.5px;margin:0 0 26px}
.pf-hero{margin:0 0 26px;background:#010711;border:1px solid rgba(103,232,249,.4);border-radius:18px;overflow:hidden}
.pf-hero img{display:block;width:100%;height:auto;cursor:zoom-in}
.pf-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid rgba(103,232,249,.32);border-radius:17px;overflow:hidden;background:rgba(8,32,54,.65);margin-bottom:28px}
.pf-stat{padding:20px 12px;text-align:center;border-right:1px solid rgba(103,232,249,.2)}
.pf-stat:last-child{border-right:0}
.pf-stat b{display:block;color:#fff;font-size:clamp(21px,3vw,33px);line-height:1.1}
.pf-stat span{display:block;margin-top:7px;color:#93b4cc;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;line-height:1.45}
.pf-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.pf-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.pf-panel{background:rgba(8,32,54,.75);border:1px solid rgba(103,232,249,.26);border-radius:17px;padding:21px}
.pf-panel h4{margin:0 0 11px;color:#67e8f9;letter-spacing:.15em;font-size:13px;text-transform:uppercase}
.pf-panel p,.pf-panel li{color:#c9dcee;line-height:1.68;font-size:14.5px}
.pf-panel p{margin:0}.pf-panel ul{margin:0;padding-left:19px}.pf-panel li{margin:7px 0}
.pf-sec{margin:34px 0 16px;color:#fff;font-size:22px}
.pf-arch{display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr auto 1fr;align-items:center;gap:8px}
.pf-step{text-align:center;padding:17px 8px;border-radius:14px;background:linear-gradient(145deg,rgba(8,47,73,.9),rgba(4,20,38,.9));border:1px solid rgba(103,232,249,.35);color:#e0f2fe;font-weight:750;font-size:13.5px;line-height:1.45}
.pf-step small{display:block;margin-top:6px;color:#93b4cc;font-weight:500;font-size:12px}
.pf-arrow{color:#22d3ee;font-size:22px;font-weight:900}
.pf-feats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.pf-feat{padding:18px;border-radius:15px;background:rgba(8,32,54,.75);border:1px solid rgba(103,232,249,.24)}
.pf-feat b{display:block;color:#fff;font-size:14.5px;margin-bottom:7px;line-height:1.4}
.pf-feat span{color:#a9c2d8;font-size:13px;line-height:1.58}
.pf-shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.pf-shot{margin:0;background:#010711;border:1px solid rgba(103,232,249,.32);border-radius:16px;overflow:hidden}
.pf-shot img{display:block;width:100%;height:auto;cursor:zoom-in}
.pf-shot figcaption{padding:12px 16px;color:#c9dcee;font-size:13.5px;line-height:1.5;border-top:1px solid rgba(103,232,249,.18)}
.pf-btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}
.pf-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:14px 28px;border-radius:999px;font-weight:800;font-size:15px;text-decoration:none!important;transition:transform .25s ease,filter .25s ease}
.pf-btn.primary{background:linear-gradient(90deg,#0891b2,#06b6d4,#22d3ee);color:#fff!important;box-shadow:0 12px 30px rgba(8,145,178,.4)}
.pf-btn.outline{background:rgba(8,47,73,.55);color:#a5f3fc!important;border:1px solid rgba(103,232,249,.55)}
.pf-btn:hover{transform:translateY(-2px);filter:brightness(1.13)}
.pf-light{position:fixed;inset:0;z-index:100000;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:24px;background:rgba(0,4,10,.96);cursor:zoom-out}
.pf-light.open{display:flex}
.pf-light img{max-width:97vw;max-height:90vh;width:auto;height:auto;object-fit:contain;border:1px solid rgba(103,232,249,.45);border-radius:12px;box-shadow:0 30px 90px rgba(0,0,0,.8);background:#010711}
.pf-light figcaption{color:#c9dcee;font-size:14px;text-align:center;max-width:900px;line-height:1.5}
.pf-light-x{position:fixed;top:18px;right:20px;width:46px;height:46px;border-radius:50%;border:1px solid rgba(103,232,249,.6);background:rgba(8,47,73,.9);color:#fff;font-size:24px;cursor:pointer;z-index:2}
.lab-shot img,.lab-pro-shot img,.lab-pro-thumbs img,.lab-row-media img{cursor:zoom-in} .pf-frame img{filter:brightness(1.28) saturate(1.06);transition:filter .25s ease} .pf-card:hover .pf-frame img,.pf-frame img:hover{filter:brightness(1.45) saturate(1.1)} #labsGrid .lab-row-media img{filter:brightness(1.38) saturate(1.06);transition:filter .25s ease} #labsGrid .lab-row:hover .lab-row-media img{filter:brightness(1.55) saturate(1.1)} .pf-light{padding:20px 20px 30px} .pf-light img{max-height:calc(100dvh - 135px);flex:0 1 auto;min-height:0} .pf-light figcaption{flex:none;padding-bottom:4px} body:has(.pf-light.open) .chat-launch,body:has(.pf-light.open) .chat-panel,body:has(.pf-modal.open) .chat-launch,body:has(.lab-modal.open) .chat-launch{visibility:hidden!important;pointer-events:none!important} .pf-dialog h3{line-height:1.2;padding-top:5px;overflow:visible} .lab-shot figcaption,.pf-shot figcaption{cursor:zoom-in}
@media(max-width:860px){.pf-grid3,.pf-feats{grid-template-columns:1fr}.pf-grid2,.pf-shots{grid-template-columns:1fr}.pf-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.pf-stat{border-bottom:1px solid rgba(103,232,249,.2)}.pf-arch{grid-template-columns:1fr}.pf-arrow{transform:rotate(90deg);text-align:center}}
`;
var st=document.createElement('style');st.id='pf-final-css';st.textContent=css;document.head.appendChild(st);
/* Lightbox shared by Project + Labs */
var light=document.createElement('figure');light.className='pf-light';light.setAttribute('role','dialog');light.setAttribute('aria-label','Full-size picture');
light.innerHTML='<button class="pf-light-x" type="button" aria-label="Close full-size picture">\u00d7</button><img alt=""><figcaption></figcaption>';
document.body.appendChild(light);
var limg=light.querySelector('img'),lcap=light.querySelector('figcaption');
function openLight(src,alt,cap){if(!src)return;limg.src=src;limg.alt=alt||'';lcap.textContent=cap||alt||'';lcap.style.display=lcap.textContent?'block':'none';light.classList.add('open');document.body.style.overflow='hidden';}
function closeLight(){light.classList.remove('open');limg.removeAttribute('src');if(!document.querySelector('.pf-modal.open'))document.body.style.overflow='';}
light.addEventListener('click',closeLight);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(light.classList.contains('open'))closeLight();else closeModal();}});
function cleanLabels(root){(root||document).querySelectorAll('b,span,small,h3,h4,p').forEach(function(el){var t=(el.textContent||'').trim();if(/^\+?\s*zoom$/i.test(t)||/^full size\s*\u2197?$/i.test(t)){el.remove();}else if(/screenshots\s*[\u2014-]\s*click for full size/i.test(t)&&el.children.length===0){el.textContent='Screenshots';}else if(/Full-size screenshots open in a new tab/.test(t)){el.textContent='Screenshots from my own lab environment.';}});}
document.addEventListener('click',function(e){
 var img=e.target.closest?e.target.closest('img'):null;if(!img&&e.target.closest){var holder=e.target.closest('.lab-shot,.pf-shot,.lab-pro-shot,.lab-pro-thumbs a');if(holder)img=holder.querySelector('img');}if(!img)return;
 var inPf=img.closest('.pf,.pf-modal');
 var labA=img.closest('.lab-shot a,.lab-pro-shot,.lab-pro-thumbs a,#labsGrid a[href$=".jpg"],#labsGrid a[href$=".png"],#labsGrid a[href$=".jpeg"]');
 var labImg=img.closest('.lab-row-media,.lab-shot,.lab-pro-shot,.lab-pro-thumbs');
 if(inPf||labA||labImg){e.preventDefault();e.stopPropagation();var fig=img.closest('figure');var cap=fig?fig.querySelector('figcaption'):null;var src=(labA&&labA.getAttribute('href'))||img.getAttribute('data-full')||img.currentSrc||img.src;openLight(src,img.alt,cap?cap.textContent.trim():img.alt);}
},true);
new MutationObserver(function(){cleanLabels(document);}).observe(document.body,{childList:true,subtree:true});
cleanLabels(document);
/* Project outside + inside */
function init(){
 var sec=document.getElementById('projects');if(!sec)return;
 var old=document.getElementById('prjModal');if(old)old.remove();
 var host=sec.querySelector('article')||sec.querySelector('.prj-wrap')||sec.querySelector('.pf')||sec.querySelector('.grid')||sec.querySelector('.projects-grid');
 var wrap=document.createElement('div');wrap.className='pf';
 wrap.innerHTML='<article class="pf-card">'
 +'<div class="pf-eyebrow"><span>Featured Project</span><span class="pf-live"><i></i>Live</span></div>'
 +'<h3>Home SOC Dashboard &amp; SOC Simulator</h3>'
 +'<p class="pf-tiny">Live monitoring + SOC simulator</p>'
 +'<figure class="pf-frame"><div class="pf-bar"><span class="pf-dot" style="background:#f87171"></span><span class="pf-dot" style="background:#fbbf24"></span><span class="pf-dot" style="background:#34d399"></span><span class="pf-url">abdur-rehman-khalil.github.io/home-soc-dashboard</span></div>'
 +'<img src="01_home_soc_dashboard_overview.jpg" alt="Home SOC Dashboard overview \u2014 live monitoring view"></figure>'
 +'<button class="pf-open" type="button">Open Project <span aria-hidden="true">\u2192</span></button></article>';
 if(host){host.replaceWith(wrap);}else{sec.appendChild(wrap);}Array.prototype.forEach.call(sec.querySelectorAll('h2'),function(h){if(/Live Case Study/.test(h.textContent||'')){h.style.display='none';if(h.previousElementSibling)h.previousElementSibling.style.display='none';if(h.nextElementSibling)h.nextElementSibling.style.display='none';}if((h.textContent||'').trim()==='Projects'&&h.nextElementSibling)h.nextElementSibling.style.display='none';});
 var modal=document.createElement('div');modal.className='pf-modal';modal.id='pfModal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Home SOC Dashboard and SOC Simulator project details');
 modal.innerHTML='<div class="pf-dialog"><button class="pf-close" type="button" aria-label="Close project">\u00d7</button>'
 +'<div class="pf-eyebrow"><span>Featured Project</span><span class="pf-live"><i></i>Live</span></div>'
 +'<h3>Home SOC Dashboard &amp; SOC Simulator</h3>'
 +'<p class="pf-intro">A self-built, live SOC-style dashboard for my own home network and Windows PC, plus a SOC operations simulator for practising alert triage \u2014 built to learn how monitoring, detection and response actually fit together, end to end.</p>'
 +'<figure class="pf-hero"><img src="01_home_soc_dashboard_overview.jpg" alt="Home SOC Dashboard overview"></figure>'
 +'<div class="pf-stats"><div class="pf-stat"><b>100</b><span>Training incidents</span></div><div class="pf-stat"><b>5,052</b><span>Simulator assets</span></div><div class="pf-stat"><b>L1</b><span>Local AI triage</span></div><div class="pf-stat"><b>Triage\u2192Report</b><span>Full workflow</span></div></div>'
 +'<div class="pf-grid3">'
 +'<section class="pf-panel"><h4>Objective</h4><p>Build a working SOC-style view of my own systems \u2014 real Windows events, network and router visibility \u2014 and a safe simulator to practise triage, so the skills behind the dashboard are demonstrated, not just claimed.</p></section>'
 +'<section class="pf-panel"><h4>Problem</h4><p>Home networks and personal PCs generate security-relevant events that nobody watches: failed logons, new services, DNS and connection activity. Without collection and a clear view, there is nothing to triage \u2014 and no way to practise SOC workflow on real data.</p></section>'
 +'<section class="pf-panel"><h4>Solution</h4><p>A lightweight Python collector reads Windows Event Logs and serves a localhost API; a dependency-free browser dashboard shows live status, alerts and history. A separate simulator view generates SOC scenarios for investigation practice.</p></section></div>'
 +'<h4 class="pf-sec">Architecture</h4><div class="pf-arch">'
 +'<div class="pf-step">Windows Event Logs<small>Security / System events</small></div><span class="pf-arrow">\u2192</span>'
 +'<div class="pf-step">Python Collector<small>Parses + normalises events</small></div><span class="pf-arrow">\u2192</span>'
 +'<div class="pf-step">Localhost API<small>Serves dashboard data</small></div><span class="pf-arrow">\u2192</span>'
 +'<div class="pf-step">Browser Dashboard<small>Live monitoring view</small></div><span class="pf-arrow">\u2192</span>'
 +'<div class="pf-step">SOC Simulator<small>Triage practice scenarios</small></div></div>'
 +'<h4 class="pf-sec">What I built</h4><div class="pf-feats">'
 +'<div class="pf-feat"><b>Live monitoring</b><span>Current status of my PC and home network in one clear dashboard view.</span></div>'
 +'<div class="pf-feat"><b>Alert triage workflow</b><span>Alerts presented for review, prioritisation and investigation \u2014 like a SOC queue.</span></div>'
 +'<div class="pf-feat"><b>MITRE ATT&amp;CK mapping</b><span>Activity mapped to 8 ATT&amp;CK techniques so events connect to attacker behaviour.</span></div>'
 +'<div class="pf-feat"><b>Network &amp; router scan</b><span>Visibility of devices and services on my own home network.</span></div>'
 +'<div class="pf-feat"><b>SIEM explorer workflow</b><span>Search and filter events to investigate, modelled on SIEM analyst workflow.</span></div>'
 +'<div class="pf-feat"><b>SOC simulator</b><span>Generated scenarios to practise detection, triage and response decisions safely.</span></div></div>'
 +'<h4 class="pf-sec">Screenshots</h4><div class="pf-shots">'
 +'<figure class="pf-shot"><img src="01_home_soc_dashboard_overview.jpg" alt="Home SOC Dashboard overview" loading="lazy"><figcaption>Dashboard overview \u2014 live monitoring at a glance.</figcaption></figure>'
 +'<figure class="pf-shot"><img src="02_soc_operations_simulator.jpg" alt="SOC operations simulator" loading="lazy"><figcaption>SOC operations simulator \u2014 triage practice scenarios.</figcaption></figure>'
 
 +'<figure class="pf-shot"><img src="03_siem_explorer_workflow.jpg" alt="SIEM explorer workflow" loading="lazy"><figcaption>SIEM explorer \u2014 searching and filtering events.</figcaption></figure></div>'
 +'<h4 class="pf-sec">Results</h4><div class="pf-grid2">'
 +'<section class="pf-panel"><h4>What works</h4><ul><li>Live dashboard published and reachable, with the simulator alongside it.</li><li>Real Windows events collected, normalised and shown with 24h history.</li><li>Alerts mapped to MITRE ATT&amp;CK and presented for triage.</li><li>Zero external dependencies \u2014 plain Python, HTML, CSS and JavaScript.</li></ul></section>'
 +'<section class="pf-panel"><h4>Honest lesson</h4><p>A simulator is not a real SOC: generated scenarios are cleaner than real attacker activity, thresholds need tuning against real noise, and a home network is far smaller than an enterprise estate. The value is in the workflow \u2014 collection, normalisation, triage, mapping \u2014 and knowing its limits.</p></section></div>'
 +'<h4 class="pf-sec">Relevance to a SOC role</h4><section class="pf-panel"><p>This project practises the core of Tier 1 SOC work: watching a queue, triaging alerts, investigating events in a SIEM-style explorer, mapping activity to MITRE ATT&amp;CK, and documenting what was found. It is the hands-on companion to my labs and training.</p></section>'
 +'<div class="pf-btns"><a class="pf-btn primary" href="'+LIVE+'" target="_blank" rel="noopener">Open Live Dashboard \u2197</a><a class="pf-btn outline" href="'+GH+'" target="_blank" rel="noopener">View on GitHub \u2197</a></div>'
 +'</div>';
 document.body.appendChild(modal);
 window.__pfModal=modal;
 wrap.querySelector('.pf-open').addEventListener('click',function(){modal.classList.add('open');modal.scrollTop=0;document.body.style.overflow='hidden';});
 modal.querySelector('.pf-close').addEventListener('click',closeModal);
 modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
 cleanLabels(document);
}
function closeModal(){var m=window.__pfModal;if(m)m.classList.remove('open');if(!light.classList.contains('open'))document.body.style.overflow='';}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
