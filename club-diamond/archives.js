(()=>{'use strict';
const $=id=>document.getElementById(id), app=$('cd-archive-app');if(!app)return;
const placeholder=$('cd-archive-placeholder'), volume=$('cd-archive-volume'), reading=$('cd-archive-reading');
// Admission is a client-side experience gate, not server-side access control.
if(typeof admitted!=='function'||!admitted())return;
let data=null, lastId=null, volumes=[], originals=[], translations={}, activeLang='ja';
const english=()=>document.documentElement.lang==='en';
const tr=(ja,en)=>english()?en:ja;
function localise(){const id=data?.volume;volumes=originals.map(v=>({...v,volume_subtitle:english()?'Art and the Aesthetics of Belonging':v.volume_subtitle,articles:v.articles.map(a=>english()&&translations[a.id]?{...a,...translations[a.id]}:a)}));data=volumes.find(v=>v.volume===id)||volumes[0];app.lang=english()?'en':'ja';}

function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function button(cls,text,fn){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
function scrollToFocus(node){node.tabIndex=-1;node.focus({preventScroll:true});node.scrollIntoView({block:'start',behavior:'instant'});}
function list(focus=false){reading.hidden=true;reading.replaceChildren();volume.hidden=false;if(focus){const target=lastId&&[...volume.querySelectorAll('[data-archive-id]')].find(b=>b.dataset.archiveId===lastId);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'instant'});}else scrollToFocus(volume);}}
function safeBody(html){const doc=new DOMParser().parseFromString(html,'text/html');const allowed=new Set('P H2 H3 H4 H5 H6 STRONG EM S HR BR A BLOCKQUOTE UL OL LI TABLE THEAD TBODY TR TH TD DIV CODE PRE'.split(' '));for(const n of [...doc.body.querySelectorAll('*')]){if(!allowed.has(n.tagName)){n.remove();continue;}for(const a of [...n.attributes]){if(a.name==='class'&&['cd-archive-masthead','cd-archive-article-title','cd-archive-table'].includes(a.value))continue;if(n.tagName==='A'&&a.name==='href'&&/^https?:\/\//i.test(a.value))continue;if(n.tagName==='DIV'&&['tabindex','role','aria-label'].includes(a.name))continue;if(n.tagName==='OL'&&a.name==='start'&&/^\d+$/.test(a.value))continue;n.removeAttribute(a.name);}if(n.tagName==='A'){n.target='_blank';n.rel='noopener noreferrer';n.referrerPolicy='no-referrer';}}return doc.body;}
function open(id){const a=data.articles.find(x=>x.id===id);if(!a)return;lastId=id;volume.hidden=true;reading.replaceChildren();const bar=el('div','cd-archive-reading-bar');bar.append(button('cd-archive-back',tr('← 資料一覧へ','← Back to the archives'),()=>list(true)),el('span','cd-en cd-archive-meta',`${a.display_number} / ${a.category}`));reading.append(bar);const paper=el('article','cd-archive-paper');if(a.id==='human-work')paper.classList.add('cd-archive-essay');if(a.category==='INTERNAL RECORDS')paper.classList.add('cd-archive-internal');const body=safeBody(a.html);if(english()&&!translations[a.id]){paper.lang='ja';reading.append(el('p','cd-archive-subtitle','This article is currently available in Japanese only.'));}paper.append(...body.childNodes);if(a.editorial_note){const note=el('aside','cd-archive-editor-note');note.append(el('strong',null,tr('編集部注記','Editorial note')),el('p',null,a.editorial_note));paper.append(note);}reading.append(paper);const related=a.related.map(id=>data.articles.find(x=>x.id===id)).filter(Boolean);if(related.length){const rel=el('aside','cd-archive-related');rel.append(el('h3','cd-en','RELATED READING'),el('p',null,tr('関連記事','Related articles')));for(const r of related)rel.append(button('cd-archive-related-link',`${r.display_number}　${r.title}　→`,()=>open(r.id)));reading.append(rel);}reading.append(button('cd-archive-back cd-archive-bottom',tr('← 資料一覧へ','← Back to the archives'),()=>list(true)));reading.hidden=false;scrollToFocus(bar);}
function render(){volume.replaceChildren();if(volumes.length>1){const chooser=el('div','cd-archive-volume-picker');chooser.setAttribute('aria-label',tr('刊行号','Volumes'));for(const v of volumes){const b=button('cd-archive-back',`VOL. ${v.volume} — ${v.volume_title}`,()=>{data=v;lastId=null;render();scrollToFocus(volume);});b.setAttribute('aria-pressed',String(v===data));chooser.append(b);}volume.append(chooser);}const cover=el('div','cd-archive-cover');cover.append(el('span','cd-en cd-archive-meta',`VOL. ${data.volume} / ${data.edition}`),el('div','cd-archive-diamond','◇'),el('h3','cd-en cd-archive-volume-title',data.volume_title),el('p','cd-archive-subtitle',data.volume_subtitle),el('span','cd-en cd-archive-meta',`${data.articles.length} CONTRIBUTIONS`));volume.append(cover);const listEl=el('div','cd-archive-list');for(const a of data.articles){const b=button('cd-archive-entry','',()=>open(a.id));b.dataset.archiveId=a.id;const num=el('span','cd-archive-number',a.display_number), desc=el('span','cd-archive-entry-desc');desc.append(el('span','cd-en cd-archive-meta',a.category),el('span','cd-archive-entry-title',a.title));if(a.subtitle)desc.append(el('span','cd-archive-entry-subtitle',a.subtitle));desc.append(el('span','cd-archive-summary',a.summary));if(english()&&!translations[a.id])desc.append(el('span','cd-archive-meta','Japanese edition')); b.append(num,desc,el('span','cd-archive-arrow','›'));listEl.append(b);}volume.append(listEl);placeholder.hidden=true;list();}
async function load(){
 if(!admitted())return;
 placeholder.hidden=false;placeholder.textContent=tr('資料を読み込んでいます。','Loading the archives.');
 try{
  const response=await fetch('archives/volumes.json?v=14',{cache:'no-cache'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const d=await response.json();
  if(!Array.isArray(d.volumes)||!d.volumes.length)throw Error('刊行号がありません。');
  for(const v of d.volumes){
   if(!Array.isArray(v.articles)||!v.articles.length||v.articles.some(a=>a.access!=='members'||a.publication_status!=='published'||typeof a.html!=='string'||!Array.isArray(a.related)))throw Error('資料データの形式が異なります。');
   v.articles.sort((a,b)=>a.order-b.order);
  }
  if(!admitted())return;
  originals=d.volumes;try{const r=await fetch('archives/volumes.en.json?v=1',{cache:'no-cache'});if(r.ok)translations=await r.json();}catch(e){console.warn(e);}if(!admitted())return;activeLang=document.documentElement.lang;localise();render();
 }catch(e){if(!admitted())return;placeholder.replaceChildren(document.createTextNode(tr('資料を読み込めませんでした。 ','Unable to load the archives. ')),button('cd-archive-back',tr('再読み込み','Retry'),load));console.error(e);}
}
addEventListener('pageshow',()=>{if(!admitted()){data=null;volumes=[];volume.replaceChildren();reading.replaceChildren();volume.hidden=true;reading.hidden=true;placeholder.hidden=true;}});
new MutationObserver(()=>{const lang=document.documentElement.lang;if(lang===activeLang)return;activeLang=lang;if(!data||!admitted())return;const opened=!reading.hidden?lastId:null;localise();render();if(opened)open(opened);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
load();
})();
