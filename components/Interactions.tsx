// @ts-nocheck — vanilla DOM script ported as-is from the static page; port to React state later if needed.
"use client";
import { useEffect } from "react";

export default function Interactions() {
  useEffect(() => {
    const run = () => {
/* Isometric illustrations: flat fills, no gradients. iso(x,y,z) → screen. */
const C={top:'#ffffff',left:'#e8eef5',right:'#f3f6fa',s:'#475569'};
const A={top:'#1478c9',left:'#004a7c',right:'#0062a5',s:'#0b2347'};
const O=100,Y0=96;
const P=(x,y,z=0)=>[O+(x-y),Y0+(x+y)/2-z];
const pts=a=>a.map(p=>p.join(',')).join(' ');
const poly=(a,f)=>`<polygon points="${pts(a)}" fill="${f}" stroke="${C.s}" stroke-width="1" stroke-linejoin="round"/>`;
function box(x,y,w,d,h,z=0,c=C,cls=''){
  const t=[P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)];
  const l=[P(x,y+d,z+h),P(x+w,y+d,z+h),P(x+w,y+d,z),P(x,y+d,z)];
  const r=[P(x+w,y,z+h),P(x+w,y+d,z+h),P(x+w,y+d,z),P(x+w,y,z)];
  return `<g class="${cls}">${poly(l,c.left)}${poly(r,c.right)}${poly(t,c.top)}</g>`;
}
const line=(a,z)=>`<polyline class="flow" points="${pts(a.map(([x,y])=>P(x,y,z)))}" fill="none" stroke="#0062a5" stroke-width="1.3" stroke-dasharray="3 3"/>`;
const packet=(a,b,z,begin='0s',col='#1478c9')=>{
  const [x1,y1]=P(a[0],a[1],z),[x2,y2]=P(b[0],b[1],z);
  return `<circle class="pkt" cx="${x1}" cy="${y1}" r="2.8" fill="${col}" stroke="#fff" stroke-width="0.9" style="--dx:${x2-x1}px;--dy:${y2-y1}px;--lag:${begin}"/>`;
};
const base=box(0,0,64,64,8,0,C)+
  `<polyline points="${pts([P(6,6,8),P(58,6,8),P(58,58,8),P(6,58,8),P(6,6,8)])}" fill="none" stroke="#cbd5e1" stroke-width="1"/>`;
const Z=8;
const art={
  connect:()=>{
    const [cx,cy]=P(32,32,Z+2);
    return line([[10,46],[32,32]],Z)+line([[50,12],[32,32]],Z)+line([[12,14],[32,32]],Z)+
      packet([10,46],[32,32],Z,'0s','#1478c9')+packet([50,12],[32,32],Z,'0.08s','#8cc63e')+packet([12,14],[32,32],Z,'0.14s','#1478c9')+
      `<ellipse class="agent-orbit" cx="${cx}" cy="${cy}" rx="24" ry="11" fill="none" stroke="#8cc63e" stroke-width="1.2" stroke-dasharray="3 3"/>`+
      box(4,40,12,12,8,Z,C,'sat-w1')+box(6,8,10,10,7,Z,C,'sat-w2')+box(44,6,12,12,8,Z,C,'sat-w3')+
      box(24,24,16,16,16,Z,A,'acc iso-bob');
  },
  build:()=>{
    const [p1x,p1y]=P(16,16,Z+26),[p2x,p2y]=P(48,48,Z+26);
    return box(12,12,40,40,6,Z,C,'build-1')+
      box(12,12,40,40,6,Z+9,C,'build-2')+
      `<g class="acc build-3">${box(12,12,40,40,6,Z+18,A)}<circle cx="${p1x}" cy="${p1y}" r="2.2" fill="#8cc63e"/><circle cx="${p2x}" cy="${p2y}" r="2.2" fill="#8cc63e"/></g>`;
  },
  orch:()=>{
    const [cx,cy]=P(32,32,Z+2);
    return line([[32,32],[9,9]],Z)+line([[32,32],[49,9]],Z)+line([[32,32],[9,49]],Z)+line([[32,32],[49,49]],Z)+
      `<ellipse class="agent-orbit" cx="${cx}" cy="${cy}" rx="26" ry="12" fill="none" stroke="#8cc63e" stroke-width="1.2" stroke-dasharray="3 3"/>`+
      packet([32,32],[9,9],Z,'0s','#1478c9')+packet([32,32],[49,9],Z,'.25s','#8cc63e')+
      packet([32,32],[49,49],Z,'.5s','#1478c9')+packet([32,32],[9,49],Z,'.75s','#8cc63e')+
      box(4,4,10,10,6,Z,C,'sat-w1')+box(44,4,10,10,6,Z,C,'sat-w2')+box(44,44,10,10,6,Z,C,'sat-w3')+box(4,44,10,10,6,Z,C,'sat-w4')+
      box(24,24,16,16,14,Z,A,'acc iso-bob');
  },
  govern:()=>{
    const [x,y]=P(32,32,Z+26);
    const bow=`M${x-15} ${y}v-16a15 15 0 0 1 30 0v16`;
    return box(16,16,32,32,26,Z,A)+
      `<g class="shackle" fill="none" stroke-linecap="round">
        <path d="${bow}" stroke="${A.s}" stroke-width="6"/>
        <path d="${bow}" stroke="#e8eef5" stroke-width="3.4"/>
      </g>
      <g transform="translate(${x-16} ${y+21}) skewY(26.565)">
        <circle r="3" fill="white"/><path d="M0 0v6" stroke="white" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g transform="translate(${x+16} ${y+21}) skewY(-26.565)">
        <path class="lock-check" d="M-6 0l4 4 8-9" fill="none" stroke="#8cc63e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
  },
  deploy:()=>{
    const [x,y]=P(32,32,Z+16);
    const ring1=`<polygon class="deploy-ring" points="${pts([P(10,10,Z+16),P(54,10,Z+16),P(54,54,Z+16),P(10,54,Z+16)])}" fill="none" stroke="#1478c9" stroke-width="1.3"/>`;
    const ring2=`<polygon class="deploy-ring2" points="${pts([P(14,14,Z+16),P(50,14,Z+16),P(50,50,Z+16),P(14,50,Z+16)])}" fill="none" stroke="#8cc63e" stroke-width="1.2"/>`;
    return box(14,14,36,36,16,Z)+ring1+ring2+
      `<g class="acc deploy-arrow"><polygon points="${x},${y-46} ${x+16},${y-24} ${x+6},${y-24} ${x+6},${y-5} ${x-6},${y-5} ${x-6},${y-24} ${x-16},${y-24}" fill="#1478c9" stroke="${A.s}" stroke-width="1.1" stroke-linejoin="round"/><polygon points="${x-3},${y-5} ${x+3},${y-5} ${x},${y+3}" fill="#8cc63e"/></g>`;
  },
  scale:()=>{
    const [t1x,t1y]=P(9,51,Z+12),[t2x,t2y]=P(23,37,Z+22),[t3x,t3y]=P(37,23,Z+33),[t4x,t4y]=P(51,9,Z+45);
    return box(4,46,10,10,10,Z,C,'scale-1')+
      box(18,32,10,10,20,Z,C,'scale-2')+
      box(32,18,10,10,31,Z,C,'scale-3')+
      box(46,4,10,10,43,Z,A,'acc scale-4')+
      `<path class="trend-line" d="M${t1x} ${t1y} L${t2x} ${t2y} L${t3x} ${t3y} L${t4x} ${t4y}" fill="none" stroke="#8cc63e" stroke-width="2" stroke-linecap="round"/>`;
  },
  cloud:()=>{
    const [lx,ly]=P(22,36,Z+10),[rx,ry]=P(42,36,Z+10);
    return box(16,24,32,20,10,Z,C)+
      `<circle class="led-blink" cx="92" cy="119" r="1.7" fill="#8cc63e"/><circle class="led-blink" cx="99" cy="122" r="1.7" fill="#1478c9"/>`+
      `<line class="flow" x1="${lx}" y1="${ly}" x2="${lx}" y2="${ly-20}" stroke="#0062a5" stroke-width="1.3" stroke-dasharray="3 3"/>`+
      `<line class="flow" x1="${rx}" y1="${ry}" x2="${rx}" y2="${ry-20}" stroke="#0062a5" stroke-width="1.3" stroke-dasharray="3 3"/>`+
      `<circle class="pkt" cx="${lx}" cy="${ly}" r="2.5" fill="#1478c9" stroke="#fff" stroke-width="0.8" style="--dx:0px;--dy:-20px;animation-delay:0s"/>`+
      `<circle class="pkt" cx="${rx}" cy="${ry-20}" r="2.5" fill="#8cc63e" stroke="#fff" stroke-width="0.8" style="--dx:0px;--dy:20px;animation-delay:0.12s"/>`+
      `<g class="acc cloud-float"><path d="M68 82h62a13 13 0 0 0 2.5-25.7A19 19 0 0 0 94.5 45a16.5 16.5 0 0 0-30.8 6.8A13.5 13.5 0 0 0 68 82z" fill="#1478c9" stroke="${A.s}" stroke-width="1.3" stroke-linejoin="round"/></g>`;
  },
  decision:()=>{
    const [cx,cy]=P(32,32,Z+10),[gx,gy]=P(53,45,Z+10);
    return line([[10,14],[32,32]],Z)+line([[10,32],[32,32]],Z)+line([[10,50],[32,32]],Z)+
      line([[32,32],[53,21]],Z)+line([[32,32],[53,45]],Z)+
      packet([10,14],[32,32],Z,'1.1s','#1478c9')+packet([10,32],[32,32],Z,'1.18s','#1478c9')+packet([10,50],[32,32],Z,'1.26s','#1478c9')+
      packet([32,32],[53,21],Z,'1.38s','#8cc63e')+packet([32,32],[53,45],Z,'1.46s','#8cc63e')+
      box(6,10,8,8,6,Z,C,'sat-w1')+box(6,28,8,8,6,Z,C,'sat-w2')+box(6,46,8,8,6,Z,C,'sat-w3')+
      box(23,23,18,18,5,Z,C)+
      `<ellipse class="agent-orbit" cx="${cx}" cy="${cy}" rx="28" ry="12" fill="none" stroke="#8cc63e" stroke-width="1.3" stroke-dasharray="3 3"/>`+
      box(26,26,12,12,14,Z+5,A,'acc iso-bob')+
      box(48,16,10,10,10,Z,A,'acc scale-2')+box(48,40,10,10,10,Z,C,'scale-3')+
      `<circle class="led-blink" cx="${gx}" cy="${gy}" r="2.4" fill="#8cc63e" stroke="#fff" stroke-width="0.8"/>`;
  },
  agentic:()=>{
    const visor=pts([P(25,42,28),P(39,42,28),P(39,42,20),P(25,42,20)]);
    const [e1x,e1y]=P(29,42,24),[e2x,e2y]=P(35,42,24);
    const [ax,ay]=P(32,32,32),[sx,sy]=P(32,32,42);
    return line([[32,32],[12,48]],Z)+line([[32,32],[50,48]],Z)+
      packet([32,32],[12,48],Z,'2.2s','#1478c9')+packet([32,32],[50,48],Z,'2.32s','#8cc63e')+
      box(6,42,12,12,7,Z,C,'sat-w1')+box(44,42,12,12,7,Z,C,'sat-w2')+
      box(16,16,32,32,6,Z,C)+
      `<g class="acc iso-bob">`+
        box(22,22,20,20,18,Z+6,A)+
        `<polygon points="${visor}" fill="#0b2347" stroke="#5aaee8" stroke-width="0.9" stroke-linejoin="round"/>`+
        `<circle class="led-blink" cx="${e1x}" cy="${e1y}" r="1.8" fill="#8cc63e"/>`+
        `<circle class="led-blink" cx="${e2x}" cy="${e2y}" r="1.8" fill="#8cc63e"/>`+
        `<line x1="${ax}" y1="${ay}" x2="${sx}" y2="${sy+5}" stroke="${A.s}" stroke-width="1.4" stroke-linecap="round"/>`+
        `<path class="ai-spark" d="M${sx} ${sy-7} L${sx+2.2} ${sy-2.2} L${sx+7} ${sy} L${sx+2.2} ${sy+2.2} L${sx} ${sy+7} L${sx-2.2} ${sy+2.2} L${sx-7} ${sy} L${sx-2.2} ${sy-2.2} Z" fill="#8cc63e" stroke="${A.s}" stroke-width="0.9" stroke-linejoin="round"/>`+
      `</g>`;
  },
  talent:()=>{
    const isoRounded=(x,y,z,s,c,cls)=>{
      const [px,py]=P(x,y,z);
      return `<g transform="translate(${px},${py}) scale(${s})"><g class="${cls}">`+
        `<ellipse cx="0" cy="1" rx="10.5" ry="4.8" fill="${c.left}" opacity=".35"/>`+
        `<path d="M-10 -1 C-10 -9 -5 -13 0 -13 C5 -13 10 -9 10 -1 C10 1.8 5.5 3.6 0 3.6 C-5.5 3.6 -10 1.8 -10 -1 Z" fill="${c.right}" stroke="${c.s}" stroke-width="1.15" stroke-linejoin="round"/>`+
        `<path d="M0 -13 C5 -13 10 -9 10 -1 C10 1.8 5.5 3.6 0 3.6 Z" fill="${c.left}" opacity=".45"/>`+
        `<circle cx="0" cy="-20" r="5.6" fill="${c.top}" stroke="${c.s}" stroke-width="1.15"/>`+
        `</g></g>`;
    };
    return line([[16,46],[32,32]],Z)+line([[48,18],[32,32]],Z)+
      packet([16,46],[32,32],Z,'3.3s','#1478c9')+packet([48,18],[32,32],Z,'3.45s','#8cc63e')+
      box(22,22,20,20,4,Z,C)+
      isoRounded(16,46,Z,0.92,C,'sat-w1')+
      isoRounded(48,18,Z,0.92,C,'sat-w2')+
      isoRounded(32,32,Z+4,1.12,A,'acc iso-bob');
  }
};
document.querySelectorAll('svg[data-k]').forEach(s=>s.innerHTML=base+art[s.dataset.k]());

/* Industries */
const IND=[
 // Nathan Rimoux – https://unsplash.com/photos/AqVLU4cx8OI
 ['Pharma & Life Sciences','Where can AI take load off our quality and compliance teams?',['Document Compliance & aptCheck','QC/QA, RCA & CAPA','Clinical & R&D Analytics','Regulatory AI & Auditing'],'Transform regulated processes with AI-powered document intelligence, quality automation and data-driven insights built for pharmaceutical and life sciences environments.','Explore pharma solutions','pharma.jpg',56],
 // MChe Lee – https://unsplash.com/photos/agricultural-bank-of-china-building-1G4Xtbn6NLg
 ['Banking','Where can AI strengthen our risk and compliance operations?',['Credit & Risk Intelligence','AML & Fraud Detection','Regulatory Compliance & Audit','Customer & Transaction Intelligence'],'Modernize banking and financial operations with governed data, intelligent automation and AI-powered insights across risk, transactions, customer journeys and regulatory processes.','Explore banking solutions','banking-trees.jpg',40],
 // Brecht Corbeel – https://unsplash.com/photos/gNrjgGxZsXA
 ['Finance','Where can AI strengthen our finance and assurance operations?',['Continuous Audit & Assurance','Financial Risk Intelligence','Intelligent Finance Operations','Regulatory & Control Intelligence'],'Streamline financial operations with intelligent automation, better visibility and timely insights.','Explore finance solutions','finance-green.png',58],
 // Daniel Miksha – https://unsplash.com/photos/37mW7MvAOvU
 ['Manufacturing & Supply Chain','Where can AI cut downtime and improve planning on our lines?',['Predictive Maintenance','Demand & Supply Planning','Production Scheduling','Visual Inspection & Safety'],'Improve productivity, reduce downtime and optimize planning with AI-powered predictive maintenance, intelligent scheduling, visual analytics and supply chain intelligence.','Explore manufacturing solutions','manufacturing.jpg',50],
 // Ludovico Ceroseis – https://unsplash.com/photos/8hcIIZ8SoyU
 ['Technology & Platforms','Where can AI add value inside our products and platforms?',['GenAI Copilots & Agents','AI/ML Product Integration','Usage & Churn Analytics','AI Platforms & Accelerators'],'Embed scalable AI into digital products and platforms with Generative AI, intelligent automation, advanced analytics and cloud-native data foundations.','Explore technology solutions','technology.jpg',32]
];
const photo=document.getElementById('industry-photo');
const tabs=document.getElementById('tabs'),panel=document.getElementById('panel'),indBox=document.querySelector('.ind');
let cur=0,timer,paused=false;
function show(i){
  cur=i;
  [...tabs.children].forEach((b,j)=>b.setAttribute('aria-selected',i===j));
  const [,q,l,d,c,file,focus]=IND[i];
  photo.style.opacity='0';
  setTimeout(()=>{photo.src='/images/'+file;photo.style.objectPosition='50% '+focus+'%';photo.style.opacity='1';},160);
  panel.classList.remove('is-in');
  void panel.offsetWidth;
  panel.innerHTML=`<div class="q">${q}</div><p class="d">${d}</p><h4>Here is where we would start</h4><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="#contact">${c} →</a>`;
  panel.classList.add('is-in');
}
function startAuto(){
  clearInterval(timer);
  timer=setInterval(()=>{if(!paused)show((cur+1)%IND.length);},5500);
}
IND.forEach((r,i)=>{const b=document.createElement('button');b.role='tab';b.textContent=r[0];b.onclick=()=>{show(i);startAuto();};tabs.append(b)});
indBox.addEventListener('mouseenter',()=>paused=true);
indBox.addEventListener('mouseleave',()=>paused=false);
show(0);
startAuto();
/* Platforms 5s animated screens */
const PLATS=[
  {
    name:'Pie', brand:'Pie', sub:'Enterprise AI Assistant & Digital Workforce',
    title:'Enterprise AI Assistant & Digital Workforce',
    desc:'Connect enterprise knowledge, applications and workflows through intelligent, multimodal AI assistants that can understand, reason and act.',
    screen:`<aside class="af-side">
      <div class="af-brand"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="4" stroke="#0062a5" stroke-width="1.8"/><circle cx="9.5" cy="12" r="1.5" fill="#8cc63e"/><circle cx="14.5" cy="12" r="1.5" fill="#0062a5"/></svg><div><span>Pie</span></div></div>
      <div class="af-grp"><div class="af-nav"><div>New chat</div><div>Search chats</div></div></div>
      <div class="af-grp"><small>GPTS</small><div class="af-nav"><div class="on">Enterprise GPT</div><div>Research GPT</div><div>Policy GPT</div><div>HR Helpdesk</div></div></div>
      <div class="af-owner"><i>A</i>Admin</div>
    </aside>
    <div class="af-main">
      <div class="af-top"><div class="af-top-l"><span class="af-pill">Enterprise GPT</span><span class="af-live"><i></i>Governed</span></div><span class="af-mkt">File Library</span></div>
      <div class="pie-q">What are the key supplier risks this quarter?</div>
      <div class="pie-ans">
        <div class="pie-hdr"><span>Pie</span><span class="af-live"><i></i>Sources verified</span></div>
        <div class="pie-intro">I have analysed supplier data across your enterprise systems. Here are the key risks and actions:</div>
        <div class="pie-card pie-c1"><b>Material supplier risks identified</b><span>Component shortages and financial instability indicators.</span><small>Requires attention</small></div>
        <div class="pie-card pie-c2"><b>Supplier contracts require review</b><span>A renewal is due and service levels are below target.</span><small>Review required</small></div>
        <div class="pie-card pie-c3"><b>Compliance action requires approval</b><span>Updated due diligence for new regulatory requirements.</span><small>✓ Approved</small></div>
      </div>
      <div class="pie-bar"><span>Ask Pie anything</span><span>Auto model · External search</span></div>
    </div>`
  },
  {
    name:'aptVeri5', brand:'apt<span>veri5</span>', sub:'AI-Powered Audit, Risk & Assurance',
    title:'AI-Powered Audit, Risk & Assurance',
    desc:'Automate audit workflows, continuously monitor controls and surface risks with greater speed, coverage and traceability.',
    screen:`<aside class="af-side">
      <div class="af-brand"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 16v-4M10 16V8M15 16v-6M20 16V5" stroke="#0062a5" stroke-width="2" stroke-linecap="round"/></svg><div>apt<span>veri5</span></div></div>
      <div class="af-grp"><div class="af-nav"><div>Dashboard</div><div>Audit planning</div><div class="on">Audit execution</div><div>AuditSpace</div></div></div>
      <div class="af-grp"><small>MANAGE</small><div class="af-nav"><div>Configuration</div><div>Administration</div></div></div>
      <div class="af-owner"><i>A</i>Admin</div>
    </aside>
    <div class="af-main">
      <div class="af-top"><div class="af-top-l"><span class="af-pill">Audit execution</span></div><span class="af-mkt">AI Assistant</span></div>
      <div class="v5-top">
        <div class="v5-ring"><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="none" stroke="#e2e8f0" stroke-width="5"/><circle class="fg" cx="28" cy="28" r="24" fill="none" stroke-width="5" stroke-linecap="round"/></svg><b>100%</b><small>TESTED</small></div>
        <div class="v5-stat ok"><small>PASSED</small><b>4</b><span>of 5 controls</span></div>
        <div class="v5-stat ex"><small>EXCEPTIONS</small><b>1</b><span>open for review</span></div>
      </div>
      <div class="v5-body">
        <div class="v5-rows">
          <div class="v5-row v5-r1"><span><b>ITGC-01</b>User access review</span><span>✓</span></div>
          <div class="v5-row v5-r2"><span><b>ITGC-02</b>Change management</span><span>✓</span></div>
          <div class="v5-row v5-r3"><span><b>P2P-03</b>Three-way match</span><span>✓</span></div>
          <div class="v5-row flag"><span><b>P2P-04</b>Duplicate payments</span><span>▲</span></div>
          <div class="v5-row v5-r5"><span><b>P2P-05</b>Vendor master changes</span><span>✓</span></div>
        </div>
        <div class="v5-rep"><small>AI-ASSISTED REPORT</small><b>P2P-04 · Duplicate payments</b><p>Matching invoice pairs flagged. Finding drafted with linked evidence for the reviewer.</p><span class="af-tb gn">Evidence linked</span></div>
      </div>
    </div>`
  },
  {
    name:'aptCheck', brand:'apt<span>check</span>', sub:'AI-Powered Document Intelligence',
    title:'AI-Powered Document Intelligence',
    desc:'Automate document evaluation, grading and verification with contextual AI insights for faster, more consistent review.',
    screen:`<aside class="af-side">
      <div class="af-brand"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="#0062a5" stroke-width="1.8"/><path d="M8 12l3 3 5-5" stroke="#8cc63e" stroke-width="2" stroke-linecap="round"/></svg><div>apt<span>check</span></div></div>
      <div class="af-grp"><div class="af-nav"><div>Dashboard</div><div class="on">Evaluations</div><div>Checklists</div><div>Reports</div><div>Reviewers</div></div></div>
      <div class="af-owner"><i>QA</i>QA reviewer</div>
    </aside>
    <div class="af-main">
      <div class="af-top"><div class="af-top-l"><span class="af-pill">Batch record review</span></div><span class="af-mkt">Upload · Reviewer</span></div>
      <div class="af-head"><div><h3>Document evaluation</h3><p>Checklist scoring with a reviewer in the loop</p></div><span class="ck-pill">✓ Audit-ready export created</span></div>
      <div class="ck-body">
        <div class="ck-doc"><div class="ck-scan"></div><div class="ck-ln gn" style="width:88%"></div><div class="ck-ln" style="width:72%"></div><div class="ck-ln gn" style="width:54%"></div><div class="ck-ln am" style="width:80%"></div><div class="ck-ln" style="width:92%"></div><div class="ck-ln" style="width:66%"></div><div class="ck-ln gn" style="width:76%"></div></div>
        <div>
          <div class="ck-list">
            <div class="ck-item"><span>Document control</span><div class="ck-bar"><i></i></div></div>
            <div class="ck-item"><span>Signatures complete</span><div class="ck-bar"><i></i></div></div>
            <div class="ck-item"><span>Data integrity</span><div class="ck-bar"><i></i></div></div>
            <div class="ck-item"><span>Deviation recorded</span><div class="ck-bar bl"><i></i></div></div>
            <div class="ck-item"><span>Formatting standard</span><div class="ck-bar"><i></i></div></div>
          </div>
          <div class="ck-loop"><small>REVIEWER IN THE LOOP</small><p>One item needs a reviewer decision before export.</p><div class="ck-btns"><span>Confirm</span><span class="pri">Export report</span></div></div>
        </div>
      </div>
    </div>`
  },
  {
    name:'aptAIAgentFactory', brand:'aptAI<span>AgentFactory</span>', sub:'Enterprise AI Agent Development & Orchestration',
    title:'Enterprise AI Agent Development & Orchestration',
    desc:'Build, deploy, and scale intelligent AI agents integrated across enterprise applications, data, and workflows to automate tasks and enable smarter business execution.',
    screen:`<aside class="af-side">
      <div class="af-brand"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="5" r="3" fill="#0062a5"/><circle cx="5" cy="19" r="3" fill="#0b2347"/><circle cx="19" cy="19" r="3" fill="#8cc63e"/><path d="M12 8L6 17M12 8L18 17M8 19H16" stroke="#64748b" stroke-width="1.5"/></svg><div>aptAI<span>AgentFactory</span></div></div>
      <div class="af-grp"><small>BUILD</small><div class="af-nav"><div>Agents</div><div class="on">Workflows</div><div>Marketplace</div></div></div>
      <div class="af-grp"><small>OPERATE</small><div class="af-nav"><div>Connectors</div><div>Governance</div><div>Runs</div></div></div>
      <div class="af-budget"><b>Monthly budget</b><div class="af-bbar"><i></i></div><span>Within limit</span></div>
      <div class="af-owner"><i>BO</i>Business owner</div>
    </aside>
    <div class="af-main">
      <div class="af-top"><div class="af-top-l"><span class="af-pill">Supplier onboarding agent</span><span class="af-live"><i></i>Live</span></div><span class="af-mkt">Marketplace</span></div>
      <div class="af-head"><div><h3>Agent orchestration</h3><p>Supplier onboarding · governed run</p></div></div>
      <div class="af-canvas">
        <svg class="af-lines" viewBox="0 0 600 260" preserveAspectRatio="none">
          <path d="M180 42 H220 M380 42 H420 M300 72 V96 M380 130 H420 M500 72 V96 M500 158 V182 M420 218 H380 M220 218 H180" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
          <path class="af-line-on af-l1" d="M180 42 H220"/>
          <path class="af-line-on af-l2" d="M380 42 H420 M300 72 V96"/>
          <path class="af-line-on af-l3" d="M500 72 V96 M380 130 H420"/>
          <path class="af-line-on af-l4" d="M500 158 V182"/>
          <path class="af-line-on af-l5" d="M420 218 H380"/>
          <path class="af-line-on af-l6" d="M220 218 H180"/>
        </svg>
        <div class="af-grid">
          <div class="af-node af-n1"><div class="af-nt"><span><i class="af-ico">▸</i>REQUEST</span><i class="af-dot"></i></div><b>Onboard supplier</b></div>
          <div class="af-node af-n2"><div class="af-nt"><span><i class="af-ico dk">❖</i>ROUTING</span><i class="af-dot"></i></div><b>Orchestrator</b></div>
          <div class="af-node af-n3"><div class="af-nt"><span><i class="af-ico">▤</i>AGENT</span><i class="af-dot"></i></div><b>Document agent</b></div>
          <div class="af-node dash af-n4"><div class="af-nt"><span><i class="af-ico">⛨</i>GUARDRAILS</span></div><div class="af-guard"><i></i></div><div class="af-sub">Least privilege</div></div>
          <div class="af-node af-n5"><div class="af-nt"><span><i class="af-ico">◈</i>AGENT</span><i class="af-dot"></i></div><b>Knowledge agent</b></div>
          <div class="af-node af-n6"><div class="af-nt"><span><i class="af-ico gn">✓</i>POLICY</span><i class="af-dot"></i></div><b>Permissions check</b></div>
          <div class="af-node af-n7"><div class="af-nt"><span><i class="af-ico gn">◷</i>TRACE</span><i class="af-dot"></i></div><b>Run recorded</b></div>
          <div class="af-node af-n8"><div class="af-nt"><span><i class="af-ico">≡</i>CONNECTOR</span><i class="af-dot"></i></div><b>Update SAP record</b></div>
          <div class="af-node af-n9"><div class="af-nt"><span><i class="af-ico">●</i>HUMAN</span><i class="af-dot"></i></div><b>Approval</b><div class="af-badge"></div></div>
        </div>
      </div>
      <div class="af-trace">
        <div class="af-th"><small>EXECUTION TRACE</small><div class="af-tbadges"><span class="af-tb">Every action traceable</span><span class="af-tb gn">Within budget</span></div></div>
        <div class="af-tlist">
          <div class="af-ti af-t1"><i></i>Routed to two agents</div><div class="af-ti af-t4 am"><i></i>Paused for approval</div>
          <div class="af-ti af-t2"><i></i>Tool call: document reader</div><div class="af-ti af-t5"><i></i>Approved, run resumed</div>
          <div class="af-ti af-t3"><i></i>Policy and budget passed</div><div class="af-ti af-t6"><i></i>SAP record updated</div>
        </div>
      </div>
    </div>`
  }
];
const pTabs=document.getElementById('plat-tabs'),pInfo=document.getElementById('plat-info'),afStage=document.getElementById('af-stage'),afBtn=document.getElementById('af-toggle'),pWrap=document.querySelector('.plat-wrap');
let pCur=0,pTimer,pHover=false;
function showPlat(i){
  pCur=i;
  [...pTabs.children].forEach((b,j)=>b.setAttribute('aria-selected',i===j));
  const p=PLATS[i];
  pInfo.innerHTML=`<div class="plat-logo">${p.brand}</div><h3>${p.title}</h3><p>${p.desc}</p><a class="btn" href="#contact">Explore ${p.name} →</a>`;
  afStage.innerHTML=p.screen;
}
function startPlatAuto(){
  clearInterval(pTimer);
  pTimer=setInterval(()=>{if(!pHover&&!afStage.classList.contains('is-paused'))showPlat((pCur+1)%PLATS.length);},5000);
}
PLATS.forEach((p,i)=>{
  const b=document.createElement('button');b.className='plat-tab';b.role='tab';
  b.textContent=p.name;
  b.onclick=()=>{showPlat(i);startPlatAuto();};
  pTabs.append(b);
});
if(pWrap){
  pWrap.addEventListener('mouseenter',()=>pHover=true);
  pWrap.addEventListener('mouseleave',()=>pHover=false);
}
if(afBtn)afBtn.onclick=()=>{const p=afStage.classList.toggle('is-paused');afBtn.textContent=p?'▶':'||';};
showPlat(0);
startPlatAuto();

/* Insights — Reading Morph Cards */
const clamp01=x=>x<0?0:x>1?1:x;
const lerp=(a,b,t)=>a+(b-a)*t;
const seg=(x,a,b)=>{const t=clamp01((x-a)/(b-a));return t*t*(3-2*t)};
const springStep=(x,v,tg,om,dt)=>{const d=x-tg,c=v+om*d,e=Math.exp(-om*dt);return[tg+(d+c*dt)*e,(c-om*(d+c*dt))*e]};
const ringOffset=(j,s,n)=>j+n*Math.round((s-j)/n)-s;
const lead=(p,k)=>1-Math.pow(1-clamp01(p),k);
const inkCut=(y,h,fb)=>{const cut=Math.min(Math.max(fb-y,0),h);return[h-cut,cut]};

const INSIGHTS=[
  {
    title:'The Rise of Multi-Agent AI Systems',
    author:'Agentic AI · Aptus Research',
    synopsis:'How specialized AI agents are collaborating across workflows to improve automation, scalability, reliability and enterprise decision-making.',
    stats:[{value:'6 min',label:'Read Time'},{value:'Multi-Agent',label:'Focus'},{value:'2026',label:'Published'},{value:'Whitepaper',label:'Format',restOnly:true}],
    scenes:[
      {src:'/images/insights/school.jpg',alt:'A school of fish moving together in blue water'},
      {src:'/images/insights/robotics.jpg',alt:'Blue robotic arm on a factory floor'},
      {src:'/images/insights/network.jpg',alt:'Fiber optic cables connected to a network switch'}
    ]
  },
  {
    title:'Autonomous Oversight in Banking',
    author:'Banking · Compliance Insights',
    synopsis:'Explore how Agentic AI is moving banking compliance from reactive monitoring toward continuous, intelligent and governed oversight.',
    stats:[{value:'5 min',label:'Read Time'},{value:'Compliance',label:'Focus'},{value:'2026',label:'Published'},{value:'Briefing',label:'Format',restOnly:true}],
    scenes:[
      {src:'/images/insights/reflections.jpg',alt:'Curved glass facade reflecting stone architecture beside a green tree'},
      {src:'/images/insights/escalator.jpg',alt:'An escalator viewed from above'},
      {src:'/images/insights/fog.jpg',alt:'Upper floors of an office tower glowing through fog'}
    ]
  },
  {
    title:'Continuous Auditing in Banking',
    author:'AI-Powered Audit · aptVeri5',
    synopsis:'Why banks are moving beyond periodic sampling toward continuous transaction monitoring, real-time risk detection and always-on assurance.',
    stats:[{value:'7 min',label:'Read Time'},{value:'Assurance',label:'Focus'},{value:'2026',label:'Published'},{value:'Case Brief',label:'Format',restOnly:true}],
    scenes:[
      {src:'/images/insights/offices.jpg',alt:'Rows of illuminated windows in office towers at night'},
      {src:'/images/insights/clock.jpg',alt:'Street clock framed by towers in Canary Wharf'},
      {src:'/images/insights/servers.jpg',alt:'Green indicator lights along a row of server drives'}
    ]
  }
];

function mountMorphCard(root,item){
  const n=item.scenes.length,shown=item.stats.filter(s=>!s.restOnly);
  const statHtml=s=>`<span class="rmc-sv">${s.value}</span><span class="rmc-sl">${s.label}</span>`;
  root.className='rmc-card';root.tabIndex=0;root.setAttribute('role','group');
  root.setAttribute('aria-label',item.title+', '+item.author);
  root.innerHTML=`
    <div class="rmc-ghost rmc-ghost-a" aria-hidden="true">
      <div class="rmc-head"><div class="rmc-headtxt"><span class="rmc-t" style="font-size:21px">${item.title}</span><span class="rmc-a">${item.author}</span></div><span class="rmc-gbtn">Read article →</span></div>
      <div class="rmc-gstats">${item.stats.map((s,i)=>`<div style="position:relative">${i>0?'<span class="rmc-gdiv" style="position:absolute;left:0;top:2px;bottom:2px;width:1px"></span>':''}<div class="rmc-gstat"><span class="rmc-gs">${statHtml(s)}</span></div></div>`).join('')}</div>
    </div>
    <div class="rmc-ghost rmc-ghost-b" aria-hidden="true">
      <div class="rmc-gframe"></div>
      <div class="rmc-body"><span class="rmc-t" style="font-size:24px">${item.title}</span><span class="rmc-a">${item.author}</span><p class="rmc-syn">${item.synopsis}</p>
        <div class="rmc-foot"><div class="rmc-gstats">${shown.map(s=>`<div class="rmc-gstat"><span class="rmc-gs">${statHtml(s)}</span></div>`).join('')}</div><span class="rmc-gbtn">Read article →</span></div>
      </div>
    </div>
    <div class="rmc-frame">
      ${item.scenes.map((sc,j)=>`<img class="rmc-slide" src="${sc.src}" alt="${j===0?sc.alt:''}" loading="eager" decoding="async" draggable="false">`).join('')}
      <div class="rmc-scrim"></div>
      <div class="rmc-ctl" style="opacity:0">
        <button type="button" class="rmc-arrow rmc-prev" style="left:10px" aria-label="Previous scene"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg></button>
        <button type="button" class="rmc-arrow rmc-next" style="right:10px" aria-label="Next scene"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg></button>
        <div class="rmc-dots">${item.scenes.map((_,j)=>`<button type="button" class="rmc-dot" aria-label="Scene ${j+1}" aria-current="${j===0?'true':'false'}"></button>`).join('')}</div>
      </div>
    </div>
    <div class="rmc-live rmc-ink rmc-title" style="z-index:2"><span class="rmc-inkl"><span class="rmc-t" style="font-size:inherit">${item.title}</span></span><span class="rmc-inkd" aria-hidden="true"><span class="rmc-t" style="font-size:inherit">${item.title}</span></span></div>
    <div class="rmc-live rmc-ink rmc-author" style="z-index:2"><span class="rmc-inkl"><span class="rmc-a" style="margin-top:0">${item.author}</span></span><span class="rmc-inkd" aria-hidden="true"><span class="rmc-a" style="margin-top:0">${item.author}</span></span></div>
    <p class="rmc-live rmc-syn" style="margin:0;opacity:0;z-index:1">${item.synopsis}</p>
    ${item.stats.map(s=>`<div class="rmc-live rmc-ink rmc-stat" style="z-index:2"><span class="rmc-inkl">${statHtml(s)}</span><span class="rmc-inkd" aria-hidden="true">${statHtml(s)}</span></div>`).join('')}
    ${item.stats.slice(1).map(()=>`<div class="rmc-live rmc-div" style="width:1px;z-index:2" aria-hidden="true"></div>`).join('')}
    <div class="rmc-btnshadow" aria-hidden="true"></div>
    <button type="button" class="rmc-btn"><span class="rmc-glass"></span><span class="rmc-solid"></span><span class="rmc-bl rmc-bl-l">Read article →</span><span class="rmc-bl rmc-bl-d" aria-hidden="true">Read article →</span></button>`;

  const ghA=root.querySelector('.rmc-ghost-a'),ghB=root.querySelector('.rmc-ghost-b');
  const frame=root.querySelector('.rmc-frame'),scrim=root.querySelector('.rmc-scrim'),ctl=root.querySelector('.rmc-ctl');
  const slides=[...root.querySelectorAll('.rmc-slide')],dots=[...root.querySelectorAll('.rmc-dot')];
  const titleEl=root.querySelector('.rmc-title'),authorEl=root.querySelector('.rmc-author'),synEl=root.querySelector('.rmc-live.rmc-syn');
  const statEls=[...root.querySelectorAll('.rmc-stat')],divEls=[...root.querySelectorAll('.rmc-div')];
  const btn=root.querySelector('.rmc-btn'),btnShadow=root.querySelector('.rmc-btnshadow');
  const glass=root.querySelector('.rmc-glass'),solid=root.querySelector('.rmc-solid'),labL=root.querySelector('.rmc-bl-l'),labD=root.querySelector('.rmc-bl-d');

  let geo=null,st={m:0,mv:0,s:0,sv:0,raf:0,last:0},tg={m:0,s:0},idx=0,hovered=false,focused=false,tapped=false;
  const place=(el,b)=>{el.style.transform=`translate3d(${b.x}px,${b.y}px,0)`};
  const ink=(el,b,fb)=>{const c=inkCut(b.y,b.h,fb);el.children[0].style.clipPath=`inset(0 -40px ${c[0]}px -40px)`;el.children[1].style.clipPath=`inset(${c[1]}px -40px 0 -40px)`;};
  const at=(p,k)=>({x:lerp(p[0].x,p[1].x,k),y:lerp(p[0].y,p[1].y,k),w:lerp(p[0].w,p[1].w,k),h:lerp(p[0].h,p[1].h,k)});

  function draw(){
    if(!geo)return;
    const m=seg(st.m,0,1),mf=lead(m,1.5),mt=lead(m,2.4),mb=lead(m,3);
    const f=at(geo.frame,mf),fb=f.y+f.h;
    place(frame,f);frame.style.width=f.w+'px';frame.style.height=f.h+'px';frame.style.borderRadius=lerp(23,15,mf)+'px';
    scrim.style.opacity=String(1-seg(m,0,0.5));
    const ct=seg(m,0.9,1);ctl.style.opacity=String(ct);ctl.style.pointerEvents=ct>0.6?'auto':'none';
    slides.forEach((img,j)=>{const o=ringOffset(j,st.s,n),near=Math.abs(o)<0.999;img.style.transform=`translate3d(${near?o*f.w:2*f.w}px,0,0)`;img.style.visibility=near?'visible':'hidden';});
    const t=at(geo.title,mt);place(titleEl,t);titleEl.style.width=t.w+1+'px';titleEl.style.fontSize=lerp(21,24,mt)+'px';ink(titleEl,t,fb);
    const a=at(geo.author,mt);place(authorEl,a);authorEl.style.width=a.w+1+'px';ink(authorEl,a,fb);
    const b=at(geo.btn,mb),cut=inkCut(b.y,b.h,fb);
    place(btn,b);btn.style.width=b.w+'px';btn.style.height=b.h+'px';
    place(btnShadow,b);btnShadow.style.width=b.w+'px';btnShadow.style.height=b.h+'px';btnShadow.style.opacity=String(cut[1]/Math.max(b.h,1));
    const top=`inset(0 0 ${cut[0]}px 0)`,bot=`inset(${cut[1]}px 0 0 0)`;
    glass.style.clipPath=top;labL.style.clipPath=top;solid.style.clipPath=bot;labD.style.clipPath=bot;
    geo.stats.forEach((p,i)=>{const r=at(p,m);place(statEls[i],r);statEls[i].style.opacity=String(item.stats[i].restOnly?1-seg(m,0,0.25):1);ink(statEls[i],r,fb);});
    geo.dividers.forEach((d,i)=>{place(divEls[i],d);divEls[i].style.height=d.h+'px';divEls[i].style.opacity=String(1-seg(m,0,0.2));});
    const syn=seg(m,0.84,1);synEl.style.transform=`translate3d(${geo.synopsis.x}px,${geo.synopsis.y+(1-syn)*8}px,0)`;synEl.style.width=geo.synopsis.w+'px';synEl.style.opacity=String(syn);
  }

  function measure(){
    const cr=root.getBoundingClientRect();
    const r=el=>{if(!el)return{x:0,y:0,w:0,h:0};const q=el.getBoundingClientRect();return{x:q.left-cr.left,y:q.top-cr.top,w:q.width,h:q.height};};
    const sA=[...ghA.querySelectorAll('.rmc-gs')].map(r),sB=[...ghB.querySelectorAll('.rmc-gs')].map(r);
    let bi=0;
    const pairs=sA.map((sa,i)=>{
      if(item.stats[i].restOnly){const prev=sB[Math.max(bi-1,0)]||sa,prevA=sA[Math.max(i-1,0)];return[sa,{x:prev.x+(sa.x-prevA.x),y:prev.y,w:sa.w,h:sa.h}];}
      return[sa,sB[bi++]||sa];
    });
    geo={frame:[{x:-1,y:-1,w:cr.width+2,h:cr.height+2},r(ghB.querySelector('.rmc-gframe'))],title:[r(ghA.querySelector('.rmc-t')),r(ghB.querySelector('.rmc-t'))],author:[r(ghA.querySelector('.rmc-a')),r(ghB.querySelector('.rmc-a'))],btn:[r(ghA.querySelector('.rmc-gbtn')),r(ghB.querySelector('.rmc-gbtn'))],stats:pairs,dividers:[...ghA.querySelectorAll('.rmc-gdiv')].map(r),synopsis:r(ghB.querySelector('.rmc-syn'))};
    draw();
  }

  function kick(){
    if(st.raf)return;st.last=0;
    const step=now=>{
      const dt=st.last?Math.min((now-st.last)/1000,1/30):1/60;st.last=now;
      const mm=springStep(st.m,st.mv,tg.m,6,dt);st.m=mm[0];st.mv=mm[1];
      const ss=springStep(st.s,st.sv,tg.s,7.5,dt);st.s=ss[0];st.sv=ss[1];
      const settled=Math.abs(st.m-tg.m)<5e-4&&Math.abs(st.mv)<5e-3&&Math.abs(st.s-tg.s)<5e-4&&Math.abs(st.sv)<5e-3;
      if(settled){st.m=tg.m;st.mv=0;st.s=tg.s;st.sv=0;}
      draw();st.raf=settled?0:requestAnimationFrame(step);
    };
    st.raf=requestAnimationFrame(step);
  }
  const syncOpen=()=>{tg.m=(hovered||focused||tapped)?1:0;kick();};
  const setSlide=next=>{idx=next;tg.s=idx;const cur=((idx%n)+n)%n;dots.forEach((d,j)=>d.setAttribute('aria-current',j===cur?'true':'false'));kick();};

  root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;syncOpen();}});
  root.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovered=false;syncOpen();}});
  root.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'||e.target.closest('button'))return;tapped=!tapped;syncOpen();});
  root.addEventListener('focusin',()=>{focused=true;syncOpen();});
  root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;syncOpen();}});
  root.addEventListener('keydown',e=>{if(e.key==='Escape'){focused=false;tapped=false;syncOpen();}if((hovered||focused||tapped)&&e.key==='ArrowRight'){e.preventDefault();setSlide(idx+1);}if((hovered||focused||tapped)&&e.key==='ArrowLeft'){e.preventDefault();setSlide(idx-1);}});
  root.querySelector('.rmc-prev').onclick=e=>{e.stopPropagation();setSlide(idx-1);};
  root.querySelector('.rmc-next').onclick=e=>{e.stopPropagation();setSlide(idx+1);};
  dots.forEach((d,j)=>d.onclick=e=>{e.stopPropagation();const cur=((idx%n)+n)%n;let diff=j-cur;if(diff>n/2)diff-=n;if(diff<-n/2)diff+=n;setSlide(idx+diff);});
  btn.onclick=e=>{e.stopPropagation();location.hash='#contact';};

  new ResizeObserver(measure).observe(root);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  measure();
}

const insGrid=document.getElementById('insights-grid');
INSIGHTS.forEach(item=>{const el=document.createElement('div');insGrid.append(el);mountMorphCard(el,item);});

/* Client Results — ScrollReelTestimonials (10s auto-advance) */
const REEL_DATA=[
  {
    quote:'Migrating 700+ TB across 12,000+ tables delivered USD 15M+ ROI, 100%–300% faster queries, and a 99.6% SLA with 24×7 support.',
    author:'VP of Data Engineering · Global Banking Enterprise',
    image:'/images/banking.jpg',
    alt:'Banking data platform transformation'
  },
  {
    quote:'Cutting BI batch runtimes by 50%—from 8 hours to 4 hours—gave our telecom manufacturing lines real-time ADY% visibility and scrap reduction.',
    author:'Head of Plant Analytics · Telecom Manufacturing',
    image:'/images/manufacturing.jpg',
    alt:'Telecom manufacturing analytics'
  },
  {
    quote:'The AI-powered SOP rewriting interface streamlined our regulatory review workflow with improved readability and audit-ready change traceability.',
    author:'Director of Quality & Compliance · Global Pharma',
    image:'/images/pharma.jpg',
    alt:'Pharma regulatory compliance'
  }
];
(function mountScrollReel(){
  const host=document.getElementById('res-wrap');
  if(!host)return;
  const count=REEL_DATA.length,STEP=3*(121.33+8),centerIdx=(count-1)/2;
  const sideCells=Array.from({length:4+2*count},()=>'<div class="sr-cell" aria-hidden="true"></div>').join('');
  let midHtml='';
  for(let i=0;i<3;i++)midHtml+='<div class="sr-cell" aria-hidden="true"></div>';
  REEL_DATA.forEach((t,i)=>{
    midHtml+=`<div class="sr-feat"><img src="${t.image}" alt="${t.alt}" loading="lazy"><div class="sr-desat" aria-hidden="true"></div><div class="sr-sheen" aria-hidden="true"></div></div>`;
    if(i<count-1)midHtml+='<div class="sr-cell" aria-hidden="true"></div><div class="sr-cell" aria-hidden="true"></div>';
  });
  for(let i=0;i<3;i++)midHtml+='<div class="sr-cell" aria-hidden="true"></div>';

  host.innerHTML=`
    <div class="sr-box" role="region" aria-roledescription="carousel" aria-label="Testimonials" tabindex="0">
      <div class="sr-reel" aria-hidden="true">
        <div class="sr-cols">
          <div class="sr-col sr-c1">${sideCells}</div>
          <div class="sr-col sr-c2">${midHtml}</div>
          <div class="sr-col sr-c3">${sideCells}</div>
        </div>
      </div>
      <div class="sr-content">
        <div class="sr-qwrap">
          <svg class="sr-qicon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.58 17.32C3.55 16.23 3 15 3 13.01c0-3.5 2.46-6.64 6.03-8.19l.9 1.38c-3.34 1.8-4 4.15-4.25 5.62.54-.28 1.24-.38 1.93-.31 1.8.17 3.23 1.65 3.23 3.49a3.5 3.5 0 0 1-3.5 3.5c-1.07 0-2.1-.49-2.75-1.18zm10 0C13.55 16.23 13 15 13 13.01c0-3.5 2.46-6.64 6.03-8.19l.9 1.38c-3.34 1.8-4 4.15-4.25 5.62.54-.28 1.24-.38 1.93-.31 1.8.17 3.23 1.65 3.23 3.49a3.5 3.5 0 0 1-3.5 3.5c-1.07 0-2.1-.49-2.75-1.18z"/></svg>
          <div class="sr-stage" aria-live="polite">
            <div class="sr-ghost" aria-hidden="true"><p class="sr-quote"></p><p class="sr-author"></p></div>
            <div class="sr-live"></div>
          </div>
        </div>
        <div class="sr-ctrl">
          <button type="button" class="sr-btn sr-prev" aria-label="Previous testimonial"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 2.5 3.5 6l4 3.5"/></svg></button>
          <button type="button" class="sr-btn sr-next" aria-label="Next testimonial"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 2.5 4 3.5-4 3.5"/></svg></button>
        </div>
      </div>
    </div>`;

  const box=host.querySelector('.sr-box'),c1=host.querySelector('.sr-c1'),c2=host.querySelector('.sr-c2'),c3=host.querySelector('.sr-c3');
  const ghostQ=host.querySelector('.sr-ghost .sr-quote'),ghostA=host.querySelector('.sr-ghost .sr-author'),live=host.querySelector('.sr-live');
  const prevBtn=host.querySelector('.sr-prev'),nextBtn=host.querySelector('.sr-next');
  let index=0,animating=false,mounted=false,hover=false,autoTimer;

  const charsHtml=(text,start)=>{
    let idx=start;
    return text.split(' ').map((w,wi,arr)=>{
      const spans=Array.from(w).map(ch=>`<span class="sr-char" style="animation-delay:${(idx++)*6}ms">${ch}</span>`).join('');
      if(wi<arr.length-1)idx++;
      return `<span class="sr-word">${spans}</span>`;
    }).join(' ');
  };

  function renderText(i){
    const t=REEL_DATA[i];
    ghostQ.textContent=t.quote;ghostA.textContent=t.author;
    live.classList.remove('sr-exit');
    live.innerHTML=`<p class="sr-quote">${charsHtml(t.quote,0)}</p><p class="sr-author">${charsHtml(t.author,t.quote.length+6)}</p>`;
  }

  function setCols(i){
    const midY=(centerIdx-i)*STEP,sideY=-midY;
    const tr=mounted?'transform 800ms cubic-bezier(0.65,0,0.35,1)':'none';
    [c1,c3].forEach(c=>{c.style.transition=tr;c.style.transform=`translateY(${sideY}px)`;});
    c2.style.transition=tr;c2.style.transform=`translateY(${midY}px)`;
    prevBtn.disabled=i===0;nextBtn.disabled=i===count-1;
  }

  function goTo(next){
    if(animating||next===index)return;
    animating=true;index=next;
    setCols(next);
    live.classList.add('sr-exit');
    setTimeout(()=>renderText(next),240);
    setTimeout(()=>{animating=false;},800);
  }

  function startAuto(){
    clearInterval(autoTimer);
    autoTimer=setInterval(()=>{if(!hover)goTo((index+1)%count);},10000);
  }

  setCols(0);renderText(0);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{mounted=true;}));
  prevBtn.onclick=()=>{if(index>0){goTo(index-1);startAuto();}};
  nextBtn.onclick=()=>{if(index<count-1){goTo(index+1);startAuto();}};
  box.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'&&index<count-1){e.preventDefault();goTo(index+1);startAuto();}
    if(e.key==='ArrowLeft'&&index>0){e.preventDefault();goTo(index-1);startAuto();}
  });
  box.addEventListener('mouseenter',()=>hover=true);
  box.addEventListener('mouseleave',()=>hover=false);
  startAuto();
})();
    };
    run();
  }, []);
  return null;
}
