'use strict';
const $ = s => document.querySelector(s);
const icons = {
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  github:'<path d="M9 21v-3.5C4.5 19 5 15 3 15m12 6v-4a3 3 0 0 0-1-2.3c3-.4 6-1.5 6-6a5 5 0 0 0-1.5-3.6 4 4 0 0 0 0-3.1c-2 0-3.5 1.3-3.5 1.3a14 14 0 0 0-6 0S7.5 2 5.5 2a4 4 0 0 0 0 3.1A5 5 0 0 0 4 8.7c0 4.5 3 5.6 6 6a3 3 0 0 0-1 2.3"/>',
  medal:'<circle cx="12" cy="9" r="6.8"/><path d="m7 14-2 8 7-3 7 3-2-8M9 9l2 2 4-4"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5q6 5 12 0v-5m4-3v7"/>',
  code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-4-13-4 16"/>',
  robot:'<circle cx="8" cy="8" r="3"/><path d="m10 6 7-3 3 3-9 5M7 11l4 7M4 21h14l-3-3H7ZM18 8v4l-2 2m2-2 3 2"/>',
  arrow:'<path d="M6 18 18 6M6 6h12v12"/>'
};
function icon(k){return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>'}
function closeMenu(){ $('#menu').setAttribute('aria-expanded','false');$('#nav').classList.remove('open') }
let lang='cn', current=0;
try { if(localStorage.getItem('lang')==='en') lang='en' } catch {}
function render(){
  const cn=lang==='cn', d=profiles[lang], info=d.info;
  const labels=cn?['教育背景','技术技能','竞赛获奖','项目经历']:['Education','Skills','Awards','Projects'];
  const ids=['education','skills','awards','projects'];
  const jump=(id,title)=>'<a href="#'+id+'">'+title+'</a>';
  document.documentElement.lang=cn?'zh-CN':'en';
  $('#nav').innerHTML=jump('home',cn?'首页':'Home')+ids.map((id,i)=>jump(id,labels[i])).join('');
  $('#lang').innerHTML=cn?'<b>中</b> / EN':'中 / <b>EN</b>';
  $('#lang').setAttribute('aria-label',cn?'Switch to English':'切换为中文');
  $('#domain').textContent=info.role;
  $('h1').innerHTML=info.name+'<span>'+(cn?'Wenjie Jiang':'姜文杰')+'</span>';
  $('#bio').textContent=info.summary;
  $('#links').innerHTML='<a href="mailto:'+info.email+'">'+icon('mail')+info.email+'</a><a href="https://'+info.github+'" target="_blank" rel="noopener">'+icon('github')+'GitHub '+icon('arrow')+'</a>';
  $('#back').textContent=cn?'返回顶部 ↑':'Back to top ↑';
  const certLink=i=>'';
  const content=[
    d.education.map(([school,major,dates])=>'<div class="degree"><i>'+icon('cap')+'</i><div><h3>'+school+'</h3><p>'+major+'</p></div><time>'+dates+'</time></div>').join(''),
    d.skills.map(([name,list],i)=>'<div class="skill"><strong>'+icon(i?'robot':'code')+name+'</strong><div>'+list.split(/、|, /).map(x=>'<span>'+x+'</span>').join('')+'</div></div>').join(''),
    '<div class="list">'+d.awards.map(([year,name,rank],i)=>'<div class="award '+(i<4?'national':'')+'"><time>'+year+'</time><div>'+name+'</div><strong>'+icon('medal')+rank+'</strong>'+(i<8?certLink(i):'<small>'+(cn?'¥1,000':'RMB 1,000')+'</small>')+'</div>').join('')+'</div>'+
    '<div class="training"><h3>'+(cn?'证书与培训':'Certifications & training')+'</h3><p>'+d.credentials[0][1]+'</p><p>'+d.credentials[1][1]+' '+certLink(8)+' <a href="https://github.com/wenjiejiang0312/InternLM-openNotebook">'+(cn?'实践记录':'Notes')+icon('arrow')+'</a></p></div>',
    d.projects.map(([title,date,lines],i)=>'<article><div><h3>'+title+'</h3><time>'+date+'</time></div><ul>'+lines.split('\n').map(line=>'<li>'+line+'</li>').join('')+'</ul>'+(i===1?'<details><summary>'+(cn?'相关论文研读':'Related reading')+'</summary><p>'+(cn?'结合双臂操作任务，对比 ACT、Diffusion Policy、3D Diffusion Policy、RDT-1B 与 OpenVLA 的模型结构和适用场景。':'I compared ACT, Diffusion Policy, 3D Diffusion Policy, RDT-1B and OpenVLA for bimanual tasks.')+'</p></details>':'')+'</article>').join('')
  ];
  $('#sections').innerHTML=ids.map((id,i)=>'<section class="chapter" id="'+id+'"><h2><small>0'+(i+1)+'</small>'+labels[i]+'</h2><div>'+content[i]+'</div></section>').join('');
  highlight();
}
function highlight(){
  let active=0;
  const links=[...document.querySelectorAll('#nav a')];
  links.forEach((link,i)=>{if($(link.hash).getBoundingClientRect().top<130)active=i});
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)active=links.length-1;
  links.forEach((link,i)=>link.classList.toggle('active',active===i));
}
window.addEventListener('scroll',highlight,{passive:true});
render();
