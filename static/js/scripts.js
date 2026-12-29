'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const local = location.protocol === 'file:';
const languageKey = 'portfolio-language:' + location.pathname;
let profiles, current;
const tr = (zh, en) => current.en ? en : zh;

// profile.md uses headings for structure. Only known keys in the right context are metadata.
const contactKeys = {邮箱:'email', email:'email', github:'github', 主题色:'color', color:'color', 简历:'cv', cv:'cv'};
const projectKeys = {分类:'category', category:'category', 技术:'tags', tags:'tags', 时间:'date', date:'date'};
const linkPattern = /\[([^\]]+)\]\(([^()\s]+)\)/g;

function parseProfile(markdown) {
  const data = {paragraphs:[], sections:[]};
  let section, project;
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    if (!line || /^<!--.*-->$/.test(line)) continue;
    if (line.startsWith('# ')) {
      if (data.name) throw Error('双语版本之间请用单独一行 --- 分隔。');
      data.name = line.slice(2).trim();
    } else if (line.startsWith('## ')) {
      section = {title:line.slice(3).trim(), paragraphs:[], items:[], rows:[], projects:[]};
      data.sections.push(section);
      project = null;
    } else if (section && line.startsWith('### ')) {
      project = {title:line.slice(4).trim(), paragraphs:[], points:[], links:[]};
      section.projects.push(project);
    } else if (!section && line.startsWith('>')) {
      data.role = line.slice(1).trim();
    } else if (project && line.startsWith('![')) {
      const image = line.match(/^!\[([^\]]*)\]\(([^()]+)\)$/);
      if (image) project.cover = {alt:image[1], src:image[2]};
    } else if (project && line.startsWith('[') && !line.replace(linkPattern,'').replace(/[·|\s]/g,'')) {
      for (const [,text,url] of line.matchAll(linkPattern)) project.links.push({text,url});
    } else if (/^[-*] /.test(line)) {
      const entry = line.slice(2).trim();
      const pair = entry.match(/^([^：:]+)[：:]\s*(.*)$/);
      const keys = project ? projectKeys : contactKeys;
      const key = pair?.[1].trim().toLowerCase();
      if (pair && (project || !section) && Object.hasOwn(keys,key)) (project || data)[keys[key]] = pair[2];
      else if (project) project.points.push(entry);
      else if (section) section.items.push(pair && !pair[2].startsWith('//') ? pair.slice(1) : ['',entry]);
      else data.paragraphs.push(entry);
    } else if (section && line.startsWith('|')) {
      const cells = line.slice(1).replace(/\|$/,'').split('|').map(v=>v.trim());
      if (cells.length !== 3) continue;
      if (cells.every(v=>/^:?-+:?$/.test(v))) section.rows.pop(); // Omit table header
      else if (cells.some(Boolean)) section.rows.push(cells);
    } else {
      (project || section || data).paragraphs.push(line);
    }
  }
  if (!data.name) throw Error('请用「# 姓名」开始每一版。Start with “# Name”.');
  data.sections = data.sections.filter(s=>s.paragraphs.length || s.items.length || s.rows.length || s.projects.length);
  data.en = !/\p{Script=Han}/u.test([data.name, data.role, ...data.sections.map(s=>s.title)].join(''));
  return data;
}

function loadProfile(text) {
  const versions = text.replace(/\r/g,'').split(/^---[ \t]*$/m).filter(s=>s.trim()).map(parseProfile);
  if (!versions.length || versions.length>2) throw Error('请提供一版或两版资料。Use one or two profiles.');
  const [a,b] = versions;
  if (b) {
    for (const key of ['email','github','color']) b[key] ??= a[key];
    if (a.en===b.en) b.en = !a.en;
  }
  profiles = versions;
  let preferred;
  try { preferred = localStorage.getItem(languageKey) } catch {}
  current = profiles.find(d=>(d.en?'en':'zh')===preferred) || a;
  render();
  $('#start').hidden = true;
  for (const el of $$('header,main,footer')) el.hidden = false;
  if (location.hash) {
    const id = location.hash.slice(1);
    // Older bookmarks used the cover filename without its extension.
    const target = document.getElementById(id) || $$('.plate img')
      .find(img=>new URL(img.src).pathname.split('/').pop().replace(/\.[^.]+$/,'')===id)?.closest('article');
    target?.scrollIntoView({behavior:'instant'});
  }
  active();
}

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

// Never interpret authored HTML. Allow ordinary web URLs and relative project assets only.
const escapeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');

function safeURL(raw) {
  const url = raw?.trim();
  if (!url || /[\x00-\x1f\\]/.test(url) || url.startsWith('//')) return '';
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) && !/^https?:\/\//i.test(url)) return '';
  if (local && /^\/|(^|\/)\.\.(\/|$)/.test(url)) return '';
  try { return new URL(url,document.baseURI).href } catch { return '' }
}

function link(label, target, prefix='') {
  const url = safeURL(target);
  return url ? '<a href="'+escapeText(url)+'" target="_blank" rel="noopener noreferrer">'+
    prefix+escapeText(label)+icon('arrow',14)+'</a>' : escapeText(label);
}

function inline(text) {
  const bold = s=>escapeText(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  let result='', start=0;
  for (const m of text.matchAll(linkPattern)) {
    result += bold(text.slice(start,m.index)) + link(m[1],m[2]);
    start = m.index + m[0].length;
  }
  return result + bold(text.slice(start));
}

const paragraphs = values=>values.map(v=>'<p>'+inline(v)+'</p>').join('');

function card(p,id) {
  const cover = safeURL(p.cover?.src);
  const tags = (p.tags || '').split(/[,，、]/).map(t=>escapeText(t.trim())).filter(Boolean);
  const links = p.links.filter(a=>safeURL(a.url)).map(a=>link(a.text,a.url,
    /^github$/i.test(a.text) ? icon('github',16) : '')).join('');
  const toggle = p.points.length ? '<button class="expand" type="button" aria-controls="details-'+id+
    '" aria-expanded="false">'+tr('技术细节','Details')+icon('more',16)+'</button>' : '';
  return '<article id="'+id+'">'+
    (cover ? '<div class="plate"><img src="'+escapeText(cover)+'" alt="'+escapeText(p.cover.alt)+'" referrerpolicy="no-referrer"></div>' : '')+
    '<div class="cardbody">'+
      (tags.length ? '<div class="meta">'+tags.join(' <span>·</span> ')+'</div>' : '')+
      '<h3>'+escapeText(p.title)+'</h3>'+paragraphs(p.paragraphs)+'</div>'+
    (toggle || links || p.date ? '<div class="bottom">'+toggle+links+
      (p.date ? '<time>'+escapeText(p.date)+'</time>' : '')+'</div>' : '')+
    (toggle ? '<div class="extra" id="details-'+id+'" hidden><ul>'+
      p.points.map(v=>'<li>'+inline(v)+'</li>').join('')+'</ul></div>' : '')+'</article>';
}

function awards(rows) {
  return rows.map(([date,title,prize])=>{
    const featured = /^\*\*.+\*\*$/.test(prize);
    return '<li>'+(date?'<time>'+escapeText(date)+'</time>':'')+'<span>'+inline(title)+'</span>'+
      '<div class="prize'+(featured?' featured':'')+'">'+(featured?icon('medal'):'')+inline(prize)+'</div></li>';
  }).join('');
}

function sectionHTML(s,index) {
  const id = s.id;
  const categories = [...new Set(s.projects.map(p=>p.category).filter(Boolean))];
  const controls = categories.length>1 || (categories.length===1 && s.projects.some(p=>!p.category));
  const filters = !controls ? '' : '<div class="filters" role="group" aria-label="'+tr('项目分类','Categories')+'">'+
    [tr('全部','All'),...categories].map((c,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+escapeText(c)+'</button>').join('')+'</div>';
  return '<section id="'+id+'" class="'+(s.projects.length?'collection':'chapter')+'">'+
    '<div class="sectionhead"><h2>'+escapeText(s.title)+'</h2>'+filters+'</div>'+
    '<div class="body">'+paragraphs(s.paragraphs)+
      (s.items.length ? '<dl class="stack">'+s.items.map(([label,value])=>'<div>'+
        (label?'<dt>'+inline(label)+'</dt>':'')+'<dd>'+inline(value)+'</dd></div>').join('')+'</dl>' : '')+
      (s.rows.length ? '<ol class="honors">'+awards(s.rows)+'</ol>' : '')+
      (s.projects.length ? '<div class="grid">'+s.projects.map((p,i)=>card(p,'project-'+index+'-'+i)).join('')+'</div>' : '')+
    '</div></section>';
}

function filter(button) {
  const group = button.parentNode;
  const category = button === group.firstElementChild ? '' : button.textContent;
  for (const b of group.children) b.setAttribute('aria-pressed',String(b===button));
  const section = group.closest('section');
  const projects = current.sections.find(s=>s.id===section.id).projects;
  section.querySelectorAll('article').forEach((el,i)=>{el.hidden=!!category && category!==projects[i].category});
  active();
}

function toggle(button) {
  const extra = document.getElementById(button.getAttribute('aria-controls'));
  extra.hidden = !extra.hidden;
  button.setAttribute('aria-expanded',String(!extra.hidden));
}

function renderHeader() {
  const d = current;
  const other = profiles.find(v=>v!==d);
  const brand = profiles.find(v=>v.en)?.name || d.name;
  const initials = brand.split(/\s+/).slice(0,2).map(word=>[...word][0]).join('').toUpperCase();
  const accent = /^#[\da-f]{6}$/i.test(d.color) ? d.color : '#215be4';
  document.documentElement.lang = tr('zh-CN','en');
  document.documentElement.style.setProperty('--accent',accent);
  document.title = [d.name,d.role].filter(Boolean).join(' — ');
  $('meta[name=description]').content = [d.name,d.role,...d.sections.map(s=>s.title)].filter(Boolean).join(' · ');
  const logo = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">'+
    '<rect width="36" height="36" rx="10" fill="'+accent+'"/>'+
    '<text x="18" y="24" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="bold" fill="white">'+
    escapeText(initials)+'</text></svg>';
  $('link[rel=icon]').href = 'data:image/svg+xml,'+encodeURIComponent(logo);
  $('#monogram').textContent = initials;
  $('#brand-name').textContent = brand;
  $('.brand').setAttribute('aria-label',brand);
  $('#focus').hidden = !d.role;
  $('#focus').textContent = d.role || '';
  $('h1').innerHTML = escapeText(d.name) + (other && other.name!==d.name?' <span>'+escapeText(other.name)+'</span>':'');
  $('#bio')?.remove();
  if (d.paragraphs.length) $('h1').insertAdjacentHTML('afterend','<div id="bio">'+paragraphs(d.paragraphs)+'</div>');
  const email = /^[^@\s?&<>]+@[^@\s?&<>]+$/.test(d.email || '') ?
    '<a href="mailto:'+escapeText(d.email)+'">'+icon('mail',19)+escapeText(d.email)+'</a>' : '';
  const github = /^[\w-]+$/.test(d.github || '') ? link('GitHub','https://github.com/'+d.github,icon('github',19)) : '';
  $('#links').innerHTML = email + github;
  $('#links').hidden = !email && !github;
  $('#lang').hidden = !other;
  $('#lang').innerHTML = tr('<b>中</b> / <span>EN</span>','<span>中</span> / <b>EN</b>');
  $('#lang').setAttribute('aria-label',tr('Switch to English','切换为中文'));
  $('#nav').setAttribute('aria-label',tr('站内导航','Sections'));
  $('#menu').setAttribute('aria-label',tr('菜单','Menu'));
  $('#menu').hidden = !d.sections.length;
  $('#nav').innerHTML = d.sections.length ? '<a href="#home">'+tr('首页','Home')+'</a>'+
    d.sections.map(s=>'<a href="#'+s.id+'">'+escapeText(s.title)+'</a>').join('') : '';
  const auto = /^(自动|auto)$/i.test(d.cv);
  const url = safeURL(d.cv);
  const cv = $('#download');
  cv.hidden = !auto && !url;
  if (cv.hidden) cv.removeAttribute('href');
  else cv.href = auto ? '#print' : url;
  cv.toggleAttribute('download',!auto);
  cv.onclick = auto ? event=>{event.preventDefault(); window.print()} : null;
  cv.innerHTML = icon('download',17) + (auto ? tr('保存为 PDF','Save PDF') : tr('下载简历','Download CV'));
  $('#credit').textContent = '© '+new Date().getFullYear()+' '+brand;
  const user = location.hostname.match(/^([\w-]+)\.github\.io$/i)?.[1];
  const repo = location.pathname.split('/')[1];
  if (user) {
    $('#source').hidden = false;
    $('#source').href = 'https://github.com/'+user+'/'+(repo && repo!=='index.html'?repo:location.hostname);
    $('#source').innerHTML = tr('主页源码','Site source')+icon('arrow',13);
  }
  $('#back').innerHTML = tr('回到顶部','Back to top')+icon('up',15);
  $('#reload').hidden = !local;
  $('#reload').textContent = tr('重新选择 Markdown','Open another Markdown file');
}

function render() {
  const ids = new Set();
  current.sections.forEach((s,i)=>{
    const key = s.projects.length ? 'projects' : s.rows.length ? 'awards' : s.items.length ? 'skills' : '';
    s.id = key && !ids.has(key) ? key : 'section-'+i;
    ids.add(s.id);
  });
  renderHeader();
  $('#sections').innerHTML = current.sections.map(sectionHTML).join('');
  $$('.plate img').forEach(img=>{ img.onerror=()=>img.parentElement?.remove() });
  closeMenu();
}

function active() {
  const links = $$('#nav a');
  if (!links.length) return;
  let selected = links[0];
  for (const a of links) if ($(a.hash).getBoundingClientRect().top<=115) selected=a;
  if (scrollY>1 && scrollY+innerHeight>=document.documentElement.scrollHeight-3) selected=links.at(-1);
  for (const a of links) {
    if (a===selected) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}

function closeMenu() {
  $('#nav').classList.remove('open');
  $('#menu').setAttribute('aria-expanded','false');
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
document.addEventListener('click',e=>{
  if (!e.target.closest('#menu')) closeMenu();
  const button = e.target.closest('button');
  if (button?.matches('.filters button')) filter(button);
  if (button?.matches('.expand')) toggle(button);
});
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && $('#nav').classList.contains('open')) {closeMenu(); $('#menu').focus()}
});
window.addEventListener('scroll',active,{passive:true});
window.addEventListener('resize',active);

$('#lang').onclick=()=>{
  const expanded = $$('.expand[aria-expanded=true]').map(b=>b.getAttribute('aria-controls'));
  const filters = [...$('#sections').children].map(s=>filterButtons(s).findIndex(b=>b.getAttribute('aria-pressed')==='true'));
  const anchor = $$('#sections section,article:not([hidden])').filter(el=>el.getBoundingClientRect().top<=112).at(-1);
  const y = anchor?.getBoundingClientRect().top;
  current = profiles.find(v=>v!==current);
  try { localStorage.setItem(languageKey,current.en?'en':'zh') } catch {}
  render();
  [...$('#sections').children].forEach((s,i)=>{
    const button = filterButtons(s)[filters[i]];
    if (button) filter(button);
  });
  for (const id of expanded) {
    const button = document.querySelector('[aria-controls="'+id+'"]');
    if (button) toggle(button);
  }
  const target = anchor && document.getElementById(anchor.id);
  if (target) window.scrollBy({top:target.getBoundingClientRect().top-y,behavior:'instant'});
  active();
};
function filterButtons(section) { return [...section.querySelectorAll('.filters button')] }

function promptFile(message) {
  for (const el of $$('header,main,footer')) el.hidden = true;
  $('#start').hidden = false;
  $('#message').textContent = message;
  $('#picker').hidden = false;
  $('#picker').focus();
}
$('#picker').onchange = async event=>{
  const file = event.target.files[0];
  if (!file) return;
  try { loadProfile(await file.text()) }
  catch (err) { promptFile(err.message) }
  event.target.value = '';
};
$('#reload').onclick = ()=>$('#picker').click();

if (local) {
  promptFile('本地预览 · 请选择同目录的 profile.md 文件。\nOpen profile.md to preview your site.');
} else {
  fetch('./profile.md',{cache:'no-cache'})
    .then(response=>{
      if (!response.ok) throw Error('无法读取 profile.md ('+response.status+')');
      return response.text();
    })
    .then(loadProfile)
    .catch(err=>promptFile(err.message+' 请确认根目录有 profile.md，或选择文件在本地预览。'));
}
