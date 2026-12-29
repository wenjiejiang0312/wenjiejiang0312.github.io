'use strict';
const $ = selector => document.querySelector(selector);
const {account, name: names, projects, awards, skills, email} = portfolio;
const github = 'https://github.com/' + account;
const glyph = {
  github:'<path fill="currentColor" stroke="none" d="M12 .8a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.24.78-.55v-2.12c-3.18.7-3.85-1.35-3.85-1.35-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.68 1.24 3.33.95.11-.74.4-1.24.73-1.52-2.54-.29-5.2-1.27-5.2-5.65 0-1.25.44-2.27 1.17-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17a10.97 10.97 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.63 1.58.24 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.22 5.64.41.36.78 1.05.78 2.12v3.14c0 .31.21.66.79.55A11.4 11.4 0 0 0 12 .8Z"/>',
  mail:'<rect x="2.3" y="4.5" width="19.4" height="15" rx="2.6"/><path d="m3.5 6 8.5 6.3L20.5 6"/>',
  download:'<path d="M12 3.5v11m-4.5-4.3 4.5 4.5 4.5-4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  up:'<path d="M12 21V4M5 11l7-7 7 7"/>',
  arrow:'<path d="M5 19 19 5M6 5h13v13"/>',
  more:'<path d="m6 9 6 6 6-6"/>',
  medal:'<path d="M4 3h5l4 6M20 3h-5l-4 6m-3 1L4 3m12 7 4-7"/><circle cx="12" cy="15" r="6.2"/><path d="m12 12 .8 2 2.2.2-1.7 1.4.5 2.2-1.8-1.1-1.8 1.1.5-2.2L9 14.2l2.2-.2Z" stroke="none" fill="currentColor"/>'
};
function icon(k, size=18) {
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyph[k]+'</svg>';
}
const ext=(href,text,title='')=>'<a href="'+href+'" target="_blank" rel="noopener noreferrer"'+(title?' aria-label="'+title+'"':'')+'>'+text+icon('arrow',14)+'</a>';
const headings={home:['首页','Home'],projects:['项目经历','Projects'],skills:['技术背景','Background'],awards:['竞赛获奖','Awards']};
const filters={all:['全部','All'],robotics:['机器人','Robotics'],ml:['模型微调','Fine-tuning'],tools:['开发工具','Tools']};
let lang=0, chosen='all';
try { lang=Number(localStorage.getItem('lang')==='en') } catch {}
const tr=pair=>pair[lang];

function card(p) {
  const code = p.repo ? ext(github+'/'+p.repo,icon('github',16)+'GitHub',p.repo+' · GitHub') : '';
  const demo = p.site ? ext(p.site,tr(['在线使用','Try it'])) : '';
  return '<article id="'+p.id+'" data-kind="'+p.category+'"><div class="plate"><img src="static/assets/'+p.id+'.svg" alt="" width="560" height="190"></div>'+
    '<div class="cardbody"><div class="meta">'+p.tags.join(' <span>·</span> ')+'</div>'+
    '<h3>'+tr(p.name)+'</h3><p>'+tr(p.intro)+'</p></div>'+
    '<div class="bottom"><button class="expand" type="button" aria-controls="details-'+p.id+'" aria-expanded="false">'+tr(['技术细节','Details'])+icon('more',16)+'</button>'+demo+code+'</div>'+
    '<div id="details-'+p.id+'" class="extra" hidden><ul>'+p.points.map(pair=>'<li>'+tr(pair)+'</li>').join('')+'</ul><time>'+p.date+'</time></div></article>';
}
function filter(id) {
  chosen=id;
  document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tag===id)));
  document.querySelectorAll('article').forEach(a=>{a.hidden=id!=='all' && id!==a.dataset.kind});
}
function render(){
  const expanded=[...document.querySelectorAll('article [aria-expanded="true"]')].map(b=>b.closest('article').id);
  document.documentElement.lang=lang?'en':'zh-CN';
  document.title=tr(['姜文杰 · Wenjie Jiang — 具身智能与机器人','Wenjie Jiang — Embodied AI & Robotics']);
  $('#focus').textContent=tr(portfolio.focus);
  $('h1').innerHTML=tr(names)+' <span>'+names[1-lang]+'</span>';
  $('#bio').textContent=tr(portfolio.summary);
  $('#links').innerHTML='<a href="mailto:'+email+'">'+icon('mail',20)+email+'</a>'+ext(github,icon('github',20)+'GitHub');
  $('#nav').setAttribute('aria-label',tr(['站内导航','Sections']));
  $('#menu').setAttribute('aria-label',tr(['菜单','Menu']));
  $('#nav').innerHTML=Object.keys(headings).map(k=>'<a href="#'+k+'">'+tr(headings[k])+'</a>').join('');
  $('#lang').innerHTML=lang?'<span>中</span> / <b>EN</b>':'<b>中</b> / <span>EN</span>';
  $('#lang').setAttribute('aria-label',tr(['Switch to English','切换为中文']));
  $('#download').href=tr(['resume-cn.pdf','resume-en.pdf']);
  $('#download').download=tr(['姜文杰-公开简历.pdf','Wenjie-Jiang-CV.pdf']);
  $('#download').innerHTML=icon('download',17)+tr(['下载简历','Download CV']);
  for (const id of ['projects','skills','awards']) $('#'+id+' h2').textContent=tr(headings[id]);
  $('#filters').setAttribute('aria-label',tr(['按方向筛选项目','Filter projects']));
  $('#filters').innerHTML=Object.entries(filters).map(([id,text])=>'<button type="button" data-tag="'+id+'">'+tr(text)+'</button>').join('');
  $('#grid').innerHTML=projects.map(card).join('');
  filter(chosen);
  for(const id of expanded) toggle($('#'+id+' .expand'));
  $('#stack').innerHTML=[[[ '专业','Degree' ],tr(portfolio.education)],...skills,[
    ['大模型实践','LLM training'],tr(['上海人工智能实验室 · 书生大模型实战营','Shanghai AI Laboratory · InternLM Camp'])+
    ext(github+'/'+portfolio.notebook,tr(['学习笔记','Lab notes']))]].map(([label,data])=>'<div><dt>'+tr(label)+'</dt><dd>'+data+'</dd></div>').join('');
  $('#honors').innerHTML=awards.map(([year,event,award],i)=>'<li><time>'+year+'</time><span>'+tr(event)+'</span><strong'+(i<2?' class="first"':'')+'>'+(i<2?icon('medal'):'')+tr(award)+'</strong></li>').join('');
  $('#source').innerHTML=tr(['主页源码','Site source'])+icon('arrow',13);
  $('#back').innerHTML=tr(['回到顶部','Back to top'])+icon('up',16);
  active();
}
function active(){
  const links=[...document.querySelectorAll('#nav a')];
  let current=links[0];
  for(const a of links)if($(a.hash).getBoundingClientRect().top<=110)current=a;
  if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=links.at(-1);
  for (const a of links) if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
}
function closeMenu(){ $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false') }
function toggle(button){
  const section=document.getElementById(button.getAttribute('aria-controls'));
  section.hidden=!section.hidden;
  button.setAttribute('aria-expanded',String(!section.hidden));
}
$('#lang').onclick=()=>{
  const anchor=[...document.querySelectorAll('article:not([hidden]),.chapter')].find(s=>s.getBoundingClientRect().bottom>100);
  const y=anchor?.getBoundingClientRect().top, keep=scrollY>180 && y!=null;
  lang=1-lang;
  try { localStorage.setItem('lang',lang?'en':'cn') } catch {}
  closeMenu();render();
  if(keep) window.scrollBy({top:$('#'+anchor.id).getBoundingClientRect().top-y,behavior:'instant'});
};
$('#filters').onclick=e=>{const b=e.target.closest('button');if(b)filter(b.dataset.tag)};
$('#grid').onclick=e=>{const b=e.target.closest('.expand');if(b)toggle(b)};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#nav').classList.contains('open')){closeMenu();$('#menu').focus()}});
window.addEventListener('scroll',active,{passive:true});
window.addEventListener('resize',active);
render();
if(location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView({behavior:'instant'});

// A family of projected curves. Draw once at display resolution.
function trace(){
  const surface=$('#trace');
  const ctx=surface.getContext('2d');
  if(!ctx)return;
  const pi=Math.PI, C=Math.cos, S=Math.sin;
  ctx.setTransform(2,0,0,2,0,0);
  ctx.clearRect(0,0,600,405);
  ctx.translate(306,226);
  ctx.rotate(-.21);
  const samples=matchMedia("(max-width:720px)").matches?29:63;
  for(let i=0;i<samples;i++){
    const f=i/(samples-1),q=f*pi*2;
    ctx.beginPath();
    for(let n=0;n<=560;n++){
      const t=n*pi/280;
      const r=143+43*C(q+3*t)+20*S(t*3-.3);
      const x=1.21*r*C(t);
      const y=.61*r*S(t)+44*S(2*t+.3)+36*S(q+t*3);
      ctx.lineTo(x,y);
    }
    ctx.closePath();ctx.lineWidth=samples===29?2:.95;
    ctx.strokeStyle='rgba(28,86,226,'+(.57+.32*C(q))+')';ctx.stroke();
  }
}
trace();
window.matchMedia('(max-width:720px)').addEventListener('change',trace);
