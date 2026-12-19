(() => {
  'use strict';
  const HASH = '#club-diamond-guidance';
  const grid = document.querySelector('.game-grid');
  if (!grid) return;
  const card = grid.querySelector('.game-card[data-game-id="club-diamond"]');
  const ordinaryLinks = card?.querySelector('.game-links');
  if (!ordinaryLinks || document.getElementById('club-diamond-guidance')) return;

  const copy = {
    ja: {
      subtitle: '入会希望者への手引き',
      notice: '♦ 当倶楽部からのお知らせ',
      announcement: '会員様からのご意見を受け、入会希望者への手引きを公開いたしました。',
      instruction: 'お困りの項目のみ、ご参照ください。',
      goodbye: '皆様のご入会を心よりお待ちしております。',
      close: '閉じる',
      items: [
        { title: '静物画について', body: [
          'お出しした一杯は、飲むためだけのものとは限りません。',
          '光と影にも、どうぞご注目ください。'
        ] },
        { title: '金庫について', body: [
          '当倶楽部の意匠には、装飾以上の意味を持つものもございます。',
          'ときには天井を見上げ、室内を見渡してみてください。'
        ] },
        { title: '時の流れについて', body: [
          '絵画の中の出来事が、絵画の中だけで完結するとは限りません。',
          '時には、待つことも必要でございます。'
        ] },
        { title: '当倶楽部のお仕事について', body: [
          'お客様として過ごすだけが、当倶楽部の楽しみ方ではございません。',
          'スタッフの仕事を体験してみてはいかがでしょう。',
          '磨き上げた品には、思わぬものが映るかもしれません。'
        ] }
      ]
    },
    en: {
      subtitle: 'Guidance for Prospective Members',
      notice: '♦ A Notice from the Club',
      announcement: 'In response to our members’ suggestions, we have made guidance available to prospective members.',
      instruction: 'Please consult only the sections for which you require assistance.',
      goodbye: 'We look forward to welcoming you to our Club.',
      close: 'Close',
      items: [
        { title: 'On the still life', body: [
          'The drink we have served you may be intended for more than drinking.',
          'We invite you to pay attention to light and shadow, too.'
        ] },
        { title: 'On the safe', body: [
          'Some of the Club’s motifs may hold meaning beyond mere decoration.',
          'From time to time, look up at the ceiling and take in the room around you.'
        ] },
        { title: 'On the passage of time', body: [
          'What takes place within a painting need not end within its frame.',
          'At times, a little patience is required.'
        ] },
        { title: 'On the work of our Club', body: [
          'Being a guest is not the only way to enjoy our Club.',
          'Why not try your hand at our staff’s duties?',
          'A carefully polished object may reflect something unexpected.'
        ] }
      ]
    }
  };

  const el = (tag, cls, content) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  const row = el('div', 'game-links cd-guidance-row');
  row.setAttribute('data-i18n-ignore', '');
  const trigger = el('a', 'cd-guidance-trigger', '♦ GUIDANCE ＋');
  trigger.href = HASH;
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', 'club-diamond-guidance');
  trigger.setAttribute('aria-expanded', 'false');
  row.append(trigger);
  ordinaryLinks.insertAdjacentElement('afterend', row);

  const modal = el('dialog', 'cd-guidance-dialog');
  modal.id = 'club-diamond-guidance';
  modal.setAttribute('aria-labelledby', 'cd-guidance-title');
  modal.setAttribute('data-i18n-ignore', '');
  const panel = el('div', 'cd-guidance-panel');
  const closeTop = el('button', 'cd-guidance-close', '×');
  closeTop.type = 'button';
  closeTop.autofocus = true;
  const heading = el('div', 'cd-guidance-heading');
  const mark = el('span', 'cd-guidance-mark', '♦');
  mark.setAttribute('aria-hidden', 'true');
  const title = el('h2', '', 'GUIDANCE');
  title.id = 'cd-guidance-title';
  const subtitle = el('p', 'cd-guidance-subtitle');
  heading.append(mark, title, subtitle);
  const notice = el('div', 'cd-guidance-notice');
  const noticeTitle = el('h3'), announcement = el('p'), instruction = el('p');
  notice.append(noticeTitle, announcement, instruction);
  const accordion = el('div', 'cd-guidance-accordion');
  let active = -1;
  const sections = ['Ⅰ','Ⅱ','Ⅲ','Ⅳ'].map((numeral, i) => {
    const item = el('div', 'cd-guidance-item');
    const h = el('h3');
    const button = el('button', 'cd-guidance-toggle');
    button.type = 'button';
    button.id = 'cd-guidance-control-' + i;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'cd-guidance-hint-' + i);
    const number = el('span', 'cd-guidance-num', numeral);
    const label = el('span', 'cd-guidance-item-title');
    const indicator = el('span', 'cd-guidance-indicator', '＋');
    indicator.setAttribute('aria-hidden', 'true');
    button.append(number, label, indicator);
    h.append(button);
    const body = el('div', 'cd-guidance-hint');
    body.id = 'cd-guidance-hint-' + i;
    body.setAttribute('aria-labelledby', button.id);
    body.hidden = true;
    item.append(h, body);
    accordion.append(item);
    button.addEventListener('click', () => setActive(active === i ? -1 : i));
    return {button, label, indicator, body};
  });
  const footer = el('div', 'cd-guidance-footer');
  const goodbye = el('p'), closeBottom = el('button', 'cd-guidance-close-bottom', 'CLOSE ×');
  closeBottom.type = 'button';
  footer.append(goodbye, closeBottom);
  panel.append(closeTop, heading, notice, accordion, footer);
  modal.append(panel);
  document.body.append(modal);

  function setActive(index) {
    active = index;
    sections.forEach(({button, indicator, body}, i) => {
      const expanded = i === index;
      button.setAttribute('aria-expanded', String(expanded));
      indicator.textContent = expanded ? '−' : '＋';
      body.hidden = !expanded;
    });
  }
  function language() {
    return (window.NulllatteI18n?.language || document.documentElement.lang) === 'en' ? 'en' : 'ja';
  }
  function localise(lang = language()) {
    const li = lang === 'en' ? 'en' : 'ja';
    const c = copy[li];
    modal.lang = li;
    title.setAttribute('lang', 'en');
    subtitle.textContent = c.subtitle;
    noticeTitle.textContent = c.notice;
    announcement.textContent = c.announcement;
    instruction.textContent = c.instruction;
    goodbye.textContent = c.goodbye;
    closeTop.setAttribute('aria-label', c.close);
    closeBottom.setAttribute('aria-label', c.close);
    trigger.setAttribute('aria-label', li === 'en' ? 'Open admission guidance for CLUB DIAMOND' : 'CLUB DIAMOND 入会希望者への手引きを開く');
    sections.forEach(({label, body}, i) => {
      label.textContent = c.items[i].title;
      body.replaceChildren(...c.items[i].body.map(text => el('p', '', text)));
    });
  }
  let previousFocus = null;
  function setHash(next) {
    try { history.replaceState(history.state, '', location.pathname + location.search + next); }
    catch (_) {}
  }
  function openModal(write = true) {
    if (modal.open) return;
    previousFocus = document.activeElement;
    localise();
    setActive(-1);
    modal.showModal();
    document.documentElement.classList.add('cd-guidance-open');
    trigger.setAttribute('aria-expanded', 'true');
    modal.scrollTop = 0;
    if (write && location.hash !== HASH) setHash(HASH);
    closeTop.focus({preventScroll: true});
  }
  function finishClose(clearHash = true) {
    if (modal.open) modal.close();
    setActive(-1);
    document.documentElement.classList.remove('cd-guidance-open');
    trigger.setAttribute('aria-expanded', 'false');
    if (clearHash && location.hash === HASH) setHash('');
    const destination = previousFocus && previousFocus !== document.body && previousFocus.isConnected ? previousFocus : trigger;
    if (destination) destination.focus({preventScroll: destination !== trigger || previousFocus === trigger});
    previousFocus = null;
  }
  trigger.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    openModal();
  });
  closeTop.addEventListener('click', () => finishClose());
  closeBottom.addEventListener('click', () => finishClose());
  modal.addEventListener('cancel', e => { e.preventDefault(); finishClose(); });
  let outsideDown = false;
  function outside(e) {
    const r = modal.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  }
  modal.addEventListener('pointerdown', e => { outsideDown = e.target === modal && outside(e); });
  modal.addEventListener('click', e => {
    if (outsideDown && e.target === modal && outside(e)) finishClose();
    outsideDown = false;
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === HASH) openModal(false);
    else if (modal.open) finishClose(false);
  });
  window.addEventListener('nulllatte:languagechange', e => localise(e.detail?.language));
  localise();
  if (location.hash === HASH) openModal(false);
})();
