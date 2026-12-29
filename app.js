
(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const HEROES = [
    ['THE VOWKEEPER', 'Obsidian Greatsword'],
    ['THE ASHEN WITCH', 'Cinder Staff'],
    ['THE DUNE RANGER', 'Twin Moonblades'],
    ['THE HOLLOW KNIGHT', 'Gravebound Halberd'],
    ['THE STORMCALLER', 'Tempest Rod']
  ];
  const REALMS = [
    ['GOLDEN RUINS', 'The sands remember.', 'DESERT • LEVEL 1–8', '#352c22', '#15171b'],
    ['FROSTBOUND KEEP', 'The cold keeps its own counsel.', 'FROST • LEVEL 8–16', '#23343a', '#12171c'],
    ['HOLLOW MARSH', 'The mists hunger for the living.', 'WILDS • LEVEL 16–24', '#26352b', '#121914'],
    ['EMBER CITADEL', 'Old flames still know your name.', 'ASH • LEVEL 24–32', '#3b2825', '#191416'],
    ['VEIL OF NIGHT', 'Even the stars have gone quiet.', 'VOID • LEVEL 32+', '#292538', '#12131a']
  ];
  const skillNames = [
    'Frost Nova','Piercing Shard','Glacial Field','Winter Lance','Crystal Ward','Snowblind','Rime Burst','Permafrost','Absolute Zero',
    'Ember Orb','Meteor Rain','Phoenix Wave','Cinder Shot','Inferno Ring','Ashen Brand','Flame Torrent','Searing Mark','Worldfire',
    'Chain Arc','Thunderfall','Static Orbit','Storm Spear','Lightning Rod','Tempest Edge','Skybreaker','Eye of the Storm',
    'Soul Siphon','Dark Lance','Singularity','Void Pulse','Grave Whisper','Eclipse','Nightfall','Hollow Star',
    'Thorn Ring','Venom Cloud','Gale Force','Briarheart','Wild Growth','Blooming Ruin','Iron Resolve','Spinning Blades'
  ];
  const glyphs = ['❄','✧','◌','❅','◇','✦','❆','❄','◉','♨','☄','✹','✦','◉','♨','ϟ','✧','☼','ϟ','ϟ','◉','ϟ','✦','ϟ','⚡','◉','◉','†','◉','●','♧','◉','☾','✦','❋','☠','⌁','❋','♧','✿','✹','⚔'];
  const SKILLS = skillNames.map((name, i) => [name, ['FROST','FIRE','STORM','VOID','NATURE','DISCIPLINE'][i < 9 ? 0 : i < 18 ? 1 : i < 26 ? 2 : i < 34 ? 3 : i < 40 ? 4 : 5], glyphs[i], `${name} joins your oath and strikes at the cursed.`]);
  const I18N = {
    skill: {
      'Frost Nova':'هالة الصقيع','Piercing Shard':'الشظية النافذة','Glacial Field':'الحقل الجليدي','Winter Lance':'رمح الشتاء','Crystal Ward':'درع البلور','Snowblind':'عمى الثلج','Rime Burst':'انفجار الصقيع','Permafrost':'الجليد الدائم','Absolute Zero':'الصفر المطلق',
      'Ember Orb':'كرة الجمر','Meteor Rain':'مطر الشهب','Phoenix Wave':'موجة العنقاء','Cinder Shot':'قذيفة الرماد','Inferno Ring':'حلقة الجحيم','Ashen Brand':'وسم الرماد','Flame Torrent':'سيل اللهب','Searing Mark':'علامة الحريق','Worldfire':'نار العالم',
      'Chain Arc':'قوس متسلسل','Thunderfall':'سقوط الرعد','Static Orbit':'مدار ساكن','Storm Spear':'رمح العاصفة','Lightning Rod':'قضيب البرق','Tempest Edge':'حد العاصفة','Skybreaker':'شاق السماء','Eye of the Storm':'عين العاصفة',
      'Soul Siphon':'استنزاف الروح','Dark Lance':'رمح الظلام','Singularity':'التفرّد','Void Pulse':'نبض الفراغ','Grave Whisper':'همس القبر','Eclipse':'الكسوف','Nightfall':'هبوط الليل','Hollow Star':'النجم الأجوف',
      'Thorn Ring':'حلقة الأشواك','Venom Cloud':'سحابة السم','Gale Force':'قوة العاصفة','Briarheart':'قلب الشوك','Wild Growth':'النمو البري','Blooming Ruin':'خراب مزهر','Iron Resolve':'عزيمة الحديد','Spinning Blades':'شفرات دوارة'
    },
    en: {
      'nav.home':'Home','nav.armory':'Armory','nav.codex':'Codex','home.chapter':'CHAPTER I  ·  THE SUNKEN KINGDOM','home.title':'A world<br>lost to <em>ash.</em>','home.subtitle':'The dead stir beneath Devora. Take up your oath, wanderer.','home.play':'ENTER THE HUNT','home.offline':'OFFLINE • NO ADS • YOUR RUN, YOURS','home.region':'DEVORA • BORDERLANDS','home.daily':'DAILY OATHS','quest.bounty':'BOUNTY · DAILY','quest.one':'Slay 30 cursed','quest.two':'in the wilds','quest.relic':'RELIC · WEEKLY','quest.three':'Survive 8 waves','quest.four':'in any realm','home.realm':'CHOOSE YOUR REALM','home.all':'ALL REALMS ↗','game.back':'BACK TO CAMP'
    },
    ar: {
      'nav.home':'الرئيسية','nav.armory':'العتاد','nav.codex':'السجل','home.chapter':'الفصل الأول · المملكة الغارقة','home.title':'عالمٌ<br>تاه في <em>الرماد.</em>','home.subtitle':'الموتى يتحركون تحت دفورا. احمل عهدك أيها الجوال.','home.play':'ابدأ المطاردة','home.offline':'دون اتصال • بلا إعلانات • مغامرتك لك','home.region':'دفورا • الأراضي الحدودية','home.daily':'عهود يومية','quest.bounty':'مكافأة · يومية','quest.one':'اقضِ على ٣٠ ملعوناً','quest.two':'في البراري','quest.relic':'أثر · أسبوعي','quest.three':'اصمد أمام ٨ موجات','quest.four':'في أي عالم','home.realm':'اختر عالمك','home.all':'كل العوالم ↗','game.back':'العودة إلى المعسكر'
    }
  };
  const appState = { view: 'home', lang: 'en', hero: 0, realm: 0, run: null, settings: { music: 52, sfx: 78, touch: true } };
  try {
    const saved = JSON.parse(localStorage.getItem('ashen-oath-settings') || '{}');
    if (saved.lang === 'ar') appState.lang = 'ar';
    appState.settings = { ...appState.settings, ...(saved.settings || {}) };
    if (Number.isInteger(saved.hero)) appState.hero = (saved.hero + HEROES.length) % HEROES.length;
    if (Number.isInteger(saved.realm)) appState.realm = (saved.realm + REALMS.length) % REALMS.length;
  } catch (_) {}

  function persist() {
    try { localStorage.setItem('ashen-oath-settings', JSON.stringify({ lang: appState.lang, hero: appState.hero, realm: appState.realm, settings: appState.settings })); } catch (_) {}
  }
  function setView(view) {
    appState.view = view;
    $$('.view').forEach((el) => el.classList.toggle('hidden', el.id !== `${view}-view`));
    $$('.nav-link').forEach((el) => el.classList.toggle('active', el.dataset.view === view));
    if (view === 'game') requestAnimationFrame(resizeArena);
  }
  function updateHomeChoices() {
    const hero = HEROES[appState.hero], realm = REALMS[appState.realm];
    $('#hero-class-name').textContent = hero[0];
    $('#realm-name').textContent = realm[0]; $('#realm-desc').textContent = realm[1]; $('#realm-biome').textContent = realm[2];
    const dots = $$('.realm-dots i'); dots.forEach((dot, i) => dot.classList.toggle('selected', i === appState.realm));
    persist();
  }
  function applyLanguage() {
    const lang = appState.lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((el) => { const value = I18N[lang][el.dataset.i18n]; if (value) el.innerHTML = value; });
    $('#lang-toggle').textContent = lang === 'ar' ? 'English' : 'عربي'; $('#modal-lang').textContent = lang === 'ar' ? 'English' : 'العربية';
    updateHomeChoices(); renderSkills();
  }
  function toggleLanguage() { appState.lang = appState.lang === 'en' ? 'ar' : 'en'; applyLanguage(); }

  let audioContext = null, musicGain = null, sfxGain = null;
  function initAudio() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!audioContext) {
        audioContext = new Audio(); musicGain = audioContext.createGain(); sfxGain = audioContext.createGain();
        musicGain.gain.value = 0; sfxGain.gain.value = 0; musicGain.connect(audioContext.destination); sfxGain.connect(audioContext.destination);
        const drone = audioContext.createOscillator(), overtone = audioContext.createOscillator(), blend = audioContext.createGain();
        drone.type = 'sine'; drone.frequency.value = 55; overtone.type = 'triangle'; overtone.frequency.value = 82.4; blend.gain.value = .18;
        drone.connect(musicGain); overtone.connect(blend); blend.connect(musicGain); drone.start(); overtone.start();
      }
      if (audioContext.state === 'suspended') audioContext.resume();
      musicGain.gain.setTargetAtTime(appState.settings.music / 100 * .035, audioContext.currentTime, .2);
      sfxGain.gain.setTargetAtTime(appState.settings.sfx / 100 * .2, audioContext.currentTime, .05);
    } catch (_) {}
  }
  function playCue(kind) {
    if (!audioContext || !sfxGain || appState.settings.sfx <= 0) return;
    try {
      const osc = audioContext.createOscillator(), gain = audioContext.createGain(), now = audioContext.currentTime;
      const tones = { shoot: 420, hit: 110, boss: 72, level: 660, dash: 240 };
      osc.type = kind === 'boss' ? 'sawtooth' : 'sine'; osc.frequency.setValueAtTime(tones[kind] || 330, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(45, (tones[kind] || 330) * .55), now + .16);
      gain.gain.setValueAtTime(kind === 'shoot' ? .14 : .3, now); gain.gain.exponentialRampToValueAtTime(.001, now + (kind === 'boss' ? .65 : .2));
      osc.connect(gain); gain.connect(sfxGain); osc.start(now); osc.stop(now + (kind === 'boss' ? .7 : .22));
    } catch (_) {}
  }
  function openSettings() { $('#settings-modal').classList.remove('hidden'); }
  function closeSettings() { $('#settings-modal').classList.add('hidden'); }
  function showToast(message) { const toast = $('#toast-message'); toast.textContent = message; toast.classList.remove('hidden'); setTimeout(() => toast.classList.add('hidden'), 1500); }

  $$('[data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
  $('#hero-prev').addEventListener('click', () => { appState.hero = (appState.hero + HEROES.length - 1) % HEROES.length; updateHomeChoices(); });
  $('#hero-next').addEventListener('click', () => { appState.hero = (appState.hero + 1) % HEROES.length; updateHomeChoices(); });
  $('#realm-next').addEventListener('click', () => { appState.realm = (appState.realm + 1) % REALMS.length; updateHomeChoices(); });
  $('#realm-card').addEventListener('click', () => { appState.realm = (appState.realm + 1) % REALMS.length; updateHomeChoices(); });
  $('#lang-toggle').addEventListener('click', toggleLanguage); $('#modal-lang').addEventListener('click', toggleLanguage);
  $('#settings-open').addEventListener('click', openSettings); $('#pause-settings').addEventListener('click', openSettings);
  $('#settings-close').addEventListener('click', closeSettings); $('#settings-done').addEventListener('click', () => { closeSettings(); persist(); showToast(appState.lang === 'ar' ? 'تم حفظ الإعدادات' : 'Settings saved'); });
  $('#settings-modal').addEventListener('click', (event) => { if (event.target.id === 'settings-modal') closeSettings(); });
  [['music-volume','music'],['sfx-volume','sfx']].forEach(([id,key]) => {
    const slider = $(`#${id}`), value = slider.parentElement.querySelector('.volume-value'); slider.value = appState.settings[key]; value.textContent = slider.value;
    slider.addEventListener('input', () => { appState.settings[key] = Number(slider.value); value.textContent = slider.value; initAudio(); persist(); });
  });
  $('#touch-setting').checked = !!appState.settings.touch;
  $('#touch-setting').addEventListener('change', (event) => { appState.settings.touch = event.target.checked; $('#touch-stick').classList.toggle('hidden', !event.target.checked); persist(); });
  $('#armory-play').addEventListener('click', () => { setView('home'); startGame(); });
  $('#open-armory').addEventListener('click', () => setView('armory'));
  $('#sound-quick').addEventListener('click', () => { appState.settings.sfx = appState.settings.sfx ? 0 : 78; appState.settings.music = appState.settings.music ? 0 : 52; initAudio(); $('#sound-quick').querySelector('span').textContent = appState.settings.sfx ? 'SOUND ON' : 'SOUND OFF'; persist(); });
  $$('.gear-card').forEach((card) => card.addEventListener('click', () => { $$('.gear-card').forEach((item) => item.classList.toggle('selected-gear', item === card)); }));
  updateHomeChoices(); applyLanguage();

  // ===== Playable survivor run =====
  const arena = $('#arena');
  const ctx = arena?.getContext('2d') || null;
  const keys = new Set();
  let stick = {x:0,y:0,active:false};
  let raf = 0, lastFrame = 0;

  function resizeArena(){
    if(!arena) return;
    const rect = arena.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    arena.width = Math.max(1, Math.floor(rect.width*dpr));
    arena.height = Math.max(1, Math.floor(rect.height*dpr));
    if(ctx){ctx.setTransform(dpr,0,0,dpr,0,0)}
  }

  function resetRun(){
    initAudio();
    const rect=arena.getBoundingClientRect();
    appState.run={
      w:rect.width,h:rect.height,elapsed:0,paused:false,ended:false,wave:1,kills:0,gems:0,level:1,xp:0,xpNeed:18,
      spawn:0,attack:0,boss:false,bossSpawned:false,dash:0,realm:{c0:REALMS[appState.realm][3],c1:REALMS[appState.realm][4]},
      player:{x:rect.width*.5,y:rect.height*.58,r:13,hp:100,maxHp:100,speed:155},
      enemies:[],projectiles:[],pickups:[],particles:[],keys:[SKILLS[0],SKILLS[7]],
      auto:true
    };
    $('#run-realm-name').textContent=REALMS[appState.realm][0];
    $('#player-name').textContent=HEROES[appState.hero][0];
    $('#build-class').textContent=HEROES[appState.hero][0];
    $('#pause-overlay').classList.add('hidden');$('#level-overlay').classList.add('hidden');$('#end-overlay').classList.add('hidden');
    $('#boss-bar').classList.add('hidden');
    $('#wave-toast').classList.remove('hidden');setTimeout(()=>$('#wave-toast')?.classList.add('hidden'),2200);
    renderSkills();updateHud();
  }

  function startGame(){
    setView('game');
    initAudio();
    resizeArena();
    resetRun();
    lastFrame=performance.now();
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(loop);
  }

  function renderSkills(){
    const run=appState.run;if(!run)return;
    const row=$('#active-skills'); if(row) row.innerHTML=run.keys.map(s=>`<div><span>${s[2]}</span><b>${appState.lang==='ar'?I18N.skill[s[0]]||s[0]:s[0]}</b><small>RANK 1</small></div>`).join('');
    const count=$('#skill-count');if(count)count.textContent=`${String(run.keys.length).padStart(2,'0')} / 06`;
  }

  function spawnEnemy(){
    const r=appState.run, edge=Math.floor(Math.random()*4), margin=35;
    let x,y;if(edge===0){x=-margin;y=Math.random()*r.h}else if(edge===1){x=r.w+margin;y=Math.random()*r.h}else if(edge===2){x=Math.random()*r.w;y=-margin}else{x=Math.random()*r.w;y=r.h+margin}
    const boss=r.elapsed>55&&!r.bossSpawned&&r.wave>=3;
    r.enemies.push({x,y,r:boss?28:7+Math.random()*4,hp:boss?180:18+r.elapsed*.45,maxHp:boss?180:18+r.elapsed*.45,speed:(boss?35:42+Math.random()*28)+r.elapsed*.08,boss,hit:0});
    if(boss){r.bossSpawned=true;r.boss=true;$('#boss-bar').classList.remove('hidden');$('#boss-fill').style.width='100%';playCue('boss')}
  }

  function addProjectile(){
    const r=appState.run,p=r.player;
    let target=null,best=Infinity;
    for(const e of r.enemies){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<best){best=d;target=e}}
    if(!target)return;
    const a=Math.atan2(target.y-p.y,target.x-p.x), damage=12+r.level*2;
    r.projectiles.push({x:p.x,y:p.y,vx:Math.cos(a)*210,vy:Math.sin(a)*210,r:3,life:2,damage,spin:0});
    playCue('shoot');
  }

  function levelUp(){
    const r=appState.run;r.level++;r.xp=0;r.xpNeed=18+r.level*8;r.paused=true;
    playCue('level');
    const choices=[];for(let i=0;i<3;i++)choices.push(SKILLS[(Math.floor(Math.random()*SKILLS.length)+i)%SKILLS.length]);
    $('#upgrade-cards').innerHTML=choices.map((s,i)=>`<button data-choice="${i}" class="upgrade-choice"><span>${s[2]}</span><small>${appState.lang==='ar'?'فن':'ART'}</small><b>${appState.lang==='ar'?I18N.skill[s[0]]||s[0]:s[0]}</b><p>${appState.lang==='ar'?'قوة جديدة تنضم إلى عهدك.':s[3]}</p></button>`).join('');
    $$('.upgrade-choice').forEach((b,i)=>b.onclick=()=>{const s=choices[i];if(!r.keys.includes(s)&&r.keys.length<6)r.keys.push(s);r.paused=false;$('#level-overlay').classList.add('hidden');updateHud()});
    $('#level-overlay').classList.remove('hidden');
  }

  function update(dt){
    const r=appState.run;if(!r||r.paused||r.ended)return;
    r.elapsed+=dt;r.spawn-=dt;r.attack-=dt;r.dash-=dt;
    r.wave=1+Math.floor(r.elapsed/20);
    const p=r.player;
    let mx=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+stick.x;
    let my=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0)+stick.y;
    const len=Math.hypot(mx,my);if(len>1){mx/=len;my/=len}
    p.x=Math.max(p.r,Math.min(r.w-p.r,p.x+mx*p.speed*dt));p.y=Math.max(p.r,Math.min(r.h-p.r,p.y+my*p.speed*dt));
    if(r.spawn<=0){spawnEnemy();r.spawn=Math.max(.18,.72-r.elapsed*.006)}
    if(r.attack<=0){addProjectile();r.attack=Math.max(.22,.82-r.level*.025)}
    for(const pr of r.projectiles){pr.x+=pr.vx*dt;pr.y+=pr.vy*dt;pr.life-=dt}
    for(const e of r.enemies){
      e.hit=Math.max(0,e.hit-dt);const a=Math.atan2(p.y-e.y,p.x-e.x);e.x+=Math.cos(a)*e.speed*dt;e.y+=Math.sin(a)*e.speed*dt;
      if(Math.hypot(e.x-p.x,e.y-p.y)<e.r+p.r){p.hp-=12*dt;if(e.hit<=0)e.hit=.5}
    }
    for(const pr of r.projectiles){for(const e of r.enemies){if(pr.life>0&&Math.hypot(pr.x-e.x,pr.y-e.y)<pr.r+e.r){e.hp-=pr.damage;pr.life=0;for(let i=0;i<3;i++)r.particles.push({x:e.x,y:e.y,vx:(Math.random()-0.5)*80,vy:(Math.random()-0.5)*80,life:.35,color:'#d9ad67'})}}}
    r.enemies=r.enemies.filter(e=>{if(e.hp<=0){r.kills++;r.gems+=e.boss?12:1;r.pickups.push({x:e.x,y:e.y,r:4,life:12});if(e.boss){r.boss=false;$('#boss-bar').classList.add('hidden');r.elapsed=Math.max(r.elapsed,55)}return false}return true});
    r.projectiles=r.projectiles.filter(p=>p.life>0&&p.x>-30&&p.x<r.w+30&&p.y>-30&&p.y<r.h+30);
    for(const gem of r.pickups){gem.life-=dt;const d=Math.hypot(gem.x-p.x,gem.y-p.y);if(d<110){gem.x+=(p.x-gem.x)*Math.min(1,dt*5);gem.y+=(p.y-gem.y)*Math.min(1,dt*5)}if(d<16){gem.life=0;r.xp+=1+Math.floor(r.level*.15);if(r.xp>=r.xpNeed)levelUp()}}
    r.pickups=r.pickups.filter(g=>g.life>0);
    for(const q of r.particles){q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt}r.particles=r.particles.filter(q=>q.life>0);
    if(p.hp<=0){p.hp=0;endRun(false)}
    if(r.elapsed>=120)endRun(true);
    updateHud();
  }

  function draw(){
    const r=appState.run;if(!r||!ctx)return;
    const w=r.w,h=r.h;
    ctx.clearRect(0,0,w,h);
    const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,r.realm?.c0||'#27221c');g.addColorStop(1,r.realm?.c1||'#14161a');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.globalAlpha=.12;ctx.strokeStyle='#c7b58c';ctx.lineWidth=1;
    for(let x=-50;x<w+50;x+=52){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+h*.18,h);ctx.stroke()}for(let y=0;y<h;y+=52){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.globalAlpha=1;
    for(const gem of r.pickups){ctx.beginPath();ctx.fillStyle='#f1c66f';ctx.shadowColor='#e99a3e';ctx.shadowBlur=10;ctx.arc(gem.x,gem.y,gem.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}
    for(const pr of r.projectiles){ctx.beginPath();ctx.fillStyle='#80d4de';ctx.shadowColor='#71b9c6';ctx.shadowBlur=8;ctx.arc(pr.x,pr.y,pr.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}
    for(const e of r.enemies){ctx.save();ctx.translate(e.x,e.y);ctx.fillStyle=e.boss?'#5d2f33':'#29252c';ctx.strokeStyle=e.boss?'#a66a55':'#72594d';ctx.lineWidth=e.boss?3:1;ctx.beginPath();ctx.arc(0,0,e.r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(224,70,54,.8)';ctx.fillRect(-e.r*.45,-e.r*.65,3,3);ctx.fillRect(e.r*.25,-e.r*.65,3,3);if(e.boss){ctx.fillStyle='#111';ctx.fillRect(-32,-e.r-12,64,5);ctx.fillStyle='#c45a50';ctx.fillRect(-32,-e.r-12,64*Math.max(0,e.hp/e.maxHp),5)}ctx.restore()}
    const p=r.player;ctx.save();ctx.translate(p.x,p.y);ctx.shadowColor='#d6ad66';ctx.shadowBlur=18;ctx.fillStyle='#c4b37a';ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(10,8);ctx.lineTo(0,14);ctx.lineTo(-10,8);ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#2a313b';ctx.fillRect(-7,-5,14,13);ctx.fillStyle='#e7b267';ctx.beginPath();ctx.arc(0,-11,5,0,Math.PI*2);ctx.fill();ctx.restore();
    for(const q of r.particles){ctx.globalAlpha=Math.max(0,q.life/.35);ctx.fillStyle=q.color;ctx.fillRect(q.x,q.y,2,2)}ctx.globalAlpha=1;
  }

  function loop(now){const r=appState.run;if(!r)return;const dt=Math.min(.033,(now-lastFrame)/1000||0);lastFrame=now;update(dt);draw();raf=requestAnimationFrame(loop)}

  function updateHud(){
    const r=appState.run;if(!r)return;
    const m=Math.floor(r.elapsed/60),s=Math.floor(r.elapsed%60),time=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    $('#timer').textContent=time;$('#mini-time').textContent=time;$('#kills').textContent=r.kills;$('#gems').textContent=r.gems;$('#level').textContent=String(r.level).padStart(2,'0');$('#wave-number').textContent=String(r.wave).padStart(2,'0');
    $('#hp-fill').style.width=`${Math.max(0,r.player.hp/r.player.maxHp*100)}%`;$('#hp-label').textContent=`${Math.ceil(r.player.hp)} / ${r.player.maxHp}`;$('#xp-fill').style.width=`${Math.min(100,r.xp/r.xpNeed*100)}%`;
    if(r.boss){const boss=r.enemies.find(e=>e.boss);if(boss)$('#boss-fill').style.width=`${Math.max(0,boss.hp/boss.maxHp*100)}%`}
  }

  function pauseGame(){const r=appState.run;if(!r||r.ended)return;r.paused=!r.paused;if(r.paused){$('#pause-overlay').classList.remove('hidden')}else{$('#pause-overlay').classList.add('hidden')};lastFrame=performance.now()}
  function endRun(victory){const r=appState.run;if(!r||r.ended)return;r.ended=true;r.paused=true;$('#end-kicker').textContent=victory?'THE OATH IS COMPLETE':'THE HUNT ENDS';$('#end-title').textContent=victory?'VICTORY':'DEFEAT';$('#end-copy').textContent=victory?'The sands fall silent.':'The curse claims another wanderer.';$('#end-stats').innerHTML=`<span><small>KILLS</small><b>${r.kills}</b></span><span><small>LEVEL</small><b>${r.level}</b></span><span><small>TIME</small><b>${$('#timer').textContent}</b></span>`;$('#end-overlay').classList.remove('hidden');playCue(victory?'level':'hit')}

  $('#play-btn').addEventListener('click',startGame);$('#leave-game').addEventListener('click',()=>{if(appState.run)appState.run.ended=true;cancelAnimationFrame(raf);setView('home')});$('#pause-btn').addEventListener('click',pauseGame);$('#resume-btn').addEventListener('click',pauseGame);$('#quit-btn').addEventListener('click',()=>{if(appState.run)appState.run.ended=true;cancelAnimationFrame(raf);$('#pause-overlay').classList.add('hidden');setView('home')});$('#again-btn').addEventListener('click',()=>{cancelAnimationFrame(raf);setView('home')});
  window.addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(e.code==='Space'){e.prevent?e.preventDefault():null;dash()}});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  function dash(){const r=appState.run;if(!r||r.paused||r.ended||r.dash>0)return;r.dash=.8;let mx=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+stick.x;let my=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0)+stick.y;const l=Math.hypot(mx,my)||1;r.player.x=Math.max(r.player.r,Math.min(r.w-r.player.r,r.player.x+mx/l*90));r.player.y=Math.max(r.player.r,Math.min(r.h-r.player.r,r.player.y+my/l*90));playCue('dash')}
  $('#touch-dash').addEventListener('pointerdown',dash);

  const stickEl=$('#touch-stick'),knob=$('#stick-knob');
  function stickMove(e){const rect=stickEl.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const l=Math.hypot(dx,dy),max=rect.width*.34;if(l>max){dx=dx/l*max;dy=dy/l*max}stick={x:dx/max,y:dy/max,active:true};knob.style.transform=`translate(${dx}px,${dy}px)`}
  stickEl?.addEventListener('pointerdown',e=>{stickEl.setPointerCapture(e.pointerId);stickMove(e)});stickEl?.addEventListener('pointermove',e=>{if(e.buttons||stick.active)stickMove(e)});function stickReset(){stick={x:0,y:0,active:false};knob.style.transform='translate(0,0)'}stickEl?.addEventListener('pointerup',stickReset);stickEl?.addEventListener('pointercancel',stickReset);
  window.addEventListener('resize',()=>{if(appState.view==='game'&&appState.run){const oldW=appState.run.w,oldH=appState.run.h;resizeArena();const nr=arena.getBoundingClientRect();appState.run.w=nr.width;appState.run.h=nr.height;appState.run.player.x*=nr.width/oldW;appState.run.player.y*=nr.height/oldH}});
  resizeArena();
  applyLanguage();
})();
