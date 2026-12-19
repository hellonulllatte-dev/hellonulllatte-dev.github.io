const standalone = !document.getElementById('cd-lounge-bar');
if (!standalone || window.parent === window) {
  let label = document.getElementById('cd-presence');
  if (standalone) {
    label = document.createElement('div');
    label.hidden = true;
    label.setAttribute('role','status');
    label.style.cssText='position:fixed;top:8px;right:12px;z-index:10;color:#EBD2A2;background:#1C251Fcc;padding:5px 8px;font:12px sans-serif;pointer-events:none';
    document.body.append(label);
  }
  let client, channel, starting=false, ready=false, tracked=false, updating=false, departing=false, count=null;
  const bar=document.getElementById('cd-lounge-bar');
  function admittedHere(){try{return localStorage.getItem('club-diamond-admitted-v1')==='1'||sessionStorage.getItem('club-diamond-admitted-v1')==='1'}catch{return false}}
  function render(){
    label.hidden=count===null||!ready||departing;
    if(label.hidden)return;
    let en=false;try{en=localStorage.getItem('nulllatte-language')==='en'}catch{}
    const value=en?`${count} ${count===1?'MEMBER':'MEMBERS'} PRESENT`:`ただいま ${count} 名の会員様がご滞在中です。`;
    if(label.textContent!==value)label.textContent=value;
  }
  function sync(){if(!channel||!ready)return;count=Object.keys(channel.presenceState()).length;render()}
  function wanted(){return !departing&&admittedHere()&&(standalone||!bar.hidden)}
  async function update(){
    if(!ready||!channel||updating)return;
    updating=true;const current=channel;
    try{while(ready&&current===channel&&tracked!==wanted()){
      const next=wanted();const result=next?await current.track({present:true}):await current.untrack();
      if(result!=='ok'){count=null;render();break}tracked=next;
    }}catch{count=null;render()}finally{updating=false}
  }
  async function start(){
    if(starting||channel||departing||!admittedHere())return;
    starting=true;
    try{
      let session=window.cdRegistrySession;
      if(standalone){
        const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm');
        client=client||createClient('https://kwaqnjfdslwkzqmfilak.supabase.co','sb_publishable_Oe0EDZO5FBwvaFVVHR9CuQ_asnWdFMk',{auth:{storageKey:'club-diamond-auth-v1',persistSession:true,autoRefreshToken:true}});
        const {data,error}=await client.auth.getSession();if(error||!data.session)return;
        session={client,userId:data.session.user.id};
      }
      if(!session||departing)return;
      client=session.client;
      const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('cd-lounge-v1:'+session.userId));
      const key=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
      if(departing)return;
      await client.realtime.setAuth();
      if(departing)return;
      const current=client.channel('cd-lounge-v1',{config:{private:true,presence:{key}}});channel=current;
      current.on('presence',{event:'sync'},sync).subscribe(status=>{
        if(channel!==current)return;
        ready=status==='SUBSCRIBED';tracked=false;count=null;render();
        if(ready)void update();
      });
    }catch(e){console.warn('Lounge presence unavailable',e?.message);count=null;render()}finally{starting=false}
  }
  function stop(){departing=true;ready=false;tracked=false;count=null;render();const old=channel;channel=null;if(old)void client.removeChannel(old).catch(()=>{});}
  if(bar)new MutationObserver(()=>void update()).observe(bar,{attributes:true,attributeFilter:['hidden']});
  document.querySelectorAll('[data-cd-exit],#cd-logout').forEach(el=>el.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)stop()}));
  addEventListener('pagehide',stop);
  addEventListener('pageshow',()=>{departing=false;void start()});
  addEventListener('cd-registry-ready',()=>void start());
  addEventListener('storage',()=>{if(!admittedHere())stop();render()});
  document.querySelectorAll('[data-cd-lang]').forEach(el=>el.addEventListener('click',()=>queueMicrotask(render)));
  setInterval(()=>{if(!departing){if(!channel)void start();else void update()}},15000);
  void start();
}
