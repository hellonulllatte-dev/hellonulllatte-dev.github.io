(()=>{'use strict';
const $=id=>document.getElementById(id);
let active=null,busy=false;const closers={};
const dialog=$('cd-runtime-dialog');
function ask(move){
 return new Promise(resolve=>{
  $('cd-runtime-title').textContent=move?'OBJECT GALLERY':'THE LOUNGE';
  $('cd-runtime-message').textContent=move?'ラウンジを閉じて、展示室へ移動なさいますか？':'ラウンジを閉じますか？';
  $('cd-runtime-accept').textContent=move?'展示室へ移動':'ラウンジを閉じる';
  dialog.returnValue='cancel';
  dialog.addEventListener('close',()=>resolve(dialog.returnValue==='accept'),{once:true});
  dialog.showModal();
 });
}
window.cdRuntime={register(id,fn){closers[id]=fn},release(id){if(active===id)active=null},async claim(id){
 if(busy)return false;if(active===id)return true;busy=true;
 try{if(active==='lounge'&&!await ask(true))return false;if(active&&closers[active])closers[active]();active=id;return true}finally{busy=false}
}};
let frame=null;
const cover=$('cd-lounge-cover'),bar=$('cd-lounge-bar'),stage=$('cd-lounge-stage');
function close(){if(frame)frame.remove();frame=null;cover.hidden=false;bar.hidden=true;window.cdRuntime.release('lounge')}
window.cdRuntime.register('lounge',close);
$('cd-lounge-start').addEventListener('click',async()=>{if(frame||!await window.cdRuntime.claim('lounge'))return;if(frame)return;frame=document.createElement('iframe');frame.src='lounge/index.html?v=6207f67ef981';frame.title='会員専用ラウンジ';frame.allow='fullscreen; autoplay';frame.allowFullscreen=true;stage.append(frame);cover.hidden=true;bar.hidden=false});
$('cd-lounge-stop').addEventListener('click',async()=>{if(busy||!frame)return;busy=true;try{if(await ask(false)){close();$('cd-lounge-start').focus({preventScroll:true})}}finally{busy=false}});
})();
