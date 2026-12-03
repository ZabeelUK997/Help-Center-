const paths = {
 book:'<path d="M3 5c4-1 6.5-.4 9 1.5C14.5 4.6 17 4 21 5v14c-4-.8-6.5-.3-9 1.5C9.5 18.7 7 18.2 3 19ZM12 6.5v14"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M20.5 13A8.7 8.7 0 0 1 11 3.5 8.7 8.7 0 1 0 20.5 13Z"/>',
 chat:'<path d="M4 4h13a1 1 0 0 1 1 1v9H8l-5 4V5a1 1 0 0 1 1-1Z"/><path d="M11 17h5l5 3V8"/>',
 rocket:'<path d="M9 14 6 11c3-5 8-8 14-8 0 6-3 11-8 14ZM7.8 9 4 10l-2 4 5-1m7.7 2.4L14 20l-4 2 1-5M6 16q-3 1-3 5 4-1 5-4"/><circle cx="15.5" cy="7.8" r="1.8"/>',
 user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 21v-2.5a7.5 6 0 0 1 15 0V21"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>',
 life:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.5 5.5 3.6 3.6m5.8 5.8 3.6 3.6m0-13-3.6 3.6m-5.8 5.8-3.6 3.6"/>',
 copy:'<rect x="8" y="6" width="12" height="15" rx="2"/><path d="M16 6V3H4v14h4"/>',
 toc:'<path d="M4 6h16M4 12h9M4 18h13"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 key:'<circle cx="8" cy="9" r="5"/><path d="m12 12 8 8 2-2m-6-2 2-2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
};
const icon = name => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+paths[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const $ = selector => document.querySelector(selector);
const escapeText = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const collections = helpContent.collections;
const records = new Map();
const articles = [];
const symbols = ['rocket','compass','book','key','grid','user','chat','key','life'];
for (const collection of collections) {
  records.set(collection.id, collection);
  for (const article of collection.articles) {
    records.set(article.id,article);
    articles.push(article);
  }
}
const legacy = {"7.1.2": "c5.11", "quick-start": "c1", "find-your-way": "c1.7", "account-access": "c1.2", "sign-in": "c1.2", "account-recovery": "c1.4", "faq": "c13", "troubleshooting": "c13", "get-help": "c13.13", "appearance": "c1.9", "1.1.1": "c1.1", "5.1.1": "c6.1", "5.1.2": "c6.2", "5.1.3": "c6.3", "5.2.3": "c6.6", "5.2.4": "c6.7", "5.3.1": "c6.8", "5.3.2": "c6.9", "5.3.3": "c6.10", "5.3.4": "c6.11", "5.4.3": "c6.14", "5.5.1": "c7.1", "5.5.2": "c7.2", "5.5.3": "c7.3", "5.6.1": "c7.4", "5.6.2": "c7.5", "5.6.3": "c7.6", "5.6.4": "c7.7", "5.7.1": "c8.1", "5.7.2": "c8.2", "5.7.4": "c8.3", "5.8.4": "c8.4", "5.9.1": "c8.5", "5.9.2": "c8.6", "5.9.3": "c8.7", "5.9.4": "c8.8", "5.10.1": "c9.1", "5.10.2": "c9.2", "5.10.3": "c9.3", "5.10.4": "c9.4", "5.11.1": "c9.5", "5.11.2": "c9.6", "5.14.1": "c9.7", "5.14.2": "c9.8", "5.14.3": "c9.9", "5.14.4": "c9.10", "5.15.1": "c9.11", "5.15.2": "c9.12", "5.15.3": "c9.13", "5.15.4": "c9.14", "5.16.2": "c11.1", "5.16.3": "c11.2", "5.16.4": "c11.3", "5.17.1": "c11.4", "5.17.2": "c11.5", "5.17.4": "c11.7", "5.18.2": "c11.8", "5.18.3": "c11.9", "5.19.1": "c11.10", "5.19.2": "c11.11", "5.19.4": "c11.12", "5.20.3": "c11.13", "5.20.4": "c11.14", "5.22.1": "c11.15", "5.22.2": "c11.16", "5.22.3": "c11.17", "5.23.1": "c12.1", "5.23.2": "c12.2", "5.23.3": "c12.3", "5.23.4": "c12.4", "5.24.1": "c12.5", "5.24.2": "c12.6", "5.24.3": "c12.7", "5.24.4": "c12.8"};
const requested = new URLSearchParams(location.search).get('page');
const id = records.has(requested) ? requested : Object.hasOwn(legacy,requested) ? legacy[requested] : 'welcome';
const page = records.get(id);
const collectionId = id.split('.')[0];
const collection = records.get(collectionId);

const home = !page;
const url = key => '?page='+encodeURIComponent(key);
function link(key,label,cls='') {
  return '<a class="'+cls+'" href="'+url(key)+'"'+(key===id?' aria-current="page"':'')+'>'+escapeText(label ?? records.get(key).title)+'</a>';
}
function trail(item) {
  const parts=item.id.split('.');
  return parts.slice(0,-1).map((_,i)=>records.get(parts.slice(0,i+1).join('.')).title).join(' / ');
}
const symbolFor = key => symbols[(Number(key.split('.')[0].slice(1))-1)%symbols.length];
function cards(items) {
  return '<div class="cardgrid">'+items.map(({id:key,title,description})=>'<a class="card" href="'+url(key)+'">'+icon(symbolFor(key))+'<strong>'+escapeText(title)+'</strong>'+(description?'<p>'+escapeText(description)+'</p>':'')+'</a>').join('')+'</div>';
}
const outline=[];
function block(heading,html) {
  const anchor='section-'+(outline.length+1);
  outline.push({heading,anchor});
  return '<section id="'+anchor+'"><h2>'+escapeText(heading)+'</h2>'+html+'</section>';
}
function list(items) {
  return '<ul class="guide-links">'+items.map(a=>'<li>'+link(a.id)+'</li>').join('')+'</ul>';
}
function articleBlock(b) {
  if(b.type==='paragraph')return '<p class="article-copy">'+escapeText(b.text)+'</p>';
  if(b.type==='figure')return '<figure class="demo-figure"><a href="'+escapeText(b.src)+'" target="_blank" rel="noopener" aria-label="Open full-size '+escapeText(b.text)+'"><img src="'+escapeText(b.src)+'" alt="'+escapeText(b.text+'. '+b.caption)+'"></a><figcaption><strong>'+escapeText(b.text)+'</strong> '+escapeText(b.caption)+'</figcaption></figure>';
  if(b.type==='heading')return '<h2>'+escapeText(b.text)+'</h2>';
  return '<p class="article-label"><strong>'+escapeText(b.text)+'</strong></p>';
}
function branch(item, label, children, defaultOpen, groupClass) {
  const key = 'oqool-visual-nav-' + item.id;
  let open = defaultOpen;
  try {
    const saved = sessionStorage.getItem(key);
    if (saved !== null) open = saved === 'open';
  } catch {}
  const panelId = 'topics-' + item.id.replaceAll('.', '-');
  return '<div class="nav-branch"><div class="branch-row '+groupClass+'">'+label+
    '<button type="button" class="branch-toggle" data-key="'+key+'" aria-label="'+escapeText(item.title)+'" aria-controls="'+panelId+'" aria-expanded="'+open+'"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button></div>'+
    '<div id="'+panelId+'"'+(open?'':' hidden')+'>'+children+'</div></div>';
}
$('#side').innerHTML=collections.map(c=>{
  const children=c.articles.map(a=>link(a.id,a.title,'navitem'+(a===page?' active':''))).join('');
  const open=c.id==='c13' || c===collection || (home && c===collections[0]);
  return '<div class="navgroup">'+branch(c,icon(symbolFor(c.id))+link(c.id,c.title),children,open,'group-title')+'</div>';
}).join('');
$('#side').addEventListener('click',event=>{
  const toggle=event.target.closest('.branch-toggle');
  if (!toggle) return;
  const open=toggle.getAttribute('aria-expanded')==='false';
  toggle.setAttribute('aria-expanded',String(open));
  document.getElementById(toggle.getAttribute('aria-controls')).hidden=!open;
  try { sessionStorage.setItem(toggle.dataset.key,open?'open':'closed'); } catch {}
});
const title=home?'Welcome to OQOOL Knowledge Hub':page.title;
document.title=title+' · OQOOL Knowledge Hub';
const copyButton='<button class="copy" aria-label="Copy page">'+icon('copy')+'<span>Copy page</span></button>';
let intro, body='';
if(home){
  intro='<div class="welcome-meta"><div class="category">Employer and employee edition</div>'+copyButton+'</div><div class="cover"><h1>Welcome to <img class="welcome-wordmark" src="assets/oqool-knowledge-hub-matched.png" width="2197" height="294" alt="OQOOL Knowledge Hub"></h1></div><p class="welcome-intro">Manage your team, understand pay and build skills with Mahara.</p>';
  body+=block('Quick links',cards(helpContent.homeQuickLinks.map(q=>({id:q.targetId,title:q.label}))));
  body+=block('Collections',cards(collections.map(c=>({...c,description:c.articles.length+' articles'}))));
}else{
  const crumbs=[link('welcome','Documentation')];
  if(collection!==page)crumbs.push(link(collection.id));

  intro='<div class="category">'+crumbs.join(' / ')+'</div><div class="titlebar"><h1>'+escapeText(title)+'</h1>'+copyButton+'</div>';
  if(page.blocks){
    if(page.audience)intro+='<p class="lead">'+escapeText(page.audience)+'</p>';
    body+=page.blocks.map(articleBlock).join('');
    if(page.related.length)body+=block('Related articles',list(page.related.map(key=>records.get(key))));
    const start=collection.articles.indexOf(page)+1;
    const following=collection.articles.slice(start,start+2).filter(a=>!page.related.includes(a.id));
    if(following.length)body+=block('Next articles',list(following));
  }else body+=block('Articles',list(page.articles));
}
const next=page?.blocks?null:home?articles[0]:page.articles?.[0];
$('#main').innerHTML=intro+'<article>'+body+'</article>'+(next?'<a class="next" href="'+url(next.id)+'"><small>Next</small><b>'+escapeText(next.title)+'</b></a>':'');
const sections=Array.from(document.querySelectorAll('main section'));
$('#toc').innerHTML=outline.length?'<p class="toc-title">'+icon('toc')+'On this page</p><div class="toc-list">'+outline.map(({heading,anchor})=>'<a href="#'+anchor+'">'+escapeText(heading)+'</a>').join('')+'</div>':'';
function markSection(){
 const selected=sections.filter(s=>s.getBoundingClientRect().top<=155).at(-1)||sections[0];
 document.querySelectorAll('.toc-list a').forEach(a=>a.classList.toggle('current',a.hash==='#'+selected?.id));
}
markSection();window.addEventListener('scroll',markSection,{passive:true});
const modal=$('#search-dialog'), query=$('#query');
const normalise=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const searchIndex=articles.map(a=>({a,title:normalise(a.title),body:normalise([trail(a),...a.blocks.map(b=>[b.text,b.caption].filter(Boolean).join(' '))].join(' '))}));
function results(){
 const term=normalise(query.value).replace(/\b(vacation|time off)\b/g,'leave').replace(/\bpay slip\b/g,'payslip').replace(/\bcheck in\b/g,'clock in');
 const words=term.split(' ');
 const matches=searchIndex.filter(row=>words.every(w=>(row.title+' '+row.body).includes(w)));
 if(term){
   const score=row=>(row.title===term?100:0)+(row.title.includes(term)?20:0)+words.filter(w=>row.title.includes(w)).length;
   matches.sort((a,b)=>score(b)-score(a));
 }
 $('#matches').innerHTML=matches.map(({a})=>'<a class="result" href="'+url(a.id)+'"><small>'+escapeText(trail(a))+'</small>'+escapeText(a.title)+'</a>').join('')||'<p class="empty">No articles found. Try a shorter search.</p>';
}
function openSearch(){query.value='';results();if(!modal.open)modal.showModal();query.focus()}
if(/Mac|iPhone|iPad/.test(navigator.platform))$('#search-open kbd').textContent='⌘ K';
$('#search-open').onclick=openSearch;$('#close-search').onclick=()=>modal.close();query.oninput=results;
modal.onclick=e=>{if(e.target===modal){const box=modal.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close()}};
query.onkeydown=e=>{if(e.key==='Enter')$('#matches a')?.click();if(e.key==='ArrowDown'){e.preventDefault();$('#matches a')?.focus()}};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();modal.open?modal.close():openSearch()}if(e.key==='Escape')menu(false)});
function menu(open){document.body.classList.toggle('menu-open',open);$('#shade').hidden=!open;$('.mobile-menu').setAttribute('aria-expanded',String(open));$('.mobile-menu').setAttribute('aria-label',open?'Close documentation topics':'Open documentation topics')}
$('.mobile-menu').onclick=()=>menu(!document.body.classList.contains('menu-open'));$('#shade').onclick=()=>menu(false);
if(requested==='search')openSearch();
$('.copy').onclick=async()=>{
 const content=[title,$('#main article').innerText].join('\n\n');
 try{await navigator.clipboard.writeText(content);$('.copy span').textContent='Copied';$('.copy').setAttribute('aria-label','Page copied')}catch{$('.copy span').textContent='Copy unavailable'}
 setTimeout(()=>{$('.copy span').textContent='Copy page';$('.copy').setAttribute('aria-label','Copy page')},1800);
};
