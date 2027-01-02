/* Approved Security Labs redesign: four horizontal rows + inside detail modal. Reuses existing portfolio screenshots; preserves all other sections. */
(function(){
'use strict';
var CSS=[
'#labs #labsGrid{display:block!important;width:100%!important;max-width:1180px;margin:0 auto}',
'#labsGrid .lab-row{display:grid!important;width:100%!important;box-sizing:border-box;margin:0 0 20px;grid-template-columns:330px minmax(0,1fr) 168px;gap:24px;align-items:center;text-align:left;background:linear-gradient(135deg,#081a31,#061222);border:1px solid rgba(34,211,238,.35);border-radius:20px;padding:20px;box-shadow:0 10px 30px rgba(0,0,0,.35);transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;overflow:hidden}',
'#labsGrid .lab-row:hover{transform:translateY(-6px)!important;box-shadow:0 22px 48px rgba(34,211,238,.28),0 18px 40px rgba(0,0,0,.5);border-color:rgba(34,211,238,.85)}',
'#labsGrid .lab-row-media img{width:100%!important;height:205px!important;opacity:1!important;object-fit:cover;border-radius:14px;border:1px solid rgba(125,211,252,.35);display:block;background:#020617}',
'.lab-badge{display:inline-block;color:#22d3ee;border:1px solid rgba(34,211,238,.55);border-radius:999px;padding:4px 11px;font-size:12px;font-weight:800;letter-spacing:.16em;margin-bottom:10px}',
'.lab-row h3{color:#f0f9ff;font-size:28px;line-height:1.15;margin:0 0 9px}',
'.lab-row p{color:#cbd5e1;font-size:15.5px;line-height:1.65;margin:0;overflow-wrap:break-word}',
'.lab-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 12px}',
'.lab-chip{color:#a5f3fc;background:rgba(8,145,178,.16);border:1px solid rgba(34,211,238,.35);border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:600}',
'.lab-meta{color:#94a3b8;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.lab-meta b{color:#34d399}',
'.lab-open{justify-self:end;background:linear-gradient(135deg,#22d3ee,#0ea5e9);color:#02131f;border:0;border-radius:12px;padding:14px 20px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap;transition:transform .2s ease,box-shadow .2s ease}',
'.lab-open:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(34,211,238,.4)}',
'.lab-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,.86);display:none;align-items:flex-start;justify-content:center;overflow-y:auto;padding:28px 16px}',
'.lab-modal.open{display:flex}',
'.lab-panel{width:min(1120px,100%);background:linear-gradient(160deg,#081a31,#04101f);border:1px solid rgba(34,211,238,.5);border-radius:22px;padding:30px;color:#e2e8f0;box-shadow:0 30px 80px rgba(0,0,0,.65);text-align:left}',
'.lab-panel h3{color:#f0f9ff;font-size:34px;margin:6px 0 8px;line-height:1.15}.lab-panel h4{color:#67e8f9;font-size:17px;margin:0 0 10px}',
'.lab-sub{color:#bae6fd;margin:0 0 20px}.lab-close{float:right;background:rgba(34,211,238,.12);color:#a5f3fc;border:1px solid rgba(34,211,238,.5);border-radius:10px;padding:9px 14px;font-weight:800;cursor:pointer}',
'.lab-objective{background:rgba(8,145,178,.14);border-left:4px solid #22d3ee;border-radius:12px;padding:16px 18px;line-height:1.7;margin-bottom:18px}',
'.lab-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px}',
'.lab-card{background:rgba(15,23,42,.75);border:1px solid rgba(125,211,252,.28);border-radius:14px;padding:15px;line-height:1.55}',
'.lab-card span{display:block;color:#22d3ee;font-size:11.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;margin-bottom:7px}',
'.lab-shots{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:22px}.lab-shot{margin:0;overflow:hidden}',
'.lab-shot img{width:100%;height:185px;object-fit:cover;border-radius:12px;border:1px solid rgba(125,211,252,.35);display:block;background:#020617}',
'.lab-shot figcaption{color:#bae6fd;font-size:13px;font-weight:700;margin-top:8px;line-height:1.45}',
'.lab-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}',
'.lab-box{background:rgba(15,23,42,.65);border:1px solid rgba(125,211,252,.22);border-radius:14px;padding:17px;line-height:1.68}.lab-box ul{margin:0;padding-left:19px}',
'.lab-code{display:flex;flex-wrap:wrap;gap:8px}.lab-code code{color:#a5f3fc;background:#020617;border:1px solid rgba(34,211,238,.35);border-radius:8px;padding:5px 9px;font-size:13px}',
'.lab-github{display:inline-block;margin-top:22px;background:linear-gradient(135deg,#22d3ee,#0ea5e9);color:#02131f!important;border-radius:12px;padding:13px 20px;font-weight:800;text-decoration:none}',
'@media(max-width:900px){#labsGrid .lab-row{grid-template-columns:250px minmax(0,1fr)!important}.lab-open{grid-column:2;justify-self:start}.lab-cards{grid-template-columns:1fr 1fr}.lab-shots{grid-template-columns:1fr 1fr}}',
'@media(max-width:640px){#labsGrid .lab-row{grid-template-columns:1fr!important;gap:16px;padding:16px}.lab-row-media img{height:190px}.lab-open{grid-column:auto;width:100%;justify-self:stretch}.lab-panel{padding:20px 16px}.lab-panel h3{font-size:27px}.lab-cards,.lab-shots,.lab-cols{grid-template-columns:1fr}.lab-shot img{height:auto;max-height:240px}}'
].join('\n');
var RAW='https://raw.githubusercontent.com/abdur-rehman-khalil/nmap-home-lab/main/screenshots/';
var LABS=[
{badge:'LAB 01',title:'Kali Linux Home Lab',date:'30 Dec 2026',desc:'Built a safe Kali Linux virtual machine in VirtualBox and verified the system, network configuration, core Linux commands, and internet connectivity step by step.',chips:['Kali Linux','VirtualBox','Linux CLI','Network checks'],github:'https://github.com/abdur-rehman-khalil/kali-linux-home-lab',objective:'Create a safe, isolated home-lab foundation for security practice and prove that the virtual machine, user environment, and network connection all work correctly.',tool:'Kali Linux',env:'VirtualBox VM, 3072 MB RAM, 2 CPUs',focus:'Linux basics and connectivity checks',evidence:'3 terminal screenshots',did:['Created and started the Kali Linux virtual machine in VirtualBox.','Checked the current user, working directory, hostname, and system information.','Reviewed network configuration and practised creating folders and files from the terminal.','Confirmed internet connectivity with a ping test showing 0% packet loss.'],cmds:['whoami','pwd','hostname','uname -a','ip a','mkdir','touch','echo','cat','ping 8.8.8.8'],results:'The VM booted successfully, core commands worked as expected, and the connectivity check completed with 0% packet loss.',lesson:'Verify the environment before trusting any result: user, system, network, and connectivity checks prevent confusion later in an investigation.',soc:'A reliable lab VM is the foundation for safe tool practice, evidence collection, and repeatable SOC exercises.'},
{badge:'LAB 02',title:'Nmap Home Lab',date:'1 Jan 2027',desc:'Scanned only my own home router and Kali VM to discover open ports and services, then checked that the exposed services matched what a home router should provide.',chips:['Nmap','Port scanning','Service versions','Authorised only'],github:'https://github.com/abdur-rehman-khalil/nmap-home-lab',objective:'Discover hosts, open ports, and service versions on systems I own, and interpret whether the exposed services are expected.',tool:'Nmap in Kali Linux',env:'Own home network and Kali VM only',focus:'Host, port, and service discovery',evidence:'Scan screenshots in the GitHub repo',did:['Confirmed the target was my own home router before scanning.','Ran service-version detection with safe default scripts.','Compared the open ports with the services expected from a home router.','Saved and reviewed the scan output as lab evidence.'],cmds:['nmap -sV -sC <own-router>','nmap --top-ports <own-router>','nmap -sn <own-network>'],results:'Ports 53/tcp (DNS), 80/tcp (HTTP), and 443/tcp (HTTPS) were open. These were expected home-router services, with no unexpected ports exposed.',lesson:'An open port is not automatically a problem. Context matters: expected services on a known device form the baseline.',soc:'Asset and service discovery helps a SOC know what should be on the network, so new or unexpected services stand out during triage.'},
{badge:'LAB 03',title:'Cisco Packet Tracer Lab',date:'Training Lab',desc:'Built a two-network IT-PSR to IT-ISB topology in Cisco Packet Tracer, troubleshot a failed first ping, and verified end-to-end connectivity with router CLI checks.',chips:['Packet Tracer','Two-network topology','Router CLI','Ping verification'],github:'https://github.com/abdur-rehman-khalil',objective:'Build and troubleshoot a multi-device two-network topology, then prove end-to-end connectivity instead of assuming the design works.',tool:'Cisco Packet Tracer',env:'Simulated IT-PSR and IT-ISB networks',focus:'Topology, troubleshooting, and router CLI',evidence:'Topology and ping screenshots',did:['Built the IT-PSR and IT-ISB topology with routers, switches, and PCs.','Tested connectivity and treated the failed first ping as troubleshooting data.','Isolated and corrected the fault, then retested the path.','Used router CLI commands to verify interface and device state.'],cmds:['ping','show ip interface brief','show version'],results:'Connectivity between the two networks was verified with 0% packet loss. Planned next step (not completed): extend the topology with VLAN and OSPF practice.',lesson:'Methodical triage works: test, isolate the fault, fix one thing, and retest before calling a network problem solved.',soc:'Understanding routes, interfaces, and connectivity failures helps a SOC analyst separate network faults from possible security incidents.'},
{badge:'LAB 04',title:'Wireshark Home Lab',date:'2 Jan 2027',desc:'Captured and filtered my own home-network traffic in Wireshark to recognise normal ICMP, DNS, HTTP, HTTPS/TLS, and TCP SYN behaviour packet by packet.',chips:['Wireshark','Kali Linux','ICMP','DNS','HTTP vs HTTPS/TLS','TCP SYN'],github:'https://github.com/abdur-rehman-khalil/wireshark-home-lab',objective:'Learn how normal network protocols look in a packet capture so abnormal traffic can be recognised against a known baseline.',tool:'Wireshark in Kali Linux',env:'Own home network only',focus:'Packet capture and display filters',evidence:'ICMP, DNS, HTTP, TLS, and SYN captures',did:['Captured traffic generated on my own home network in Kali Linux.','Filtered ICMP echo traffic from a ping test.','Compared DNS lookups with HTTP and encrypted HTTPS/TLS sessions.','Inspected TCP SYN packets to see how connections begin.'],cmds:['icmp','dns','http','tls','tcp.flags.syn == 1'],results:'Each protocol was isolated with display filters, showing clear-text HTTP behaviour beside encrypted TLS traffic and normal DNS and ICMP patterns.',lesson:'Normal traffic must be understood first. Without a baseline, every packet looks suspicious and real anomalies are easy to miss.',soc:'Packet analysis supports SOC triage of suspicious connections, DNS activity, and encrypted-session metadata when alerts need evidence.'}
];
function imgs(card){return card?[].slice.call(card.querySelectorAll('img')).map(function(i){return i.currentSrc||i.src;}):[];}
function build(){
 var grid=document.getElementById('labsGrid');
 if(!grid||grid.dataset.redesigned)return true;
 var cards=[].slice.call(grid.querySelectorAll('.lab-pro-card'));
 if(cards.length<4)return false;
 var kali=imgs(cards[0]),packet=imgs(cards[2]);
 var shots=[
 [{src:kali[0],label:'Kali terminal - environment verification'},{src:kali[1]||kali[0],label:'Network configuration check (ip a)'},{src:kali[2]||kali[0],label:'Linux commands and connectivity practice'}],
 [{src:RAW+'02_network_and_router_scan.jpg',label:'Network and router scan'},{src:RAW+'03_top_ports_scan.jpg',label:'Top ports scan'},{src:RAW+'04_service_and_timing_scan.jpg',label:'Service and timing scan'}],
 [{src:packet[0],label:'IT-PSR / IT-ISB topology'},{src:packet[1]||packet[0],label:'Ping verification - 0% packet loss'},{src:packet[0],label:'Topology detail (full-size view)',crop:true}],
 [{src:'02_icmp.jpg',label:'ICMP ping capture'},{src:'03_dns.jpg',label:'DNS lookup capture'},{src:'05_tls.jpg',label:'HTTPS / TLS capture'}]];
 var main=[kali[0],'02_network_and_router_scan.jpg',packet[0],'02_icmp.jpg'];
 var style=document.createElement('style');style.textContent=CSS;document.head.appendChild(style);
 var head=document.querySelector('#labs .sec-head');
 if(head){var tag=head.querySelector('.tag,.sec-tag'),h=head.querySelector('h2'),intro=head.querySelector('.sec-intro,p');
  if(tag)tag.textContent='HANDS-ON PRACTICE';
  if(h)h.textContent='Security Labs';
  if(intro)intro.textContent='Four hands-on labs completed on my own systems and home network. Open a lab to see the objective, screenshots, commands, results, and SOC relevance.';}
 grid.innerHTML=LABS.map(function(l,i){
  return '<article class="lab-row"><div class="lab-row-media"><img src="'+main[i]+'" alt="'+l.title+' screenshot" loading="lazy"></div>'+
  '<div><span class="lab-badge">'+l.badge+'</span><h3>'+l.title+'</h3><p>'+l.desc+'</p>'+
  '<div class="lab-chips">'+l.chips.map(function(c){return '<span class="lab-chip">'+c+'</span>';}).join('')+'</div>'+
  '<div class="lab-meta">'+l.date+' &middot; <b>Completed</b></div></div>'+
  '<button type="button" class="lab-open" data-lab="'+i+'">Open Lab &rarr;</button></article>';
 }).join('');
 grid.dataset.redesigned='1';
 var modal=document.createElement('div');modal.className='lab-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
 document.body.appendChild(modal);
 function close(){modal.classList.remove('open');modal.innerHTML='';document.body.style.overflow='';}
 function open(i){var l=LABS[i];
  modal.innerHTML='<div class="lab-panel"><button type="button" class="lab-close">Close &times;</button>'+
  '<span class="lab-badge">'+l.badge+'</span><h3>'+l.title+'</h3><p class="lab-sub">'+l.date+' &middot; <b style="color:#34d399">Completed</b></p>'+
  '<div class="lab-objective"><h4>Objective</h4>'+l.objective+'</div>'+
  '<div class="lab-cards">'+[['Tool',l.tool],['Environment',l.env],['Focus',l.focus],['Evidence',l.evidence]].map(function(c){return '<div class="lab-card"><span>'+c[0]+'</span>'+c[1]+'</div>';}).join('')+'</div>'+
  '<h4>Screenshots - click for full size</h4><div class="lab-shots">'+shots[i].map(function(s){return '<figure class="lab-shot"><a href="'+s.src+'" target="_blank" rel="noopener"><img src="'+s.src+'" alt="'+s.label+'" loading="lazy"'+(s.crop?' style="object-position:left center;transform:scale(1.35)"':'')+'></a><figcaption>'+s.label+'</figcaption></figure>';}).join('')+'</div>'+
  '<div class="lab-cols">'+
  '<div class="lab-box"><h4>What I Did</h4><ul>'+l.did.map(function(d){return '<li>'+d+'</li>';}).join('')+'</ul></div>'+
  '<div class="lab-box"><h4>Commands / Filters</h4><div class="lab-code">'+l.cmds.map(function(c){return '<code>'+c.replace(/</g,'&lt;')+'</code>';}).join('')+'</div></div>'+
  '<div class="lab-box"><h4>Results</h4>'+l.results+'</div>'+
  '<div class="lab-box"><h4>Lesson Learned</h4>'+l.lesson+'</div>'+
  '<div class="lab-box"><h4>SOC Relevance</h4>'+l.soc+'</div>'+
  '<div class="lab-box"><h4>Evidence and Links</h4>Click a screenshot or its caption to enlarge it here. The GitHub link below is the existing repository or profile link for this lab.</div>'+
  '</div><a class="lab-github" href="'+l.github+'" target="_blank" rel="noopener">View on GitHub &nearr;</a></div>';
  modal.classList.add('open');document.body.style.overflow='hidden';modal.scrollTop=0;
  modal.querySelector('.lab-close').addEventListener('click',close);}
 grid.addEventListener('click',function(e){var b=e.target.closest('.lab-open');if(b)open(+b.dataset.lab);});
 modal.addEventListener('click',function(e){if(e.target===modal)close();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
 return true;
}
function fixAskArk(){
 var log=document.getElementById('chatLog');if(!log||log.dataset.labCountFixed)return;
 log.dataset.labCountFixed='1';
 function fix(){[].slice.call(log.querySelectorAll('*')).forEach(function(el){
  if(el.children.length===0&&/Exactly three|three hands-on|3 labs/i.test(el.textContent)){var p=el;for(var k=0;k<4&&p.parentElement&&p.parentElement!==log;k++){p=p.parentElement;if(/Lab 03/.test(p.textContent)&&p.textContent.length<2500)break;}el=p;
   el.textContent='Exactly four hands-on labs, all completed and documented with screenshots: Lab 01 Kali Linux Home Lab, Lab 02 Nmap Home Lab, Lab 03 Cisco Packet Tracer Lab, and Lab 04 Wireshark Home Lab. Open the Labs section and click Open Lab on any row for the full detail.';}});}
 new MutationObserver(fix).observe(log,{childList:true,subtree:true,characterData:true});fix();
}
function start(){var tries=0;var t=setInterval(function(){tries++;fixAskArk();if(build()||tries>40)clearInterval(t);},250);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
