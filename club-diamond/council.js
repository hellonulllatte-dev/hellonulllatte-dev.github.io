(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = $('council');
  if (!root) return;
  const form = $('cd-council-form'), input = $('cd-council-input');
  const submit = $('cd-council-submit'), refresh = $('cd-council-refresh');
  const list = $('cd-council-list'), status = $('cd-council-status'), quota = $('cd-council-quota');
  const hintList=$('cd-council-hint-list'), hintStatus=$('cd-council-hint-status');
  const tablist=$('cd-council-tabs');
  const tabs=[$('cd-council-tab-agenda'),$('cd-council-tab-minutes')];
  const panels=[$('cd-council-agenda'),$('cd-council-minutes')];
  let activeTab=0;
  const hintChoices=['none','subtle','progressive','detailed'];
  const strings = {
    ja: {
      noticeTitle:"新たな遊戯のご提案について",
      noticeIntro:"会員の皆様より、ラウンジでの新たな遊戯をご提案いただいております。",
      noticeThanks:"遊び心にあふれたご提案を、誠にありがとうございます。",
      noticePlan:"今後の遊戯の拡充につきましては、会員評議会での投票状況を参考に、実現に向けた検討を進めてまいります。",
      noticeVote:"皆様の一票が、当倶楽部の未来を形作ります。",
      noticeClose:"引き続き、優雅なひとときをお過ごしください。",
      noticeSign:"— CLUB DIAMOND 管理人",

      tabLabel:'評議会の閲覧項目', agendaTab:'審議中の議案', minutesTab:'議事録',
      record001Title:'入会希望者への手引き', record001Status:'◇ 反映済み',
      record001Body:'会員様からのご意見を受け、入会希望者への手引きを公開いたしました。解答そのものではなく、最小限の助言をご用意しております。',
      record001Thanks:'貴重なご意見に感謝申し上げます。',
      record001Link:'入会希望者への手引きを見る ↗', recordSignature:'CLUB DIAMOND 運営部',
      hintAgenda:'入会試験への助言の公開',
      hintIntro:'入会希望者に向けたヒントの公開方針について、会員諸氏のご意見をお聞かせください。',
      hintNote:'本議案には、遊戯設備とは別に一票を投じられます。投票先は変更・取り消しできます。',
      hintFooter:'会員様のご意見を受け、最小限の助言を公開いたしました。今後の公開方針についても、引き続きご意見をお寄せいただけます。',
      hintCandidates:'ヒント公開方針', hintUnavailable:'現在、この議案はご利用いただけません。',
      hintNone:'現行の試験を維持する', hintNoneDesc:'ヒントは公開しない。',
      hintSubtle:'最小限の手がかり', hintSubtleDesc:'観察すべき対象や考え方の方向性だけを伝える。',
      hintProgressive:'段階的なヒント', hintProgressiveDesc:'必要に応じて、ヒントを一段ずつ開示する。',
      hintDetailed:'具体的な攻略助言', hintDetailedDesc:'希望者が自分で開ける形式で、解き方まで案内する。',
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
      noticeTitle:"Regarding Proposals for New Games",
      noticeIntro:"Members have kindly submitted proposals for new games in the Lounge.",
      noticeThanks:"We sincerely thank you for your imaginative suggestions.",
      noticePlan:"As we consider expanding our selection of games, we shall take the Council’s votes into account when exploring their implementation.",
      noticeVote:"Every vote helps shape the future of our Club.",
      noticeClose:"May you continue to enjoy your time with us.",
      noticeSign:"— CLUB DIAMOND Management",

      tabLabel:'Council sections', agendaTab:'AGENDA', minutesTab:'MINUTES',
      record001Title:'Guidance for the Admission Examination', record001Status:'◇ IMPLEMENTED',
      record001Body:'In response to feedback from our members, we have published a guide to the admission examination. It offers subtle clues rather than the solutions themselves.',
      record001Thanks:'We sincerely thank our members for their valuable feedback.',
      record001Link:'View the admission guidance ↗', recordSignature:'CLUB DIAMOND Administration',
      hintAgenda:'Guidance for the Admission Examination',
      hintIntro:'We invite members to share their views on whether, and how, guidance should be made available to prospective members.',
      hintNote:'This motion has a separate vote from recreational facilities. You may change or withdraw your vote.',
      hintFooter:'Following members’ feedback, we have published subtle clues. We welcome further views on our guidance policy.',
      hintCandidates:'Hint publication policy', hintUnavailable:'This motion is currently unavailable.',
      hintNone:'Keep the examination unchanged', hintNoneDesc:'Do not publish any hints.',
      hintSubtle:'Subtle clues only', hintSubtleDesc:'Point applicants towards useful observations or ways of thinking.',
      hintProgressive:'Progressive hints', hintProgressiveDesc:'Let applicants reveal hints one step at a time, as needed.',
      hintDetailed:'Detailed guidance', hintDetailedDesc:'Offer an opt-in guide explaining how to solve the puzzles.',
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
  let sessionUser=null, renderedLang=null, hintMessage=null, hintFingerprint='';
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
    hintList.querySelectorAll('button').forEach(b=>b.disabled=pending || !state?.hints);
  }
  function render(){
    renderedLang=getLang();
    tablist.setAttribute('aria-label',tr('tabLabel'));
    root.querySelectorAll('[data-council-text]').forEach(n=>{
      if(n!==status && n!==hintStatus)n.textContent=tr(n.dataset.councilText);
    });
    input.placeholder=tr('placeholder');
    list.setAttribute('aria-label',tr('candidates'));
    quota.textContent=state?tr('remaining',state.remaining):'';
    let msg=message;
    if((!msg || msg==='updated') && state && !state.proposals.length)msg='empty';
    status.textContent=msg?tr(msg):'';
    list.hidden=!state || !state.proposals.length;
    const fp=JSON.stringify([getLang(),state?.proposals,state?.voted_id]);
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
    renderHints();
    controls();
  }
  function renderHints(){
    const hints=state?.hints;
    const hintLabels={none:'hintNone',subtle:'hintSubtle',progressive:'hintProgressive',detailed:'hintDetailed'};
    hintList.setAttribute('aria-label',tr('hintCandidates'));
    const msg=!state?(message||'waiting'):!hints?'hintUnavailable':hintMessage;
    hintStatus.textContent=msg?tr(msg):'';
    hintList.hidden=false;
    const fp=JSON.stringify([getLang(),hints]);
    if(fp===hintFingerprint)return;
    const focused=hintList.contains(document.activeElement)?document.activeElement.dataset.hint:null;
    const nodes=hintChoices.map(choice=>{
      const key=hintLabels[choice], chosen=hints?.choice===choice;
      const item=el('li','cd-council-item'+(chosen?' is-selected':''));
      const body=el('div');
      body.append(el('p','cd-council-item-title',tr(key)));
      body.append(el('p','cd-council-item-desc',tr(key+'Desc')));
      const meta=el('p','cd-council-item-meta');
      meta.append(el('span','',hints?tr('votes',hints.counts[choice]):'—'));
      if(chosen)meta.append(el('span','',tr('selected')));
      body.append(meta);
      const btn=el('button','cd-collection-btn',tr(chosen?'unvote':'vote'));
      btn.type='button';
      btn.dataset.hint=choice;
      btn.setAttribute('aria-pressed',String(chosen));
      btn.setAttribute('aria-label',tr(chosen?'unvote':'vote')+' — '+tr(key));
      btn.addEventListener('click',()=>hintVote(chosen?null:choice));
      item.append(body,btn);
      return item;
    });
    hintList.replaceChildren(...nodes);
    hintFingerprint=fp;
    if(focused){
      const b=[...hintList.querySelectorAll('button')].find(x=>x.dataset.hint===focused);
      if(b)b.focus({preventScroll:true});
    }
  }
  function accept(data){
    if(!data || !Array.isArray(data.proposals) || !Number.isInteger(data.remaining) ||
        data.remaining<0 || data.remaining>3 ||
        data.proposals.some(p=>typeof p.id!=='string'||typeof p.name!=='string'||!Number.isInteger(p.votes)||p.votes<0))throw Error('Invalid council response');
    const h=data.hints;
    const validHints=h && h.counts &&
      (h.choice===null || hintChoices.includes(h.choice)) &&
      hintChoices.every(k=>Number.isInteger(h.counts[k]) && h.counts[k]>=0);
    // If the older SQL is still deployed, the facilities ballot remains usable.
    state={...data,hints:validHints?h:null};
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
  async function request(name,args,after=null,{silent=false,clearInput=false,hint=false}={}){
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
      if(hint)hintMessage=after;
      else if(!silent || message==='loading' || message==='waiting')message=after;
      return true;
    }catch(error){
      if(activeUser===sessionUser && (!silent || !state)){
        const key=errorKey(error);
        if(hint)hintMessage=key==='invalid'?'hintUnavailable':key;
        else message=key;
      }
      return false;
    }finally{pending=false;render();if(activeUser!==sessionUser)load();}
  }
  const load=(manual=false)=>request('cd_council_state',{},manual?'updated':null,{silent:!manual});
  function vote(id){
    if(!state||pending)return;
    request('cd_council_vote',{p_proposal_id:id},id===null?'withdrawn':'voted');
  }
  function hintVote(choice){
    if(!state?.hints||pending)return;
    request('cd_council_hint_vote',{p_choice:choice},choice===null?'withdrawn':'voted',{hint:true});
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!state||pending||state.remaining<=0)return;
    const name=input.value.trim().replace(/\s+/gu,' ');
    if(!name||Array.from(name).length>60){message='invalid';render();return;}
    request('cd_council_propose',{p_name:name},'added',{clearInput:true});
  });
  refresh.addEventListener('click',()=>load(true));
  function selectTab(index,moveFocus=false){
    const changed=activeTab!==index;
    activeTab=index;
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-selected',String(i===index));
      tab.tabIndex=i===index?0:-1;
      panels[i].hidden=i!==index;
    });
    if(moveFocus)tabs[index].focus({preventScroll:true});
    if(changed&&index===0&&client&&!pending)load();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>selectTab(i));
    tab.addEventListener('keydown',e=>{
      let next;
      switch(e.key){
        case 'ArrowLeft':case 'ArrowRight': next=(1-i);break;
        case 'Home':next=0;break;
        case 'End':next=1;break;
        default:return;
      }
      e.preventDefault();selectTab(next,true);
    });
  });
  function connect(){
    const session=window.cdRegistrySession;
    if(!session?.client || !session.userId)return;
    if(sessionUser===session.userId && client===session.client)return;
    client=session.client;sessionUser=session.userId;state=null;message='loading';hintMessage=null;
    render();load();
  }
  window.addEventListener('cd-registry-ready',connect);
  new MutationObserver(()=>{if(renderedLang!==getLang())render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);},{threshold:0}).observe(root);
  } else visible=true;
  setInterval(()=>{if(activeTab===0&&visible&&!document.hidden&&state&&!pending)load();},20000);
  render();connect();
})();
