const CD_WORKS = {
  "CD-S001": {
    "title": "GOLDEN WINGS",
    "ja": "黄金の翼",
    "group": "SCULPTURE",
    "desc": "翼を広げる鳥の姿を、左右対称の幾何学的な構成へと昇華させた彫刻。上方へ伸びる翼の輪郭は飛翔と解放を想起させ、垂直性を強調した台座とともに、静かな上昇感を生み出しています。"
  },
  "CD-S002": {
    "title": "METROPOLIS",
    "ja": "摩天楼",
    "group": "SCULPTURE",
    "desc": "都市建築をモチーフとした抽象彫刻。段状に積み重なる量塊と垂直線の反復は、アール・デコ建築に特徴的な摩天楼のシルエットを思わせます。建築の壮大さを、小さな彫刻の中に凝縮した一品です。"
  },
  "CD-O001": {
    "title": "SHELL COMPACT",
    "ja": "貝殻のコンパクトミラー",
    "group": "OBJECTS",
    "desc": "貝殻の優美な輪郭と、放射状に広がる装飾を組み合わせた携帯用鏡。自然界の形態を規則的な幾何学模様へと置き換えることで、実用品でありながら装飾美術としての魅力を備えています。"
  },
  "CD-O002": {
    "title": "ART DECO PERFUME",
    "ja": "香水瓶",
    "group": "OBJECTS",
    "desc": "建築的な段差と垂直線によって構成された香水瓶。宝石を思わせる栓と、瓶体に施されたダイヤの意匠が特徴です。手のひらに収まる小さな造形の中に、アール・デコの華やかな装飾性が表現されています。"
  },
  "CD-F001": {
    "title": "SHELL SOFA",
    "ja": "貝殻のソファ",
    "group": "FURNITURE & LIGHTING",
    "desc": "身体を包み込むような曲線を特徴とするラウンジソファ。貝殻を想起させる背もたれと縁取りの装飾が、倶楽部のくつろぎの空間に優雅な印象を添えています。"
  },
  "CD-F002": {
    "title": "ROUND TABLE",
    "ja": "円形卓",
    "group": "FURNITURE & LIGHTING",
    "desc": "円形の天板を、弧を描く支柱によって支えるラウンジテーブル。滑らかな曲線の反復が特徴です。重厚さと軽やかさを併せ持つ造形に仕上げられています。"
  },
  "CD-F003": {
    "title": "DIAMOND CHAIR",
    "ja": "ダイヤの椅子",
    "group": "FURNITURE & LIGHTING",
    "desc": "当倶楽部を象徴するダイヤの意匠を背もたれに配した椅子。幾何学的な輪郭と控えめな装飾によって、実用性と格式を両立させています。"
  },
  "CD-L001": {
    "title": "WALL SCONCE",
    "ja": "扇形壁面灯",
    "group": "FURNITURE & LIGHTING",
    "desc": "扇状に広がるシェードを備えた壁面照明。放射状の直線によって光そのものを装飾の一部として構成しています。倶楽部の壁面を彩る、小さな建築的意匠です。"
  },
  "CD-L002": {
    "title": "DIAMOND CHANDELIER",
    "ja": "ダイヤのシャンデリア",
    "group": "FURNITURE & LIGHTING",
    "desc": "ダイヤ形のフレームを上下に重ね、規則的に並ぶ灯りと垂下するクリスタルを組み合わせた吊り照明。幾何学的な秩序と華やかな装飾が、当倶楽部の意匠を象徴しています。ぜひ、真下からもご鑑賞ください。"
  },
  "CD-O003": {
    "title": "ROSE",
    "ja": "薔薇",
    "group": "SPECIAL COLLECTION",
    "desc": "花弁の重なりと、しなやかな茎の曲線を表現した植物造形。幾何学的な装飾が多くを占める当倶楽部の空間において、自然の持つ有機的な美しさを伝える一品です。"
  },
  "CD-T001": {
    "title": "STUDY FOR ROSE",
    "ja": "薔薇のための習作",
    "group": "SPECIAL COLLECTION",
    "desc": "薔薇の立体造形を検討する過程で制作された習作。花弁を多角形の面によって構成し、植物の複雑な形態を簡潔な造形へと還元しています。完成作とは異なる、面の重なりによる独特の表情をご覧いただけます。"
  }
};
(() => {
'use strict';
const $ = id => document.getElementById(id);
const buttons = [...document.querySelectorAll('[data-work]')];
const stage=$('cd-viewer-stage'), cover=$('cd-viewer-cover'), start=$('cd-viewer-start'), status=$('cd-viewer-status'), note=$('cd-exhibit-status');
let selected='CD-S001', target=selected, frame=null, ready=false, timer=null, attemptedAt=0;
const bar=$('cd-viewer-bar');
function send(){
 if(!ready || !frame)return;
 try {const w=frame.contentWindow;if(w.cdCurrentWork!==target)w.cdSelectWork(target);const accepted=w.cdCurrentWork===target;note.textContent=accepted?'':'この作品の3D展示を選択できませんでした。';}catch(e){note.textContent='作品の切り替えができませんでした。';console.error(e);}
}
function select(id){
 const work=CD_WORKS[id];if(!work)return;selected=target=id;
 $('cd-work-id').textContent=id+' / '+work.group;
 $('cd-work-title').textContent=work.title;$('cd-work-ja').textContent=work.ja;$('cd-work-desc').textContent=work.desc;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.work===id)));
 $('cd-mirror-controls').hidden=id!=='CD-O001';
 document.querySelectorAll('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===target)));
 note.textContent='';if(ready)send();
 if(frame && matchMedia('(max-width:760px)').matches)stage.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});
}
buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.work)));
const rail=$('cd-work-list'),prev=$('cd-work-prev'),next=$('cd-work-next');
function updateRail(){const max=rail.scrollWidth-rail.clientWidth;prev.disabled=rail.scrollLeft<=1;next.disabled=rail.scrollLeft>=max-2;}
function moveRail(direction){const step=Math.max(1,Math.floor(rail.clientWidth/(buttons[0].offsetWidth+10)))*(buttons[0].offsetWidth+10);rail.scrollBy({left:direction*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
prev.addEventListener('click',()=>moveRail(-1));next.addEventListener('click',()=>moveRail(1));rail.addEventListener('scroll',updateRail,{passive:true});addEventListener('resize',updateRail);if(typeof ResizeObserver==='function')new ResizeObserver(updateRail).observe(rail);updateRail();

document.querySelectorAll('[data-state]').forEach(b=>b.addEventListener('click',()=>{target=b.dataset.state;document.querySelectorAll('[data-state]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));send();}));
function closeViewer(){clearInterval(timer);timer=null;if(frame)frame.remove();frame=null;ready=false;cover.hidden=false;bar.hidden=true;start.disabled=false;start.hidden=false;note.textContent='';window.cdRuntime.release('viewer');}
window.cdRuntime.register('viewer',closeViewer);$('cd-viewer-stop').addEventListener('click',closeViewer);
function check(){if(!frame)return;try {const w=frame.contentWindow;if(w.cdViewerReady===true && typeof w.cdSelectWork==='function'){clearInterval(timer);timer=null;ready=true;send();return;}}catch(e){}
 if(Date.now()-attemptedAt>90000){clearInterval(timer);timer=null;note.textContent='展示設備との接続を確認できません。画面のエラーを確認するか、展示を閉じて再度お試しください。';}}
start.addEventListener('click',async()=>{if(frame||!await window.cdRuntime.claim('viewer'))return;if(frame)return;frame=document.createElement('iframe');frame.title='美術品展示ビューワー';frame.src='viewer/index.html';frame.allow='fullscreen; autoplay';frame.allowFullscreen=true;stage.append(frame);cover.hidden=true;bar.hidden=false;attemptedAt=Date.now();note.textContent='展示設備を読み込み中です。';timer=setInterval(check,250);});
const dialog=$('cd-art-dialog');let opener=null;
document.querySelectorAll('[data-painting]').forEach(b=>b.addEventListener('click',()=>{opener=b;$('cd-art-title').textContent=b.dataset.title;$('cd-art-ja').textContent=b.dataset.ja;$('cd-art-full').src=b.dataset.painting;$('cd-art-full').alt=b.dataset.ja;dialog.showModal();$('cd-art-close').focus();}));
$('cd-art-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{if(opener)opener.focus();});
})();
