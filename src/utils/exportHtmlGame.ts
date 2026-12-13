import { GamificationQuestion, GamificationTemplateId } from '../data/edutechData';

const FILE_NAMES: Record<GamificationTemplateId, string> = {
  fish_race: 'Game-Dua-Ca-EduTech4ULIS.html',
  snake_ladder: 'Game-Rong-Ran-Len-May-EduTech4ULIS.html',
  lucky_wheel: 'Game-Ai-La-Nguoi-May-Man-EduTech4ULIS.html',
};

const TITLES: Record<GamificationTemplateId, string> = {
  fish_race: 'Đua cá (1–40 học sinh) · EduTech 4 ULIS',
  snake_ladder: 'Rồng rắn lên mây (Snake & Ladder) · EduTech 4 ULIS',
  lucky_wheel: 'Ai là người may mắn · EduTech 4 ULIS',
};

function safeJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function buildAudioAndHelpers(): string {
  return `
  let audioCtx = null;
  let muted = false;
  function getCtx() {
    if (muted) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function(){});
    return audioCtx;
  }
  function tone(ctx, freq, offset, dur, type, peak) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const t = ctx.currentTime + offset;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function sfxOk() {
    const c = getCtx(); if (!c) return;
    tone(c, 523.25, 0, 0.14, 'triangle', 0.16);
    tone(c, 659.25, 0.09, 0.16, 'triangle', 0.16);
    tone(c, 783.99, 0.18, 0.24, 'sine', 0.18);
  }
  function sfxErr() {
    const c = getCtx(); if (!c) return;
    tone(c, 240, 0, 0.16, 'sawtooth', 0.08);
    tone(c, 180, 0.14, 0.24, 'sawtooth', 0.08);
  }
  function sfxWin() {
    const c = getCtx(); if (!c) return;
    [523.25, 659.25, 783.99, 1046.5].forEach(function(n, i) {
      tone(c, n, i * 0.1, 0.28, 'triangle', 0.16);
    });
  }
  function sfxTick() {
    const c = getCtx(); if (!c) return;
    tone(c, 740, 0, 0.04, 'sine', 0.06);
  }
  function escHtml(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  `;
}

/* =========================================================
   1. STANDALONE HTML: ĐUA CÁ (SMOOTH 60FPS requestAnimationFrame)
   ========================================================= */
function buildFishRaceHtml(questions: GamificationQuestion[], fishNames: string[]): string {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>${TITLES.fish_race}</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;font-family:'Be Vietnam Pro',system-ui,-apple-system,sans-serif;background:#DCEEF8;color:#0B253C;display:flex;align-items:center;justify-content:center;padding:14px}
  .wrap{width:100%;max-width:900px;background:#fff;border-radius:18px;box-shadow:0 18px 46px rgba(11,60,97,.16);overflow:hidden;border:2px solid #B7D8EC}
  .hud{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 16px;background:#F3F9FD;border-bottom:1px solid #D7E8F3}
  .hud h1{margin:0;font-size:16px;color:#0B3C61}
  .hud-right{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:13px;font-weight:700}
  .btn{cursor:pointer;border:1px solid #C5DCEB;background:#fff;color:#0B3C61;border-radius:8px;padding:6px 12px;font-weight:700;font-size:12.5px}
  .btn:hover{border-color:#0B3C61;background:#EAF4FB}
  .btn-yel{background:#F6C83E;border-color:#E0B228;color:#0F2940}
  .river{position:relative;height:390px;background:linear-gradient(180deg,#25C4AB 0%,#138D84 62%,#0B5C59 100%);overflow:hidden}
  .finish-line{position:absolute;top:0;bottom:0;right:66px;width:4px;border-right:3px dashed rgba(255,255,255,.55);pointer-events:none}
  .worm{position:absolute;right:50px;top:50%;transform:translate3d(0,-50%,0) scale(0);transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .3s;font-size:28px;z-index:4;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(0,0,0,.25))}
  .worm.show{transform:translate3d(0,-50%,0) scale(1)}
  .fish-node{position:absolute;left:12px;display:flex;align-items:center;gap:5px;will-change:transform;z-index:2;pointer-events:none}
  .fish-node.winner{z-index:5;filter:drop-shadow(0 0 8px #F6C83E)}
  .fish-tag{background:rgba(255,255,255,.92);color:#0B253C;border-radius:999px;padding:1px 7px;font-size:11px;font-weight:800;white-space:nowrap;max-width:92px;overflow:hidden;text-overflow:ellipsis;box-shadow:0 2px 6px rgba(0,0,0,.15)}
  .bar-bottom{padding:10px 16px;background:#F5FAFE;border-top:1px solid #D7E8F3;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
  .modal-bg{position:fixed;inset:0;background:rgba(11,60,97,.55);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:16px;z-index:20}
  .modal-bg.open{display:flex}
  .modal-card{width:100%;max-width:520px;background:#fff;border-radius:18px;border:2px solid #186AA5;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.28)}
  .ans-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
  @media(max-width:520px){.ans-grid{grid-template-columns:1fr}}
  .ans-btn{cursor:pointer;border:2px solid #D7E8F3;background:#F8FBFE;border-radius:10px;padding:9px 12px;text-align:left;font-weight:700;font-size:13.5px;color:#0B253C;transition:all .18s}
  .ans-btn:hover{border-color:#0B3C61;background:#EAF4FB}
  .ans-btn.ok{border-color:#128773;background:#DCFCE7;color:#0F5132}
  .ans-btn.err{border-color:#D6453D;background:#FEE2E2;color:#7F1D1D}
  .roster-box{padding:12px 16px;background:#EFF7FD;border-bottom:1px solid #D7E8F3;display:none}
  .roster-box.open{display:block}
  textarea{width:100%;border:1px solid #C5DCEB;border-radius:8px;padding:8px;font-family:inherit;font-size:13px}
</style>
</head>
<body>
<div class="wrap">
  <div class="hud">
    <h1>🐟 Đua cá lớp học · EduTech 4 ULIS</h1>
    <div class="hud-right">
      <span id="stage-lbl">Chặng 1/6</span>
      <button class="btn" id="roster-btn" type="button">👥 Đổi tên cá (<span id="fish-cnt"></span>)</button>
      <button class="btn" id="mute-btn" type="button">🔊 Âm thanh</button>
      <button class="btn" id="restart-btn" type="button">↻ Chơi lại</button>
    </div>
  </div>

  <div class="roster-box" id="roster-box">
    <div style="font-size:12.5px;font-weight:700;margin-bottom:6px;color:#0B3C61">Dán danh sách tên học sinh (mỗi dòng 1 tên, tối thiểu 1 – tối đa 40):</div>
    <textarea id="roster-input" rows="4"></textarea>
    <div style="margin-top:8px;display:flex;gap:8px;align-items:center">
      <button class="btn btn-yel" id="apply-roster" type="button">🎲 Chia ngẫu nhiên lên đàn cá</button>
      <span id="roster-msg" style="font-size:12.5px;font-weight:700;color:#128773"></span>
    </div>
  </div>

  <div class="river" id="river">
    <div class="finish-line"></div>
    <div class="worm" id="worm">🪱</div>
    <div id="fish-layer"></div>
    <div id="podium-overlay" style="display:none;position:absolute;inset:0;background:rgba(8,46,66,.88);color:#fff;z-index:10;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center"></div>
  </div>

  <div class="bar-bottom">
    <div id="status-txt" style="font-size:13.5px;font-weight:700;color:#0B3C61">Sẵn sàng xuất phát! Bấm Bắt đầu để đàn cá tranh mồi.</div>
    <button class="btn btn-yel" id="start-btn" type="button">▶ Bắt đầu chặng 1</button>
  </div>
</div>

<div class="modal-bg" id="q-modal">
  <div class="modal-card">
    <div id="q-who" style="font-size:12.5px;font-weight:800;color:#128773;margin-bottom:4px"></div>
    <h3 id="q-title" style="margin:0;font-size:16px;color:#0B3C61"></h3>
    <div class="ans-grid" id="q-opts"></div>
    <div id="q-fb" style="margin-top:10px;font-size:13px;font-weight:700;min-height:18px"></div>
  </div>
</div>

<script>
  const QUESTIONS = ${safeJson(questions)};
  let INITIAL_NAMES = ${safeJson(fishNames)};
  ${buildAudioAndHelpers()}

  const MAX_STAGES = Math.min(6, QUESTIONS.length);
  const FISH_COLORS = ['#F97316','#0EA5E9','#F59E0B','#EC4899','#10B981','#8B5CF6','#EF4444','#14B8A6'];
  let stageIdx = 0;
  let racing = false;
  let fishes = [];
  let rafId = 0;
  let lockedPopup = false;

  const riverEl = document.getElementById('river');
  const layerEl = document.getElementById('fish-layer');
  const wormEl = document.getElementById('worm');
  const podiumEl = document.getElementById('podium-overlay');
  const modalEl = document.getElementById('q-modal');
  const startBtn = document.getElementById('start-btn');

  function makeFishSvg(color, compact) {
    const w = compact ? 28 : 38;
    const h = compact ? 18 : 24;
    return '<svg viewBox="0 0 60 36" width="'+w+'" height="'+h+'"><polygon points="15,18 1,6 1,30" fill="'+color+'"/><ellipse cx="34" cy="18" rx="22" ry="13" fill="'+color+'"/><circle cx="47" cy="15" r="3" fill="#fff"/><circle cx="48" cy="15" r="1.4" fill="#0B253C"/></svg>';
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildFishes(names) {
    const clean = names.map(function(n){return n.trim();}).filter(Boolean).slice(0, 40);
    const finalList = clean.length ? shuffle(clean) : ['Cá Vàng 1'];
    document.getElementById('fish-cnt').textContent = finalList.length;
    document.getElementById('roster-input').value = finalList.join('\\n');

    const riverH = 370;
    const compact = finalList.length > 16;
    layerEl.innerHTML = '';
    fishes = finalList.map(function(name, idx) {
      const rowY = 14 + ((idx + 0.5) / finalList.length) * (riverH - 28);
      const node = document.createElement('div');
      node.className = 'fish-node';
      node.innerHTML = '<span class="fish-tag" style="font-size:' + (compact ? '10px' : '11px') + '">' + escHtml(name) + '</span>' +
        makeFishSvg(FISH_COLORS[idx % FISH_COLORS.length], compact);
      node.style.top = (rowY - 11) + 'px';
      node.style.transform = 'translate3d(0px, 0px, 0px)';
      layerEl.appendChild(node);
      return {
        id: idx,
        name: name,
        score: 0,
        x: 0,
        baseY: rowY,
        phase: Math.random() * Math.PI * 2,
        el: node,
      };
    });
  }

  function resetPositions() {
    fishes.forEach(function(f) {
      f.x = 0;
      f.el.classList.remove('winner');
      f.el.style.transform = 'translate3d(0px, 0px, 0px)';
    });
  }

  function updateHud() {
    document.getElementById('stage-lbl').textContent = 'Chặng ' + Math.min(stageIdx + 1, MAX_STAGES) + '/' + MAX_STAGES;
    startBtn.textContent = racing ? 'Đang đua...' : '▶ Bắt đầu chặng ' + (stageIdx + 1);
    startBtn.disabled = racing || stageIdx >= MAX_STAGES;
  }

  function startRace() {
    if (racing || stageIdx >= MAX_STAGES) return;
    racing = true;
    updateHud();
    resetPositions();

    const riverW = riverEl.clientWidth || 840;
    const chosenIdx = Math.floor(Math.random() * fishes.length);
    const chosen = fishes[chosenIdx];
    const chosenW = chosen.el ? chosen.el.offsetWidth : 105;
    const targetX = Math.max(180, riverW - 66 - chosenW);

    wormEl.style.top = chosen.baseY + 'px';
    wormEl.classList.add('show');
    document.getElementById('status-txt').textContent = 'Đàn cá đang tăng tốc tranh mồi giun!';

    const speeds = fishes.map(function(_, idx) {
      return idx === chosenIdx ? 4.4 + Math.random() * 0.6 : 2.1 + Math.random() * 1.4;
    });

    let t = 0;
    function frame() {
      t += 0.14;
      let finished = false;
      for (let i = 0; i < fishes.length; i++) {
        const f = fishes[i];
        f.x += speeds[i] + Math.sin(t + f.phase) * 0.55;
        const bobY = Math.sin(t * 1.3 + f.phase) * 4;
        f.el.style.transform = 'translate3d(' + f.x.toFixed(1) + 'px, ' + bobY.toFixed(1) + 'px, 0)';
        if (i === chosenIdx && f.x >= targetX) {
          finished = true;
        }
      }
      if (finished) {
        cancelAnimationFrame(rafId);
        chosen.el.classList.add('winner');
        wormEl.classList.remove('show');
        sfxOk();
        document.getElementById('status-txt').textContent = '🪱 ' + chosen.name + ' đã đớp được mồi!';
        setTimeout(function() { openQuestionPopup(chosen); }, 420);
        return;
      }
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);
  }

  function openQuestionPopup(fish) {
    const q = QUESTIONS[stageIdx];
    lockedPopup = false;
    document.getElementById('q-who').textContent = 'Chặng ' + (stageIdx + 1) + '/' + MAX_STAGES + ' · 🐟 Cá đớp mồi: ' + fish.name;
    document.getElementById('q-title').textContent = q.question;
    document.getElementById('q-fb').textContent = '';
    const optsEl = document.getElementById('q-opts');
    optsEl.innerHTML = '';
    const LETTERS = ['A','B','C','D'];
    q.options.forEach(function(opt, idx) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ans-btn';
      b.textContent = LETTERS[idx] + '. ' + opt;
      b.onclick = function() {
        if (lockedPopup) return;
        lockedPopup = true;
        const fb = document.getElementById('q-fb');
        if (idx === q.answerIndex) {
          b.classList.add('ok');
          fish.score += 10;
          sfxOk();
          fb.style.color = '#128773';
          fb.textContent = '✓ Chính xác! +10 điểm cho ' + fish.name + '. ' + q.explanation;
        } else {
          b.classList.add('err');
          optsEl.children[q.answerIndex].classList.add('ok');
          sfxErr();
          fb.style.color = '#D6453D';
          fb.textContent = '✗ Chưa đúng! Đáp án đúng: ' + q.options[q.answerIndex];
        }
        setTimeout(function() {
          modalEl.classList.remove('open');
          stageIdx++;
          racing = false;
          if (stageIdx >= MAX_STAGES) {
            showPodium();
          } else {
            updateHud();
            startRace();
          }
        }, 1400);
      };
      optsEl.appendChild(b);
    });
    modalEl.classList.add('open');
  }

  function showPodium() {
    sfxWin();
    const sorted = fishes.slice().sort(function(a,b){return b.score - a.score;}).slice(0, 5);
    let rows = sorted.map(function(f, i) {
      return '<div style="margin:4px 0;font-size:14px"><b>#' + (i+1) + ' ' + escHtml(f.name) + '</b> — ' + f.score + ' điểm</div>';
    }).join('');
    podiumEl.innerHTML = '<div style="font-size:38px">🏆🐟🎉</div><h2 style="margin:6px 0 8px">Tổng kết 6 chặng Đua cá</h2>' + rows +
      '<button class="btn btn-yel" style="margin-top:14px" onclick="restartAll()">↻ Đua lượt mới</button>';
    podiumEl.style.display = 'flex';
    startBtn.disabled = true;
  }

  window.restartAll = function() {
    cancelAnimationFrame(rafId);
    racing = false;
    stageIdx = 0;
    podiumEl.style.display = 'none';
    modalEl.classList.remove('open');
    fishes.forEach(function(f){ f.score = 0; });
    resetPositions();
    updateHud();
    document.getElementById('status-txt').textContent = 'Sẵn sàng xuất phát! Bấm Bắt đầu để đàn cá tranh mồi.';
  };

  document.getElementById('roster-btn').onclick = function() {
    document.getElementById('roster-box').classList.toggle('open');
  };
  document.getElementById('apply-roster').onclick = function() {
    const raw = document.getElementById('roster-input').value.split(/[\\n,]+/);
    INITIAL_NAMES = raw;
    buildFishes(raw);
    window.restartAll();
    document.getElementById('roster-msg').textContent = 'Đã chia ngẫu nhiên ' + fishes.length + ' chú cá!';
  };
  document.getElementById('mute-btn').onclick = function() {
    muted = !muted;
    this.textContent = muted ? '🔇 Đã tắt âm' : '🔊 Âm thanh';
  };
  document.getElementById('restart-btn').onclick = window.restartAll;
  startBtn.onclick = startRace;

  buildFishes(INITIAL_NAMES);
  updateHud();
</script>
</body>
</html>`;
}

/* =========================================================
   2. STANDALONE HTML: RỒNG RẮN LÊN MÂY (SMOOTH SNAKE & LADDER)
   ========================================================= */
function buildSnakeLadderHtml(questions: GamificationQuestion[]): string {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>${TITLES.snake_ladder}</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;font-family:'Be Vietnam Pro',system-ui,-apple-system,sans-serif;background:#E5F2FA;color:#0B253C;display:flex;align-items:center;justify-content:center;padding:14px}
  .wrap{width:100%;max-width:920px;background:#fff;border-radius:18px;box-shadow:0 18px 46px rgba(11,60,97,.16);overflow:hidden;border:2px solid #B7D8EC}
  .hud{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 16px;background:#F3F9FD;border-bottom:1px solid #D7E8F3}
  .hud h1{margin:0;font-size:16px;color:#0B3C61}
  .btn{cursor:pointer;border:1px solid #C5DCEB;background:#fff;color:#0B3C61;border-radius:8px;padding:6px 12px;font-weight:700;font-size:12.5px}
  .btn-yel{background:#F6C83E;border-color:#E0B228;color:#0F2940}
  .main-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:14px;padding:14px}
  @media(max-width:740px){.main-grid{grid-template-columns:1fr}}
  .board-wrap{position:relative;aspect-ratio:6/5;border-radius:14px;overflow:hidden;border:2px solid #9AC4DF;background:#F8FBFE}
  .cells{display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(5,1fr);width:100%;height:100%}
  .cell{border:1px solid rgba(11,60,97,.12);padding:3px 5px;font-size:11px;font-weight:800;display:flex;flex-direction:column;justify-content:space-between}
  .pawn{position:absolute;width:24px;height:24px;border-radius:50%;border:2px solid #fff;color:#fff;font-size:10px;font-weight:900;display:grid;place-items:center;box-shadow:0 3px 8px rgba(0,0,0,.3);transition:left .65s cubic-bezier(.22,1,.36,1),top .65s cubic-bezier(.22,1,.36,1);z-index:4;transform:translate(-50%,-50%)}
  .dice-box{width:54px;height:54px;border-radius:12px;background:#fff;border:2px solid #0B3C61;display:grid;place-items:center;font-size:24px;font-weight:900;color:#0B3C61;transition:transform .45s ease}
  .dice-box.spin{transform:rotate(360deg) scale(1.1)}
  .opt-btn{width:100%;cursor:pointer;border:1.5px solid #C5DCEB;background:#F8FBFE;border-radius:9px;padding:8px 10px;text-align:left;font-weight:700;font-size:13px;margin-bottom:6px;transition:all .15s}
  .opt-btn:hover{border-color:#0B3C61;background:#EAF4FB}
  .opt-btn.ok{border-color:#128773;background:#DCFCE7;color:#0F5132}
  .opt-btn.err{border-color:#D6453D;background:#FEE2E2;color:#7F1D1D}
  .team-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}
  .team-btn{cursor:pointer;border:0;border-radius:10px;padding:8px;color:#fff;font-weight:800;font-size:13px;transition:transform .15s}
  .team-btn:hover{transform:translateY(-2px)}
</style>
</head>
<body>
<div class="wrap">
  <div class="hud">
    <h1>🐍 Rồng rắn lên mây · EduTech 4 ULIS</h1>
    <div style="display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700">
      <span id="turn-lbl">Lượt 1/6</span>
      <button class="btn" id="mute-btn" type="button">🔊 Âm thanh</button>
      <button class="btn" id="restart-btn" type="button">↻ Chơi lại</button>
    </div>
  </div>
  <div class="main-grid">
    <div class="board-wrap" id="board">
      <div class="cells" id="cells"></div>
      <svg viewBox="0 0 600 500" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2">
        <!-- Ladders -->
        <line x1="250" y1="450" x2="450" y2="350" stroke="#B45309" stroke-width="6" stroke-dasharray="10 8"/>
        <line x1="450" y1="350" x2="150" y2="150" stroke="#15803D" stroke-width="6" stroke-dasharray="10 8"/>
        <!-- Snakes -->
        <path d="M150 250 Q230 320 250 350" fill="none" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/>
        <path d="M350 50 Q420 120 350 250" fill="none" stroke="#7C3AED" stroke-width="6" stroke-linecap="round"/>
      </svg>
      <div id="pawns"></div>
    </div>
    <div id="ctrl-panel" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px"></div>
  </div>
</div>
<script>
  const QUESTIONS = ${safeJson(questions)};
  ${buildAudioAndHelpers()}
  const MAX_TURNS = Math.min(6, QUESTIONS.length);
  const LADDERS = {3:11, 11:20, 15:26};
  const SNAKES = {16:9, 22:14, 28:18};
  const TEAM_COLORS = ['#EF4444','#2563EB','#10B981','#D97706'];
  let pos = [1,1,1,1];
  let turn = 0, phase = 'roll', diceVal = 0, answeredOk = false;

  function cellCenterPercent(num) {
    const idx = Math.max(0, Math.min(29, num - 1));
    const rowFromBottom = Math.floor(idx / 6);
    const colRaw = idx % 6;
    const col = rowFromBottom % 2 === 0 ? colRaw : 5 - colRaw;
    const rowFromTop = 4 - rowFromBottom;
    return { x: ((col + 0.5) / 6) * 100, y: ((rowFromTop + 0.5) / 5) * 100 };
  }

  function buildBoard() {
    const cellsEl = document.getElementById('cells');
    cellsEl.innerHTML = '';
    for (let rTop = 0; rTop < 5; rTop++) {
      const rBot = 4 - rTop;
      for (let c = 0; c < 6; c++) {
        const colIdx = rBot % 2 === 0 ? c : 5 - c;
        const num = rBot * 6 + colIdx + 1;
        const d = document.createElement('div');
        d.className = 'cell';
        d.style.background = (num % 2 === 0) ? '#FEF9C3' : '#E0F2FE';
        let badge = '';
        if (LADDERS[num]) badge = '<span style="color:#15803D;font-size:10px">🪜→'+LADDERS[num]+'</span>';
        if (SNAKES[num]) badge = '<span style="color:#DC2626;font-size:10px">🐍→'+SNAKES[num]+'</span>';
        d.innerHTML = '<span>'+num+'</span>' + badge;
        cellsEl.appendChild(d);
      }
    }
    const pawnsEl = document.getElementById('pawns');
    pawnsEl.innerHTML = '';
    const offsets = [[-8,-8],[8,-8],[-8,8],[8,8]];
    for (let i = 0; i < 4; i++) {
      const p = document.createElement('div');
      p.className = 'pawn';
      p.id = 'pawn-' + i;
      p.style.background = TEAM_COLORS[i];
      p.textContent = 'T' + (i + 1);
      const pt = cellCenterPercent(pos[i]);
      p.style.left = 'calc(' + pt.x + '% + ' + offsets[i][0] + 'px)';
      p.style.top = 'calc(' + pt.y + '% + ' + offsets[i][1] + 'px)';
      pawnsEl.appendChild(p);
    }
  }

  function updatePawns() {
    const offsets = [[-8,-8],[8,-8],[-8,8],[8,8]];
    for (let i = 0; i < 4; i++) {
      const p = document.getElementById('pawn-' + i);
      const pt = cellCenterPercent(pos[i]);
      p.style.left = 'calc(' + pt.x + '% + ' + offsets[i][0] + 'px)';
      p.style.top = 'calc(' + pt.y + '% + ' + offsets[i][1] + 'px)';
    }
  }

  function renderCtrl() {
    document.getElementById('turn-lbl').textContent = 'Lượt ' + Math.min(turn + 1, MAX_TURNS) + '/' + MAX_TURNS;
    const panel = document.getElementById('ctrl-panel');
    const scoreRow = '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">' +
      pos.map(function(p, i){
        return '<div style="border-radius:8px;padding:6px;text-align:center;color:#fff;font-size:11.5px;font-weight:800;background:'+TEAM_COLORS[i]+'">Team '+(i+1)+'<br>Ô '+p+'</div>';
      }).join('') + '</div>';

    if (turn >= MAX_TURNS) {
      const best = Math.max.apply(null, pos);
      const winners = pos.map(function(p,i){return p===best?'Team '+(i+1):null;}).filter(Boolean).join(', ');
      panel.innerHTML = scoreRow +
        '<div style="background:#DCFCE7;border:1.5px solid #16A34A;border-radius:12px;padding:18px;text-align:center">' +
          '<div style="font-size:32px">🏆🎲</div><h3 style="margin:6px 0;color:#0F5132">' + winners + ' chiến thắng!</h3>' +
          '<p style="font-size:13px">Đi xa nhất tới ô số ' + best + '/30.</p>' +
          '<button class="btn btn-yel" onclick="restartAll()">↻ Chơi lại</button>' +
        '</div>';
      return;
    }

    const q = QUESTIONS[turn];
    let bodyHtml = '';
    if (phase === 'roll') {
      bodyHtml = '<div style="display:flex;align-items:center;gap:12px;background:#F3F9FD;border:1px solid #C5DCEB;border-radius:12px;padding:12px">' +
        '<div class="dice-box" id="dice-el">🎲</div>' +
        '<div><div style="font-weight:800;font-size:14px;margin-bottom:6px">Bấm tung xúc xắc cho lượt '+(turn+1)+'</div>' +
        '<button class="btn btn-yel" onclick="rollDice()">🎲 Tung xúc xắc</button></div></div>';
    } else {
      const opts = q.options.map(function(o, idx){
        const cls = answeredOk && idx === q.answerIndex ? 'ok' : '';
        return '<button type="button" class="opt-btn '+cls+'" onclick="pickAns('+idx+',this)">'+escHtml(o)+'</button>';
      }).join('');
      const teamPick = answeredOk
        ? '<div style="margin-top:8px;padding:10px;background:#EFFDF5;border:1px solid #128773;border-radius:10px"><div style="font-size:12.5px;font-weight:800;color:#0F5146">✓ Chọn Team trả lời đúng để đi +' + diceVal + ' bước:</div><div class="team-grid">' +
          [0,1,2,3].map(function(ti){return '<button class="team-btn" style="background:'+TEAM_COLORS[ti]+'" onclick="awardTeam('+ti+')">Team '+(ti+1)+'</button>';}).join('') + '</div></div>'
        : '';
      bodyHtml = '<div style="background:#F8FBFE;border:1px solid #C5DCEB;border-radius:12px;padding:12px">' +
        '<div style="font-size:12px;font-weight:800;color:#128773;margin-bottom:4px">🎲 Xúc xắc: +' + diceVal + ' bước · ' + escHtml(q.sourceTag) + '</div>' +
        '<div style="font-size:14.5px;font-weight:800;margin-bottom:8px">' + escHtml(q.question) + '</div>' + opts + teamPick + '</div>';
    }
    panel.innerHTML = scoreRow + bodyHtml;
  }

  window.rollDice = function() {
    const el = document.getElementById('dice-el');
    if (el) el.classList.add('spin');
    sfxTick();
    diceVal = 1 + Math.floor(Math.random() * 6);
    setTimeout(function() {
      phase = 'question';
      answeredOk = false;
      renderCtrl();
    }, 450);
  };

  window.pickAns = function(idx, btn) {
    if (answeredOk) return;
    if (idx === QUESTIONS[turn].answerIndex) {
      answeredOk = true;
      sfxOk();
      renderCtrl();
    } else {
      btn.classList.add('err');
      sfxErr();
    }
  };

  window.awardTeam = function(ti) {
    let target = Math.min(30, pos[ti] + diceVal);
    pos[ti] = target;
    updatePawns();
    sfxOk();
    setTimeout(function() {
      if (LADDERS[pos[ti]]) { pos[ti] = LADDERS[pos[ti]]; updatePawns(); sfxOk(); }
      else if (SNAKES[pos[ti]]) { pos[ti] = SNAKES[pos[ti]]; updatePawns(); sfxErr(); }
      setTimeout(function() {
        turn++;
        phase = 'roll';
        answeredOk = false;
        if (turn >= MAX_TURNS) sfxWin();
        renderCtrl();
      }, 850);
    }, 650);
  };

  window.restartAll = function() {
    pos = [1,1,1,1]; turn = 0; phase = 'roll'; diceVal = 0; answeredOk = false;
    updatePawns(); renderCtrl();
  };
  document.getElementById('mute-btn').onclick = function() { muted = !muted; this.textContent = muted ? '🔇 Đã tắt âm' : '🔊 Âm thanh'; };
  document.getElementById('restart-btn').onclick = window.restartAll;

  buildBoard();
  renderCtrl();
</script>
</body>
</html>`;
}

/* =========================================================
   3. STANDALONE HTML: AI LÀ NGƯỜI MAY MẮN (SMOOTH LUCKY WHEEL)
   ========================================================= */
function buildLuckyWheelHtml(questions: GamificationQuestion[]): string {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>${TITLES.lucky_wheel}</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;font-family:'Be Vietnam Pro',system-ui,-apple-system,sans-serif;background:#E5F2FA;color:#0B253C;display:flex;align-items:center;justify-content:center;padding:14px}
  .wrap{width:100%;max-width:900px;background:#fff;border-radius:18px;box-shadow:0 18px 46px rgba(11,60,97,.16);overflow:hidden;border:2px solid #B7D8EC}
  .hud{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 16px;background:#F3F9FD;border-bottom:1px solid #D7E8F3}
  .hud h1{margin:0;font-size:16px;color:#0B3C61}
  .btn{cursor:pointer;border:1px solid #C5DCEB;background:#fff;color:#0B3C61;border-radius:8px;padding:6px 12px;font-weight:700;font-size:12.5px}
  .btn-yel{background:#F6C83E;border-color:#E0B228;color:#0F2940}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px;align-items:center}
  @media(max-width:720px){.grid{grid-template-columns:1fr}}
  .wheel-box{position:relative;width:270px;height:270px;margin:0 auto}
  .pointer{position:absolute;top:-10px;left:50%;transform:translateX(-50%);font-size:26px;z-index:5;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}
  .wheel-svg{width:100%;height:100%;transition:transform 3.2s cubic-bezier(.12,.85,.18,1)}
  .opt-btn{width:100%;cursor:pointer;border:1.5px solid #C5DCEB;background:#F8FBFE;border-radius:9px;padding:8px 10px;text-align:left;font-weight:700;font-size:13px;margin-bottom:6px}
  .opt-btn.ok{border-color:#128773;background:#DCFCE7;color:#0F5132}
  .opt-btn.err{border-color:#D6453D;background:#FEE2E2;color:#7F1D1D}
  .team-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}
  .team-btn{cursor:pointer;border:0;border-radius:10px;padding:8px;color:#fff;font-weight:800;font-size:13px}
</style>
</head>
<body>
<div class="wrap">
  <div class="hud">
    <h1>🎡 Ai là người may mắn · EduTech 4 ULIS</h1>
    <div style="display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700">
      <span id="turn-lbl">Lượt 1/6</span>
      <button class="btn" id="mute-btn" type="button">🔊 Âm thanh</button>
      <button class="btn" id="restart-btn" type="button">↻ Chơi lại</button>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:12px 16px 0" id="scores"></div>
  <div class="grid">
    <div class="wheel-box">
      <div class="pointer">🔻</div>
      <svg id="wheel-svg" class="wheel-svg" viewBox="0 0 200 200"></svg>
    </div>
    <div id="panel"></div>
  </div>
</div>
<script>
  const QUESTIONS = ${safeJson(questions)};
  ${buildAudioAndHelpers()}
  const MAX_TURNS = Math.min(6, QUESTIONS.length);
  const PRIZES = [1, 2, 4, 6, 8, 10];
  const W_COLORS = ['#F59E0B','#10B981','#3B82F6','#EC4899','#8B5CF6','#EF4444'];
  const T_COLORS = ['#EF4444','#2563EB','#10B981','#D97706'];
  let money = [0,0,0,0];
  let turn = 0, phase = 'question', wheelAngle = 0, wonPrize = 0;

  function drawWheel() {
    const svg = document.getElementById('wheel-svg');
    let html = '';
    for (let i = 0; i < 6; i++) {
      const a0 = (i * 60 - 90) * Math.PI / 180;
      const a1 = ((i + 1) * 60 - 90) * Math.PI / 180;
      const x0 = 100 + 94 * Math.cos(a0), y0 = 100 + 94 * Math.sin(a0);
      const x1 = 100 + 94 * Math.cos(a1), y1 = 100 + 94 * Math.sin(a1);
      const mid = ((i * 60 + 30) - 90) * Math.PI / 180;
      const tx = 100 + 62 * Math.cos(mid), ty = 100 + 62 * Math.sin(mid);
      html += '<path d="M100,100 L'+x0+','+y0+' A94,94 0 0,1 '+x1+','+y1+' Z" fill="'+W_COLORS[i]+'" stroke="#fff" stroke-width="2"/>';
      html += '<text x="'+tx+'" y="'+(ty+5)+'" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">$'+PRIZES[i]+'</text>';
    }
    html += '<circle cx="100" cy="100" r="18" fill="#0B3C61" stroke="#fff" stroke-width="3"/>';
    svg.innerHTML = html;
  }

  function renderScores() {
    document.getElementById('scores').innerHTML = money.map(function(m, i){
      return '<div style="border-radius:10px;padding:7px;text-align:center;color:#fff;font-size:12.5px;font-weight:800;background:'+T_COLORS[i]+'">Team '+(i+1)+': $'+m+'</div>';
    }).join('');
  }

  function renderPanel() {
    document.getElementById('turn-lbl').textContent = 'Lượt ' + Math.min(turn + 1, MAX_TURNS) + '/' + MAX_TURNS;
    renderScores();
    const panel = document.getElementById('panel');

    if (turn >= MAX_TURNS) {
      const best = Math.max.apply(null, money);
      const winners = money.map(function(m,i){return m===best?'Team '+(i+1):null;}).filter(Boolean).join(', ');
      panel.innerHTML = '<div style="background:#DCFCE7;border:1.5px solid #16A34A;border-radius:14px;padding:20px;text-align:center">' +
        '<div style="font-size:36px">🏆💵🎉</div><h3 style="margin:6px 0;color:#0F5132">' + winners + ' chiến thắng!</h3>' +
        '<p style="font-size:14px">Tổng tiền cao nhất: <b>$' + best + '</b></p>' +
        '<button class="btn btn-yel" onclick="restartAll()">↻ Chơi lại</button></div>';
      return;
    }

    const q = QUESTIONS[turn];
    if (phase === 'question') {
      panel.innerHTML = '<div style="background:#F8FBFE;border:1px solid #C5DCEB;border-radius:12px;padding:14px">' +
        '<div style="font-size:12px;font-weight:800;color:#128773;margin-bottom:4px">Trả lời đúng để mở khóa quay · ' + escHtml(q.sourceTag) + '</div>' +
        '<div style="font-size:15px;font-weight:800;margin-bottom:10px">' + escHtml(q.question) + '</div>' +
        q.options.map(function(o, idx){
          return '<button type="button" class="opt-btn" onclick="pickAns('+idx+',this)">'+escHtml(o)+'</button>';
        }).join('') + '</div>';
    } else if (phase === 'spin') {
      panel.innerHTML = '<div style="background:#FFFBEB;border:1.5px solid #F6C83E;border-radius:12px;padding:18px;text-align:center">' +
        '<div style="font-size:14px;font-weight:800;color:#0B3C61;margin-bottom:10px">✓ Chính xác! Bấm quay để nhận tiền thưởng ($1–$10)</div>' +
        '<button class="btn btn-yel" onclick="spinWheel()">🎡 Quay ngay!</button></div>';
    } else if (phase === 'award') {
      panel.innerHTML = '<div style="background:#EFFDF5;border:1.5px solid #128773;border-radius:12px;padding:14px">' +
        '<div style="font-size:15px;font-weight:800;color:#0F5146;margin-bottom:6px">💵 Trúng thưởng +$' + wonPrize + '! Chọn Team nhận tiền:</div>' +
        '<div class="team-grid">' + [0,1,2,3].map(function(ti){
          return '<button class="team-btn" style="background:'+T_COLORS[ti]+'" onclick="giveMoney('+ti+')">Team '+(ti+1)+' (+$'+wonPrize+')</button>';
        }).join('') + '</div></div>';
    }
  }

  window.pickAns = function(idx, btn) {
    if (phase !== 'question') return;
    if (idx === QUESTIONS[turn].answerIndex) {
      btn.classList.add('ok');
      sfxOk();
      setTimeout(function() { phase = 'spin'; renderPanel(); }, 450);
    } else {
      btn.classList.add('err');
      sfxErr();
    }
  };

  window.spinWheel = function() {
    if (phase !== 'spin') return;
    phase = 'spinning';
    const prizeIdx = Math.floor(Math.random() * 6);
    wonPrize = PRIZES[prizeIdx];
    const centerOfSlice = prizeIdx * 60 + 30;
    const neededMod = (360 - centerOfSlice) % 360;
    const currentMod = ((wheelAngle % 360) + 360) % 360;
    const delta = ((neededMod - currentMod + 360) % 360) + 1440;
    wheelAngle += delta;
    document.getElementById('wheel-svg').style.transform = 'rotate(' + wheelAngle + 'deg)';
    sfxTick();
    setTimeout(function() {
      sfxOk();
      phase = 'award';
      renderPanel();
    }, 3250);
  };

  window.giveMoney = function(ti) {
    money[ti] += wonPrize;
    sfxOk();
    turn++;
    phase = 'question';
    if (turn >= MAX_TURNS) sfxWin();
    renderPanel();
  };

  window.restartAll = function() {
    money = [0,0,0,0]; turn = 0; phase = 'question'; wonPrize = 0;
    renderPanel();
  };
  document.getElementById('mute-btn').onclick = function() { muted = !muted; this.textContent = muted ? '🔇 Đã tắt âm' : '🔊 Âm thanh'; };
  document.getElementById('restart-btn').onclick = window.restartAll;

  drawWheel();
  renderPanel();
</script>
</body>
</html>`;
}

export function downloadStandaloneHtmlGame(
  templateId: GamificationTemplateId,
  questions: GamificationQuestion[],
  fishNames: string[] = []
): string {
  const html =
    templateId === 'fish_race'
      ? buildFishRaceHtml(questions, fishNames)
      : templateId === 'snake_ladder'
      ? buildSnakeLadderHtml(questions)
      : buildLuckyWheelHtml(questions);

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const fileName = FILE_NAMES[templateId];
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return fileName;
}
