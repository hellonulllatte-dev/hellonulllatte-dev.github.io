(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = $('council');
  if (!root) return;
  const form = $('cd-council-form'), input = $('cd-council-input');
  const submit = $('cd-council-submit'), refresh = $('cd-council-refresh');
  const list = $('cd-council-list'), status = $('cd-council-status'), quota = $('cd-council-quota');
  const strings = {
    ja: {
      subtitle:'会員評議会', agenda:'新規遊戯設備の導入',
      intro:'ダーツ、神経衰弱に続く、新たな遊戯設備を募集いたします。会員諸氏のご希望をお聞かせください。',
      label:'希望する遊戯設備', placeholder:'例：ビリヤード', submit:'提案する',
      note:'提案は会員に公開されます。個人情報は記入せず、遊戯名のみをご入力ください。',
      candidates:'会員からの提案', refresh:'更新', voteNote:'会員番号につき一票。投票先は変更・取り消しできます。',
      footer:'評議の結果は、今後の遊戯設備の導入計画の参考にいたします。',
      waiting:'会員番号を確認後、ご利用いただけます。', loading:'評議会に接続しています。',
      empty:'まだ提案がありません。最初の提案をお待ちしております。',
      added:'提案を受理いたしました。投票候補に追加されています。',
      voted:'投票を受理いたしました。', withdrawn:'投票を取り消しました。', updated:'最新の提案を表示しています。',
      error:'評議会に接続できませんでした。「更新」から再度お試しください。',
      duplicate:'同じ遊戯がすでに提案されています。既存の候補に投票できます。',
      limit:'提案は一会員につき3件までです。', invalid:'遊戯名を1〜60文字で入力してください。改行は使用できません。',
      unavailable:'この提案は現在投票できません。', membership:'会員番号を確認できません。上部の会員番号を確認してください。',
      remaining:n=>`提案可能な残り件数：${n} / 3`, vote:'投票する', unvote:'投票を取り消す',
      own:'あなたの提案', selected:'投票済み', votes:n=>`${n}票`
    },
    en: {
      subtitle:'Members’ Council', agenda:'New Recreational Facilities',
      intro:'We invite members to propose new pastimes to join darts and the memory game. What would you like to see at our Club?',
      label:'Proposed pastime', placeholder:'e.g. Billiards', submit:'Submit proposal',
      note:'Proposals are visible to members. Please enter only the name of a pastime, without personal information.',
      candidates:'Members’ proposals', refresh:'Refresh', voteNote:'One vote per membership number. You may change or withdraw your vote.',
      footer:'The results will inform the Club’s plans for future recreational facilities.',
      waiting:'Available once your membership number has been verified.', loading:'Connecting to the Council…',
      empty:'No proposals yet. We look forward to receiving the first.',
      added:'Your proposal has been accepted and is now available to vote on.',
      voted:'Your vote has been recorded.', withdrawn:'Your vote has been withdrawn.', updated:'Displaying the latest proposals.',
      error:'Unable to connect to the Council. Please try Refresh.',
      duplicate:'This pastime has already been proposed. You can vote for the existing proposal.',
      limit:'Each member may submit up to three proposals.', invalid:'Enter a pastime name of 1–60 characters, without line breaks.',
      unavailable:'This proposal is no longer available for voting.', membership:'Membership could not be verified. Please check your membership number above.',
      remaining:n=>`Proposals remaining: ${n} / 3`, vote:'Vote', unvote:'Withdraw vote',
      own:'Your proposal', selected:'Voted', votes:n=>`${n} ${n===1?'vote':'votes'}`
    }
  };
  const getLang = () => document.documentElement.lang==='en'?'en':'ja';
  const tr=(key,...args)=>{const v=strings[getLang()][key];return typeof v==='function'?v(...args):v};
  let client=null, state=null, pending=false, visible=false, message='waiting', fingerprint='';
  let sessionUser=null, renderedLang=null;
  const el=(tag,cls,value)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(value!=null)n.textContent=value;
    return n;
  };
  function controls(){
    input.disabled=!state || state.remaining<=0;
    submit.disabled=!state || pending || state.remaining<=0;
    refresh.disabled=!client || pending;
    list.querySelectorAll('button').forEach(b=>b.disabled=pending || !state);
  }
  function render(){
    renderedLang=getLang();
    root.querySelectorAll('[data-council-text]').forEach(n=>{
      if(n!==status)n.textContent=tr(n.dataset.councilText);
    });
    input.placeholder=tr('placeholder');
    list.setAttribute('aria-label',tr('candidates'));
    quota.textContent=state?tr('remaining',state.remaining):'';
    let msg=message;
    if((!msg || msg==='updated') && state && !state.proposals.length)msg='empty';
    status.textContent=msg?tr(msg):'';
    list.hidden=!state || !state.proposals.length;
    const fp=JSON.stringify([getLang(),state]);
    if(fp!==fingerprint){
      const focused=list.contains(document.activeElement)?document.activeElement.dataset.proposal:null;
      const nodes=(state?.proposals||[]).map(p=>{
        const chosen=state.voted_id===p.id;
        const item=el('li','cd-council-item'+(chosen?' is-selected':''));
        const body=el('div');
        body.append(el('p','cd-council-item-title',p.name));
        const meta=el('p','cd-council-item-meta');
        meta.append(el('span','',tr('votes',p.votes)));
        if(p.mine)meta.append(el('span','',tr('own')));
        if(chosen)meta.append(el('span','',tr('selected')));
        body.append(meta);
        const btn=el('button','cd-collection-btn',tr(chosen?'unvote':'vote'));
        btn.type='button';
        btn.dataset.proposal=p.id;
        btn.setAttribute('aria-pressed',String(chosen));
        btn.setAttribute('aria-label',tr(chosen?'unvote':'vote')+' — '+p.name);
        btn.addEventListener('click',()=>vote(chosen?null:p.id));
        item.append(body,btn);
        return item;
      });
      list.replaceChildren(...nodes);
      fingerprint=fp;
      if(focused){
        const b=[...list.querySelectorAll('button')].find(x=>x.dataset.proposal===focused);
        if(b)b.focus({preventScroll:true});
      }
    }
    controls();
  }
  function accept(data){
    if(!data || !Array.isArray(data.proposals) || !Number.isInteger(data.remaining) ||
        data.remaining<0 || data.remaining>3 ||
        data.proposals.some(p=>typeof p.id!=='string'||typeof p.name!=='string'||!Number.isInteger(p.votes)||p.votes<0))throw Error('Invalid council response');
    state=data;
  }
  function errorKey(error){
    const msg=error?.message||'';
    if(msg.includes('CD_COUNCIL_DUPLICATE'))return 'duplicate';
    if(msg.includes('CD_COUNCIL_LIMIT'))return 'limit';
    if(msg.includes('CD_COUNCIL_INVALID'))return 'invalid';
    if(msg.includes('CD_COUNCIL_NOT_AVAILABLE'))return 'unavailable';
    if(msg.includes('CD_COUNCIL_MEMBER'))return 'membership';
    return 'error';
  }
  async function request(name,args,after=null,{silent=false,clearInput=false}={}){
    if(!client||pending)return false;
    pending=true;
    controls();
    if(!state){message='loading';render();}
    const activeUser=sessionUser;
    try{
      const {data,error}=await client.rpc(name,args||{});
      if(error)throw error;
      if(activeUser!==sessionUser)return false;
      accept(data);
      if(clearInput && input.value.trim().replace(/\s+/gu,' ')===args.p_name)input.value='';
      // Preserve submission/error feedback while silently refreshing the list.
      if(!silent || message==='loading' || message==='waiting')message=after;
      return true;
    }catch(error){
      if(activeUser===sessionUser && (!silent || !state)){message=errorKey(error);}
      return false;
    }finally{pending=false;render();if(activeUser!==sessionUser)load();}
  }
  const load=(manual=false)=>request('cd_council_state',{},manual?'updated':null,{silent:!manual});
  function vote(id){
    if(!state||pending)return;
    request('cd_council_vote',{p_proposal_id:id},id===null?'withdrawn':'voted');
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!state||pending||state.remaining<=0)return;
    const name=input.value.trim().replace(/\s+/gu,' ');
    if(!name||Array.from(name).length>60){message='invalid';render();return;}
    request('cd_council_propose',{p_name:name},'added',{clearInput:true});
  });
  refresh.addEventListener('click',()=>load(true));
  function connect(){
    const session=window.cdRegistrySession;
    if(!session?.client || !session.userId)return;
    if(sessionUser===session.userId && client===session.client)return;
    client=session.client;sessionUser=session.userId;state=null;message='loading';
    render();load();
  }
  window.addEventListener('cd-registry-ready',connect);
  new MutationObserver(()=>{if(renderedLang!==getLang())render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);},{threshold:0}).observe(root);
  } else visible=true;
  setInterval(()=>{if(visible&&!document.hidden&&state&&!pending)load();},20000);
  render();connect();
})();
