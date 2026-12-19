/* HOME — approved V20 animations. */

(() => {
  'use strict';
  const root = document.querySelector('.home-featured');
  if (!root) return;
  const section = document.getElementById('featured');
  const track = root.querySelector('.hf-track');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const ids = ['club-diamond', 'koyoi-kimi-wo-ubaimashou', 'gyutto-call', 'tsuitayo-shita-3punne', 'wordland', 'censor-valentine', 'oneesan-still-sleeping'];
  for (const id of [...ids, ids[0]]) {
    const g = (window.NULLLATTE_GAMES || []).find(game => game.id === id);
    if (!g) continue;
    const link = g.links.find(l => l.provider !== 'media-kit');
    if (!link) continue;
    const card = document.createElement('article'); card.className = 'hf-card'; card.dataset.gameId = g.id;
    if (track.children.length === ids.length) card.classList.add('hf-repeat');
    const main = document.createElement('a'); main.className = 'hf-main'; main.href = link.href; main.target = '_blank'; main.rel = 'noopener noreferrer'; main.setAttribute('aria-label',g.title);
    const img = document.createElement('img'); img.src = g.id === 'gyutto-call' ? 'images/cast_sena.png' : g.image; img.alt = g.imageAlt; img.draggable = false;
    main.append(img); card.append(main); track.append(card);
  }
  const title = document.getElementById('fgTitle');
  const ctx = title.getContext('2d');
  function drawTitle() {
    if (!ctx) return;
    title.parentElement.classList.add('is-drawn');
    const r=title.getBoundingClientRect(); if(!r.width||!r.height)return;
    const dpr=Math.min(devicePixelRatio||1,2);
    title.width=Math.round(r.width*dpr);title.height=Math.round(r.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const pitch=Math.max(1.65,r.width/172), cols=Math.floor(r.width/pitch),rows=Math.floor(r.height/pitch);
    const sample=document.createElement('canvas');sample.width=cols;sample.height=rows;
    const sc=sample.getContext('2d');sc.font=`700 ${rows*.82}px Arial, sans-serif`;sc.textBaseline='middle';sc.textAlign='right';sc.fillStyle='#23232e';sc.fillText('Featured Games',cols-1,rows*.51,cols-2);
    const pixels=sc.getImageData(0,0,cols,rows).data;
    ctx.clearRect(0,0,r.width,r.height);ctx.fillStyle='#23232e';
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(pixels[(y*cols+x)*4+3]>105)ctx.fillRect(x*pitch,y*pitch,pitch*.79,pitch*.79);
  }
  const viewport=root.querySelector('.hf-window');
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const look=document.createElement('div');look.className='exp-look';look.textContent='LOOK';look.hidden=true;look.setAttribute('aria-hidden','true');document.body.append(look);
  let pointer=null, queued=false;
  function hideLook(){look.hidden=true;viewport.classList.remove('look-active');}
  function updateLook(){
    if(!pointer||!fine.matches||motion.matches||document.hidden){hideLook();return;}
    const hit=document.elementFromPoint(pointer.x,pointer.y);
    if(!hit?.closest('#featured .hf-main')){hideLook();return;}
    look.style.left=pointer.x+'px';look.style.top=pointer.y+'px';look.hidden=false;viewport.classList.add('look-active');
  }
  addEventListener('pointermove',e=>{pointer=e.pointerType==='mouse'?{x:e.clientX,y:e.clientY}:null;updateLook();},{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{pointer=null;hideLook();});
  addEventListener('blur',()=>{pointer=null;hideLook();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pointer=null;hideLook();}});
  fine.addEventListener?.('change',updateLook);
  viewport.addEventListener('scroll',updateLook,{passive:true});
  // Touch devices keep their native horizontal swipe. Once the visitor swipes,
  // let them browse freely until the gallery leaves the visible screen.
  let touchStart=null, manualBrowse=false;
  viewport.addEventListener('touchstart',e=>{
    const t=e.touches[0];
    touchStart=e.touches.length===1?{x:t.clientX,y:t.clientY}:null;
  },{passive:true});
  viewport.addEventListener('touchmove',e=>{
    if(!touchStart||e.touches.length!==1)return;
    const t=e.touches[0], dx=Math.abs(t.clientX-touchStart.x), dy=Math.abs(t.clientY-touchStart.y);
    if(Math.max(dx,dy)<8)return;
    if(dx>dy)manualBrowse=true;
    touchStart=null;
  },{passive:true});
  function endTouch(){touchStart=null;}
  viewport.addEventListener('touchend',endTouch,{passive:true});
  viewport.addEventListener('touchcancel',endTouch,{passive:true});
  function draw(){
    queued=false;
    // Natural page scrolling, not a pinned or scroll-jacked section.
    if(!motion.matches){
      const r=viewport.getBoundingClientRect(),vh=innerHeight;
      const max=Math.max(0,viewport.scrollWidth-viewport.clientWidth);
      if(fine.matches && innerWidth>600){
        // Keep the existing desktop exhibition and its repeated artwork.
        const p=Math.max(0,Math.min(1,(vh*.88-r.top)/(vh*.88+r.height)));
        const repeat=track.querySelector('.hf-repeat');
        const tail=repeat ? repeat.getBoundingClientRect().width*.6+parseFloat(getComputedStyle(track).paddingRight) : 0;
        viewport.scrollLeft=p*Math.max(0,max-tail);
      }else{
        // Finish the mobile sweep before the artwork disappears behind the header.
        const header=document.querySelector('.site-common-header');
        const top=Math.max(0,Math.min(vh*.45,header?.getBoundingClientRect().bottom||0));
        const start=vh*.9, end=Math.min(start-1,top+Math.min(r.height*.22,vh*.12));
        const p=Math.max(0,Math.min(1,(start-r.top)/(start-end)));
        if(r.bottom<=top||r.top>=vh)manualBrowse=false;
        if(!manualBrowse && !touchStart)viewport.scrollLeft=p*max;
      }
    }
    updateLook();
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(draw);}}
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{drawTitle();queue();});motion.addEventListener?.('change',()=>{hideLook();queue();});drawTitle();draw();
})();


;

  (() => {
    'use strict';
    const canvas = document.getElementById('nulllatteWalk');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bossSprite = new Image();
    const meowBubble = new Image();
    const meowSound = new Audio('images/Meow.wav');
    meowSound.volume = 0.7;

    const FRAME_SIZE = 32;
    const BOSS_SIZE = 96; // 32 x 3: same pixel scale as the mini character on ABOUT.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const BOSS_FRAMES = {
      idle: [0, 1],
      walk: [2, 3, 4],
      back: [5, 6],
      rest: [11, 12]
    };

    let canvasWidth = 0;
    let canvasHeight = 0;
    let ready = false;
    let bubbleReady = false;
    let lastTime = null;
    let meowUntil = 0;
    let bossReactUntil = 0;
    let animationId = 0;
    let initialized = false;

    const boss = {
      mode: 'idle', x: 0, direction: 'right', speed: 20,
      animFrame: 0, animTimer: 0, actionTimer: 7000
    };

    function bounds() {
      const edge = Math.max(0, canvasWidth - BOSS_SIZE);
      const anchor = Math.max(0, Math.min(edge, (canvasWidth - BOSS_SIZE) / 2));
      return {
        anchor,
        min: Math.max(0, anchor - 90),
        max: Math.min(edge, anchor + 90)
      };
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      canvasWidth = rect.width;
      canvasHeight = rect.height;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvasWidth * dpr);
      canvas.height = Math.round(canvasHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      const area = bounds();
      if (!initialized) {
        boss.x = area.anchor;
        initialized = true;
      } else {
        boss.x = Math.max(area.min, Math.min(boss.x, area.max));
      }
    }

    function position() {
      // The sprites have 6–7 transparent rows below their visible paws.
      const pawRow = boss.mode === 'walk' ? 26 : 25;
      return {
        x: Math.round(boss.x),
        y: Math.round(canvasHeight - pawRow * BOSS_SIZE / FRAME_SIZE)
      };
    }

    function setMode(mode, duration) {
      boss.mode = mode;
      boss.animFrame = 0;
      boss.animTimer = 0;
      boss.actionTimer = duration;
    }

    function chooseAction() {
      const roll = Math.random();
      if (roll < .48) setMode('idle', 6000 + Math.random() * 6000);
      else if (roll < .68) {
        boss.direction = Math.random() < .5 ? 'left' : 'right';
        setMode('walk', 1300 + Math.random() * 1000);
      } else if (roll < .84) setMode('back', 3000 + Math.random() * 2500);
      else setMode('rest', 8000 + Math.random() * 7000);
    }

    function update(dt, now) {
      if (now < bossReactUntil) return;
      if (reducedMotion.matches) {
        if (boss.mode !== 'idle' || boss.animFrame !== 0) {
          setMode('idle', Number.POSITIVE_INFINITY);
        }
        return;
      }
      boss.animTimer += dt;
      boss.actionTimer -= dt;
      const frameDuration = boss.mode === 'walk' ? 180 : boss.mode === 'rest' ? 1100 : 850;
      while (boss.animTimer >= frameDuration) {
        boss.animTimer -= frameDuration;
        boss.animFrame++;
      }
      if (boss.mode === 'walk') {
        const area = bounds();
        boss.x += (boss.direction === 'right' ? 1 : -1) * boss.speed * dt / 1000;
        if (boss.x <= area.min) { boss.x = area.min; boss.direction = 'right'; }
        else if (boss.x >= area.max) { boss.x = area.max; boss.direction = 'left'; }
      }
      if (boss.actionTimer <= 0) chooseAction();
    }

    function draw(now) {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      if (!ready) return;
      const pos = position();
      const frames = BOSS_FRAMES[boss.mode] || BOSS_FRAMES.idle;
      const frame = frames[boss.animFrame % frames.length];
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      if (boss.mode === 'walk' && boss.direction === 'right') {
        ctx.translate(pos.x + BOSS_SIZE, pos.y);
        ctx.scale(-1, 1);
        ctx.drawImage(bossSprite, frame * FRAME_SIZE, 0, FRAME_SIZE, FRAME_SIZE,
          0, 0, BOSS_SIZE, BOSS_SIZE);
      } else {
        ctx.drawImage(bossSprite, frame * FRAME_SIZE, 0, FRAME_SIZE, FRAME_SIZE,
          pos.x, pos.y, BOSS_SIZE, BOSS_SIZE);
      }
      ctx.restore();

      if (now < meowUntil && bubbleReady) {
        const bubbleW = 96;
        const bubbleH = 54;
        const bubbleX = Math.round(Math.max(0, Math.min(canvasWidth - bubbleW,
          pos.x + BOSS_SIZE / 2 - bubbleW / 2)));
        // The taller stage keeps the whole bubble visible above BOSS.
        const bubbleY = Math.round(Math.max(0, pos.y - bubbleH - 8));
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(meowBubble, 0, 15, 48, 27,
          bubbleX, bubbleY, bubbleW, bubbleH);
        ctx.restore();
      }
    }

    function point(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - rect.left) * canvasWidth / rect.width,
        y: (event.clientY - rect.top) * canvasHeight / rect.height
      };
    }
    function overBoss(point) {
      if (!ready) return false;
      const pos = position();
      return point.x >= pos.x && point.x <= pos.x + BOSS_SIZE &&
             point.y >= pos.y && point.y <= pos.y + BOSS_SIZE;
    }
    canvas.addEventListener('pointermove', event => {
      canvas.style.cursor = overBoss(point(event)) ? 'pointer' : 'default';
    });
    canvas.addEventListener('pointerleave', () => { canvas.style.cursor = 'default'; });
    canvas.addEventListener('pointerdown', event => {
      if (!overBoss(point(event))) return;
      meowSound.pause();
      meowSound.currentTime = 0;
      meowSound.play().catch(error => console.warn('Meow.wavを再生できません:', error));
      const now = performance.now();
      meowUntil = now + 1200;
      bossReactUntil = now + 1200;
      if (boss.mode === 'rest') setMode('idle', 6000);
    });

    function loop(now) {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      update(dt, now);
      draw(now);
      animationId = requestAnimationFrame(loop);
    }
    bossSprite.onload = () => {
      ready = true;
      resizeCanvas();
      animationId = requestAnimationFrame(loop);
    };
    bossSprite.onerror = () => console.error('BOSS画像を読み込めません:', bossSprite.src);
    meowBubble.onload = () => { bubbleReady = true; };
    meowBubble.onerror = () => console.error('吹き出し画像を読み込めません:', meowBubble.src);
    bossSprite.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAaAAAAAgCAMAAABjL1wHAAAAAXNSR0IArs4c6QAAABtQTFRFAAAAIyMuOjI8a1JYo3Nwwn9vzKeV18G03tDHwb4JfwAAAAl0Uk5TAP//////////NwKb1AAAAsxJREFUaIHtWYuOwjAMm6Kh/f8fn9i6do/YzsjuOFAjhBBO87D7YgxDt27d/oeZgCfh0E2YnT5cGy4EsEk5qATC8d04tiSz6+CVP8S0SCMEsGlSDkpgXt+7ccxPltkaZhmOiBZplAA2jcqBK6TrezeO+Eky26LM4yHRIo0SwKZx5LjUj9b3bhzzk2W2es0EP6OMrzXABJjjUgm0wNNaHyaQ4qq/QP8qv8tPltkWZlw4HF9oQAiwolwgvcJIFI3L/gQeye8JmGP2ngaNDt3FBgoGVtjUKAAEsSh5gXV+f3x26jhRvDgsjY+ZRXFfYNtmqfzML2cJN8ytX/UXxVF+PEFSzN7UgJvCdh9T+AcIhPNnM98RxiPY9lw/BE7Hf5VAZoQ8B996PeobO2VcgZQASYGqx0qCt8luCPI3YdxfDMf5sUAH4ooImNkTvnVrBfr6oAbOAuyP0rMAJ5yObyEQP0eFfBz3F8O5PmCCPL96LJFPsxQIqFc4qAA1sB/9XKQHH+P4TiBv/JEfNMMVDvsL4ngGwAkiBRACVrcDh15+3IC7jnF4r0Y+vgSoExj8EFM47C+Iw/hEQKd1uLug7o+eHioEjC1BhHv7sFdBebk3HYnT/gI4jc8EFAoFN7lsA7lr0qlKfwaVl1eexLMCyfhQQLVBBDaQGxoQAkkB9M8BdEML4ncI9Fr+TxBI7oDfLJA8ouURfgcBRsNfPqJIgaA8iScFzuRXZ2zkDC6bLPtPguNLEnwLrccoFYixlBQo2d9QHjuL/PpRuFOkwm9pwNovGCwQet5sRZvNZcHdhFMEPx+/qvGDfwVcHQL52dRHzSn84MYLYALNJBwfAiyordcgL8YypBBUxPoFgVqVl7HiERCYVVbtIl79bOAziOGbP275PdVxWMbWd8Rzqr6NzytYbvwdladtTUAnwFKJu8Da+19U261bt27dunXr9sn2A9V7VV7axEmXAAAAAElFTkSuQmCC';
    meowBubble.src = 'images/meow.png';
    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('visibilitychange', () => { lastTime = null; });
    reducedMotion.addEventListener?.('change', event => {
      boss.x = bounds().anchor;
      setMode('idle', event.matches ? Number.POSITIVE_INFINITY : 6000);
    });
  })();
  
;

(()=>{
 const hero=document.querySelector('.exp-hero'), title=document.querySelector('.exp-title'), canvas=document.getElementById('expTitle');
 const ctx=canvas.getContext('2d'); if(!ctx)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const palette=['#23232e', '#3a323c', '#6b5258', '#a37370', '#c27f6f', '#cca795', '#d7c1b4', '#ded0c7'];
 const colors=[palette[0],palette[2],palette[3],palette[5]];
 const glyphs={N:['10001','11001','11001','10101','10011','10011','10001'],U:['10001','10001','10001','10001','10001','10001','01110'],L:['10000','10000','10000','10000','10000','10000','11111'],A:['01110','11011','10001','11111','10001','10001','10001'],T:['11111','00100','00100','00100','00100','00100','00100'],E:['11111','10000','10000','11110','10000','10000','11111']};
 // Repeated letters move down; every other letter moves right.
 const letters=[];let col=0,row=0,prev='';
 for(const c of 'NULLLATTE'){if(prev){if(c===prev)row++;else col++;}letters.push({c,col,row});prev=c;}
 let w=0,h=0,points=[],queued=false,dpr=1;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function rebuild(){
  title.classList.add('is-drawn');const r=canvas.getBoundingClientRect();w=r.width;h=r.height;if(!w||!h)return;
  dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const step=Math.min(w/119,h/103),ox=(w-115*step)/2,oy=(h-99*step)/2;
  points=[];
  for(const g of letters){glyphs[g.c].forEach((line,y)=>{[...line].forEach((bit,x)=>{if(bit!=='1')return;{ // C: one square per original 5×7 glyph cell.
    const k=points.length;
    points.push({x:ox+(g.col*20+x*3)*step,y:oy+(g.row*26+y*3)*step,s:step*3*.88,pitch:step*3,row:g.row,color:colors[g.row],dx:Math.sin(k*12.9898)*step*10,dy:Math.cos(k*5.715)*step*9+step*3});
  }});});}
  draw();
 }
 function draw(){queued=false;ctx.clearRect(0,0,w,h);
  const distance=clamp(h*.40,145,285);
  const scroll=reduce.matches?0:Math.max(0,-hero.getBoundingClientRect().top);
  for(const a of points){const p=clamp((scroll-a.row*distance*.15)/distance,0,1);ctx.fillStyle=a.color;ctx.globalAlpha=1-p*.87;
    const x=Math.round((a.x+a.dx*p)*dpr)/dpr,y=Math.round((a.y+a.dy*p)*dpr)/dpr;
    const size=Math.max(1,Math.min(Math.round(a.s*(1-p*.4)*dpr),Math.floor(a.pitch*dpr)-1))/dpr;ctx.fillRect(x,y,size,size);
  }ctx.globalAlpha=1;
 }
 function queue(){if(!queued){queued=true;requestAnimationFrame(draw);}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',rebuild);reduce.addEventListener?.('change',queue);rebuild();
})();

;

(()=>{
 const section=document.getElementById('message'), copy=section.querySelector('.msg-copy');
 const stage=section.querySelector('.msg-stage'), pauses=[...document.querySelectorAll('.msg-pause')];
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const lines = ["Little games, made with care.", "Hi! I'm a solo indie game developer from Japan.", "I make small games about strange characters, curious ideas, and little worlds.", "Sometimes cozy, sometimes a little weird.", "日本で小さなゲームを個人制作しています。", "かわいいもの、ちょっと変なもの、好きなものを気ままに作っています。"];
 const atlas = {" ":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAgCAYAAAAv8DnQAAAAEklEQVR4nGNgGAWjYBSMAuwAAAQgAAGGsz1EAAAAAElFTkSuQmCC"],"!":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAgCAYAAAAxOQljAAAAH0lEQVR4nGNgGNTgPxTA+Ey4FI5K0FKCroDoOKcHAABaBhARkJg1egAAAABJRU5ErkJggg=="],"'":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAgCAYAAAAxOQljAAAAG0lEQVR4nGNgGNTgPxTA+Ey4FJIuMQpGAWEAAOphB/8eNpWlAAAAAElFTkSuQmCC"],",":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAgCAYAAAAxOQljAAAAHklEQVR4nGNgGAWjYFCB/1AA4zPhUki6BIbZBHUAALg9D/kfQ+Y9AAAAAElFTkSuQmCC"],".":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAgCAYAAAAxOQljAAAAF0lEQVR4nGNgGAWjYFCB/1AA4zMNpGMATAoH+6Ov/2MAAAAASUVORK5CYII="],"H":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAANklEQVR4nGNgGAU0BP+hgFh5JnItGtU4PDSyoAvgSz20sZGRkZERm0J0lwyhUB3VSAuNIwEAANsgGBtdlESQAAAAAElFTkSuQmCC"],"I":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAgCAYAAAAxOQljAAAAGklEQVR4nGNgGNTgPxTA+Ey4FI5KjDwJegAAGeYII4Z8HHwAAAAASUVORK5CYII="],"J":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAgCAYAAAAv8DnQAAAAKUlEQVR4nGNgGJbgPxTA+EyENIwqGFUw/BQwIucBBgYGBkZGRkaSTAAAaNEMKg0wPH8AAAAASUVORK5CYII="],"L":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAgCAYAAAAmG5mqAAAAKUlEQVR4nGNgGAUkgP9QQEgdE6kGj2oY1TCqgZ4aGNEFCOVrkm0YDgAADmoMHu4oadcAAAAASUVORK5CYII="],"S":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAUklEQVR4nGNgGAXUB4zoAv////+PVSEjI4paJoqt/g8FxMqTbSP9NbIQq5D6oQoDhEKX+jYSazP1bSRkM+1sxGUz5UmO2Pijno100ziAZc4wBgCtVT/vDkpbCAAAAABJRU5ErkJggg=="],"a":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAATklEQVR4nGNgGAWjYGgARnSB/////8eqkJERRS0TxVb/hwJi5cm2kQXGQPcDIUC5jTCAz5/UtRFmEy6/oruEbBtHgkaScwdMnvLcMYwBAFRYKAu6C7PZAAAAAElFTkSuQmCC"],"b":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAARUlEQVR4nGNgGAU0BP+hgFj1TORaNBI0suCSQA9hRkZGRqrYCDeFkA0weZg49fyIbhMuMITicURqJLYkoH7KoVnuGAkAAJdTICid3DCwAAAAAElFTkSuQmCC"],"c":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAO0lEQVR4nGNgGAWjYGgARnSB/////8eqkJERRS0TxVb/hwJi5cm2kYVYhVTz46jGAdVItZQzgLljGAMA6NMgC/I3/gIAAAAASUVORK5CYII="],"d":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAUUlEQVR4nGNgGAUDCP5DAYzPRK5BI0EjC7oAcsgxMDAwMDIyMtLGRphN6Dagu4BiGwlqZIQC+tk4qpEMgJFW0QHVUw5GisCVO9DTMtk2jgQAAKSaICiCoTr2AAAAAElFTkSuQmCC"],"e":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAQ0lEQVR4nGNgGAWjYGgARnSB/////8eqkJERRS0TxVb/hwJi5cm2kf4aWdAF8PmTNjaixxfVbRzEGqmWcgYwdwxjAAAMrCQJ0J84HgAAAABJRU5ErkJggg=="],"f":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAgCAYAAAAv8DnQAAAAM0lEQVR4nGNgGA6AEV3g/////5H5TEQb9R8K0MUJmkC5AkZs9pJkAhwMoC9GFVBLwWAAAPkrGA9OkeFkAAAAAElFTkSuQmCC"],"g":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAUElEQVR4nGNgGAWjYGgARnSB/////8eqkJGREVmeiWKr/0MBsfJk2zgSNJIcjxTbiGITvnhEB7T3I1wD1K+U2wizCT30cLloOKYcuAZKQxUAtJY0AGh+2LgAAAAASUVORK5CYII="],"h":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAPklEQVR4nGNgGAU0BP+hgFj1TORaNBI0suCSQA9hRkZGRqrYCDeFkA0weZg49fyIbhMuMITicVTj8NA4EgAAEmcUKmMKHwAAAAAASUVORK5CYII="],"i":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAgCAYAAAAxOQljAAAAH0lEQVR4nGNgGNTgPxTA+EwD6Rg4INpVoxK0lKAHAAAyDxAROreJHwAAAABJRU5ErkJggg=="],"k":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAVklEQVR4nGNgGAU0BP+hgFj1TORaNKoRCaCHOtk2shBjEwMDAwMjIyMjsjj1bcRlE8U2wk1DT6e4bKLYRvprxAhVmN9oFqo445GQzbRLq+g2U2zjSAAA/OsoLGCc1o8AAAAASUVORK5CYII="],"l":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAgCAYAAAAxOQljAAAAIklEQVR4nGNgGNTgPxTA+Ey4FI5KDHUJRnQBWLzj1EEPAAAlYAwe38W98QAAAABJRU5ErkJggg=="],"m":[0.6875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAgCAYAAAAWl4iLAAAAT0lEQVR4nO2OwQoAIAhDt+j/f9kuGSFEBUmXvZNuMgcIIcQe+mBmBgAkOe/jsOvxfuWX103Ho9MGp77raY1rFGKTW99Ja6xgBSv4R7DIpwHTWxgp/jqA3gAAAABJRU5ErkJggg=="],"n":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAQUlEQVR4nO2OMQoAIAwDE/H/X46LFal0ERchN7Wl4QIY8weMQZIAgCT3fT3Oe9CeGStDbnRt7EeFZKq4NjrooKkYt+4QJdnZMR0AAAAASUVORK5CYII="],"o":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAM0lEQVR4nGNgGAWjYGgARnSB/////8eqkJERRS0TxVb/hwJi5cm2cVTjqEbywADmjmEMAARFGA2FK4RnAAAAAElFTkSuQmCC"],"p":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAVUlEQVR4nGNgGAWjYGgARhjj/////xkYGBgYGRkZkflwhVBxGGCimo24bEB3Edk2smA4Ac0mXIBsG0c10kXjfyigmY04Uw7NcgeGjbhsQAeDIDqIBQBGSxwxawuyvgAAAABJRU5ErkJggg=="],"r":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAgCAYAAAArBentAAAAOUlEQVR4nGNgGAUjBTDCGP/////PwMDAwMjIyIjMhwEmsk2ES0BNJtlEFgwr0Ewi2cRRhYNV4VAAAK2GDCHQktGNAAAAAElFTkSuQmCC"],"s":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAUElEQVR4nGNgGAWjYGgARnSB/////8eqkJERRS0TxVb/hwJi5cm2kYVYhVTzI8FQRbeJYhsJAlyhTTsbcdlMto1wjYRSDk6NpIIBzB3DGAAAju8z9s+seBMAAAAASUVORK5CYII="],"t":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAgCAYAAAAv8DnQAAAAL0lEQVR4nGNgGAUo4D8UoIszEdJIuQJGbPaSZAIcDKAvRhVAACO6AHp8EB+bAwgAqFMYCwaycscAAAAASUVORK5CYII="],"u":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAANklEQVR4nGNgGAWjYIiB/1BArDwTuRaNahzVSB5gIaQAV/ol20ZGQjYwMjIyIovD+GTbOBIAANwPHAyhoyziAAAAAElFTkSuQmCC"],"v":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAgCAYAAAArBentAAAAPUlEQVR4nGNgGAUjBTD+////PwMDAwMjIyMjNgUweSZiTRwKCuHgPxTg4g8Fz5DuaxhA9y3trCbfjYMQAABGYSAAepLPCgAAAABJRU5ErkJggg=="],"w":[0.6875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAgCAYAAAAWl4iLAAAAOElEQVR4nGNgGAWjYBSMAhLAfyigljwTtR04avCowSQA9PRIKh8Ghl5QjBpMGFBa2tHfxaOAagAAiUhH0/QMEHYAAAAASUVORK5CYII="],"y":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAPklEQVR4nGNgGAWjYIiB/1BArDwTuRaNaqSFRgyAHl+44nco+xEGCKXdoexHQn6j2EZGdNMZGRkZidFIto0A278z8B/woCkAAAAASUVORK5CYII="],"z":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAgCAYAAAAi7kmXAAAAR0lEQVR4nGNgGAWjYGgARhjj/////4nSwMjIyMDAwMBEKxcx/IcCdHHq24jLJoptpL9GDEDIbxTbOIB+JNZvFNs4CHPHMAAA3rcn9zcbuqkAAAAASUVORK5CYII="],"、":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAANUlEQVR4nGNgGAWjYBSMglEwCkbBKKAJ+A8F1DKPiVoGkQyo5ZOB8wEMUOoTmvtg6Fsw9AEA808X8/7Xo40AAAAASUVORK5CYII="],"。":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAPklEQVR4nO3SMQ4AIAhDUfD+d66Li7pA1AHz39iUEBLMAAAAbvA1kKSp4L51MtrJcIqGaB71/IL6Cz76orI6mJ8X/bGQlxAAAAAASUVORK5CYII="],"い":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAV0lEQVR4nGNgGAWjYBQMI/AfCqhtLhO1DRy1AAMQijua+4CFUgMYGRkZGRggPkHmw8Dgj4MBtwADUDtHD54gItdnNPcBIy4JdNeip29iAf1T0SgYBSQDAEOAKAL2bov0AAAAAElFTkSuQmCC"],"か":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAeUlEQVR4nO2V2wrAIAxD2+H///L2sDFGJFTFSwaeNxVp09RqtpHnfGi9f/RMpmuAUmW6CmQCpNaL7u5mtxffNaKjADuGZYwMV/BmEfU0Zoy1Z14MV0CJXio7x32dLiplugf/D5B5EM2WWtaXSP5PzmYRq73sNN2s5wLrz1ALwDpSNQAAAABJRU5ErkJggg=="],"き":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAc0lEQVR4nO2VSw7AIAhEpfH+V243xQUp6WBU0PCWJnwmA1hKsg33izXumtHMWQXIGqD5QESfudYrQCdF61gSzwMG9cJPwSgvpivoBr1N8T1oibw2ucoH7hzd1D+l6xVYcd8DeIpQTyRxrqn1J2Pi3qJkGA+F4TQa+jj7PgAAAABJRU5ErkJggg=="],"さ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAc0lEQVR4nO2VQQ7AIAgEpfH/X7aXctlIgEYFjXMkoKAslHLZhvbhjXtmJHPWBW6kv5Ds0ysgb4DUSUTUPWt9BdZelzJG8nURY1X2/kKL04H2vtxF7Bemg4oGLSP001hfgZX8Sv67g5H4feCd/0jeaXoZxgskZkQB8A+m+QAAAABJRU5ErkJggg=="],"し":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAU0lEQVR4nGNgGAWjgOrgPxRQyzwmahlEMqCWT2jug1ELRi0YtWDUgmFhAaFSl+Y+YCFXI8zVjIyMjPjU0dwHeG1nYEC4FEMjAZfDwMDVyaOAbgAAPVYgEk7g7pAAAAAASUVORK5CYII="],"す":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAZ0lEQVR4nO2UwQ4AEAxDN/H/v8zFDohQyRjZOw/t1iFyniMVVuuDppg/HmD0wKz/zFzdec4BkgyiXukIdQcw5vYgrhaiMxLuOxDlkhrUyftfhZ2/qO29b/J5UOXCvRTtpqbFzgwcNTKpOjwB/XdqAwAAAABJRU5ErkJggg=="],"ち":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAcklEQVR4nO2VwQ7AIAhDwez/f3le5EJCqjJXt/jOEIq0UeSwPXdjtr88KeafAxQVRO+vqrBX5M0Nskojlm8QkvW/8X2bLh9w9Raie0Ru4yXZK0Z5sHpfx7tBNsEGL8m9oMTz/wPPqLv4G4wq9uzvokOaCnp/NBb/NDYEAAAAAElFTkSuQmCC"],"っ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAUElEQVR4nO3TSQoAIAgFUO3+d/5talMZSTP8tyxxAkWIiIhEdDQQAJoJVLs5grcjr6q6t9Mcb/1vn2AZJOX79gn+LzDN2n12/g4sz14y3RcBVQcgAmqPDBkAAAAASUVORK5CYII="],"て":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAYUlEQVR4nO2VSwoAIAhEs/vfedpUkBBpIhj51jEfhSwlSayQVQAAFkGiRbNaDU5MN55ELMASc9wbqEFH+j5OA23ygXuD9w2O3M5+8P6I0uADAzFh/yL1Td612F22ODtI3Gh1iSwC4vcXWgAAAABJRU5ErkJggg=="],"で":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAaElEQVR4nO2VUQoAIQhEs/vfefZnCRyQbMUo1vdXxIxjha0VRRSJCgCAEhRRmj1qMGO4cSVuAaqYSU+wDF68589JYFXO+7xOT3C/wZTVV8Pc36Iy+IGBm6//Yd9E82KlsCbbOXdQpPEAf9078qsnRwEAAAAASUVORK5CYII="],"と":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAYklEQVR4nO2UQQoAIAgENfr/l+tSEKYQmZjgnE130RYgScxoA22f8kKMCq0TcwfxB9Tbh3QviIhcnbkDduqKdEGSYso/OzhVTPH7yXGz6JXySfyoiHNFUv2/WbQ18krTxJ8OtRA7+U41YLIAAAAASUVORK5CYII="],"な":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAcklEQVR4nGNgGAWDHvyHAnL1M1HTMSPcAnLjguY+YIQxCLmOkZGREZs4uj50dTT3AU5AKMyJjZPBk4oGrQUs6AKwcMWVakgFQz+I6BcHuMKekrqAgWE0JxMBMPIBIYAeVwNemhLMrYRcSAgMXCoaBXQDAFrLT/sTFqULAAAAAElFTkSuQmCC"],"に":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAaElEQVR4nGNgGAWjYBTAwX8ooLa5TNQ2EB2wkKoBly8ZGRkZsYkPHh/AXI7LpbjkB48PSHU5DAweH+ACuFwOAzT3wagFQ8gCckvbgcsH6DkURhPKueiA5j7AcAWxLiS2XqC5D0bBwAMA4MUwLLhVlz8AAAAASUVORK5CYII="],"の":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAbUlEQVR4nO2UzQoAIQiEc9n3f+XpsrOHwEzoT/C7JZPpSJaSJEl8xBIAQDeBSDfH461oGvjQzlacLO/gbQOsxvKWUKfdW95B/Af+GWgeemfSEt+i/f+AjHpv6fbvImu3eHXntqnGaOXkvg6S6VR8Okv4SbKRnwAAAABJRU5ErkJggg=="],"ま":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAcElEQVR4nO2VQRaAIAhEofvfWTexoeZBvVBM/laRARklKpahnTyNOyLE/CsBezda/Wfm27PGVeCdEKQUEV6Bm7Q+uPRTVOpeI/XWnczzwVvFmpqiDRJAH5iBzmka/5oiZXpdVzr/PxC+crCQx8lFGB2lTEAM21CWsQAAAABJRU5ErkJggg=="],"も":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAbElEQVR4nO2VzRIAEAiEZbz/K3Phgp2a/MRM3zm1pSUE53lyRXs+7hSzhLaT4x38X4Ckgdz8iWia614H0g1BShHuA5Zhnk1lP2uknrsTOx9oFffYb5F0e1Dc/4/d8QJpNQHyTeP9/8DcyY49BRp0Q/7IiVGGAAAAAElFTkSuQmCC"],"ょ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAZUlEQVR4nGNgGAWjYBSMgiEA/kMBufqZqOkYbICFVA3ovmFkZGTEp57mPsBrOwMD6S5GB4MnDkh1OQzQ3AdD3wKMcCU21xIbJ/TzAczl6C4jJA43CIePBj4OyE3/MEBzH4yCgQcAnKokG79hyOoAAAAASUVORK5CYII="],"わ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAc0lEQVR4nO2UwQ7AIAhD7bL//2V3mYtpRjAbAgfe0RppA9JakZZ+8/edw8JMFchdAJLAEwQAb+esM34JNGdDl5xKer4eaHCS7QlO7cKqcwn/BBYbdCa+B6uE/YMnATuw6oVfgq/zru2ovFOkOR9sT1DEcwE4YTwwVzTiewAAAABJRU5ErkJggg=="],"を":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAa0lEQVR4nO2UwQ7AIAhDYdn//7JetksTUqMimPDORVoVRIr0tI/Z+menmWqQs4EygfWDVJXWikQkWHWMxL3Bn8RyjkktnXuCd1Q46hhxT0BJv01N0PlskvMJVu8cuX9dx+8iegCZ6PhJLtzprYU//w0bOL0AAAAASUVORK5CYII="],"ゲ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAbElEQVR4nGNgGAWDFvyHAmLlcalnopUDh48FOAGhOCAW0NwHjLgkyHU9IyMjipn0jwNiw55YdUM/mdLcAhYYAxae6KmAUkA/H1Db5TAwcGURLkBqGTX0k+ngiQNy64fBUx+Qm08GTxyMApoBAJO8S+1dhLtWAAAAAElFTkSuQmCC"],"ム":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAZ0lEQVR4nGNgGAWjgG7gPxSQqo+JFo4ZtWBwWUAQkJt6YGDoB9GoBeQDQqmH2NRFcx+wkKuRkZGRkYEB4hNkPjqgfxwQG7bo6nDpGzxxgO469DDHFSe09wGu8CbkYmLBwNcHo4DmAAAV0kv39s6LegAAAABJRU5ErkJggg=="],"ー":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAANElEQVR4nO3PIQ4AQAgDQcr//3wYDAJzKW7HNtmkEQCAA6+5eukKbbQNvy8kjeb5AwCAQwG6Jwv+OqoQ5QAAAABJRU5ErkJggg=="],"人":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAU0lEQVR4nGNgGAVDBvyHAlL1MdHCMaMWjFowasFws4AgQC+DSC2Thn4QDVwcEAprYuNi6AcR/eOA1HROSD39fEBuq4GQftr7gFKXEzJv4EvTQQ8AMWJX0W7Kle4AAAAASUVORK5CYII="],"作":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAaklEQVR4nGNgGLbgPxQQK44LMFHXWaMWDEYLGNEFYCmEkZERQw5ZnqDBUP009wELsQrRfUbIpzBAPx+QkjtJAbT3Aa6whQFyUxX9UhGhVECp/NAvKgZPTsYFBj4VUWrAaCoatWAYWDD0AQC7CTg6gssJiwAAAABJRU5ErkJggg=="],"個":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAhUlEQVR4nN2WUQ6AMAhDh/H+V9YfSZYmCGQDwfenLNqusGyM33I9rH7n2CHmjdO60OqGiGh+DndAUgEVozKua+/zM0AFq51Uv4s0h3kONCXeLmLiHezuGiTeAe6hBjqUsmDqzYGkVMou3EH/H5gz0OZEqtdxwHjnpn/I32fgPWXT70X9uQH78lgycMnDHAAAAABJRU5ErkJggg=="],"制":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAgElEQVR4nN2VwQ7AIAhDZfH/f3m7DA9diMUNA3snJSZtg2hrv+W8eXv++NbWkyHgdewWiGJZgE0cnqBjAV3hXkTEIxCfQB2iM6vuJT6BOrRuRP4e6KJuD7BgzcFqkn0J0Olsz7K/Byxskrz/QRqBaQ/qzIHlsN5bxML+E+EJ6nMBWWBYMxVMdysAAAAASUVORK5CYII="],"変":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAiUlEQVR4nOVWWwqAMAxbxftfWX+syDB02egDzZeKm0mTqK39BscFdt3mQeZbDxA9mJnv64Yi8jx3V2CiTw+bpniTWYbW/e4K9tUNNDWqIjxFt4KeAWLEol4PWMS9ixAQ+1Fv8jywZj/qTd73APWB7Ud+DxRl/yrgHC1P+usI/gpWm2qtr5OisjgBlLV36g8S7DQAAAAASUVORK5CYII="],"好":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAkElEQVR4nN2VUQ6AIAxDqfH+V9YfZsgQy5Qt4PszorTYzpR+y5H5+p5thJgndusDzBUAlNfzOdAKNeJQ1rk7uNT0JqblQCsX3B3cKindsD6w++4O1t+gSpFOwdt5FNaD7iZb8y/EORAF+szZ7GHExxQZtw1GU6VIp4KlhLH+qIj7Bq2znr4HsKbE2vT4f/JynBNgVDYBcokWAAAAAElFTkSuQmCC"],"小":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAY0lEQVR4nGNgGDHgPxSQqo+JFo4ZtWDUglELCFhAao4lpJ7mPmCh1ABGRkZGBgaIT5D5MEA/H+ByAaVg8McBDOCKC9r7gFZhDwM09wHRYLROHrUAJ8CZ9tFTDLn5ZPDkg0ELAKnhNCTBAcwmAAAAAElFTkSuQmCC"],"日":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAVUlEQVR4nO2WSQoAIAwDU/H/X44XPdYFFalkrpWOoVQExGvMK5DkVAMztwcApNUbbcPKqfPXE0gggQRA9gor29zjXYLRK9kYJY0/ZAkkCCD48F8UjgIXmSAhx9JyyAAAAABJRU5ErkJggg=="],"本":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAcklEQVR4nGNgGDHgPxSQqo+JFo4ZtWBwWcAIY5CTQrAayMjIiMynuQ+IBoM2HzASUoDL1ehhjQsM/WQ6cKkIPdUQ4uMCQz+IaG4BC7oALFwJpXOYPCH19C9N0V1G0AACPqF9PiA2PZOrbrQ+GAEWDH0AAB6mY+pLvcdVAAAAAElFTkSuQmCC"],"気":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAhUlEQVR4nN2VSxKAMAhDi+P9r6wbs6FmKhUQ+5a1QxN+trYsx8XbOJuHmLUfEPbBmn8RuY0V7qDDq3tAXg2gGrl86oLlHuTX4Hd0+fPqf1C/BqO5qbfsrJMe7mDXB1qdnuxR12jyHWiFs8pBvgPAtmv9GjClVie4F/9HY31vhcWpv00/5wSbqFgXSidZIgAAAABJRU5ErkJggg=="]};
 let glyphs=[],marker,queued=false,previous=-1;
 function makeGlyph(char){
   const el=document.createElement('span');el.className='msg-glyph';el.textContent=char;
   const [w,src]=atlas[char];el.style.width=w+'em';
   if(char.trim()){const ink=document.createElement('span');ink.className='msg-ink';ink.style.maskImage=`url(${src})`;el.append(ink);}
   glyphs.push(el);return el;
 }
 function build(){
   copy.setAttribute('aria-label',lines.join(' '));copy.classList.add('is-bitmap');copy.replaceChildren();glyphs=[];
   lines.forEach((line,i)=>{const row=document.createElement('span');row.className='msg-line'+(i===0||i>=4?' msg-accent':'')+(i>=4?' msg-japanese':'');row.setAttribute('aria-hidden','true');
     if(i<4){for(const word of line.match(/\S+\s*/g)||[]){const group=document.createElement('span');group.className='msg-word';for(const ch of Array.from(word))group.append(makeGlyph(ch));row.append(group);}}
     else for(const ch of Array.from(line))row.append(makeGlyph(ch));
     if(i===lines.length-1){marker=document.createElement('span');marker.className='msg-end';marker.setAttribute('aria-hidden','true');row.append(marker);}copy.append(row);
   });previous=-1;draw();
 }
 function draw(){queued=false;const vh=innerHeight,top=section.getBoundingClientRect().top;
   const stageRect=stage.getBoundingClientRect(), stickyTop=Math.min(0,vh-stageRect.height);
   stage.style.setProperty('--msg-sticky-top',`${stickyTop}px`);
   const firstOffset=glyphs.length?glyphs[0].getBoundingClientRect().top-stageRect.top:0;
   // Wait until the first line is comfortably inside the screen; finish during a short sticky hold.
   const start=Math.min(vh*.24,Math.max(-vh*.10,vh*.62-firstOffset));
   const end=stickyTop-vh*.24;
   const progress=motion.matches?1:Math.max(0,Math.min(1,(start-top)/Math.max(1,start-end)));
   const count=Math.min(glyphs.length,Math.floor(progress*glyphs.length+1e-6));
   if(count!==previous){previous=count;glyphs.forEach((g,i)=>g.classList.toggle('is-waiting',i>=count));marker?.classList.toggle('is-waiting',count<glyphs.length);}
   pauses.forEach(pause=>{const pauseTop=pause.getBoundingClientRect().top;
   pause.querySelectorAll('.msg-pause-dot').forEach((dot,i)=>dot.classList.toggle('is-waiting',!motion.matches&&pauseTop>vh*(.76-i*.14)));});
 }
 function queue(){if(!queued){queued=true;requestAnimationFrame(draw);}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);motion.addEventListener?.('change',queue);
 // The original site's pixel font is preferred. Offline or unavailable: pixel-rasterized glyphs.
 new ResizeObserver(queue).observe(stage);
 build();
})();

;

(()=>{
 const canvas=document.getElementById('helloTitle'),ctx=canvas.getContext('2d');if(!ctx)return;
 function draw(){canvas.parentElement.classList.add('is-drawn');const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
 const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 const pitch=Math.max(1.65,r.height/26),cols=Math.floor(r.width/pitch),rows=Math.floor(r.height/pitch);
 const sample=document.createElement('canvas');sample.width=cols;sample.height=rows;const sc=sample.getContext('2d');sc.font=`700 ${rows*.82}px Arial, sans-serif`;sc.textBaseline='middle';sc.textAlign='right';sc.fillText('HELLO!',cols-1,rows*.51,cols-2);
 const pixels=sc.getImageData(0,0,cols,rows).data;ctx.clearRect(0,0,r.width,r.height);ctx.fillStyle='#23232e';for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(pixels[(y*cols+x)*4+3]>105)ctx.fillRect(x*pitch,y*pitch,pitch*.79,pitch*.79);}
 new ResizeObserver(draw).observe(canvas.parentElement);draw();
})();

;
(()=>{const atlas={" ":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAmCAYAAAD5qdrNAAAAHklEQVR42mP8//8/Az7AxEAAjCoYVTCqYFTBYFYAAF0/A0ljTc+CAAAAAElFTkSuQmCC"],"!":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAKklEQVR42mP8//8/AzbAxIADDBqJ/1A8RJw7LCVYkNiMgybO6e0quksAAJ2vB0vwUpjMAAAAAElFTkSuQmCC"],"\"":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAL0lEQVR42mP8//8/AzGAiYFIMGwV/odirPwBdCMLEpsRTY5xNApHFY4qHFVImkIAmvgHSfloZ2QAAAAASUVORK5CYII="],"#":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAATUlEQVR42mP8//8/AzmAiYFMMKpxyGj8D8VY+UPIjyxofsDlVww+VWxkRLMBF380yRETqiTFHyx0KbKRpPgb4rkD3S+Mo8XjqEbqawQAvLQRTpwDwuoAAAAASUVORK5CYII="],"'":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAJklEQVR42mP8//8/AzbAxIADDBqJ/1BMbTtYkNiMQytIRiVGhgQAlogFSiUzBYAAAAAASUVORK5CYII="],"(":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAQklEQVR42mP8//8/AzGAiYFIMEgV/odi0kxkwWESAwMDA+Mg8TULIbcNlygcVUjj1MM4BFI4XrdSZCLDIPP1ACoEAAVlCVQQqR2VAAAAAElFTkSuQmCC"],")":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAQElEQVR42mP8//8/AzGAiYFIMEgU/odiykxkQWIzIpmMzB9oX7NgEcPq1qEWhaMKByj1DOYUjtVtVMnXo4kCDgArGQlUMiMuLAAAAABJRU5ErkJggg=="],"+":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAN0lEQVR42mP8//8/AzGAiYFIMKpwWCr8D8WDxY0s2NyD5FbyTGTEYRLjIPI1OmAcTbijCqmrEACIughNxoVLBgAAAABJRU5ErkJggg=="],",":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAKUlEQVR42mP8//8/AzbAxIADjEqMSgyYxH8oprYdLEjmMhKtg3GgggQAWC8GTKYwUYwAAAAASUVORK5CYII="],"-":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAK0lEQVR42mP8//8/AzGAiYFIMKpwVOGQVMiCxMaVJxjJNpFxNMBHFQ4VhQAlhQROd5qqRwAAAABJRU5ErkJggg=="],".":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAJUlEQVR42mP8//8/AzbAxIADjEqMSgyYxH8oxq+DBYnNOByDBACs7gVKPkmaXAAAAABJRU5ErkJggg=="],"/":[0.5,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAmCAYAAADN0BvRAAAASElEQVR42u2SMQoAIAzEUun/v1wXZ7F2EE8PugYSahFBZY3iPuAQIMapNPCkO4CJ/YHvuj/SYOou3mDJXbRByl20gd2p8AHQAVZ2ClTLQl20AAAAAElFTkSuQmCC"],"0":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAO0lEQVR42mP8//8/AymAiYFEMCI1sGARQw9nRqrZ8B+biejioxE3qmFUA5VyHCPN8zQDjjw9Gg+DUAMAwmkHUwnTMo0AAAAASUVORK5CYII="],"1":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAOUlEQVR42mP8//8/AymAiYFEMKoBDfyHYspsYEEzkfp+QLaBEYsfRmN6VMOoBlrlOHTAOBpKg1cDAA/tB02ipJhhAAAAAElFTkSuQmCC"],"2":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAASElEQVR42mP8//8/AymAiYFEMCI1sGARQw9nRqrZ8B+biejigzyUGOkWD3hDbYilJcYhmB/+ExPjQzRPM1CU42ifH0Y10EQDAJIIClsVGm3FAAAAAElFTkSuQmCC"],"3":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAS0lEQVR42mP8//8/AymAiYFEMCI1sGARQw9nRqrZ8B+biejigzyUGOkWD3hDbYikJfRQG+wxzYQW7v+HeJ5mpHmeJipfjBbGg0MDAEtzC1kW0AHRAAAAAElFTkSuQmCC"],"4":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAT0lEQVR42mP8//8/AymAiYFEMKoBB/gPxYPVDywE3M7AwMDAOMjjgYUIt6PwB7kfsIb7EMgPyH5AD3es8UOVmGbEF/NDLMcxDJEcNyI1AACYgAxUjPZR6wAAAABJRU5ErkJggg=="],"5":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAR0lEQVR42mP8//8/AymAiYFEMCI1sCCxCYUvI8U2oJg0REMJV2gxUt0GRhw2Uh4PjKP5gQgN/4nIE4M9tTIOWGodTUuDUAMAnRoJWt4kB74AAAAASUVORK5CYII="],"6":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAQUlEQVR42mP8//8/AymAiYFEMCI1sGARQw9nRqrZ8B+biejiVPEDA1X9MNzigYEm8TCqYfClJcYBS0uj8TAINQAAGv4JW0oIMyQAAAAASUVORK5CYII="],"7":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAQElEQVR42mP8//8/AymAiYFEMCI1sCCxcYUvI9VsYMSh5j+y/CAPJbxuHyIxjdfto/mBmNAZDSViQme0MB5cGgDKOwhX05VflgAAAABJRU5ErkJggg=="],"8":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAOUlEQVR42mP8//8/AymAiYFEMCI1sGARQw9nRqrZ8B+biejioxFH85hmHI3p0ZimcqnBOBoPg18DAN03ClhAEVicAAAAAElFTkSuQmCC"],"9":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAR0lEQVR42mP8//8/AymAiYFEMCI1sGARQw9nRqrZ8B+biejioxFH85hmxBHT1E9LjPjS1iAP1v+EQmgIxzQjzWN6NMcNQg0A3vILVYxkCB0AAAAASUVORK5CYII="],":":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAJ0lEQVR42mP8//8/AzbAxIADjErglfgPxfh1sCCxGUcDcTR0SZMAAHUkB0sR8VMpAAAAAElFTkSuQmCC"],";":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAMklEQVR42mP8//8/AzbAxIADjErglfgPxfh1sCCxGUcDkcqhS7oEC5K5jETrYByoIAEAIGUITWBje64AAAAASUVORK5CYII="],"=":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAALUlEQVR42mP8//8/AzGAiYFIMKpwVCEdFLIgsXGlYEayTWQcMW4cVTiqEAMAADLPBVNdmhdWAAAAAElFTkSuQmCC"],">":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAASElEQVR42mP8//8/AymAiYFEMKphGGj4D8XUtYEFic2IZBMyn3o2EGUTVWzAa9MgjGl8fqBdKNEupvGaTNXUOlpqjGpgYGAAAIWAC1kurY2QAAAAAElFTkSuQmCC"],"?":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAQklEQVR42mP8//8/AymAiYFEMCI1sCCxcYUvI9VsYMSh5j+y/IiPB7yhM8T88B9fzA8RPzAOg8T3H0/+Hg2lEaMBADqDCVbw9O22AAAAAElFTkSuQmCC"],"A":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAQklEQVR42mP8//8/AzmAiYFMMKoRD2DBIoYrfhipbuN/bCbjkh+NxyGbcmhnI6GUMxqPoxpRUw4jAbWMo6E6/DQCAOxzCFS4Ck0gAAAAAElFTkSuQmCC"],"B":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAPElEQVR42mP8//8/AzmAiYFMMKoRD2BBYhOKF0aq24jVZCwuYhyNx0GdcgiloNGUM6pxsKQcxtHoGHkaAfwZCFh3qlEYAAAAAElFTkSuQmCC"],"C":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAARklEQVR42mP8//8/AzmAiYFMMKoRD2DBIoYrfhipbuN/bCbjkh/iocpA01Ad1TjyNP5HzqtDNHcw0r3MYSBQ5owmuWGoEQD3sQlU9xTdogAAAABJRU5ErkJggg=="],"D":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAPElEQVR42mP8//8/AzmAiYFMMKoRD2BBYhOKF0aq24jVZCwuYhyNx1GNoxqHYZlDqOyhfpnDOBodI08jAD3KBlOU4c2fAAAAAElFTkSuQmCC"],"E":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAOElEQVR42mP8//8/AymAiYFEMCI1sGAR+08zG2AmM47Gw6COaUaq2TAa0wMb04w0z9OjMT2ENAAAVWcHVsmH9icAAAAASUVORK5CYII="],"F":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAANUlEQVR42mP8//8/AymAiYFEMCI1sGAR+08zG2AmM47Gw6COaUaq2TAa08M9LTGOhtLQ0QAAShMGVIKeuLcAAAAASUVORK5CYII="],"G":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAARklEQVR42mP8//8/AzmAiYFMMKoRD2DBIkYofhipZuN/ZBNHo2PIpxxCKYmR5k5lxJaaRuNx0KYcRiLLHOqn1dEyZwRpBADqMQdWlx80bAAAAABJRU5ErkJggg=="],"H":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAPklEQVR42mP8//8/AzmAiYFMMKqRSI3/oRgXQJEfDdURrpEFRwqhr42MeNLqaDyOasRMOYwE1DKOhurw0wgAVjcJTAErwx4AAAAASUVORK5CYII="],"I":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAJklEQVR42mP8//8/AzbAxIADDBqJ/1A8RJw7KkE3CRYkNuNw9CAAkUIFSq2f2wAAAAAASUVORK5CYII="],"J":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAmCAYAAAD5qdrNAAAALklEQVR42mP8//8/Az7AxEAADFkF/6F4mHtzVMGoApyABTkPQAEjySYwDnZvAgAOnQZMEHQN7AAAAABJRU5ErkJggg=="],"K":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAUUlEQVR42mP8//8/AzmAiYFMMKqRSI3/oRgXQJEfQn5kIUINzF+MQzQeWUj12zDxI7rfqBuP2GxkHPC0itWvwyw/YvUrVWxkJMXm0bpjeGgEAGR4DVcmsNTnAAAAAElFTkSuQmCC"],"L":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAMklEQVR42mP8//8/AymAiYFEMOI1/Ifi0VAa1TCqYehqYEFiMyLlbdrYgG7TaDwMYg0Amo0GTM95MtoAAAAASUVORK5CYII="],"M":[0.6875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAmCAYAAADAzmuWAAAAT0lEQVR42u2WwQoAIAhDNfr/X173yOqiEL0dZT7G8KBLsgw1SxLgh8F9MZvvz4Pdra8ksYKE8/zKV9qxBd3p0Dl3DBgwYMA/gZ2nEDDgWAMtrA1MARSQsQAAAABJRU5ErkJggg=="],"N":[0.5,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAmCAYAAADN0BvRAAAAUElEQVR42mP8//8/AyWAiYFCMGoAlQ34D8WEAIo6mniBWJcMl1hgwSLGiBQWyPyRFAYkhcUwDwNcYTGSizRGbGlhmKUDRhLCYrRqGzUABQAAbscMUZXX5OgAAAAASUVORK5CYII="],"O":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAPUlEQVR42mP8//8/AzmAiYFMMKoRD2DBIoYrfhipbuN/bCbjkh+Nx1GNoxqHWZnDSPcyh4FAmTMaj8NQIwCbIgdTaeQywgAAAABJRU5ErkJggg=="],"P":[0.375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAmCAYAAADwQnq3AAAAO0lEQVR42mP8//8/AymAiYFEMCI1sCCxCYUvI8U2oJiEBfwfjTi6xDShGKd9TI9G3HBJS4yjoTR0NAAAN+4GVdRGA+0AAAAASUVORK5CYII="],"Q":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAATUlEQVR42mP8//8/AzmAiYFMMKoRD2DBIoYrfhipbuN/bCbjkh+Nx1GNI1rjfzx5k7olAHqO/0+zEoARR5mDVZyqfmSkaSk3qnFQaQQAF4ULVIndwEIAAAAASUVORK5CYII="],"R":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAUUlEQVR42mP8//8/AzmAiYFMMKoRD2BBYhOKF0aq24jVZCwuYhyNx0GdcgilINqnnP/4UhJVbSTK5iEej0T5laY2YrWZKjYykmLzaAkwPDQCAGApCl82xm+OAAAAAElFTkSuQmCC"],"S":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAVklEQVR42u1VWwoAIAjbovtfeV0gRSSDwn0qOpwvSkIGA0l0oIO5sVn94XFG7TJb/sdVxTVVGVT3fI0h5hJVXebSPrJsVuXs4i83h9dvDiJb0b/jr8AFvW8NYAxbagEAAAAASUVORK5CYII="],"T":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAANUlEQVR42mP8//8/AzGAiYFIMKwUsjAwMPynuomMaGIwGxhHA3xU4ahCrHkGHTCOBg/tFAIAs98FULT7MToAAAAASUVORK5CYII="],"U":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAPElEQVR42mP8//8/AzmAiYFMMKqRSI3/oRgXQJEfDdVRjaMaRzWSAViQ2IxIZQs2wEh1G7GaPBqPw1sjAATmCEv53hRFAAAAAElFTkSuQmCC"],"V":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAT0lEQVR42u2UwQoAIAhDZ/T/v7xOQXUwE4KI7SYyhPdAI4lMCpJR0UkF0H1YsENRDVC1kZZDd9qL6nMesfjjZhbVE6qI0LxyEZGvJ49/FBvxNwpWh5NqPQAAAABJRU5ErkJggg=="],"W":[0.6875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAmCAYAAADAzmuWAAAAU0lEQVR42mP8//8/Ay0AEwONwKjBw8Tg/1BMLkDRPxrGI8RgklLNaBiPGkxHg1mQ2IxI6ZUS/mgYD6dUwUBMbBMhT38XM+BzCbHyo6li1ODhYDAAHJAPToGuyZ4AAAAASUVORK5CYII="],"X":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAASUlEQVR42mP8//8/AzmAiYFMMKqRSI3/oRgXQJEfQn5kQWIzIvkFH38o+5GBGL+N5g4yQ3U4pxxcKQWrX4d4CYALMI7mjuGnEQCQTg5U4epmUwAAAABJRU5ErkJggg=="],"Y":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAPUlEQVR42mP8//8/AzGAiYFIMKwUsjAwMMDChxGHmv/D0teMyL7DxR9gNzLgc9vITrjDLj2iA8bR4KGdQgAhughToLyODgAAAABJRU5ErkJggg=="],"Z":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAASklEQVR42mP8//8/AzmAiYFMMKoRD2BBYhMbL4xUs5GRgNr/VPcjIZsYh0E8EuW3YeLH/8SkpCGeHxkHp1NpEo8DX+aM1h3DUCMAsdcKWkvVv6cAAAAASUVORK5CYII="],"[":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAANklEQVR42mP8//8/AzGAiYFIMIAKWZDYuHzFSLaJKCYMxeAZVTiqcMjna1z5m/x8zTga4OgAANIDBVNOe/Q8AAAAAElFTkSuQmCC"],"]":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAANUlEQVR42mP8//8/AzGAiYFIMIAKWZDYuHzFSLaJjGhy/4da8IwqHFU4bPM1A9Xy9WiAMwAAryYGUd6wqCAAAAAASUVORK5CYII="],"_":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAMUlEQVR42mP8//8/AzmAiYFMMKpxVOOoxlGNoxpHNdJNIwsSm9j6jpFqNjKORgcqAAAXgwROu+P+8QAAAABJRU5ErkJggg=="],"a":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAASUlEQVR42mP8//8/AzmAiYFMMKpxVCOdNbJgEcOV6hmpbuN/bCbjkqeKjYyDLlQZBixUR3MHOSmHUO74T/WUQyjNMo7G4/DRCABqJQtYT21AZAAAAABJRU5ErkJggg=="],"b":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAASUlEQVR42mP8//8/AzmAiYFMMKqRSI3/oXg0cCjVyIJHDj2EGWlm439sNqCLU9VGxtEEMCw0ElUS0CTl0D53MJKSZkdTzvDQCADJQwtT5IHrSQAAAABJRU5ErkJggg=="],"c":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAASElEQVR42mP8//8/AzmAiYFMMKpxVCOdNbJgEcOV6hmpbuN/bCbjkqeqHxlo6sdRjQOt8T9yOqZKymGke+5gIJA7RhPAMNQIAApVCVRqI0aNAAAAAElFTkSuQmCC"],"d":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAUElEQVR42mP8//8/AzmAiYFMMKqRShr/Q/Fo4BACLDhCDxkw0szG/zhs+E/3wGHE5s/RlDPo0yoDTVMOC5ZcgCt3/KeZHxnxpNnRlDPMNAIAD/sLU9kZJrcAAAAASUVORK5CYII="],"e":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAQklEQVR42mP8//8/AzmAiYFMMKpxVCOdNbJgEcOV6hmpbuN/bCbjkh+moUo7GxlHcCL/jxziVAlVRrrnjtF4HIEaATNMClUhvmLxAAAAAElFTkSuQmCC"],"f":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAmCAYAAAD5qdrNAAAANElEQVR42mP8//8/Az7AxEAADAkFLFjE/pNtAkwn4wD44j/FvmAcYF+MKqBFqmYcDSjcAABXIwhSDBSg+gAAAABJRU5ErkJggg=="],"g":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAUElEQVR42mP8//8/AzmAiYFMMKpxVCOdNbJgEcOV6hmR5ali4380k3G5hHE0HkkIVUYi45GBbvFIfz8yUCXlkOPH/8M45VA/VBnoknKGkEYAlu0NW1L3TTgAAAAASUVORK5CYII="],"h":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAQklEQVR42mP8//8/AzmAiYFMMKqRSI3/oXg0cCjVyIJHDj2EGWlm439sNqCLU9VGxtEEMKpxkOdHQmmUcTRUh59GANIkCFLasxr9AAAAAElFTkSuQmCC"],"i":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAK0lEQVR42mP8//8/AzbAxIADDBqJ/1CMXwcLEptx0LhqVIKWEvSOc7pLAABbOgdL4rto1gAAAABJRU5ErkJggg=="],"j":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAMElEQVR42mP8//8/AzbAxIADDBqJ/1CMXwcLEptx0LhqVGJwSbAgxRoj0ToYB8q5AAZ7CE3u9ZcQAAAAAElFTkSuQmCC"],"k":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAVUlEQVR42mP8//8/AzmAiYFMMKqRSI3/oXg0cOipESXUybaRhUibGBgYGBip4kcWUm2iiY14bRqCKQebHxnpHqpE2UzTtIpuM/VsZCTS5tHCahhpBAAhkQ1XG8w22gAAAABJRU5ErkJggg=="],"l":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAALUlEQVR42mP8//8/AzbAxIADDBqJ/1A8RJw7KkGmBAsSmxEp7onTgaJzuAQJAJJ3Bkxq7eSTAAAAAElFTkSuQmCC"],"m":[0.6875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAmCAYAAADAzmuWAAAAUElEQVR42mP8//8/Ay0AEwONwKjBowaPGjysDGZBYsNKI0Y0PgOaOAMx8nRxMS6XM5DoA0a6u5iRgB7G0XQ8avCowSPOYMbRRuGowaMG4wYALAAMTa3XzHQAAAAASUVORK5CYII="],"n":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAQUlEQVR42mP8//8/AzmAiYFMMKpxVCOdNbIgsWGpnRGNz4AmTj0bcdmMVZyqNjKOJoBRjYM8PxJKo4yjoTr8NAIAslYHVPURwu8AAAAASUVORK5CYII="],"o":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAPUlEQVR42mP8//8/AzmAiYFMMKpxVCOdNbJgEcOV6hmpbuN/bCbjkh+Nx1GNA5g7GOmeOxgI5I7ReByGGgGTjgdTEIJcSwAAAABJRU5ErkJggg=="],"p":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAS0lEQVR42mP8//8/AzmAiYFMMKpxVCOdNbIgsWGpnRGNz4AmTj0bcdmMVZyqNjKOJoBhofE/lnRKm9zBMGC5g6g0O0TLHMbRRI4KAKrLCleIlMG8AAAAAElFTkSuQmCC"],"q":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAT0lEQVR42mP8//8/AzmAiYFMMKpxVCOdNbJgEUNP9Yxo4oxUs/E/mg24XED7wGHE4orRlDP40yoDTVMOC55cgFecqn5kHIHxiNXvIyGRAwARQwpXs/A/FQAAAABJRU5ErkJggg=="],"r":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAANElEQVR42mP8//8/AzGAiYFIMKpwyCtkQWLDUgcjGp98E3GZTLmJjKNROOzTI+No8NBeIQCnlQZSbKCGXAAAAABJRU5ErkJggg=="],"s":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAVElEQVR42u1UQQ4AMART2f+/3N0XtkRwWDiSoiiQlIipBG2AA2wGLsPnXT3SK9LK7MVTOUobRzhTRfkecZtmSUWvg5w96sGFrepAuzrkoY75ch8CN2NnDF1K9b/ZAAAAAElFTkSuQmCC"],"t":[0.25,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAmCAYAAAD5qdrNAAAAN0lEQVR42mP8//8/Az7AxEAAjEAF/6GY3m5gwWLvf5JNYETTyTga3QOigAWJzUh2bKKD0djEAgBgJQlPpZuqMgAAAABJRU5ErkJggg=="],"u":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAQElEQVR42mP8//8/AzmAiYFMMKpxVOMAavwPxbgAivxoqI5qpLNGFiLU/KeZjYw4bMAqTlU/MuJQyziacoafRgC8zgpMaKS+ogAAAABJRU5ErkJggg=="],"v":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAPUlEQVR42mP8//8/AzGAiYFIMKpwyCtkYWBggKUKRhxq/g9LXzMi+w4Xf9j5mgGfbweZGxnwpcvRfE0dhQD5sAhTbUkBQQAAAABJRU5ErkJggg=="],"w":[0.6875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAmCAYAAADAzmuWAAAAT0lEQVR42mP8//8/Ay0AEwONwKjBowaPGjxsDf4PxbgASfKjYTxqMB0NZkFiMyKlR0r4o2E8nFIFAzGxTYQ8/V3MgM8lxMqPpopRg4eDwQDMYQ9OSgcfrgAAAABJRU5ErkJggg=="],"x":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAS0lEQVR42mP8//8/AzmAiYFMMKpxVOMAavwPxbgAivwQ8iMLEpsRyS/4+NSzkYEYm4Z4qDLQPVRxhSJWm4d4WsUFGIdBmTOqEQ0AAMF+DlQWiwg7AAAAAElFTkSuQmCC"],"y":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAASElEQVR42mP8//8/AzmAiYFMMKpxVOMAavwPxbgAivxoqA4qjSxIbEak+MLHH8p+ZCDGb8PEj3j9RhUb/+MIVdr5kXE0I2MHAP+SDFIIl5GjAAAAAElFTkSuQmCC"],"z":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAARElEQVR42mP8//8/AzmAiYFMMKpxVCOdNbIgsYlN7YxUs5ERh5r/2OSpYiNRNg3xeCTKb8MkrTIOWKgOXO4YLeWGsUYAySoJWa6yUGYAAAAASUVORK5CYII="],"{":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAPklEQVR42mP8//8/AzGAiYFIMIAKWbCIofuOkWwT/yObMBSDZ1gpZCEUI2SZyDga14M8XzNSPV8zjMY1OgAAGfgIWNiR0t4AAAAASUVORK5CYII="],"}":[0.3125,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAmCAYAAAD9XArwAAAAPUlEQVR42mP8//8/AzGAiYFIMIAKWZDY6L5ipNhERjS5/8jiQyF4hpVCFjxyjMgxRBUTR+N65OTr0QBnAADqgAhXIEPrcgAAAABJRU5ErkJggg=="],"©":[0.625,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAmCAYAAADEO7urAAAAZklEQVR42u1VQQ7AIAwSs/9/mX3Atupc7QGuWkIoKEi2k+jtMEQowg08zlmUeFxTSE9BdO9XhZYyGt5hNHdly1jxOFXhUv5KVY9ei1I9RJDDfIUwcoYyXY68q/MeTm1Tv54IRfgFL7D0EWD+gPlCAAAAAElFTkSuQmCC"],"·":[0.1875,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAmCAYAAADnYOp+AAAAJUlEQVR42mP8//8/AzbAxIADjEoMQYn/UIxfBwsSm3E0EAevBAA91AVKr0lzOAAAAABJRU5ErkJggg=="],"é":[0.4375,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAmCAYAAAD0t6qKAAAAWElEQVR42mP8//8/AzmAiYFMMKqRQo3/oZg6NrIQsImBgYGBkap+xGcjI01ClQWP3/C6gCo2/ifgNxT5IZRWSQlV2tnIOIKLDpSSgCqhykj33DEajyNQIwAgxQ1Y7uPCGQAAAABJRU5ErkJggg=="],"—":[0.5625,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAmCAYAAADJJcvsAAAAMklEQVR42u3R0QkAQAjD0Ci3/8p1CT8OSQZ4FFpJ2KhZSkhISOgc9IB8t6h8TUhI6BI0f10ETUUrK4sAAAAASUVORK5CYII="],"↓":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAVUlEQVR42mP8//8/Ay0BEwONwagFoxYMMwv+Q/FoEI1aMGrBqAX0tIBQ2UNU2URzH7DgkWNEcim6y5HlB68PcPmEcVClIhYS1DKOZrRRC0YtGKkWAAChRwxLlx3+NwAAAABJRU5ErkJggg=="],"↗":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAWElEQVR42u2VMQ4AIAgDrfH/X8bdBTGgNWlnk+sZQZhZq0xvxRFAAAEuAEbgrLdTQG+AoBGfwdocOyaUrwjfzYHXHLQGR3dOYZDS/KkBMgH60QQQQAAGwAS/Dwta2zBITAAAAABJRU5ErkJggg=="],"♡":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZUlEQVR42u2VwQoAIAhDNfr/X173SNLAMphHMV5TVwpAMqNJchBAAAEXAH2Rm98ONc666q4qgHGTOe+tezcDMXqLzUzqbNFOSV0fnPYaZXwQVeJS+nSLNOjkuj6gk/knE0DA94ABLLURYphQfTkAAAAASUVORK5CYII="],"、":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAASElEQVR42mP8//8/Ay0BEwONwagFoxaMWjBqwagFoxaMWjCCLfgPxUPDByxYxBiRfILMHzo+oKpPRvMBRXHAMCRS0agFI8ACAFfUB1BLVFUUAAAAAElFTkSuQmCC"],"。":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAASUlEQVR42u3WMQ4AIAhDUTDe/8p1NzgYYSD+ji4PYgdcklVmWHEAAAAAAAAAPgFm8LbfMd5mAx0m1ssmtOjqD7x9i1ImpkUA+Vn3JwdT+B204AAAAABJRU5ErkJggg=="],"あ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAeElEQVR42u1WQQqAMAxLxf9/OV68CFbtttIILewyNpK0yZiRRGZtSK4GWALAc3WLcmoPnPXmYDIK3pxi8jOwYO8pN4NRFz0qKVVAx0Ue49v9EgV0GONjTi73S5JsM76XzsF/3iIOMtfJQZQxZN+iJa7qf1EDNABwAHTyFmBJT+5hAAAAAElFTkSuQmCC"],"い":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAW0lEQVR42u2UMQoAIAzEWvH/X66DDuIgKNYq5MDBxdCGU81MPJPEOQAAALgMsHZY0X+AqTv3CfKBN7SbpL8jed3BdJcLLt5d0dZfFdKD0YVsOolvslI0AAAA1BRprwxQADy1jQAAAABJRU5ErkJggg=="],"う":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAY0lEQVR42u2UwQoAIAhDW/T/v7wuHTpEJCUaTPASwnq4CZLFs2pxLgk8EeDonATtYAYTyeo9P4Hpx8qByw54s5sQAqvfuZsLIYBsKgG3a2ryf2oCWvKS8priOxdBSZaABO6qA68aDF1Ay8qAAAAAAElFTkSuQmCC"],"え":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdUlEQVR42u2UwQrAIAxDzfD/fzm77KCwQ+pWbaGCF1HTZxNBsnmOqzmPEvhFgM+MSdCFPRhI3tbjE5gqrhy49oArPTpCQLFCKu46QgCxF0jrIqTLAdMmmV/8HyLJWLxzOr+VQK0clj9rK4H1zWO4qARKIIHADT01EmJJW4RZAAAAAElFTkSuQmCC"],"お":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAeUlEQVR42u1WQQrAIAwzo///cnbZYQhzKVjMoQFPomls2gqSoxLXKEYTbCHgs/qJfAmWOSpXEMlI34BFDkKI9C9iTOdwXAFERZISaxd9KYZNHai+52r/aB1AdJFPHTDTY2zmQWy4w8dFEP2fmgsW3TS739+WJmiCCTduUBZfDz2I6gAAAABJRU5ErkJggg=="],"か":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAb0lEQVR42u1WOQoAIAxrxf9/OS4ODkrrSZEEHBwkJmmrCkBuIsllkOAIAer6zyKXMlaRibxxVpss2n1cBRgoiJMBnJ7LwPtuFk8VWDdcqqrQfeDKirNoKYPZ6uGbfH4WqdGhcaepznQov44kIIEfBe2tE1r1CQ57AAAAAElFTkSuQmCC"],"が":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcUlEQVR42mP8//8/Ay0BEwONwagFVLHgPxQPTh+wUKAX5itGfPzRVETTOMAV9ijyg8oH/3H4YPDEwX8iw5zYfEB/HxByIVmpalDnA6LiarQsIisOSE09o3Uy9csiRgI5dPCWpoyk5NDRpuOoBaMWEA8Ack0UXlf6b2YAAAAASUVORK5CYII="],"き":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAb0lEQVR42u2WwQrAIAxDm7H//+XssoMwtlGttIUEPCmE+IwKkrZTh22WDEINeA9tUaxOx1oMLL7m8xPQmageAzh68Zss9RSFsEhNgEkG1o4ByzZ5tQ/1btM+PXi79zFjUKrJbMNg6QXTv0gGMnjqAl/sEGHIesXKAAAAAElFTkSuQmCC"],"ぎ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAeElEQVR42u2WwQrAIAxDm7H//+XsssNgiq6dNEILHjxIDK+xgqStrMMWl7QA79Xb6zlo3jCdwRk4i8FezwEeLGYc5Tmgk4FOF+FDLobOUrvoFxapDuBkYNsxoGySo3nQnwe6Oei9+/AISCWZ2zAITbD6/JZACbzrAlF4FGGdCFT7AAAAAElFTkSuQmCC"],"く":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXUlEQVR42u2VSQ4AIAwCqfH/X64XP2CXSBNIPMN009wdnVpolgxaDPw+lahG+7H2AGDjCELJKQhSyb8SlCTXJqd6YOOnqJSE4halSKj+gxCJNrm0B6CcIhnIYIDBAeBbDV73wakIAAAAAElFTkSuQmCC"],"け":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaElEQVR42u2UwQrAMAhDm7L//+X00lNh0K1aIkTw6iMmCpIts3pLLgNSAZztFcUBtnYqp+AJmLGqhqyCN39QxgNsKvIlxwFCLvtqirCkA2V/EUql6M83/eSRhAKeeCShANIpMsCAAoAB4aEPVtXk/ycAAAAASUVORK5CYII="],"げ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAb0lEQVR42u1UQQ7AIAySZf//MjvtYoy2UzNM4NZDQygUkCw7cZXNMMEQ98Tumw70ZnuQ8qC+YRZozdIpqpU3lUgpYPD2up+MoCK36ToCRu8skyIs6qT//wBHpehLm6Y8klDAGY8kFEA6RSYwwQEED3Q0D1/wCGzOAAAAAElFTkSuQmCC"],"こ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXUlEQVR42mP8//8/Ay0BEwONwagFI9yC/1A8uH3AgkeOEcknDESoG3w+wOXC/8S4fFD5gKQwH83JoxaMlqaDJCf/JyfHjqYiqsYBsTUZUaXsoKiTR1PRqAWjFlAIAAQvC1a5JMSWAAAAAElFTkSuQmCC"],"さ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAb0lEQVR42u2UwQrAIAxDm+H//3J22cGLG2UWU0jBgyLENH2CZFTWFcVlga0CfJZbtLdG4i6mLOZ9vJ1LOYjFi2Ph6JwDJjPRmyIkM4BJLuOAP8k+zwGSJOv/pv1IZpJsvQzwMS1oM0XaGVjAAg0Ebj6EEGCQxzNmAAAAAElFTkSuQmCC"],"し":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAV0lEQVR42mP8//8/Ay0BEwONwagFI9SC/1A8NHzAgkWMEcknyPzRSB61YNSCUQtGLaClBXjrjwGpD0hxOcH6YkB9gF6z4ZJnGLQ+IMmloxlt1IJRC3ADABQYClCuXUT/AAAAAElFTkSuQmCC"],"じ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAX0lEQVR42u2VwQoAIAhDNfr/X7ZLB4nMKASjDToowUNWjkWEIlUoWAB8CpB+3pigTnqsJtE1GX3rHl7RuQee2KnhAQAAvAhY5kfKXUQ7OZBigjGxvK2a1wPGRwMAgDs1vK8MVL5WNoEAAAAASUVORK5CYII="],"す":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAY0lEQVR42u1UwQpAIQzK6P9/2S6dgg6rxjOewo5DnFOQLJmoJRkmSCHgGJ/oDtrB7soHfKYg2hmQ8wCHt9f/Ij6bA04e8V9VIeEBpL8oQoBA2rWTjGcUcKf/pRTAVWECE9xBB6FWDlpb2hTpAAAAAElFTkSuQmCC"],"そ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcElEQVR42u1VQQrAIAxrxP9/ubvoRWZ1SrHDBDwIShLaplBV8UQSZ5DgcgItZwTznbuDvPG3qsbRGlgO0FE6pTxUDVrl0rnLm7MjDmbzO24NsNP3IbtoSTn3wUUEK1n0vzkYpaqZACF3MjgHJCDBNzyB7BFcjR3eKwAAAABJRU5ErkJggg=="],"ぞ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAc0lEQVR42mP8//8/Ay0BEwONwagFI9SC/1BMCBCljuY+YCFDD8zVjIMiDrD5gBGHS3G5HK+6AY0DdBcx4OAPnjgg1mWMpMjT1QeM1Ej3gyonU+Ty0fpgBFlASlk09PIBoVKVqLJpUNXJjKP5YNSCUQvIAwDQRhNcJDM/5wAAAABJRU5ErkJggg=="],"た":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAa0lEQVR42u2WwQrAIAxDfcP//+XusqOjduiskoA3JU2TUjGzMhNXmQwRDCGw56hFImijBu56SWK5gk8VpvKAl55zTIo8r9hGARGPlijoTQ8pUrT/RqsDJ7f5/hcFXuWk3wcEJ1i/ChGIIIgbUCwRXVNiTJ4AAAAASUVORK5CYII="],"だ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAc0lEQVR42u1WQQrAIAwzY///cnbZ0VG7Tg0jAQ+KpY1NqCDZZuJok+EEnyTgvaLz7j33IMRZiEWw12PAJKP1DF5VKKUiPLw5fucDyqoo6+ChHm1hMKoeSKioMtH0fFB1bjd+CYOocsjPAyQd7K+jEzhBEhc5ixVdGQJA8QAAAABJRU5ErkJggg=="],"っ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAUUlEQVR42u2VUQoAIAhDZ3T/K9sJEoykhLdfxefAobm7KjVULAAAAAAA0AIwE727z2TfOchu6lH9iQNLzrDICTm4mgO1uaL+SdbJpvwDAAD2Wi7HCVgwQgOnAAAAAElFTkSuQmCC"],"つ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAVElEQVR42u2UMQ4AIAgDqfH/X8bVSQkRhdjOwNGEAlWVSDUJFgEEEHAB0A01u1+CNA7Us+HUh+cO4JyBlRPmgEk2KU8Ojm5e4puizBWBSSaAgN8BAz0mClrqXcmCAAAAAElFTkSuQmCC"],"て":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAW0lEQVR42u2WwQ0AIAgDqXH/lfHvx0AggrYDeIFSEKoqmRqSLAI+AMyAN/Y5x7UKvIlDGQ9g7DnaTZEaK2WS4zxw9Z4eEPBYDlB6F1m2KQ6XD21+FbwHBBBg1AIU7gpdQNYhHwAAAABJRU5ErkJggg=="],"で":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYUlEQVR42u2WSw4AEAxEPXH/K9daExHiGzM7Fh46UzCzsFIxLJYAHwDShDW8zzl2gtHEcU0N6LxznnNRbed+vhgryVNq0HINR5MsgAB7csBIF72ym9J4+XjmV4FyIIAAfcp/Pgxfgn7tTgAAAABJRU5ErkJggg=="],"と":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZUlEQVR42mP8//8/Ay0BEwONwagFI9yC/1A8uH3AgkeOEcknyPzRSKZfHBAC/3HE2eD1AVEuHtQ+YBxyqYiiHDygPqCKy0fLIorigNx6AKv6QVWjkZXTB0VZxDiaD0YtGLWAMgAAj1UNXvVkQ3QAAAAASUVORK5CYII="],"ど":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaklEQVR42u1VwQpAIQjLR///y+vyDh2iIpMWTfAgGtuQpQFIkfGl4BDA4wD4c7bfnA9XkDs9q5jVNdcOsuOtDWp+BbhOwRRjagX3+cDl4KMKtjDXRXPtYPUONOepLtqS0yn+IpMPBCAAXxRwhxFe0mtrMwAAAABJRU5ErkJggg=="],"な":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcUlEQVR42u1VQQrAIAwz4v+/nF08jEHt5uwsLAFvQpq2SUGyRKKWYIhgCQH7U4v2E0zNIlxBu1Q4AgbKzH+fKoBRmVc5tKbLZvCot4qKUCfDcWpeBbNOzueDO3fhrCxPmlr5T+cuIP0M8O+oEIEI3uMAmuoTWMqGNCcAAAAASUVORK5CYII="],"に":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZElEQVR42u2VwQoAIAxCM/b/v2yXjhUWRAsUOsVwjy0DyXJTtVyWDWzwmQH7+YsgDmpmlEhPwFWns/tUBDghS7lFKpmzyAbjfWc6gtjIHoiZ9I5A7RA7/8KTGUCshR+aDWygqQECQA9avbeVXAAAAABJRU5ErkJggg=="],"ぬ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAc0lEQVR42u1VQQ6AIAxbjf//cr14BC3KZCZtwgUS2m4dgGRkYotkmCCVgOdyieYRSDV1TKdjF/OunGO5A3QUQ1Tc3F/aAwzehZaTTx3wSsldWkrOwSvlpSZZzX/8ZpJVR1zWAzyc3Cj3Fo2+Qf6TTWCCDg7VBBhbVbuATQAAAABJRU5ErkJggg=="],"ね":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbklEQVR42u1VwQpAIQzK6P9/2XepS1BbPKoFCh2iQF1zgWTaiZw2QwS/CFiXSiSCOYrjTuskdPseuO7AUsaZ0tH5UQcYKLKUx+8iPJcDalRcTzKcb8FwDrz9zpXkh0iyNV3j/AerMwhKsghE4MMHQnIUWirjMxAAAAAASUVORK5CYII="],"の":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAY0lEQVR42u1Vyw4AIAjS1v//Mt1bD21lHuBsAyJMAchLFHkMEpCABAEE1TCz2yWa1gE6hZgoxsrJFwew3O0gg+E59sCVwdEr4S4KbfLRXKgDvan8awZXlKf60bwO2WQSkKBDA3M/EF0vhVhcAAAAAElFTkSuQmCC"],"は":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAb0lEQVR42u2WzQrAIAyDk7H3f+XsssMYrFilKiwBz2n68yEloVIHimUDG4TS/dyiMZ2vngIAO2bxFJclaK0QUcVLZ5CtUEaFDZq3KLU1Wyb4YpRaGDY1ATupyoiq5QmY+DoqQ9Et74D/RIUNbDCuCxBEE1JCCLx9AAAAAElFTkSuQmCC"],"ひ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcElEQVR42u1VQQ7AIAhrF///ZXbZySiZTVRIaOJJtFQo0sywEw82owiKAABg34qpoHWZjkBHmbd/XgEnGcbuoqa+7d/4crLkAy7eQe/8lS5SMVSSSgHS1GCp265MU9UPcaYpxR8ujgKkqkERFEECghdC3hBhRHEEBAAAAABJRU5ErkJggg=="],"ふ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbUlEQVR42u2WwQ7AIAxCxez/f5ndzbqoq0qzcvWAL4UqSJaVqmWx0uAHBtfLWZtfhCOAQYQwBBbREIkUQdwZULoHXwz40HbNGVj57+rFEQLrRlMkWwhc9v7RFMGpwZDrATzeZqkm588uDdJgUjcS/RJnSK23DQAAAABJRU5ErkJggg=="],"ぶ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcklEQVR42u1WQQ6AMAwaxv9/Ge9GXF2co7G9LT1QQqEDyTaztja5CuAHAPtN77y/EH2I93oGvYn9NVCMFBPYM8irwdDkKaKCF2731EDtPyIaLWHQc+ojJp8wYCRTrC8aXnKwX5oieJvzOLl+dgVQAIN1ABQ1FGhnUQSyAAAAAElFTkSuQmCC"],"へ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXklEQVR42u2TOQoAIAwER/H/X46NlRDxQE2xCxapZofEZGbcTOZyBBBAAAEOAdZebIPiNAdIzhzXwGt6ZPLEYLbZlskTg9Xr6E0YGX35B6smjIxCGxBiBwIIIIAAE6kB+w1Z0IfATAAAAABJRU5ErkJggg=="],"ま":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAa0lEQVR42u2UwQrAMAxC6+j//7K97DqWhpS4odBjERNfQHKc1DUOywalBryfR1SrmfjztAe0J4g2BLI7QHL2ei3iSyLu7KQlATJ9lyQZn2jRP68pg0RDLkGUYOwQ3XJNowRDtkUwaDawQa0WMt8SXhwjh68AAAAASUVORK5CYII="],"み":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcklEQVR42u2VSxKAMAhDE8f7XxnXMn4QpeKYLkvbkPIYaGaoXBOKlwR+IDAfxPb45WccMOhIFNXVwP89M3HVIFUDu9jZfRx4Gs7o8fc2zw9xEM00yv9q/1WKmHxzfA2y1LBdHzyaeat5gDtUaR5IQALAAnXRFF6dgqaZAAAAAElFTkSuQmCC"],"む":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdElEQVR42u1VQQ6AMAgDw/+/XC+edCgSCTWhyS4bSSkUpgCkEpsUYwg+IcBxpkT9BKlelCswJ9MV9EaZ+96iQIOKzvFY3bcoyELpXcQ5yRbwM6gV/J/AohMZ3LaX+JYS6YusOf+Dp57w7yJJumgmeQiGwMEOqGwRWrUAITMAAAAASUVORK5CYII="],"め":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdklEQVR42u1UQQrAIAxrx/7/5e6yQw8qEecaIQFBRUxjGj0ibCcu2wwRiGCIeAePAqgimfw57jT35EVrPeqmfL5OAVrZ1H6pAp+8q+nhrwoC7CanzQH0ptRJtpXEUuSg9/f4irISD9CKofNUXWSUSRaBCA4geACQ6RddMvIqFAAAAABJRU5ErkJggg=="],"も":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcklEQVR42u1VQQrAMAyKY///srsM1kPZmtKsHgzkUAiIVROQjMo6orgMsASAd2syOAdm0DBp3xb5Pw16rnrTah+DUa9DVgNM/r2ei74Sy4wmWxhgxu+SSc5u0e6ct2nJNk3lRvImh3ySl9wB58AABnjqAvHyEGDVuCGeAAAAAElFTkSuQmCC"],"ゅ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAWklEQVR42u2UwQoAIAhDW/T/v2yXTlGUlaSwQQdPL8cmRCRZKidjEUAAAc4A0h4tequy6f1ohrsN+p9p5/8b4MRj9sCkBwjbg5mu0uXqFiFMilapYpMJIECpCuIAEFe+c9zqAAAAAElFTkSuQmCC"],"ょ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAW0lEQVR42u2T2woAEBBEjfz/L48XT8q1xaqZ8qJ0HGZBMpxMDIcjgAACCGAEYFk+DdLGmdoG3xhw5sauDaBBu/YHtOj/E4NWz0f7XaOrBlh8a7htETRoAghgmwwIvw1Y5S+8CQAAAABJRU5ErkJggg=="],"よ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXklEQVR42u2UOwoAIAxDjXj/K8fFRQeLnyqFPHCUGNsEJJMnOTkjAQl0sB190V3Kwd1xHgjjgLMXh3AA5UAC5hYxrAMroVzpoFBJnjp66gDGFmGnm77MAKoKCUjgLhW8rA1aGlkE9wAAAABJRU5ErkJggg=="],"ら":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaUlEQVR42u2WMQoAIAwDrfj/L8fFwcHBVsWgKbhIIR5NqAYgnaycDpcEtgigHU6CMtFjHcnonp/A9WIqFy25R0n+SMCTA0RyQkGAySQP+64S2HMuCs2IksC12ahyEHIX1a9C+0ACEghWBRcsDlsC/aq6AAAAAElFTkSuQmCC"],"り":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZUlEQVR42mP8//8/Ay0BEwONwagFI9SC/1A8NHzAgkWMEcknyHwGNHEGHPID7wNcgJCPGAetD/4TE9aDOg4YR4uKAYsDxiHvA6rkj9FURJM4IKlsGlSlKVn5Y7Q0HbVg1ILhYAEAD5cNXW8Mt5IAAAAASUVORK5CYII="],"る":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbklEQVR42u2UQQ4AIQgDrfH/X+7eTdSVBC0RzphSmQKSxbNqca4UeECgbfT2PEPewWhihtkBBo4QjiLT5JIU8eeu7jvY/fNp/1EHVlowe3/UATwEpJJsciqR5NVV1cnBim9T4iUognQOUiAFAgh8FCUUY6bj8W0AAAAASUVORK5CYII="],"れ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcUlEQVR42u1UQQqAMAxrxP9/OV70YLFaNmcnJLDDyiBL2hQkbSQWGwwRdBFwP7JIBPdYE2+OSYK7m6vXK4hmHoESe6h/ryD6GTNeTz1F+F0OqFVRnmS82YvSJLfi5MQUSc4m/XJnlSpAoxIlWQQicNgAdp0RXEW2GXoAAAAASUVORK5CYII="],"ろ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaUlEQVR42u1V2w5AIQiKdv7/l+m9rYstO7bg2QYkKkgmT+TkDBE8QPAZaus8I7yDlmJe0wM0HOG6FC0pD5kiTvbqfwfWP+/WH3Wwmhb03h91AA8CXbStFy3+HMzupPi7yKRQcyACEYxRAAOqEGF7roR0AAAAAElFTkSuQmCC"],"わ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdElEQVR42u1UQQ6AMAijxv9/uV70skQgOmQYmuywsKS0lIGkRGKTYDTBKwKepy1qAh27482VJAz3EUhXYHVGrdO7ergCKN81PR5bSpZIEcrtAX+3yfIkPambjJmz+FQBZnpfIkX0KE9VYM0ES6SoCZqgAMEBeRQVV3AA+5sAAAAASUVORK5CYII="],"を":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYklEQVR42u1W0QoAEBAz+f9fnhdPInTkaCtvas22OyAZTiKGwxDBFgKWoycSQRtp4W6dJLhV0Ms8nvEAlRJYPFGKTApmvfCrgDuUXG0ynmjyn/sAg6m6NGVdNFm/ChGIwIgMGK8PXpDNJpgAAAAASUVORK5CYII="],"ん":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAX0lEQVR42u1VOwpAIQxLxPtfuS4uumjx1foggc4hP0ozQyQKgiECEQywfrLoW9RN7wGAqun1DI6815JDd+DKJkXB7LO3RYPC1Az4+yXjxPunFdDTthQFdCrRRxOBCBZoAwwPWck6hg4AAAAASUVORK5CYII="],"ア":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAX0lEQVR42u1SOw5AIQijxvtfua4OLyYIBl9sJ8JA6Qck7SSaHYYIHiDo0xztK8oVIHiLX3fUIlcGWx4v9vcpMM/nv1CAN2p6RQb0eK4MUjMIeV+qIOXzUgVQTUUgglwMa/0LXix0eN4AAAAASUVORK5CYII="],"イ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXElEQVR42u2VQQoAIQwDE/H/X85ePAku62LFSgKeJ1PRUhIiUxAcA7YC1I5HNJe6aPYAwHQGr82PNvjU/EgDpXsHfWP+MdlqMGqc5y9iBMD7wIBLdzJ9BwYYMJcHSo8MVzSQ/LMAAAAASUVORK5CYII="],"ェ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAASUlEQVR42u3UQQ4AEBBDURX3v3JdABmLEeF3a/HSULJdMlNLcgAAAAC+ANriLPqP69oGmjQSrwjg4SVHl+udZR9tIC4ZAABgnA5u1gdSunp+3AAAAABJRU5ErkJggg=="],"オ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZ0lEQVR42u2TwQrAMAhDk9L//+Xs0kMpjOGGVFcDnuOLkZLgqQZnlYGrgcZURKcb9Jt2WNs0i9sJaNyc4W5gzRxpCNbMlYZAxnbFIfi0+RYCvfzoOAT8XYvw8LlMQ4DQNyiDMkhgcAFa6BBcTxNY8gAAAABJRU5ErkJggg=="],"カ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZ0lEQVR42u2UwQqAMAxDF/H/fzlevCjKutkODy+wUylZk7Sy3SqxtWJAkErg8yERBFfsL2nppekJ+s0E6vx8qE6KpjwY1Z5NrvPgk/Z4kHJNleHNkgkcvKb3eqhvyQSzORd7AAEEMRykgQ9Y9xHTkwAAAABJRU5ErkJggg=="],"ク":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaElEQVR42u1Wyw7AIAwS4///Mrt43dSuptVA4k0DfUAEybITtWyGCFwJ2I9a5ItmePM2B6StgF8KR/dCK5hVnm+LXJSHVgCjL3BnVKTMoqVtS52mOGYG/OOT0CyyOvu8LNK/SAQiGOABcxcPXXd7H1sAAAAASUVORK5CYII="],"ゲ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZklEQVR42u2VwQoAIAhDM/r/X16XjlGaSQYbdIiM8VySACiRqiVYNHAZYCzt+bSeGWzVHHdls89DAA/ZEwKsemqt4xyYMtD2Pi+BfJ+BVqasOAdXMziak6cE0PxYqQmEz5QGNLijDvS2EFlL5puRAAAAAElFTkSuQmCC"],"コ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAARklEQVR42mP8//8/Ay0BEwONwagFoxYMAQtYsIiRmvMYB50PGEk04z8+faOpaNSCUQtGLRi1YLRGGzI12mgqGrVg1AICAAB0JAZTv596xQAAAABJRU5ErkJggg=="],"シ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZUlEQVR42u2WSwoAIAhENbr/lW0ffbAUjcZlBMPLGY1FhDyrkHNB4AOBOjjrfcvPEfCEaEcyvBdCQM/2wNQ9IQSn7smXA20PlqSYpiZJPnr71ASqfKQguJpR2MkmOxk/OwhA4LIah5QNZCPt19MAAAAASUVORK5CYII="],"ジ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbklEQVR42u2VMQ7AIAwDY8T/v+wuDAxUakkCGWyJgcmc4hiQtEw1S5YMjhhwnOU9naC/vGgWSs8AHxaNHpIrM7DNGSxJjxKEpucKASLTUyJFrvSorkM32dVRJQl+7UcJAldH6U/eIoCqQgYyiNUDCbYUWSB0Ha4AAAAASUVORK5CYII="],"ス":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaElEQVR42u1VQQ6AMAgDw/+/XD8gGgQ2jO1xyehKy1AA0olDmkGCHxDYxVk0tzpOgQZr4O4eU/TKg5Le04NWDxCZl1EK8FkPvJ7PmANLpEVH/KaWzfmTkiUKkNxo++eg6sXcySQggYMTZ+EPYRcA7N0AAAAASUVORK5CYII="],"ズ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAb0lEQVR42u1VOw5AIQgTw/2vXBfHh0aRJyZt4sBgsB9EAJRI1BKMJxqgn8+aEk2hhqYrkFF9hYFspMi8xxRteXBEe3oQ6gFW5iUVAzzrgaV5jjlQR1okxW+q3pzPmPzCAM6Ndn8OTr2YO5kN2MBAAxaEE16pWhzLAAAAAElFTkSuQmCC"],"タ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbklEQVR42u1WQQ6AMAwqxv9/GS9eq1XXSBOa7LYFGLQbSEZnbdFcBlgKwHP5itbW/uJM5gNkFfCK4d2+XxVUmeukiEkqWEmLhAIU881EIcZ0Mp6kTHoWzfMgY6rrwacOlppFc95kdAD4X2QAA0QcN1oTYjqdes8AAAAASUVORK5CYII="],"チ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAX0lEQVR42u2VwQ4AEAxDVfz/L9ddJBhmie4uXb0WkEw3J6fLI4EPBMrG2TbfCOdg1ECEZwCjM/XAzoCbPeiyc3WAxc2hFLm/plxkJQbnGJju/qmDqb82tAMophKQwNmpO60MXDFRujcAAAAASUVORK5CYII="],"ッ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYElEQVR42u2T0QoAEBAE9+T/f3m9eBIJXa3aLSnS3HQuSCIzBckxwAADDDCgh31d3acb1EVFABDDPp5r9GBm8FSxhMEqsemVnkF8Mcn14s3R75Iw4EtvJAy0J9kAAz4AND6cDVioq4fYAAAAAElFTkSuQmCC"],"テ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAWElEQVR42u2VUQoAIAhDXXT/K68bhJVm0PabMOYeBpKWqWbJksEHBn3y5uUXzyaASr7eQdTVQ1kCLzVcmRdFn1/TI3rUQWgHW7svTcDIn60kAYSpDGQQqwF9qQlcolILSgAAAABJRU5ErkJggg=="],"デ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYUlEQVR42u2VOw4AIAxCxXj/K+PiaPyltR0gcXB6RUoEyeKpWpwlwBcAx5ne3R20zWQrIUUGUNHCAe1ia45zDXOAi+bm6YEAuXpguj3KwDSDp7cPdcCXvzeVA2hNBRDAVh3B2xBR1LvPKwAAAABJRU5ErkJggg=="],"ド":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXklEQVR42u2TMQoAIAwDjfj/L9fFQUSsqIUgCTg4lCNJCzNLkcopWAJcAay9/yIanS2daotclYMZOH++iK7ugaIDdE62s6fcIky6cR1R3gFXBwIIIMD6kqGIBBDgjSoPSw1RExGnLQAAAABJRU5ErkJggg=="],"ナ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAV0lEQVR42u2UQQrAIAwEXen/v7we9FREsCRIZQY8j5usynbJpJZkEKQIPA4jQtB5Xu3YbdMMHUugzZuLFiG48CWH9p8dhO7g0+yPJvDqf/9FAlFTBAhiaZ4VC1Szbn6kAAAAAElFTkSuQmCC"],"ニ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAARklEQVR42u3WMQoAIAxD0Ua8/5XjBaQ4WOvws3Z4hEKpbEdlRhQHAADgATCT2ekN0bcNxJIBAAAabtGtD0xtDcSSAQAA9ll8hgVTJP5ldQAAAABJRU5ErkJggg=="],"ノ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAVElEQVR42u2VSQ4AIAgDi/H/X8aLJ09uuCTThPNAC8HcXZFKChYAAF3yWlgE4FdAXtx/STIyOJ5Bl/dkEJLBkPdPTTDV+dUJ2v9q322RcWgAAOxVATeDClRElJ5NAAAAAElFTkSuQmCC"],"バ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYklEQVR42u2SwQoAIAhDNfr/X7ZLBwmpjMSgDToYxFxvLCIUqULBggEMtiT9mHNqgnGz1X0Og3rwhlUSPZM1o6YhDHZZgMHPLZq2wtsmMHAx8P79Owlubc5pCRg1hQEMYtUAZPIRU7mm/yAAAAAASUVORK5CYII="],"パ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXklEQVR42u2UwQoAIAhDW/T/v7zuEaSgWLEdOzTnG4Jky1RvyZLBUSPgj7UleCYBdxOv76WQudnvXy3Cty3SLaprEcQgjIGp31YWYuBi4N39PQmiJkdZAqimMpBBriYp+A9eg623jgAAAABJRU5ErkJggg=="],"ビ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAY0lEQVR42u2VwQrAIAxDjez/fzlePMnETSmmkICHHiR5lFCQLJGqJVg2CDVgf7P5HsFrEtkdPAd/sZj1CZiO4FNiKYKtxFIESNFkG9ggpgcYmox0BDOSvxdO5x7APbCBDc7UAJD6DlnbORURAAAAAElFTkSuQmCC"],"フ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAWklEQVR42u2VUQoAIAhDW3T/K68L9CFmsWj7DPI1dAaS7aR6OywDDHgAMBZn2eRBxgGStbi67yn6NAcl0+MeXOkBI8mXdBB6uZQD7mxbiR8Nz+UAXhUGGFCrCcmACltuCSKmAAAAAElFTkSuQmCC"],"ブ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAY0lEQVR42mP8//8/Ay0BEwONwagFdLHgPxRj5Y8GEUHAghZ25ABGfHy6+oCRglSEU/9oKhph+YCqqWc0DmgaB/9JyfmDygckuXxQ+OA/gXJ/8NdojEMuHzCOFhWjFoxaQBsAAKpMDlhGk1MkAAAAAElFTkSuQmCC"],"ベ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaUlEQVR42u2TQQ7AIAgE3cb/f3m99GAPCpqIbV0SDxLNMCggmVbGlRaHAAL8HMB7tfYxBtmosA688g1yp3IYeXgMQw1o9BrOc/EGHPwlQyYhBpi86zLZOsmzJo/8Jwz2TrIAAgggwBGAAlWJEFsU6RZ5AAAAAElFTkSuQmCC"],"ボ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcElEQVR42u1VQQrAIAwzY///crzsssuq2HYtJOChIibBxoLkiMQ1giECVwI+y9p/1XoDE7fDHfiqUx1wo5uWHaU6wKJy6KsIJ+BGR5nnWyWZZZIMTycpDk6V/z8PvJWjTA5oTK76MxktukgEImhAMAG1NRVY4H3FmAAAAABJRU5ErkJggg=="],"マ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZUlEQVR42u2UwQ4AEAxDVfz/L9fVgYSMTJPu5LSntAXJ8nJqeTwGGCAAaMM5mjikK0BwF2d77KKjP7j69hIKuOO+VAWrG/IkN6kKsOgoyAUNkZ76KgeQc9EVd33dRZDJgQEGJAM69twMYhetRMwAAAAASUVORK5CYII="],"ミ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAX0lEQVR42u2VUQoAIAhDXXT/K9sNskBrlv4WrMd6CFWVyGkSPBXwQUCfnFn/F/QE1gt15f5VAknRwdseWD4gDQEMMtATlAfnO3DZA1cJXPYAtQfYMZraZI4OKqACEgQM6D0KZNs9VSsAAAAASUVORK5CYII="],"ム":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZUlEQVR42u2TSw7AIBBCmcb7X5luunFhS42fMYHErU8EgiRm6sJkGWBAJT7HX2RArSK2BwDCGRjwu0Vf7ZHalWIHLYXiZIsDdblUnKTKgI0MXjNZ4oCdL86z5Bh859oWGWDAAYAbNVsQWCfEvdAAAAAASUVORK5CYII="],"メ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAY0lEQVR42mP8//8/Ay0BEwONwagFoxbgBf+heDSIRroFLARSCTJgHHI+YKSGjwZVJDOSEw+jZRFFqQhXvmAkUnzw+OA/gXTPOOjigCplEF19QFUXD4gPGAdrUTFqwagFw8UCAFwmDlhsWIS3AAAAAElFTkSuQmCC"],"ャ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAWElEQVR42u2UQQ4AEAwErfj/l9fFwY1qGhU7iRuZdguQLJHUEowEEkgggVPAsRRRLG1jz2oOSNMBTyqczuF6BzBWyHQzsIJn3gEsmesvCr1F+DMiCSTw0wFgcwtXm2zGUgAAAABJRU5ErkJggg=="],"ヤ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYUlEQVR42u1UywrAIAwz4v//cnbxMBChVcoCS8CTSsyjgmSrRG/FMMEVAeeyRbUYB3d2uUBWASMvfZ3DZwpS3kq2KOVtdF9yDqLK9BVAokX/+E2RaY0zcIvuJ9cZmMAEKx79Hg1bfNtPSAAAAABJRU5ErkJggg=="],"ュ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAATklEQVR42u2VbQoAIAhDNbr/ldcNMgr7oLe/Cs/Bhi7JMlUsWQAAAAAA4AlA7cyiT+TXO4gu1MgeKfq8B0vpOeJAk066/dnqwIkpAAA5agsECFSTe3l5AAAAAElFTkSuQmCC"],"ラ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXklEQVR42u2UUQoAIAxCZ3T/K9sFIqIVGbnfiJdNBck4OSUOjwEfAOrgbNa/kFUAL/naDlbbDzIKVt3D3n27KJXk1N8/oYDybZp6uZQCZpIu0aZ4LsnYCXCbGmBARAPSEQtge4DiaAAAAABJRU5ErkJggg=="],"リ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAU0lEQVR42u2UQQoAIAgENfr/l7dLZ7VCMNyBTgXD4poCkEyGJENBcwH28TDfcQYUUEBBgGnc6fcJIr+om5QtSpkBTlpWKgFu9qNUAu1ZUwooeGcBaeYKUeOV9XEAAAAASUVORK5CYII="],"ル":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXElEQVR42u2UwQoAIAhDZ/T/v2yXLkUFJkngBh7lbQoTVcVLFTwWAQQspX3+T2ByyicTQAABDtVNBwGApD3R0MKhP/DefrkfksDqXCbHOO2HJLi9ueSoCgII8KsBqV0OTkL4WIYAAAAASUVORK5CYII="],"レ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAUklEQVR42u2UwQoAIAhDt+j/f9kunSLqkILhBp6fzjGaGSLVECwBigJsjiwSQICKgG0DyKKrupP3AMDvLjhunvKCNeNMmyK+bJzqB1RVCCCAjwZaTAtR5h1nsQAAAABJRU5ErkJggg=="],"ロ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAR0lEQVR42u3VwQkAIAxD0Ubcf+W4geRSVPy5VngVApXt6syo5gB8AMzNLO2vrvuBk83S97QIAAAAAODYRdPzNznajBYBAORZztAHUzMAfe8AAAAASUVORK5CYII="],"ワ":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAWUlEQVR42u1VWwoAMAjKsftf2d0gimgE6e8+THwMJK0Tx5ohggUE13nL5hdjFNC7KKAYSpF6kE6PPOjbolKD5cEXD0KrO1JB6r8YoYCVrRqhALuLJgIR1PEAFGYKW9hS6iAAAAAASUVORK5CYII="],"ン":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYklEQVR42mP8//8/Ay0BEwONwagFoxYMAQtYkNjoOY5xyPkA3cX/SfQJVvV09QHDkIyD4ZUPyAV4U9toHNA0DojK6YPSBySVUYPCBxTVEwPiA6rWbAPiA8bRomLUglELqAsADZwLXgsR+Z4AAAAASUVORK5CYII="],"ー":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAARElEQVR42mP8//8/Ay0BEwONwagFoxaMWjBqwYi14D8UDw0fsGARY0TyCTmAccB9gNUlo8l01IJRC0YtGLVg1IKRbQEAbUYGTYCfUgQAAAAASUVORK5CYII="],"三":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAS0lEQVR42u2WQQoAIAzDjPj/L88PeFGYTEyPu4TSdYyIaJnqLVkCPgCMxex0bynjAEMWYJO3G01ZBxiyAAEP3aKs75drDjBkAbUBE4stBlib8RMKAAAAAElFTkSuQmCC"],"上":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAATklEQVR42mP8//8/Ay0BEwONwaCy4D8UjwbRqAWjFgw2C1jI0EMoNzMOeh8wjqaiUQtGLRi1YNQCLKUpqa01YtUz0s0HjKORPGrB4LYAAF5GCFD7pNAqAAAAAElFTkSuQmCC"],"下":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAV0lEQVR42u2TMQ4AIQzD0hP//3JYb4OCCgzOjGSi1GFblflUHADDNElVK8exBjH51v+fcUUAtgDOuHPEgyVDZ714skGqCR6UbqAnrggAAAA5k4MNANwBdHAnCViES3L3AAAAAElFTkSuQmCC"],"不":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZElEQVR42u1VQQ4AEAzbxP+/XFeRYAuySdqTA6nqWgpAXqLIY5Bgi9qtb7mtYQrUeAae/ZwilwdX3z6VApwoClUw3hCTxC6VhHaRdVqWSlJ20b9Jdv0DbFMSkCBpkpUekCCGoAG5lw1fz1JWXQAAAABJRU5ErkJggg=="],"中":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAV0lEQVR42mP8//8/Ay0BEwONwaCy4D8UjwbRqAWogAVHaiGUmrABxgH3wX98LiFXfjQVjbB8wDjk8wEDhflgNBWNWjBqwagF1CyLGEgpLUfjYNQC2lsAAB85DVKJ+dq7AAAAAElFTkSuQmCC"],"主":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAW0lEQVR42mP8//8/Ay0BEwONwaCw4D8UD04fsBChhhHJJ8j80UimXRz8JyJV4YurgfcBIwGXj6aiUQtGc/JoTh5NRaMWDM6cTGqrjVj1jHTzAeNoJI9aMLgtAADh9w5WiwSzigAAAABJRU5ErkJggg=="],"乗":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAiElEQVR42u2WvQ7AIAiEucb3f2W6dLBDC/jHmUjiYBzg/OACVFVmxiWTY4sE+pwcBaWx4jqQyqA4KpRIxRQK4Px7XgUa7KJf5akMNHjPYYDKrkf5NtIY4KNb9mHQy4JvDsRgwutFFpOQEgo3teYgv4tCW4Jj8l/vSxRglCvQb3ZNSs/6fhL0xw38OSBcPWF8WQAAAABJRU5ErkJggg=="],"予":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAa0lEQVR42u2VUQ7AIAxCxez+V2YXUDdrqpjQT6PiC9SCZMmsWpLLAp/1NNZmXYccASbv4OjcEYK/L6SsBz1PGPFqKwGD6RmmcCsBVvLe2yeRoqWOvoJA/y/SngcWsEBuH4QmmBQBbLIFNAReHS0PY46JEh8AAAAASUVORK5CYII="],"二":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAARUlEQVR42mP8//8/Ay0BEwONwagFI8ACFjxyxKZfxkHrA8bRSB61YNSCUQtGLRi1YEjWydRqQzIOmA8YRyN51IJRC2gDAEJfBVM3mfGlAAAAAElFTkSuQmCC"],"人":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYElEQVR42u2UMQ5AIQhDy4/3vzIufzWpBpheEwYXa3lCZKY69alZGJQa5F+0CAMMMKjWMneQJMXhDIM+BqdeX7GAwRMD959bLEYTXE2om2QkwevLrSQjCaL4zmCSMajVBi6SD1lZ0QCtAAAAAElFTkSuQmCC"],"今":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAeklEQVR42u2V2wrAIAxDk7H//+XuZU9CR3ZRI2vBB0FMT+iFEYGesaFzWAnEecqib2MXvQcAJndfgizTWyRTCFSPJZIhBJFk1hJlBEzecQgBlx/XSh9ArCY/Aop/zO2Df+yDR95bE6yz0XA1Ja2r6FXGFgSsUVECXgIHPCwXXnLqEUcAAAAASUVORK5CYII="],"休":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAe0lEQVR42u2WsQ6AMAhE74z//8u4uGhsK1QgKiQdGgZ4cNBSROBpC5wtNYDsx+r/QYkqAABgbagDAPhaghaR1s9wgm4m1l6FEJwz0da8SxJCwM9NMm6qZnSvbfr8Lhqp7bIXqQTWd+FAkkowO+GsOTD3gEq11M+uAjjbBgeSF1ynXuInAAAAAElFTkSuQmCC"],"何":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaUlEQVR42u2VwQ4AEAxDVfz/L9fFQZw2zBzaxE3SVZ8MJEukaglWqgHH0RPFqjnuevtAWgLOE6wTGRJCFG13QCdF+CbB2j6NVNGS5EkCCFMZhO8DfP+TXRtKFKV2sLUfUhLgJlWiSAbn6vlcEF2dZ9c0AAAAAElFTkSuQmCC"],"作":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAa0lEQVR42u2UzQ6AIAyDW+P7v3K9eCWbOpw/bcKFhZSOb1ASZmrBZLUaaF/Z/R+2yAYAgHVACQAwOBuRxLYE0Y15JOmtCfRaika9zVKldoqY4fls3X9R6STjsRRdlSmywRcnmRX8+w1sUKcNpqkRWUNMObYAAAAASUVORK5CYII="],"信":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZklEQVR42u2WwQrAIAxDjez/fzm7eBKEVehqJIWeRMKziRQkW2b1llylAhx9NsGzcWdFBRkCyM6AO4QlBFy8NZyDdALK5mB2DeVmEPU3nIPy3xSR87vXFguEXQSZHOAjiV1kgZ8EXnEfEWVqt8MdAAAAAElFTkSuQmCC"],"全":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcUlEQVR42u2UMQ7AMAgD7ar//zJdunSgwVJpGIyUISiSOQJmRKAzDjTHKIG4j1v0bZzF3gMAk/tcgqxSiWQLQbXHJZJfCGJRGUSSR76dgIJdS/NvL7Kbvu5BtjfzCOg9sIA8RVVbXb3jNgL6ky0wU+AC7jsXVdo8wGkAAAAASUVORK5CYII="],"分":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcklEQVR42u1WQQ7AIAijy/7/5e5u4oRNGFnKVSKWtiBIWmYclhwqsIwzkDuqAe0RcHgpFudS0T4O6FQJPPniIMQBJ721N1yUIJipwOtc3iEpQYDNd+JzJz91tqZp/kb73z7ogyD63wnlt5xFkJNVoLbABTGfFGZIZuWBAAAAAElFTkSuQmCC"],"削":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdklEQVR42u2WwQrAIAxD0+H//3J22UkmpkKtbC14EITk2VprJBEZF4IjVYDPUuP1/FYC1bGLLJygOe8YAGywzyfoncHj9AiCmdMlkpQq4q5WEUYwywEqB5WD5W6qkv7o0y+Bjwg0YYoY1T2VdxFOYDW+l8D5AjdldhpOhZUDugAAAABJRU5ErkJggg=="],"力":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAXklEQVR42u1VRwoAIAwz4v+/HC+eRJx1QQI9pxmlIOl2wrvNeIKAaWSRCMoIWVtabaoB1xWgsTk6FUItEsHHlzzbf2Vgn4GJ98pg6aPhOwWjm/O5nzzqOXQHIjhLEAHpsg5Xc+C6bgAAAABJRU5ErkJggg=="],"勉":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAgElEQVR42u1VQQ7AIAySxf9/mV122GEZ1VklmSRejEnBQguSJRNHScaSAryOQuhduoIqGN4Byx7UB8YQimCrIMqcLcqWuEh5G0IZbFwUYvjPYZeeA45IsMUXoZe1zT5QewI7BzYb7XVmWbkIjffzesAgQ/YonaIAH3uwk7wLJOME36QcYhJ5O40AAAAASUVORK5CYII="],"動":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAh0lEQVR42u1WQQ7AIAijC///cnfZicxB4tSaSOKBEyUttiBpI+uywSU1gM9r9Ws28CJyMzNIcuAvSGNBWkX+gZQJJ60e0zdgUUURIZPNMe2SEVBkva6KqirR/0335QAJB9hGRfgDuZQfsMcfJPwAPaqSyEWl/LOUg2qayDhZ48k48f0M0B9wA+H/IVq8gFXRAAAAAElFTkSuQmCC"],"務":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhUlEQVR42u1WQQrAMAjT0f9/ObvsVGg1B2sGFXooCCY1sToAq4zHikO6AL7Ty2BMiHbhkj0YBEIs8rBjepTBCil7t3YGKWSSKkJSPRTDVh+s1GLyKmIdvGXY6mQLENpvesCqzNudHL253ixipyaVf4RBCXKJ/yCalsjsTeUM/K7vt4B+gRfJBiZgkz+6BQAAAABJRU5ErkJggg=="],"勤":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfklEQVR42u2WwQ6AMAhDW+P//zJePBgjGVvcqAaSHdhhlDxg0Mww0zZMtpQAdh7Pb92vzWC/KULApxSDawZ0lA4pT8kADQZRVkyvIg76j+/8c1Qs6wN8tg9e6WCJaRrqVMkqQjGQZ9DFRmLYhfafVAaeul4mOX8ya32vAPoBDkePKFHOgLTAAAAAAElFTkSuQmCC"],"反":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcUlEQVR42u2WwQ7AIAhDYfH/f7nelwlEw+yh3IwhUPqIOgDrjMeaQwXSGMHdrvt+XQG+OhFF1BQ5rYIqRSF1FCbjYKu1B2cUvWlCcpYHfR7YzuyvKMg646So4sGq05KSXxSsZlt9F8K8dgWu77sK8BeYzSoXWrPJFBAAAAAASUVORK5CYII="],"台":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAa0lEQVR42u1WQQ7AIAyCZf//Ml52b9WqdSmJt0YKFpWSsBIPFiMVgb5VFsXidXoPAPydRa6pOnoGlvf01B1RYHWuHiVbFcjoFCN52KqAk3sxbQ6GOk+dg676etGK4NJfBa9PctTtWlNUBEFoD8ETWz4GOeQAAAAASUVORK5CYII="],"向":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaElEQVR42u2VwQrAIAxDk+H//3J22XFSRTotS8CDB6lNX5SSkKkLyTqigJ5li3LUAu8BgOU6ULDvids7WPX89bxzsJSDiCKWT/IQdabo5zlg+RxM3dQUpc5g9JXd/yfP0kJT5ALfFLgBQ+0PXEjznJQAAAAASUVORK5CYII="],"君":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbklEQVR42u1VQRKAQAhamv7/ZfpAFja5S40c14Mi4ILkqMQ2itENbrGfvGVVhx0DBIyiSS/rUxioO2eyjmkMIE7mq4G6a/42B31N39cgcs13XMTMhJbXFA9/tnUaoINmm2TVTbBloCa5XdQNinEAcqkVYqReFpwAAAAASUVORK5CYII="],"図":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAeklEQVR42u1WWwrAIAwzY/e/cvY/3KyP2gjNjyBIDXkoSBZPXMUZOaCJu7I3qjrCGfDvJgZUz0uIzA9daNEr1EV4rUMahTDAIlfFMehKqjQD9CRWuq5NiZV20XlJbrlGy0WWNxkzmoS26ZJu2soAx/+Lpno/f9c5wA8PSAYWZT6tEFQAAAAASUVORK5CYII="],"園":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdklEQVR42u2WSw7AIAhEpen9r/x6gVo+iXVMYKkLGN5AMGCsjGssjk7gxv3yVqVu2xXwVUn1fwsDjwWR3ksosCSDc+YAeQVW9D2yLiKze6QUeEyQn+SZ75FnwPEMotvSmxMdF3nKdHZRqKfSd1HWRX1dd4KfEjzoVhpoJWuzWgAAAABJRU5ErkJggg=="],"地":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdklEQVR42u1VQQ7AIAySxf9/mV12MjNr51R0JfHYQKGtIJl64kidIUnA64VF3xPUvHV5Hhm4kRtqy1wwrQNWlMGp+LZuSAd4UF4q5jJTxOX3wOo5p+9BKyCXgXUfdKaIb5RZp2roLdr3R/NeUchuMiQzCIIfEJzw7Bdd7P0engAAAABJRU5ErkJggg=="],"声":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaUlEQVR42u2VOw7AIAxDcdX7X9ksnZCgqUQ+bW2JhSX4ORYg2Tx1NGeVGsDrCNFenQNjaxYrIc0BjC9H2QysrLliXsoBXteDp/tucpziYLbvd/fqwV978M0fDUIUnoEL+1AHUMgaUHtAB3NOEl15yU86AAAAAElFTkSuQmCC"],"夕":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbklEQVR42u1VywrAMAyKY///y+6y0yD0NbcUDPRWSNQYQTKUdYS4SjTg/UyRps6Bv5kO2AYBGshQDgF7OLYPJBo8uc+0YDkfZBNhZas+RYBOJw8hsQ8keYDtECxdVefB1C2KNyYveYucyW7wU4MLn18SYqI92oQAAAAASUVORK5CYII="],"多":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAgUlEQVR42u2WQQrAIAwEs6X///L20ksFiUlrXVHBiwrJxAwEJK3nOqzzkgjAe2sSnIG3JQXkCehkyhaSIQSM1FjqD8rMaySU7SJU+pzOOaYxGRnDh3pgyS563P9CwGCtIWeyl9ErwyU8iBqua3LU8D1VfDdVWMZgCYI5poodYIEAFwzDGmurLf68AAAAAElFTkSuQmCC"],"夜":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAf0lEQVR42u2WwQoAIQhEnWX//5fdy56CbIQ0CQe6FfZ0tKCqEqlHglUqgP6rU7RX75BjthaWcIwA1xV55ntXP6TWwCu13HOUQElXgTlXqpPHG1KkKQSzm63IwJCnEGxxS6k+EJKohovuepO9U5SqRQmC1dyHtS+cAP197wD1A3wk9B5W4obatQAAAABJRU5ErkJggg=="],"奪":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhElEQVR42u2WzQ6AIAyDV+P7v3K9eDFxjiG4mtCEA1z2030ASNpMbTZZUgF4rtWisdqdXkde3AkyFcDJGM5e3wMEldR7EGXMZIWX808qQKcHehzwpQf1HES9TRFcSnI03/q3qTVOCeWmqPcH9shFKQf8nQetb7NliJbgIJXx+puuAON1AAUJIGR29Gy5AAAAAElFTkSuQmCC"],"女":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdUlEQVR42u1VMRLAIAyCnv//crp06VBNotYMcOccCQFoZtiJC5tRaoA9TyvSgDea83oAgGUZWMAHEfA3Bkzu3qWNfJDywZLdS4MpDThwLssz+PqplbyimT6okUXNkfscaNRlcqTRot3bZXK00ZBkojTVgMW4AYmDFWB11aRUAAAAAElFTkSuQmCC"],"姉":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfUlEQVR42u1VSQoAMQgzw/z/y85lrlYFl7YY6KUVXJJYMDNl4qFktCTg/2gwxd05olC8jlh23qOsA2tlEN7RzgGEikwVHqUiiZslV6UqgrFyjSMu9cEduyhU960+SOlkVOTiQHOq1+n7blNa/cEtHEi6xzEqQuTMx8mTIB4f4kQaYKHkmaUAAAAASUVORK5CYII="],"嫌":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhklEQVR42u1WQQoAIQh0lv7/5dnLHjokGq2lkNBBMHQaZwgkJTIeCY4jDfgdLbfq9yJojhp0k/Z5Dg7awl0XonAE4P9Kw3YOtC2ZzfNuEZ05jiGw3nKJk1IcDDk5qoMaHGBgRdpkUx6UYovqeZE2EZ06qcOB5VWyXcmWgiW1DnC/77dB/gYvABY0Tlzxw0oAAAAASUVORK5CYII="],"子":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAX0lEQVR42u2WWw4AEBADVdz/ynUBrxWPJe2nhDEpAiTDzsSwOQJ0kwpj1tbhzgDGNdiad8Vgyc5dG9DSlSsDzpyyowY0mgzd7KMGeLIDAQQQ4Nd/Ue3VxHMGUMkC+ABkIyQMXaxvBToAAAAASUVORK5CYII="],"字":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAb0lEQVR42u2VwQ7AIAhD6bL//+XustumIzoBkzbxaEp5oCBpK3XYYpUy4H3Uon91Nnr9xeJNSE/AXiXOKXvcT2HgZYESU4SJx87FLJXBVOUlEwztSUgCDjIwz56EJMDWDGQgg9gfDdslgCDLoIbBBU12FFWwo5KFAAAAAElFTkSuQmCC"],"宵":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcklEQVR42u2WwQ7AIAhD6bL//+V62dEN3USY0sSTCUgfTQRJsdQhxgrVgNdJi8bqvPFaY1ET3Cfg00ve3rtC1va+KRdTGeBjLYTJgbb3/E2SW5kwLANaB818gl4Gkgw2ZbDmr6LXc4SbQNse7AU5G/g3KO3VF1hlOsK2AAAAAElFTkSuQmCC"],"寝":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjElEQVR42u2VwQ7AIAhD6bL//+XuspNRxnACySTxZoTyioCkrIxDFkepBLzPbtG3cTY9trLQAuEK2Mvsrbh9L5RBtwJF2eh+vIsw6Zr6LppSGMqAkwyYxqDtNS3+tipJmeSRIvG4rMQ+wAMT9e9KmWS+ZIIyk+ya1BL7wPpLwsMmRQGcb+Uw2Al+kOAClv4gZ0NQJc0AAAAASUVORK5CYII="],"小":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZElEQVR42u2TwQoAIAhDM/r/X16XDh4kCHQYTOgQiM85NQCjMuYojlYAnKcRCSDAD4DXi73mlytYCTXMKfF/voKwg/ZbtBJrhV5QFJTMnupBdufcOxCg9yXjth1fKDCZLEAPwAavJA5WYPf1qAAAAABJRU5ErkJggg=="],"少":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAeUlEQVR42mP8//8/Ay0BEwONwaCy4D8UjwbRqAXEW0Ao1RCVqmjuAxYK9DIi+QSZP/A+wOsiInyCIk5XH5Dqclw+Gbg4INflgy8VMeBLFYOuLGIhNVWQmuoGZVlEUn4ZVD4gK6eP5gOySlNKy6ahV5qOtuxGLaAxAADw0BRfm7YfowAAAABJRU5ErkJggg=="],"居":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZElEQVR42u2WwQ4AEAxDVfz/L9ddYkwyluiuDu30RYFkiZxagkcCy2nGmTd9pNmAlqONjSGKRJHtyEuZKAqliDvZiaLPKVrRwnRv0UiHt9nUaOcZzO4azmZ7RxFOnOl3LYF7Ah1QlhJg103wmQAAAABJRU5ErkJggg=="],"届":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZ0lEQVR42u2VSw4AIQxCxXj/KzN7E1vrxF+EpS4o8lJBMs1UTpMlA1fFuIu2j2MS0JqoIzFEkSiyJ4pSJop+deDRxOMpatESOhdFSynan6CmYJQi7aJ4B603xTW7yPuZ8HbJMthv8AEZmBZcxjxiNgAAAABJRU5ErkJggg=="],"年":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAYUlEQVR42u1WQQoAIAzaov9/2S7dotiK1QKFboGasqUAJBJFgvGUAP3wiWJRDXesOWgaB5gowkppigy2FKZyoMb2gC3iLBoy8LbFNZuuOLC2gi0iAQl+/hfJya5mBiQ4RwPLgBFXMcQRTQAAAABJRU5ErkJggg=="],"店":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAaklEQVR42u2VwQ4AEQxEO7L//8uzFychi6jamElcOEy1bwBJ81QyZx1pwLzUojV6PnptE+cIvwFrlSgHIRTZbynqFe54KmSwhCJ27uPY/wCDyY5LclkBhem2GbRoGZ1FXA4wU5koksE+gxfMGxNYA5XyJAAAAABJRU5ErkJggg=="],"座":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdElEQVR42u1WsQ3AMAjDVf5/2V06loLSJDAYKUPkAQwYAEnbaZdttpYO+DylaI2NINc2gaOcAd8ikQ5KGUQRf+JS8hIlw1Guh6MNAzh/Bri6aF0NornPFjUYiT2AP/tCXZSqQTRzZq8OHGOQmik63+WgzsENHQcaU1U2/dYAAAAASUVORK5CYII="],"強":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjElEQVR42u1WQQrAIAxrh///cnbZYcjU6KhGMOBFhCZtWusALBKXBUMyAJ6joSBlzN7wLWqQKoyR3YN8t05BzTXDCiVchD8um6IADUal3BujSMJFJeZgajFFgZMu8s4O15lF+0xTa/hb10UsvIf5lmvL57axpAZsjqnOn/oftHw/tC+FK/Czvp8A+gFufn0lW2p/hnEAAAAASUVORK5CYII="],"彼":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhUlEQVR42u1Wyw7AIAhrF///l9llJxNnfaBskcSLMaGlBaSZwTMuOMeWBPacWkjv/lmiqZGymgIAX2qu3HM5AxU5e+6XMFCRKX2xR4NWhGhhHKoPGFYDm+GWrbOIFZcMMQrVB7mbJC3ORhvSQN0D33FRCSnD7QPr8XtpIrgz4Pm+nwTxE9xqWCRYRcMEVQAAAABJRU5ErkJggg=="],"待":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAf0lEQVR42u1VQQ7AMAiCZf//Mrvs6pzNGmk6Ey96QARbSsLMODA5WgF052h/gxV9EmewWwBgUEdSZxuDaHIkjGijwdCEli7CS/dkfdrdQcaA7RpM+Xla7kBFFz2+SRZ3QGsXVQA04jQLDSKXcTkGqExuzUAVRi0MuJQGP8AGABdPZRpeOUB0UgAAAABJRU5ErkJggg=="],"後":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAiklEQVR42u1WQQ7AIAgry/7/5e6yk4nYkSksk8SLYBBKq0YSM+3AZEtNwHtF/T9o0St2dnoLAOb03vPnVRC9uXtuaQWjm1mzDwWLlClSTcKiBA84mCp04i2NB6Fe9+JTeKC+oRIfSvEgpFUlKqA356XUVNUcEzGpq6bfw4APMcFSNbX9fd8J6ie4AMpGJF9Zqk73AAAAAElFTkSuQmCC"],"心":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAcElEQVR42u1WQQ7AIAijxv9/ubsui85phMEGZ0xtaKEgKZpVRLkSYFj1Qc9VBQjHAB1GCMNAXM+gDNTDXxjtlqmpiriiklN/831uUxUnT83ChMGqevzMYPfP4/ng3V30bSejk4umbrTLXJTpOgGMAQ5JMxBds3If8gAAAABJRU5ErkJggg=="],"応":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdklEQVR42u1WQQ6AMAijZv//cr14MksYKikukHDaoZQWGEhaZhyWHCUBeGW36JsYTq/twTvkDDirpOdA4iJzXLKkVSkG94qx3aqYuquki0LuKsGAVURO10B/D+jsGgYnXa/BPy7aCNxgTwvIGOCNz/tv2gD5ACfNiBZel69TMgAAAABJRU5ErkJggg=="],"怪":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdElEQVR42u1WQQrAMAgzY///cnbZ1U0HzggKvbRCEjRakLTKOKw4WgB4nxkKzkTumyrIK0BQIWQVeEw5pgaWYf6rAo9J9F63BnAcjEyeRBch6Ie+GqASYMQ+eOwy6X2gMYsWYIYP+PG9b5oi+R/aLlqA4rgAGTYWZ2Qvl4EAAAAASUVORK5CYII="],"悪":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfElEQVR42u2VUQ7AIAhD7eL9r9xdYAjKVEjoH/6QWh6AZNupp21WNVDVP95WU0cYBxAcQajjZSBlQcVZvCnCYl0kT9I3WNf0EByCA6QjWftzGjPCNQdIyUF37CApC4ThwMrF8AIeccDJKdJu9vkMYPzzfNv0F8LrJlcDv15aWh9jj2afhAAAAABJRU5ErkJggg=="],"情":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAc0lEQVR42u2WwQoAIQhEe0v//8uzlz0tRM2Cm4FClzR0fCIhqUXa1YJtSwI9Z2ZLceEKuhGrxXvSKmBQOcUgTMG7x3kZjCph0vsZG9JMEam3af/wRo7SXxRgVo7jP4rBOVOEo6wYFAOLxZ5dRH3fK0H+BDf3NhxbwnGnqgAAAABJRU5ErkJggg=="],"想":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjElEQVR42u1WQQ7AIAizi///cnfZycjAEAGXkXiQhEApVEGy7bSrbbbUBHxObQTdETuiwzEIKFQ89YcioLHXmj+PA3h6LSFKmSJ6Kk5FMFYq3Vs5DvimJZOKlxQ2BAEWY6yc5KuplZPz9kCbf5ThQJseWNS21CZb3w2U2WSr9qD8zw6eBN/+vv8JYhLcyKghaFfWlkYAAAAASUVORK5CYII="],"意":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAgklEQVR42u2WwQ6AMAhDqfH/fxkvnhaVoo71AMnO8KBtBne3mbXZ5JJq4OfrFf1b+82uo1tcFWQIMEyKgARyN4hIqMmXEGTVQ6mplABJleiriL2NyRPgC5mUk1my9U7OZpDLOJlV00jymAAlBKl8JzKr/gZ46QPKD9JZ1H/TblDU4AAEQxxow21ATQAAAABJRU5ErkJggg=="],"択":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdUlEQVR42u2WwQ7AIAhD7bL//+V62XFMMWFUA4knQ+AVGgXJFhlXC46UAnzOHgT3Qo5FB3kCfnVq3f9CQKfWeluESa1ZPkgjoNHpyBf5BDQ61tsi11Zs5eRzXzSXH6ScjONmMDWLFCdjUfvXvHAC1Pe9CugX6N94HF0qDfuVAAAAAElFTkSuQmCC"],"捧":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAg0lEQVR42u1Wyw7AIAySZf//y+yyo51opmUPEi+2SaEEI0iWmdjKZKQM4HlakPreuaJbsXf0UrzHcgUtZqgxq9TzPFCZ+XqgAoHCSy8sFKi7r3qRqoCdu6ddktGT2Kg/NckRs+cn2e81HU1yqw4bBRCTnucBRca+/6JRxrBQ8A/4wIADHokjYfGHlHgAAAAASUVORK5CYII="],"援":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAiElEQVR42u1WQQrAIAxrhv//cnbZSbZpFG0OFjyIlDaNiYJkrIwrFkdKAT5Ljde85QiK2OFfIIWDMpCDCtHXfg8CsK00dHKTxwE6O+IIEqtbBGX2Vgg4eI50BJyZ/VYOOKngsFVyiLP3VXLL9/PdVPUgKHqwfJP9OGgpkiIne90U5/t+CvgXuAGDTyhZg7vpUwAAAABJRU5ErkJggg=="],"揺":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhklEQVR42u1WQQ7AIAiDxf9/ubtshy0GkQxwhibeRKgtKAMgTxzkjJQEuNYsunHuDNoHZ9xVc4oGzVDpGywxCWGAybvlAaNYDbgzKkRXbOkiSneRWi+LVqnj2jpVaZlOZqWLIMWFMNBW+j8XWd302L/nt6USDDt59g1er5O170G5qBIEJTgBHSEjTgZJSrYAAAAASUVORK5CYII="],"文":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdklEQVR42u1VQQ7AIAiji///cnfZxSUqUxCz0MSDHiylRUFSPHGJM44i4LOyRUlQo7xSok1TDwhTgEalGChBpsjMg1YaONjnJPt5ICu9Tw9MPTh7DsqHyqdSFaJA22OVki0K2PtTJya9Ot+iAEZ34Z9PRRLEE9zcVRRgLJlpbgAAAABJRU5ErkJggg=="],"断":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAg0lEQVR42u1WQQrAIAxrxv7/5ew0ELG0gq4tMyeVQkyToiApO3HJZhwCE3ezft1GV6Odi1Inbf2nCmYxvHGoB96eez2JUwClx0w/B5aSfm8pQniKZnM/TFdoisTwIH+K6s4BnXOQVwFWEqR40VBGgZUSlPFgyVucKkVeD2L+RYfgBwQPyRIaZq0ezlcAAAAASUVORK5CYII="],"暮":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhUlEQVR42u2WSw7AIAhEmab3v/J005XJtKgBaSOJC9zAc/gIkhZphwVbiQC8j/LXEpwiY3Pctz7KEEBkCuHX08CcGlh5gre3dmlRQgNGj4pwAsyQpRJwMNPHmZRKgN/0gZqeqrq4fB9wJDMHKdII0FnnXR2/Z9EUgbcPvrsP9vd9B0gKcAFk0iBgHqiegwAAAABJRU5ErkJggg=="],"曇":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAe0lEQVR42u2WUQ7AIAhD7eL9r9xdQAcOQUzorybYvAKCZPPU05xVBUT1jzMtfaRzQM3LtPevYJA3RasMzjugkcEwTaEOYEwP0jDAn45NwWCWHiyexzLA9Uu/756eKTrZuuHybTTJ2flZJKWHyuk5dBTiAB75r991FdinF9FhG1+NJnlZAAAAAElFTkSuQmCC"],"替":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfklEQVR42u1WQQ7AIAiji///Mrvs6KQaGZjRxAPhAIUiQFXFE5c4IzSAPm/V/4MSbUF7qW3PBumPZwAjMzCZhzDQgd6ZHkiP0acMQKojbw+smrN2vIqwcy7cGWCwMtldml9FFvL9prM9yLfRZLEHdVX47eTzJnlWRXWbVgBn3AmEI1rmSo9zAAAAAElFTkSuQmCC"],"最":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfklEQVR42u2WUQ7AIAhDZfH+V+7+l0UgqO0y+cUEax+gAWgr42qL4xRwow9yUfdNTgEiN4ue/4QHuhRlPeApwCQP8PYCWxSYw3O2L3Q6ecpsoiioeoDtFGXfOkWblAfPPCKzS9IDvZ3scQ6HFv5Orv4ejL4PSpTQ++AU+EGBGzgpHWbz/oGCAAAAAElFTkSuQmCC"],"朝":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAgUlEQVR42u2WwQrAIAxDzdj//3J22amItjBrOix48WDzSCwFybayrra4tjbge7QJ7g/esJTYRsCgQvYU2/tUgqGSUilikIQyBF6lGOXeEkl4UG8WRdOikyJMFMF5TxkP6syiWe7p9GIfQXT2hLz59+KVvhfR83PT9yKc9f000G/wAASBIFk1gZdlAAAAAElFTkSuQmCC"],"検":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAgklEQVR42u1Wyw6AMAijxv//ZbzozSpMB2hossOyLhTGY1BVmYlFJiPFgO7rDibeP0P0KtaBO0fcQfbxHuhDpZfnIR7AqZx5fMovkUWumKe8gZDYMoVWXn4ls6yBp05CK9mquF43hZGLz2WReHpOT7QQD+pOtFHlNSYa+vveBuob2AA9tChfFIrsFAAAAABJRU5ErkJggg=="],"楽":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjElEQVR42u1WQQ7AIAyCxf9/ubvsMi9SMy3L1sSTxpZSUEYEVsaBxWGVIK7lhaCJlQMALTloiUr7/lNBuhUBxUqROVcyRT2S0ezTTgdZDsKGgxjMNyx1wMSDM+VJJRyoSCRdlHjRezlQe55CYuVFMfNubEGguqfqRbf9LQj40F201QFmFPzN7/ufYE2c2WQhYI9bVIsAAAAASUVORK5CYII="],"様":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAmElEQVR42u2WzQ6AIAyDqeH9X7lePBAPW0ccwyiJB/Bn+9YVAcmWOY6WPEoC8LrUdfN+OkEPPIsh03Feq0F/4BsmUToB6DvtXntVq3UaQKwpIrXfsosorqOMgE6N36eB2v+03l9CQCdjBPcgljs51Oce0RZOhkNU+z+Y2YsgzvchUE8RKPNBm8nMIKrXAKIfPnx8/wOsDXACMnUnXxO2Lh8AAAAASUVORK5CYII="],"模":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAlklEQVR42u1Vyw7AIAiji///y91lJxO0uggkG4kHHxHbUgFJOxmXHY6UBHyGF/3+8PxxBE04Q3G9n6MMAjgvhTOP10DlGKI28QhmHJvCtbdfoopsh/sUBBQ5xwqyVA0wca4pyEKdDNHBEH2R5+TVuh9qUrIfWDkNdv+iOh1t9+WSL1IRUKwmG/0EKQjw8s5YDf4EH0hwAyZOJmGMuCFqAAAAAElFTkSuQmCC"],"機":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjUlEQVR42u1W0QrAIAj0Rv//y+5lD1tsncJMiYQeUkEv9QyqKpFySLCkBNDrrPdEPTJ2X7jIv0obdEyvB/FDGgIYM/rSY2SfgsDS/2+ZMjumIMCNrq38A+JfpwZwIpKUGjRHl4hx4vMnWTyTms5FEQEem600F6E8mzL+Z3OgZblIjYjm74P98doBigY4AUgFLkulflzmAAAAAElFTkSuQmCC"],"残":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjklEQVR42u2WwQqAMAxDF/H/fzlePMhYNRuu7aEFD2NC+4wJBcm2s462uVI34P1YZx+Cs5vgrSDe83l2JRhOIGphkroSzE4qaRNK0GsB4z6vBvjDHyFOhjgplb+rfCARUMwiiET+aQol1yc0ypumbYU0hED99tLGliqLvt4b+inEyVNbQ/hehFrfq0H+BhdgbydglaVxVwAAAABJRU5ErkJggg=="],"求":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhUlEQVR42u2VwQ7AIAhD7eL//3J32cEdNsFNKYkkHjAqPLEIkmWmHWWySQXgNZ78GIL6YS8aktbPQ1DeMg8hoOM1mYmWEsCYOeSVTEc9uutDdADjnVNOB1aFul6TRC/iYI3iCHoZ6/0H9PR3g25u80sI8NNZMTXIH6AOKDgPAXaRdwCNACdF3RphaGIfDgAAAABJRU5ErkJggg=="],"決":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAi0lEQVR42u1W0QrAIAj0Rv//y+5lDzFszqi8ICFYFJzn6S2oqsyMSyYHJYA+i49BKDMaBqX6RsXE2lta1PfyGbQCTuafTJYweGeA7boIka6gnoNWn/89NyuQMsniaBHSKuV/MNRVl2qgwdpzuOn+AKWj9hLRgsKLvIkFjRd1eY3HZDoDnOf7AeAHuAGnJSFZ70uILQAAAABJRU5ErkJggg=="],"流":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAh0lEQVR42u1WQQ7AIAijy/7/ZXbZwS0YpkHpEkhM9KDQUkCoqqy0QxYbpQO9Fx+CochoEJzNHg0S62zlQoz7eQh6hk7koMnBOyI4nA8h2oIgSj0mklQVYfAt0FSypx79wn3qPAjtqltzoJPqqaEf301Dc/JLih51lNJNPe5BNQ9Q3/dywO/gAmk+IVbe7QIJAAAAAElFTkSuQmCC"],"物":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfElEQVR42u2WwQoAIQhEnaX//2X3ssdEayuVFDoUAzbqi8DMtDMe2hyuCfhb1vMLS7Q8wVBtwzhowpT09lB01NO5OIBwcx7U4ZgDqcZkdOI/RVA0SMcBGXuRh+T4b5FGqPYWoTg4xsEUDyEdIH0PNPIRxgFW9KT+ppXgf7wVaBtfCb1a4gAAAABJRU5ErkJggg=="],"猫":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfklEQVR42u1Wyw6AIAxbjf//y/XiwRhhFWUGXBMOFJI96DZA0npisc74xAD39ZSfOEWvYj3kD4U7dPYlHmER4OQBrjypnFczkCpqUpH3FibyFq4iD2pfR3gEqudo4UMj4HR1oKqIw9TBXRVlN/3jPDBxJku/iSHqIFWUBoIMbGmKIFnApakYAAAAAElFTkSuQmCC"],"略":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhElEQVR42u2WwQrAMAhDdez/fzm77FTqqpPaFBrooVCQZ4xUAchMXTJZ1AXwntOinO6mpz2pwwvzfQkBmsrRu0Wk5R6Is9deEqEj0CDh+hzASfTpRSnBaO5/TRVlDqyp6hJT58C1fakIhHab6iDJmimwJMn7/iqiedg3ByHPzt/0FMjrATCpHmUIzMf+AAAAAElFTkSuQmCC"],"的":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfklEQVR42u2VSwrAMAhEZ0ruf2W76apgO5Z8DFXIJiA66lOaGUbagcG2NIBdT/3/YYm6WHNqDAB88fX6wOUKVCVU/KYq8DI2MfM8U4RgzfcDLdcuagFC772QiF+igEFF+3DwiYu6aKEesMf2TMlBZEfluslqxo/Ki+QKUAGAE68CFV+a88CAAAAAAElFTkSuQmCC"],"盗":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAgklEQVR42u2WwQrAMAhDzdj//3J22cGDQztoDbRCoXrRV40UJG2mXTbZpBLwPboEvypsJ7jdHY7E+1EvIkM7gSUVZ4RhvIUAlbfNKpfoAYsEkNGBDU4J5QiG5rtKIqHk6hQxirds02xrfhFAVgej/sbflk0TgPN+v+uUjNPkk0A7wQPTgR5fhqOf3gAAAABJRU5ErkJggg=="],"盛":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAe0lEQVR42u1WQQqAMAxbxP9/OV487KCuyroEbGGHMliWJoGCZMusrSWXJQDPc9evZbBPeAMdk77XM2BAiysmeg349KPAfbPVAEFNfFyEwQ99XfQ1yXoX8eXsQ72FBgj2uhyMZh9lqMvBVNfU2vJDADBv+4UsByVyAZgBHMZVIF85dpvrAAAAAElFTkSuQmCC"],"目":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAATklEQVR42u2WQQoAIAgENfr/l7cPhOlBSJi9Gqg4A7kk68yy5tDgmR3Ustf37zZQZrLseyjCg+EbVD2AIjzAAyjCgxs9c/9FVQ+giAbNORBqC1m16b9BAAAAAElFTkSuQmCC"],"眺":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAg0lEQVR42u1VQQ6AIAxbDf//cr14QCNzU2EsoQlX1tKWgaT0xCadkWIAj5NHgcp4uIJyYVYDKVJUKua4ees3ik73DfWgBTQUqcynSJFXCcJ78JSieXsgznznSxGdKYprMixv6mj+Wvp2D5B+o1kZe1PF8L/I6onqYaiCTw1eTV4D/sMOzawcYRz/W/4AAAAASUVORK5CYII="],"着":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhElEQVR42u1WQQ7AIAiji///cnfZwRMyN7FkI/GAmECtBUHSVtphi21rAl5rNp6DoDkxdJV6vh4COnfu+ZBBgAECSOmgDd55ZB/yOqjDQbRvj85hGwK8UbGkDhDkRKcX8SYH+3XA4CSb0kUKAjxUru48sDIcRP9F9XpRlIMPf9//BDkJTiRDHWCmin30AAAAAElFTkSuQmCC"],"穏":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAlklEQVR42u2WwQ7AIAhD22X//8vdZUcZsAThIIkHI0YKPCIlodIuFNuIB/SuX37lCm4nIgCgc44vvy0KrPzSiNSKeKl4iwIGcytnj7YaRM2qicZ2kVULZrhp7aIowRjbRZaSlLKtCrIEI6JsBMnRGqCd5Ois8fz7Sc5O1c9JMIpkBacqx3DA5C9jeb9FAZNkn+/7eaDYHkQWJWvNZWE6AAAAAElFTkSuQmCC"],"窓":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAiElEQVR42u1Wyw7AIAxql/3/L7PLTsYHm1Y5lMSLMWmhlOgALBKXBUOqAN6TEq3F3dB6NIsa/DgD9Doh3lXvtzJwslOTn0HZUcnEv7jp6Ax+aS6xyayLKJdJZNHILZDZgxA3HU1TkFpDZpNZrVvZVFViC4PZ3O8y2sLASc3192Aq9/NvmgXi8ACEcxxt35saWgAAAABJRU5ErkJggg=="],"箱":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjElEQVR42u1WQQ6AIAxbjf//cr14MsKKyJiGJpxYsnbrGCBpI7HZYExJwPN4kOL+WaJXsTs1vgNa4kIV8MKQDmMvLq4HJQYec6sxD1UAx0V44p4Uc2Cisur9lDlQJ1raVKEKVN+rPZjnIjYyzrsPrPBq5nURHcZI66Iul6ToQStzfGYfQFSy/qYrwWAc0YIjYdAB3wcAAAAASUVORK5CYII="],"耳":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZklEQVR42u2UUQrAIAxDG/H+V46/Mtg6N7uukH6JBWOapyBpkdUsuCTgVp/Wu9JGmgMcejzZv9sXResZmDPrug7wxpkoEkUFKOobzuCV8xIUIT0DPrnZryhCpIB+09CXDGUggW8EBuSADl8fiFL4AAAAAElFTkSuQmCC"],"舞":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhUlEQVR42u1WQQ7AIAiji///MrvsKJNhgC6RxIMnWksrUFXJrEuSi6KBPoeTwVggFxEBtQZjgthi4i20MYDx9l/vtRpA87ICZRpgMf/8GkTn/T8+8KRtnwaeNLUYupi0pCmCjPo0iDqX40fDS5huIS9NU68zQetkdSLl3Yt2EeOs76dBbt33iyxUcVglwwAAAABJRU5ErkJggg=="],"苦":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdElEQVR42u1VQQrAIAxrZP//cnfxIGPqKmo7TMCThdY0iVBVWYkki+HaQPMZvT+Aoim4HpzWuJbOLkrA7QWoTIbO5AizA2lx+TIxGBXbfGD1RRwfDOmeKprq5K/pGi+LrGpp1lNFh/oAxnT9z59MFbGBU4MbQkoVWZNx07oAAAAASUVORK5CYII="],"葉":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAkUlEQVR42u1WQQ7AIAiji///cnfZQU0UJSokk8SLHqAtFEFSdsYjm8M1Ab9jff8BRUsiVZy2uBZFizzghgCNyqBUjjAaaJXV9xhBsh0BMrNb5Xr+XcTJrvLVIBm47U5uCASY7Ko4XiQKt0PeE3IfzO6HOPtAqxjhNND6mpaJPoKAFm47c1K8H91o9+t4EwRN8AJgxCVXHmbQ4wAAAABJRU5ErkJggg=="],"要":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfklEQVR42u1WMRLAIAgzvf7/y+kHShEsmoFsOIghBAHJUYlrFKMTuLhfzrKqQ4YBDEYwYj0NLC3oMNPrIiTjdnLQfR/jmisOlvABMn1/lMFszRnRZCsDOC9OaSIxTZe6ScIHjDhXcqvApA/ObRXRGmPS4djGAD/d1X9yJyjCA6sHHWEvqwgHAAAAAElFTkSuQmCC"],"見":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZUlEQVR42u2VQQ5AERBDVdz/yrW2+AwJv6LdjqRqnhmQTDuV02bZYKjSqUW7D7kEjNwset4UHaFIN8EsRZ5FpsgUKfUA12+0ryQIbrymLvGTIU8RJ+kYUYbjCVbfGG+MChv8b1AB0RoRYoC8esgAAAAASUVORK5CYII="],"規":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAhElEQVR42u2WSw7AIAhEmab3v/J01Z0ElYrTRJZ+AiMPECRtpV222I6D0O7G2pt1OHc8KiCjwILIMbJfqoCDEetRhCRFJk+RzSgrUcAv3nprDtDJP39HkadEj6KId8pT1Ns9I0W6Ew2ZHJX2omhyTZ3b0ou8yuzNBeQqOTXpzu/6OMjbAyVKHGdrrfXQAAAAAElFTkSuQmCC"],"言":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAT0lEQVR42u2WUQoAIAhDW3T/K9sNrEDJ6O1XQcZzosysZaq3ZDFgqeHUdumrrAM9xyAqcbrmQOSAHMAABoUc2CEDt5+v4tO/SNwitogBsZpY5wtnAReJ+QAAAABJRU5ErkJggg=="],"診":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAiElEQVR42u1WQQ7AIAwqi///MrvssHiwaZ2WZSPxpKZgCxEkbSUOWwzpArxWrYLWMboDr+hBSzBmd56j+1sUeJPgMR3ub1GA4JuHeiLhAwSVQdYHKadLZVFq2iSzKOQTqR7Qyaq6KaLDGMEe1WXRLOp9kGVs5T6Awyg1/1JZNPXD+/b3/S/wDE5zih1v5GYkOgAAAABJRU5ErkJggg=="],"誰":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAf0lEQVR42u1WQQrAIAxrhv//cnbZQQaultEawYKXoiRp0yJIWmZclhySAHzOVD5dQXsx6ANb9KAFGHNwj1/vSxR4kzZibE4eZQpma2+yPfCYwqn9PnOg66LoLtJ1ETIAJHug56Lontdy0QFYD4Du8/t3Dmz5NkWE2XHRAagDuAFbTiBcx2JOkgAAAABJRU5ErkJggg=="],"謎":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAkElEQVR42u1Wyw7AIAiji///y91lh8WosIeAiSSeNIHSFgFJmRmHTI4lEvA6MQhKVck9sAQHxVAxq3s+ee+CQHMaFCQyQuaCAAadt3pu4iSFD3o97yEVdxX1fGB1dn4OJL0P/pqeCJtFX1XD8P+ARtVYufJV0foJyss9qDVt4xBA8YGmsqGapiPAXt93gvwJTgheJWKUxIwMAAAAAElFTkSuQmCC"],"貢":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAZklEQVR42u2WbQ4AEAxDVdz/ynUCbImPYv1LUvU2A5JppXJarDAYqnTWrPQhmwCNRJBlYL1zephsTYDoA5kE3nrv7r+CgW4VYUZnB4NPGeCZmTw6IeXeIjqryPTruGomn2EQBh8YVOdiE2hbnwGkAAAAAElFTkSuQmCC"],"走":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAdElEQVR42u2UwQrAIAxDfWP//8vdZRdho+qoRtaAN0uaNg1mViJxlGBIEdj9ckRJUON8cYvnpicgowCnc9JFYTtozRnvH8sU0Ni5vouGcl8qi0ZdxDYKkL9kvvheagd0ZtQ6Bd6s6UzTqm6KAra+gyT4AcEFTfMTXV74twIAAAAASUVORK5CYII="],"起":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfElEQVR42u2WwQ7AIAhD6bL//+XusosHIywT6iaJNw2+2BZB0mbWYZOrtAHvpU1wPjjTo0I5AZ03xmAfygjgudE2mpSKKOcDr4pC6kp95FfSUzJNuTwBgkSNykoIuLyK4Jy9rtmcQtDLllFq4rM+sHQfRH8NkPLBbvCDBhfZHhph9JXklQAAAABJRU5ErkJggg=="],"追":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAgUlEQVR42u1Wyw7AIAiji///y+yyA4dtgBmxZpCY+DhgbYtAVaUyDikOygR6DT4EqZvRIBhmDoPErsXZ50GQUZHcIOdBkH371/N/loo0B1FVPLl8vYqiqgEtB7MODnFBhQBBhGgnf84BtlGROn8zr5O92jPbK2FZNc06uNv3TlAcJ92IFmWA9orBAAAAAElFTkSuQmCC"],"速":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAjUlEQVR42u2WwQrAMAhDzdj//7K77NCDWDesplBhsB6GeU0cQlVlZV2yuKgb6PvwEIQU0XlwD+8YSKyz54VVKCcQT4mjHDQeSESRcefqfU/hgUzS5aathECTPEAbAYKKsM0cyHYeZM8BzyR/nQ+TpJUAGQ1KCUKpCBDWp2j27/m7K9WlKJrvs76fBk0NHqQcIGYHAwHHAAAAAElFTkSuQmCC"],"遊":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAlklEQVR42u2WwQrAIAxDm+H//3J22cGDrlGwVbbCQEahfUubCZK2Mi5bHFsU4POo7/MIpI6206BUZ1QkPS3qPHPyEU7Q7KDReY8kXwNzOqOoFdIJRjV5JQ0hoKiB4lk5GkDcWBM3mNtssjpVuRqcX6CMzvVRBN6USA4QSuD9uTDjWaFuCsf/pzY9xU1t5lt/+/r+F1gbN/h4H2VqTvYaAAAAAElFTkSuQmCC"],"選":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAj0lEQVR42u1W0QrAIAjsRv//y+5pMEIxZWqxfIoukuPuLBBRi6yrBddpoFZ/rR+1MZwZXWDCwxmAsanExIWnaqCVi1kJA3ypyZJBI8b7Ip6SAy2pUmLFO9NdNOsaCHiti7ohwdo+q+USDLDNi+adqlSeA6uLYJm+pb8KcrooX4PZ2dM8TEqm6V5JPg1+0OAGiqInWoeRs5gAAAAASUVORK5CYII="],"閉":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAeklEQVR42u2WUQ7AIAhD6eL9r9z9m5l1broS5ZNg4KVFBckYGUcMjt3gNspFrlYdjbNS3VQCNiap82qdjwYhauDjIoiTSnWWe4B0GoTidysNVJ9TIf6VAG8mtyDovaP8CNizwSneZF8CfElk4aI8/6KnbvG4i3aDBRqcJe4aZXC8FLwAAAAASUVORK5CYII="],"開":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAc0lEQVR42u2WwQrAMAhDzdj//3J2LyuNh5YUkqNY1D4VQbJ26qnNSoCl3h/bSB2Tt5Lf0Qo4yWS0q34+DEpk4NNFEDOV/CznANcxqOsYdOcBdgxqsXvYYWXFgMr2DINcFf0usa4AYnf53EXdv84cJMChAB+8ERpmU7ThJgAAAABJRU5ErkJggg=="],"閲":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfElEQVR42u1WQQrAMAzSsf9/2d3LStygq2XNMSREUUspCSPrwODaB8o6b3qt6uzsWnOfMlAHSdt353I0gKlBjotoIrXmInPAZTVwczCfget7FW/VfAYVwlwX4WWS8xiwyIGlRVQOYCZ8nRzkushFnvcv4sPdDA32gR8cuAD2EB9jIXNTIwAAAABJRU5ErkJggg=="],"隠":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAiUlEQVR42u1WQQrAIAxrxv7/5eyywxhqukFtBQsehEKTJhFB0iLrsOBaagDvM5fB+ULwLDgQy/4pDNhBoPzb60eaBgopxd3SNDDPLgfaMN1F3vLmIt9FyjW1XtMIDeoy4B+GpZKMZVyk3nmVD5R1kUp6k3EqA7V7ePJQMgf8olU4A+zv+x5Qf8AF3+UhZJJuvMAAAAAASUVORK5CYII="],"静":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAg0lEQVR42u1WQQrAMAhLRv//ZXfZpYVhFbQKFXqoHkyIpqWIIDIeBMfRBvIdbz2HwVgQ/SEFAHrqqQy4icyUL6WBlWl9DVBGA20bV2Qa0+kezoAGu3b5euoUaXO/60W5GgyHx9TbA+u01PUiGL2nzx6gHYP+GlhfNB5lwPt9vw3qN3gBqzEsUgFqEKMAAAAASUVORK5CYII="],"食":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfElEQVR42u2VwQrAIAxDk7H//+XsspMgrd10gRnw4Kl5DVFKwkwdmCyrAbrPXtG7OpO7BwB27r4EkfMUyScEPaelTJYQtA6zO45IuYyAyR5Eom2T+YTM6i3KkvlmMNoLH4KIRPY9qGbi2wPaZqBKUy3+g1HHXv/BHvCDARf8ax5opBgDiAAAAABJRU5ErkJggg=="],"駅":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAfklEQVR42u1WQQ6AMAijxv9/uZ5nnIgThIQeNzLadQ0DSfHEJs7oBir2i7WZ63hTF6qAJwZUmGNy5rCfwgONcb5XhC+Yp8oBy+TA6sGjulAFUO5WyuWgXpLp4cUvHlhxm4cQBdokY3oPoORgyYsU88A64YZ6dwXo73s3yN/gAPq8IGOZY30vAAAAAElFTkSuQmCC"],"魅":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAl0lEQVR42u2WzQqAQAiEZ2Lf/5Xt0qEiG5fY1WCFLiHp+PkTzQwjbcNgSwlgx6Ms5DdcQbtlBAD8FYPm1PZsdN4r/3kKzMmUgk2IWUoXQdS8bhcpBtEuunxvigIKBhSZs9wk907uq5ISB8e+zEQKA8Wka2eVUBC9dI9KSjNQ/nUYwMk8tKNSbnJ0J9VhwM7ar9/3FWBygB1DJCZh8gJjjQAAAABJRU5ErkJggg=="],"魔":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAe0lEQVR42u2WQQrAIAwEs6X///L20lOpiYo2W0jAk0KcjFFB0nbGYZtDMgHvUSVaE2dQa5uYRzoBHzvh286c9boOWmQuSSoBOp3oO8Cgk3KwjqC3L3T7YNaJnoP/9EF077eIXBIJBxEZ0t/k6NbE4OmyTx2gvu+VQD/BBQjTK1v3AKAhAAAAAElFTkSuQmCC"],"黒":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAbklEQVR42u1WSQ4AIQySif//Mt5NXDjUoUk5oglSahUkWyS+FowSOKJv1m7Th50DLk6m8r4ZME0XqRn4OICYAdJnkG8WVQZxDm5nzGkffnOACIGnjz6n+nJRb4m3uAdz/0v8EwdM3UWo73sJ+AsMObAiV8007oAAAAAASUVORK5CYII="],"！":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAP0lEQVR42mP8//8/Ay0BEwONwagFoxaggP9QPBpEoxaMWjBqwagF6ICFBLWMo3EwasEwrZNH88GoBaMW0MECAFDsB0uadesBAAAAAElFTkSuQmCC"],"？":[0.75,"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAmCAYAAADeB1slAAAAV0lEQVR42u2VwQ0AIAgDrXH/lesEgomSQChfH+dJG0FyRM4cwSNAA8Ayzk75RRkDOGZIb+CZXZmoByE7qJsilmvy083Vg687QO8nSgGg8T8rRUqRAC0AG6ILC1uOYpBIAAAAAElFTkSuQmCC"]};
window.expPixelText=(el,text,mode='')=>{if(!el)return;el.setAttribute('aria-label',text);el.classList.add('px-render');el.replaceChildren();
const chunks=mode==='censor'?['検閲♡おしおき','バレンタイン']:text.match(/[\x21-\x7e]+[ \t]*|[ \t]+|[^\x00-\x7f]/gu)||[];
for(const chunk of chunks){const group=document.createElement('span');group.className='px-word';group.setAttribute('aria-hidden','true');for(const c of chunk){const v=atlas[c];if(!v){const fallback=document.createElement("span");fallback.className="px-fallback";fallback.textContent=c;group.append(fallback);continue;}const g=document.createElement('span');g.className='px-glyph';g.style.width=v[0]+'em';g.textContent=c;if(c.trim()){const ink=document.createElement('span');ink.className='px-ink';ink.style.maskImage=`url(${v[1]})`;g.append(ink);}group.append(g);}el.append(group);}}
for(const el of document.querySelectorAll('#about .exp-profile h3,#about .exp-profile p,.exp-look,.fg-number'))expPixelText(el,el.textContent);
const scrollLabel=document.querySelector('.exp-scroll'); if(scrollLabel) expPixelText(scrollLabel,scrollLabel.textContent.trim());
const counter=document.querySelector('.pixel-history-counter'); if(counter){for(const n of [...counter.childNodes]){if(n.nodeType===3&&n.textContent.includes('/')){const sep=document.createElement('span');sep.className='ph-separator';n.replaceWith(sep);expPixelText(sep,' / ');}}}

})();

;
(() => {
  'use strict';

  const source = Array.isArray(window.NULLLATTE_GAMES) ? window.NULLLATTE_GAMES : [];
  const games = [...source].sort((a, b) =>
    a.releaseDate.localeCompare(b.releaseDate) || a.displayOrder - b.displayOrder
  );
  const COLORS = ['#3a323c', '#a37370', '#cca795', '#6b5258'];
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-pixel-history]').forEach(root => {
    const itemCount = games.length;
    if (!itemCount) return;

    const panel = root.querySelector('.pixel-history-drag-panel');
    const track = root.querySelector('.pixel-history-dot-track');
    const currentNumber = root.querySelector('[data-ph-current]');
    const totalNumber = root.querySelector('[data-ph-total]');
    const imageLink = root.querySelector('[data-ph-image-link]');
    const image = root.querySelector('[data-ph-image]');
    const date = root.querySelector('[data-ph-date]');
    const title = root.querySelector('[data-ph-title]');
    const description = root.querySelector('[data-ph-description]');
    const links = root.querySelector('[data-ph-links]');
    const jam = root.querySelector('[data-ph-jam]');
    const info = root.querySelector('.pixel-history-info');
    const mobileLayout = window.matchMedia('(max-width: 700px)');
    let infoSizer = null;
    let value = 0;
    let animationFrame = 0;
    let drag = null;
    let spacing = 28;
    let previewIndex = -1;

    const dots = games.map((game, index) => {
      const slot = document.createElement('span');
      const dot = document.createElement('button');
      slot.className = 'pixel-history-dot-slot';
      slot.style.setProperty('--index', index);
      dot.className = 'pixel-history-dot';
      dot.type = 'button';
      dot.tabIndex = -1;
      dot.dataset.number = String(index + 1);
      dot.dataset.gameId = game.id;
      dot.setAttribute('aria-label', `${String(index + 1).padStart(2, '0')} ${game.title}`);
      dot.style.setProperty('--dot-color', COLORS[index % COLORS.length]);
      slot.append(dot);
      track.append(slot);
      return dot;
    });

    if(window.expPixelText)expPixelText(totalNumber,String(itemCount).padStart(2,'0'));else totalNumber.textContent=String(itemCount).padStart(2,'0');
    panel.setAttribute('aria-valuemax', String(itemCount));

    const clamp = (number, min, max) => Math.max(min, Math.min(max, number));
    const language = () => {
      if (window.NulllatteI18n) return window.NulllatteI18n.language;
      try { return localStorage.getItem('nulllatte-language') === 'en' ? 'en' : 'ja'; }
      catch (_) { return 'ja'; }
    };

    function focusFor(index, position) {
      const spread = Number.parseFloat(getComputedStyle(root).getPropertyValue('--ph-focus-spread')) || .72;
      const distance = Math.abs(index - position);
      return Math.exp(-(distance * distance) / (2 * spread * spread));
    }


    function renderInfo(game, fields, descText, includeDetails = true) {
      if (includeDetails) {
        expPixelText(fields.title, game.title, game.id === 'censor-valentine' ? 'censor' : '');
        expPixelText(fields.date, game.releaseDate);
        if (fields.jam) {
          const name = game.jam?.name;
          fields.jam.hidden = !name;
          if (name) expPixelText(fields.jam, `GAME JAM / ${name}`);
        }
        fields.links.replaceChildren();
        for (const link of game.links) {
          const a = document.createElement('a');
          a.href = link.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
          expPixelText(a, link.label); fields.links.append(a);
        }
      }
      expPixelText(fields.description, descText);
    }

    function updatePreview(index, force = false) {
      const game = games[index]; if (!game) return;
      const descText = game.description[language() === 'en' ? 'en' : 'ja'];
      if (!force && previewIndex === index && description.getAttribute('aria-label') === descText) return;
      const includeDetails = force || previewIndex !== index;
      if (includeDetails) {
        previewIndex = index; image.src = game.image; image.alt = game.imageAlt;
        imageLink.href = game.links[0]?.href || 'games.html';
      }
      renderInfo(game, { title, date, jam, links, description }, descText, includeDetails);
    }

    // Stack invisible copies of the text in the same grid row. Its intrinsic
    // height follows the tallest entry, including wrapped links and JAM labels.
    // Only create them on mobile; CSS handles width and font changes naturally.
    function syncInfoSizer() {
      if (infoSizer) { infoSizer.remove(); infoSizer = null; }
      if (!mobileLayout.matches || !info) return;
      const lang = language() === 'en' ? 'en' : 'ja';
      infoSizer = document.createElement('div');
      infoSizer.className = 'pixel-history-info-sizer';
      infoSizer.setAttribute('aria-hidden', 'true');
      infoSizer.setAttribute('inert', '');
      const fragment = document.createDocumentFragment();
      for (const game of games) {
        const copy = info.cloneNode(true);
        const fields = {};
        for (const key of ['title', 'date', 'jam', 'links', 'description']) {
          fields[key] = copy.querySelector(`[data-ph-${key}]`);
          fields[key]?.removeAttribute(`data-ph-${key}`);
        }
        renderInfo(game, fields, game.description[lang]);
        fragment.append(copy);
      }
      infoSizer.append(fragment);
      info.after(infoSizer);
    }


    function measure() {
      spacing = clamp((panel.clientWidth - 48) / Math.max(1, Math.min(itemCount, 20) - 1), 18, 44);
      track.style.setProperty('--dot-spacing', `${spacing}px`);
      render(value);
    }

    function render(position) {
      value = clamp(position, 0, itemCount - 1);
      const nearest = Math.round(value);
      track.style.setProperty('--track-x', `${panel.clientWidth / 2 - value * spacing}px`);
      dots.forEach((dot, index) => {
        const focus = focusFor(index, value);
        dot.style.setProperty('--focus', focus.toFixed(4));
        dot.classList.toggle('is-nearest', index === nearest);
      });
      const number = String(nearest + 1).padStart(2, '0');
      if(currentNumber.getAttribute('aria-label')!==number) { if(window.expPixelText)expPixelText(currentNumber,number);else currentNumber.textContent=number; }
      panel.setAttribute('aria-valuenow', String(nearest + 1));
      panel.setAttribute('aria-valuetext', `${number} ${games[nearest].title}`);
      image.style.setProperty('--preview-scale', String(.985 + focusFor(nearest, value) * .015));
      updatePreview(nearest);
    }

    function stopAnimation() {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }

    function springTo(target, initialVelocity = 0) {
      stopAnimation();
      const destination = clamp(Math.round(target), 0, itemCount - 1);
      if (REDUCED_MOTION.matches) { render(destination); return; }
      let position = value;
      let velocity = clamp(initialVelocity, -5, 5);
      let previous = performance.now();
      function animate(now) {
        const dt = Math.min((now - previous) / 1000, .032);
        previous = now;
        const acceleration = (destination - position) * 175 - velocity * 24;
        velocity += acceleration * dt;
        position += velocity * dt;
        render(position);
        if (Math.abs(destination - position) < .001 && Math.abs(velocity) < .01) {
          render(destination);
          animationFrame = 0;
        } else animationFrame = requestAnimationFrame(animate);
      }
      animationFrame = requestAnimationFrame(animate);
    }

    panel.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      stopAnimation();
      event.preventDefault();
      panel.classList.remove('ph-keyboard-focus');
      panel.classList.add('ph-pointer-focus');
      panel.focus({ preventScroll: true });
      panel.setPointerCapture(event.pointerId);
      panel.classList.add('is-dragging');
      drag = { id: event.pointerId, startX: event.clientX, startValue: value, lastTime: event.timeStamp, velocity: 0, moved: false, dot: event.target.closest('.pixel-history-dot') };
    });

    panel.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.startX;
      const next = clamp(drag.startValue - dx / spacing, 0, itemCount - 1);
      const dt = Math.max(1, event.timeStamp - drag.lastTime);
      drag.velocity = (next - value) / (dt / 1000);
      drag.lastTime = event.timeStamp;
      if (Math.abs(dx) > 6) drag.moved = true;
      render(next);
    });

    function finishDrag(event, cancelled = false) {
      if (!drag || event.pointerId !== drag.id) return;
      const current = drag;
      drag = null;
      panel.classList.remove('is-dragging');
      if (panel.hasPointerCapture(event.pointerId)) panel.releasePointerCapture(event.pointerId);
      if (!cancelled && !current.moved && current.dot) springTo(Number(current.dot.dataset.number) - 1);
      else springTo(value, current.velocity * .18);
    }

    panel.addEventListener('pointerup', event => finishDrag(event));
    panel.addEventListener('pointercancel', event => finishDrag(event, true));
    panel.addEventListener('blur', () => panel.classList.remove('ph-pointer-focus', 'ph-keyboard-focus'));
    panel.addEventListener('keydown', event => {
      panel.classList.remove('ph-pointer-focus');
      panel.classList.add('ph-keyboard-focus');
      const nearest = Math.round(value);
      let destination = null;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') destination = nearest - 1;
      if (event.key === 'ArrowRight' || event.key === 'ArrowUp') destination = nearest + 1;
      if (event.key === 'Home') destination = 0;
      if (event.key === 'End') destination = itemCount - 1;
      if (destination !== null) { event.preventDefault(); springTo(destination); }
    });

    window.addEventListener('nulllatte:languagechange', () => {
      updatePreview(Math.round(value), true);
      syncInfoSizer();
    });
    mobileLayout.addEventListener('change', syncInfoSizer);
    window.addEventListener('resize', measure);
    window.addEventListener('pageshow', () => { stopAnimation(); render(0); });
    updatePreview(0, true);
    syncInfoSizer();
    measure();
  });
})();


;
(()=>{const motion=matchMedia('(prefers-reduced-motion: reduce)');
for(const canvas of document.querySelectorAll('canvas[data-sign]')){const ctx=canvas.getContext('2d');function draw(){const r=canvas.getBoundingClientRect();canvas.parentElement.classList.add('is-drawn');const w=r.width||canvas.parentElement.clientWidth,h=r.height||canvas.parentElement.clientHeight;if(!w||!h)return;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const pitch=Math.max(1.65,h/26),cols=Math.floor(w/pitch),rows=Math.floor(h/pitch),sample=document.createElement('canvas');sample.width=cols;sample.height=rows;const sc=sample.getContext('2d');sc.font=`700 ${rows*.82}px Arial,sans-serif`;sc.textBaseline='middle';sc.textAlign=canvas.dataset.sign==='ABOUT'?'right':'left';sc.fillText(canvas.dataset.sign,canvas.dataset.sign==='ABOUT'?cols-1:1,rows*.51,cols-2);const data=sc.getImageData(0,0,cols,rows).data;ctx.fillStyle='#23232e';for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(data[(y*cols+x)*4+3]>105)ctx.fillRect(x*pitch,y*pitch,pitch*.79,pitch*.79);}new ResizeObserver(draw).observe(canvas.parentElement);draw();}
const glyph={B:['11110','10001','10001','11110','10001','10001','11110'],E:['11111','10000','10000','11110','10000','10000','11111'],U:['10001','10001','10001','10001','10001','10001','01110'],N:['10001','11001','11001','10101','10011','10011','10001'],I:['111','010','010','010','010','010','111'],T:['11111','00100','00100','00100','00100','00100','00100'],Y:['10001','10001','01010','00100','00100','00100','00100'],R:['11110','10001','10001','11110','10100','10010','10001'],O:['01110','10001','10001','10001','10001','10001','01110'],M:['10001','11011','10101','10101','10001','10001','10001'],C:['01111','10000','10000','10000','10000','10000','01111'],H:['10001','10001','10001','11111','10001','10001','10001'],X:['10001','10001','01010','00100','01010','10001','10001'],'.':['0','0','0','0','0','0','1']};
const grid=document.querySelector('.link-mosaic');
const tiles=[...grid.children];
if('IntersectionObserver' in window && !motion.matches){
  grid.classList.add('is-ready');
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){if(!e.isIntersecting)continue;e.target.classList.add('is-visible');observer.unobserve(e.target);}
  },{threshold:.14});
  tiles.forEach((el,i)=>{el.style.setProperty('--tile-delay',`${i*190}ms`);observer.observe(el);});
}

for(const tile of grid.querySelectorAll('.link-tile')){const c=tile.querySelector('canvas'),ctx=c.getContext('2d');let cells=[],cols=0;for(const letter of tile.dataset.label){const g=glyph[letter];g.forEach((line,y)=>[...line].forEach((v,x)=>{if(v==='1')cells.push([cols+x,y]);}));cols+=g[0].length+1;}cols--;let w=0,h=0,start=0,frame=0;const youtube=tile.dataset.label==='YOUTUBE';let hovered=false;const palette=['#ded0c7','#d7c1b4','#cca795','#a37370'];function draw(t=-1){ctx.clearRect(0,0,w,h);const step=Math.max(5,grid.clientWidth/56);ctx.fillStyle=tile.dataset.label==='UNITYROOM'?'#3a323c':tile.dataset.label==='ITCH.IO'?'#a37370':youtube?'#6b5258':'#c27f6f';ctx.globalAlpha=.50;for(let x=4;x<w-step/2;x+=step)for(let y=4;y<h-step/2;y+=step)ctx.fillRect(x,y,step*.61,step*.61);ctx.globalAlpha=1;if(youtube&&hovered&&t===-1){const k=Math.min(w/12,h*.76/7),x0=(w-5*k)/2,y0=(h-7*k)/2;ctx.fillStyle='#ded0c7';for(let y=0;y<7;y++)for(let x=0;x<=Math.min(y,6-y);x++)ctx.fillRect(x0+(x+1)*k,y0+y*k,k*.86,k*.86);return;}const k=Math.min(w*.85/cols,h*.64/7),x0=(w-cols*k)/2,y0=(h-7*k)/2;for(const [x,y] of cells){const pos=x/Math.max(1,cols-1),dist=Math.abs(pos-t);ctx.fillStyle=t===-1?'#ded0c7':dist<.11?'#ded0c7':dist<.23?'#cca795':dist<.4?'#a37370':'#d7c1b4';ctx.fillRect(x0+x*k,y0+y*k,k*.86,k*.86);}}
function resize(){const r=tile.getBoundingClientRect();w=r.width;h=r.height;const dpr=Math.min(devicePixelRatio||1,2);c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);tile.classList.add('is-drawn');draw();}function tick(now){const p=(now-start)/950;if(p>=1){frame=0;draw();return;}draw(-.3+p*1.6);frame=requestAnimationFrame(tick);}function light(){if(youtube)hovered=true;if(motion.matches){draw();return;}if(frame)cancelAnimationFrame(frame);start=performance.now();frame=requestAnimationFrame(tick);}tile.addEventListener('pointerenter',light);tile.addEventListener('focus',light);if(youtube){const reset=()=>{hovered=false;if(frame)cancelAnimationFrame(frame);frame=0;draw();};tile.addEventListener('pointerleave',reset);tile.addEventListener('blur',reset);}new ResizeObserver(resize).observe(tile);resize();}
})();
/* HOME section navigator. Scroll remains native; existing scroll effects keep running. */
(()=>{
  const entries=[['top','TOP'],['featured','FEATURED GAMES'],['message','HELLO!'],['history','HISTORY'],['about','ABOUT']];
  const sections=entries.map(([id])=>document.getElementById(id));
  if(sections.some(section=>!section))return;
  const nav=document.createElement('nav');nav.className='home-dot-nav';nav.setAttribute('aria-label','HOME sections');nav.setAttribute('data-i18n-ignore','');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const items=entries.map(([id,name],index)=>{
    const a=document.createElement('a');a.href='#'+id;a.setAttribute('aria-label',name);
    const dot=document.createElement('span');dot.className='section-dot';dot.setAttribute('aria-hidden','true');
    const label=document.createElement('span');label.className='section-dot-label';label.textContent=name;label.setAttribute('aria-hidden','true');
    a.append(dot,label);nav.append(a);
    a.addEventListener('click',event=>{
      if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      const y=window.scrollY;
      const header=document.querySelector('.site-common-header');
      const headerOffset=(header?.offsetHeight||0)+18;
      // Stop before the typewriter starts, leaving its original scroll rhythm intact.
      const offset=index===0?0:index===2?Math.max(headerOffset,window.innerHeight*.24+8):headerOffset;
      const top=index===0?0:Math.max(0,y+sections[index].getBoundingClientRect().top-offset);
      window.scrollTo({top,behavior:motion.matches?'instant':'smooth'});
    });
    return a;
  });
  document.body.append(nav);document.body.classList.add('has-home-dot-nav');
  let frame=0,active=-1;
  function update(){
    frame=0;const y=Math.max(0,window.scrollY),vh=window.innerHeight;
    const ref=vh*.38;let next=0;
    for(let i=1;i<sections.length;i++)if(sections[i].getBoundingClientRect().top<=ref)next=i;
    if(y>0 && y+vh>=document.documentElement.scrollHeight-4)next=sections.length-1;
    if(next!==active){active=next;items.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
    nav.classList.toggle('is-at-top',y<48);
  }
  function queue(){if(!frame)frame=requestAnimationFrame(update);}
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});addEventListener('pageshow',queue);
  if('ResizeObserver' in window)new ResizeObserver(queue).observe(document.body);
  update();
})();
