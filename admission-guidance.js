(() => {
  'use strict';
  const HASH = '#club-diamond-guidance';
  const grid = document.querySelector('.game-grid');
  if (!grid) return;
  const card = grid.querySelector('.game-card[data-game-id="club-diamond"]');
  const ordinaryLinks = card?.querySelector('.game-links');
  if (!ordinaryLinks || document.getElementById('club-diamond-guidance')) return;

  const copy = {
    "ja": {
      "subtitle": "入会希望者への手引き",
      "notice": "♦ 当倶楽部からのお知らせ",
      "announcement": "会員様からのご意見を受け、入会希望者への手引きを公開いたしました。",
      "instruction": "お困りの項目のみ、ご参照ください。必要に応じて、段階的に手引きをご覧いただけます。",
      "goodbye": "皆様のご入会を心よりお待ちしております。",
      "close": "手引きを閉じる",
      "further": "さらに詳しい手引き",
      "detail": "具体的な手掛かり",
      "items": [
        {
          "title": "光と影について",
          "stages": [
            [
              "お出しした一杯は、飲むためだけのものとは限りません。光と影にも、どうぞご注目ください。"
            ],
            [
              "スタッフから提供された飲み物を、飲まずに持ち歩いてみてください。絵画の中には、品物を置くことのできる場所がございます。"
            ],
            [
              "飲み物を置く位置によって、影の位置が変化します。絵画の模様と影が重なる場所を探してみてください。"
            ]
          ]
        },
        {
          "title": "金庫について",
          "stages": [
            [
              "当倶楽部の装飾には、意味のないものばかりが並んでいるわけではございません。",
              "ときには天井を見上げ、室内を見渡してみてください。"
            ],
            [
              "金庫と同じ三重の円があしらわれたものに、目を向けてみてください。離れた場所にある手掛かりにも、つながりがございます。"
            ],
            [
              "天井の模様を、倶楽部の見取り図として眺めてみてください。",
              "また、絵画に描かれた品々を天秤に載せ、足りない重さをチップで補ってみてください。"
            ]
          ]
        },
        {
          "title": "時の流れについて",
          "stages": [
            [
              "絵画の中の出来事が、絵画の中だけで完結するとは限りません。",
              "そして、時には待つことも必要でございます。"
            ],
            [
              "花瓶が描かれた絵画に触れてみてください。絵画の中の変化は、室内の花瓶にも影響を与えます。"
            ],
            [
              "花瓶を逆さにしてから移動させてみてください。新たに見つけた品を使い、別の絵画の変化を観察してみましょう。"
            ]
          ]
        },
        {
          "title": "当倶楽部のお仕事について",
          "stages": [
            [
              "お客様として過ごすだけが、当倶楽部の楽しみ方ではございません。スタッフの仕事を体験してみてはいかがでしょう。"
            ],
            [
              "メニューボードの裏側をご覧ください。白いチョークを使うことで、スタッフとお客様の役割を変更できます。",
              "なお、こちらの仕掛けに必要な道具は、右側のレリーフに関わる謎を進めることで見つかります。"
            ],
            [
              "異なる役割を体験し、トレーとクロスを手に入れてください。磨き上げたトレーを、照明のあるサイドテーブルに置いてみましょう。",
              "白いチョークは、最初から白い状態で置かれているものではございません。"
            ]
          ]
        }
      ]
    },
    "en": {
      "subtitle": "Guidance for Prospective Members",
      "notice": "♦ A Notice from the Club",
      "announcement": "In response to our members’ suggestions, we have made guidance available to prospective members.",
      "instruction": "Please consult only the sections for which you require assistance. Further guidance is available should you need it.",
      "goodbye": "We look forward to welcoming you to our Club.",
      "close": "CLOSE GUIDANCE",
      "further": "FURTHER GUIDANCE",
      "detail": "DETAILED GUIDANCE",
      "items": [
        {
          "title": "On light and shadow",
          "stages": [
            [
              "The drink we have served you may be intended for more than drinking. We invite you to pay attention to light and shadow, too."
            ],
            [
              "Try carrying the drink served by our staff without drinking it. In the painting, there are places where objects may be set down."
            ],
            [
              "The position of the shadow changes depending on where the drink is placed. Look for a spot where the shadow aligns with the pattern in the painting."
            ]
          ]
        },
        {
          "title": "On the safe",
          "stages": [
            [
              "Not all of the Club’s decorations are without meaning.",
              "From time to time, look up at the ceiling and take in the room around you."
            ],
            [
              "Look for objects bearing the same three concentric circles as the safe. Clues found in separate places may be connected."
            ],
            [
              "Try viewing the ceiling pattern as a floor plan of our Club.",
              "Place the objects depicted in the painting on the balance scale, and use chips to make up the missing weight."
            ]
          ]
        },
        {
          "title": "On the passage of time",
          "stages": [
            [
              "What takes place within a painting need not end within its frame.",
              "And at times, a little patience is required."
            ],
            [
              "Try touching the painting of a vase. Changes within the painting also affect the vase in the room."
            ],
            [
              "Turn the vase upside down before moving it. Use the item you discover and observe how another painting changes."
            ]
          ]
        },
        {
          "title": "On the work of our Club",
          "stages": [
            [
              "Being a guest is not the only way to enjoy our Club. Why not try your hand at our staff’s duties?"
            ],
            [
              "Take a look at the back of the menu board. Using the white chalk, you can change the roles of staff and guests.",
              "Please note that the tool required for this mechanism can be found by making progress on the puzzle associated with the relief on the right."
            ],
            [
              "Experience different roles to obtain a tray and a cloth. Try placing the polished tray on the illuminated side table.",
              "The white chalk is not initially found in its white state."
            ]
          ]
        }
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
    const prose = [0,1,2].map(() => el('div', 'cd-guidance-prose'));
    const steps = [2,3].map(level => {
      const control = el('button', 'cd-guidance-step-toggle');
      control.type = 'button';
      control.id = 'cd-guidance-step-control-' + i + '-' + level;
      const text = el('span', 'cd-guidance-step-label');
      const sign = el('span', 'cd-guidance-step-indicator', '＋');
      sign.setAttribute('aria-hidden', 'true');
      control.append(text, sign);
      const region = el('div', 'cd-guidance-step');
      region.id = 'cd-guidance-step-' + i + '-' + level;
      region.setAttribute('aria-labelledby', control.id);
      control.setAttribute('aria-controls', region.id);
      control.setAttribute('aria-expanded', 'false');
      region.hidden = true;
      region.append(prose[level-1]);
      return {control, text, sign, region};
    });
    // The third hint cannot be opened without first revealing the second.
    steps[0].region.append(steps[1].control, steps[1].region);
    body.append(prose[0], steps[0].control, steps[0].region);
    item.append(h, body);
    accordion.append(item);
    const section = {button, label, indicator, body, prose, steps, expanded:false, depth:1};
    button.addEventListener('click', () => {
      section.expanded = !section.expanded;
      renderSection(section);
    });
    steps.forEach(({control}, j) => control.addEventListener('click', () => {
      if (!section.expanded || (j === 1 && section.depth < 2)) return;
      const level = j + 2;
      section.depth = section.depth >= level ? level - 1 : level;
      renderSection(section);
    }));
    return section;
  });
  const footer = el('div', 'cd-guidance-footer');
  const goodbye = el('p'), closeBottom = el('button', 'cd-guidance-close-bottom', 'CLOSE ×');
  closeBottom.type = 'button';
  footer.append(goodbye, closeBottom);
  panel.append(closeTop, heading, notice, accordion, footer);
  modal.append(panel);
  document.body.append(modal);

  function renderSection(section) {
    const {button, indicator, body, expanded, steps, depth} = section;
    button.setAttribute('aria-expanded', String(expanded));
    indicator.textContent = expanded ? '−' : '＋';
    body.hidden = !expanded;
    steps.forEach(({control, sign, region}, j) => {
      const revealed = depth >= j+2;
      control.setAttribute('aria-expanded', String(revealed));
      sign.textContent = revealed ? '−' : '＋';
      region.hidden = !revealed;
    });
  }
  function resetSections() {
    sections.forEach(section => {
      section.expanded = false;
      section.depth = 1;
      renderSection(section);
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
    closeBottom.textContent = c.close;
    sections.forEach(({label, prose, steps}, i) => {
      label.textContent = c.items[i].title;
      prose.forEach((region, j) => {
        region.replaceChildren(...c.items[i].stages[j].map(text => el('p', '', text)));
      });
      steps[0].text.textContent = c.further;
      steps[1].text.textContent = c.detail;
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
    resetSections();
    modal.showModal();
    document.documentElement.classList.add('cd-guidance-open');
    trigger.setAttribute('aria-expanded', 'true');
    modal.scrollTop = 0;
    if (write && location.hash !== HASH) setHash(HASH);
    closeTop.focus({preventScroll: true});
  }
  function finishClose(clearHash = true) {
    if (modal.open) modal.close();
    resetSections();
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
