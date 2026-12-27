/* ============================================================================
   Effective Presentation Skills — Cute Fox (Head-Only) Interactive Engine
   Exact Proven Arabic-Platform Layout · Warm Cohesive Fox Theme · Zero Flicker
   - Cute Symmetrical Fox Head SVG Mascot (No Full Body!)
   - Winding Stepping-Stones Path + 5 Harmonious Warm Fox Unit Banners
   - Instant-Click Grading (Zero Confirm Button) + Zero Hearts + Live Combo
   - Study Hub: Exam Radar · 5 Study Chapters · Essay Bank (2 of 3) · Compare Lab
   - Official 50-Mark Final Exam Simulator (20 T/F + 20 MCQ + Choose 2 of 3 Essay)
   ============================================================================ */
(() => {
  'use strict';
  const DATA = window.COURSE_DATA;
  const STORAGE_KEY = 'effpres_riwaq_v1';

  const UNIT_COLORS = ['fox', 'amber', 'rust', 'cocoa', 'moss'];
  const ALL_LESSONS = DATA.units.flatMap((u, ui) => {
    const uColor = UNIT_COLORS[ui % UNIT_COLORS.length];
    return u.lessons.map(l => ({
      ...l,
      unitId: u.id,
      unitColor: uColor,
      unitTitle: u.title,
      unitLecture: u.lecture
    }));
  });

  const QUESTION_MAP = {};
  DATA.units.forEach((u, ui) => {
    const uColor = UNIT_COLORS[ui % UNIT_COLORS.length];
    u.lessons.forEach(l => {
      [...(l.questions || []), ...(l.drills || [])].forEach(q => {
        QUESTION_MAP[q.id] = { ...q, lessonId: l.id, unitId: u.id, unitColor: uColor, unitLecture: u.lecture, unitTitle: u.title };
      });
    });
  });

  // ---- Crisp Inline SVG Icon Dictionary (Zero Emojis!) ----
  const IC = {
    path: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    trophy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    flame: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.7 3.2-1.8 5.2-3 7-1 1.6-1.4 3.4-.7 5.2.9 2.3 3.2 3.8 5.7 3.3 2.7-.5 4.5-3.1 4-6-.4-2.2-1.9-3.9-2.2-6.1C18.8 7 21 10.2 21 14a9 9 0 1 1-18 0c0-4.4 3.4-8.8 9-12z"/></svg>',
    bolt: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
    check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    star: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    pen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    spark: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
    bulb: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    vol: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    mute: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    gear: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    refresh: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
  };

  // ---- Classic Cartoon Fox Mascot (Body Emerging Inside Circle Badge, Ears Popping Freely Outside!) ----
  let _foxClipUid = 0;
  function foxSVG(mood = 'idle', size = 56, animate = false) {
    const cid = ++_foxClipUid;
    const isHappy = mood === 'happy';
    const isOops  = mood === 'oops';
    const isWin   = mood === 'win';
    const animCls = animate && (isHappy || isWin) ? 'anim-hop' : '';

    const leftEarRot  = isOops ? 'rotate(-10 34 38)' : (isHappy || isWin ? 'rotate(-6 34 38)' : 'rotate(0 34 38)');
    const rightEarRot = isOops ? 'rotate(12 66 38)'  : (isHappy || isWin ? 'rotate(6 66 38)'  : 'rotate(0 66 38)');

    const eyes = (isHappy || isWin)
      ? `<path d="M34 54 Q39 47.5 44 54" stroke="#182026" stroke-width="3.4" fill="none" stroke-linecap="round"/>
         <path d="M56 54 Q61 47.5 66 54" stroke="#182026" stroke-width="3.4" fill="none" stroke-linecap="round"/>`
      : isOops
      ? `<circle cx="39" cy="53" r="4.8" fill="#182026"/><circle cx="61" cy="53" r="4.8" fill="#182026"/>
         <circle cx="40.5" cy="51.3" r="1.7" fill="#ffffff"/><circle cx="62.5" cy="51.3" r="1.7" fill="#ffffff"/>
         <path d="M33 45.5 L44 47.5 M67 45.5 L56 47.5" stroke="#182026" stroke-width="2.4" stroke-linecap="round"/>`
      : `<circle cx="39" cy="53" r="5" fill="#182026"/><circle cx="61" cy="53" r="5" fill="#182026"/>
         <circle cx="40.7" cy="51.2" r="1.9" fill="#ffffff"/><circle cx="62.7" cy="51.2" r="1.9" fill="#ffffff"/>`;

    const mouth = (isHappy || isWin)
      ? '<path d="M43.5 67.5 Q50 74.5 56.5 67.5" stroke="#182026" stroke-width="2.7" fill="none" stroke-linecap="round"/>'
      : isOops
      ? '<path d="M45 70.5 Q50 67 55 70.5" stroke="#182026" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
      : '<path d="M44.5 68.5 Q50 73.2 55.5 68.5" stroke="#182026" stroke-width="2.5" fill="none" stroke-linecap="round"/>';

    const crown = isWin
      ? `<path d="M40 27 L43 15 L50 22 L57 15 L60 27 Z" fill="#ffc800" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
         <circle cx="50" cy="23" r="2" fill="#e5484d"/>`
      : '';

    const ring = isHappy || isWin ? '#10b981' : (isOops ? '#f59e0b' : '#f27428');

    return `<svg class="${animCls}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" style="flex-shrink:0;overflow:visible">
      <defs>
        <clipPath id="fxBodyClip_${cid}">
          <circle cx="50" cy="58" r="37"/>
        </clipPath>
      </defs>
      <!-- Circle Badge Backdrop -->
      <circle cx="50" cy="58" r="37" fill="${ring}" fill-opacity="0.16"/>
      <!-- Lower Body / Shoulders Clipped Cleanly Inside the Circle -->
      <g clip-path="url(#fxBodyClip_${cid})">
        <path d="M22 97 C25 77, 38 72, 50 72 C62 72, 75 77, 78 97 Z" fill="#f27428" stroke="#1e1a18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M38 75 L44.5 89 L50 85 L55.5 89 L62 75 Z" fill="#fff8f0" stroke="#1e1a18" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <!-- Crisp Subtle Circle Rim -->
      <circle cx="50" cy="58" r="37" fill="none" stroke="${ring}" stroke-opacity="0.34" stroke-width="2"/>
      <!-- Expressive Tilting Cartoon Fox Ears (Popping Freely Outside the Circle!) -->
      <g transform="${leftEarRot}">
        <path d="M24 48 L21 15 C21 12.5, 24.5 11.5, 26.5 13.5 L45 31 Z" fill="#f27428" stroke="#1e1a18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M21 15 C21 12.5, 24.5 11.5, 26.5 13.5 L32 19 C28 20, 24.5 22, 22.3 25.5 Z" fill="#231e1c"/>
        <path d="M27.5 42 L26 22 L39 33.5 Z" fill="#ffe7cc"/>
      </g>
      <g transform="${rightEarRot}">
        <path d="M76 48 L79 15 C79 12.5, 75.5 11.5, 73.5 13.5 L55 31 Z" fill="#f27428" stroke="#1e1a18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M79 15 C79 12.5, 75.5 11.5, 73.5 13.5 L68 19 C72 20, 75.5 22, 77.7 25.5 Z" fill="#231e1c"/>
        <path d="M72.5 42 L74 22 L61 33.5 Z" fill="#ffe7cc"/>
      </g>
      ${crown}
      <!-- Bold-Outlined Cartoon Fox Head -->
      <path d="M50 28 C66 28, 77 37, 79 51 L84 56 L79 60 C74 71, 63 77, 50 78 C37 77, 26 71, 21 60 L16 56 L21 51 C23 37, 34 28, 50 28 Z" fill="#f27428" stroke="#1e1a18" stroke-width="3" stroke-linejoin="round"/>
      <!-- Signature Cream Fox Cheeks & Muzzle -->
      <path d="M21.5 60 C29 53, 38 54, 45 60 L50 64 L55 60 C62 54, 71 53, 78.5 60 C73 70, 62 76.5, 50 77.5 C38 76.5, 27 70, 21.5 60 Z" fill="#fff8f0"/>
      <path d="M21 60 C26 71, 37 77, 50 78 C63 77, 74 71, 79 60" fill="none" stroke="#1e1a18" stroke-width="3" stroke-linecap="round"/>
      <!-- Soft Cartoon Cheeks -->
      <ellipse cx="30" cy="62" rx="4.8" ry="2.8" fill="#ff9ebb" opacity="0.58"/>
      <ellipse cx="70" cy="62" rx="4.8" ry="2.8" fill="#ff9ebb" opacity="0.58"/>
      <!-- Cartoon Eyes, Whiskers, Nose & Smile -->
      ${eyes}
      <path d="M18 59 L25 60.5 M18 64 L25 64" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
      <path d="M82 59 L75 60.5 M82 64 L75 64" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
      <path d="M45.5 61.5 C45.5 59.2, 54.5 59.2, 54.5 61.5 C54.5 64.2, 51.8 66.2, 50 66.2 C48.2 66.2, 45.5 64.2, 45.5 61.5 Z" fill="#182026"/>
      <ellipse cx="48.8" cy="61" rx="1.5" ry="0.7" fill="#ffffff" opacity="0.55"/>
      ${mouth}
    </svg>`;
  }

  // ---- Light Fox Reactions (No Answer Spoilers!) ----
  const OPINIONS = {
    mcq: [
      'اقرأ الاختيارات بهدوء.. الإجابة الصح واضحة بس محتاجة لمحة تركيز!',
      'سؤال امتحان كلاسيكي! فكّر بذكاء قبل ما تضغط.',
      'متأكد إنك هتجيبها من أول ضغطة!',
      'فكّر في القاعدة الأساسية.. الجملة فيها مفتاح الحل.'
    ],
    tf: [
      'صح ولا خطأ؟ احذر من الكلمات اللي بتعكس المعنى!',
      'اقرأ الجملة لآخر كلمة.. الفخ دايمًا مستخبي في النهاية.',
      'سؤال سريع وممتع! إيه رأيك في العبارة دي؟'
    ],
    drill: [
      'صياغة جديدة لنفس الفكرة! ورّيني تركيزك يا بطل.',
      'ده مستوى الامتحان الحقيقي.. خد نفس عميق واختار بذكاء!',
      'تحدي ذكي: نفس القاعدة بس بزاوية مختلفة!'
    ],
    pairs: [
      'وصّل كل مصطلح بالمعنى أو السمة الصحيحة! اضغط اليمين ثم اليسار (أو العكس).'
    ]
  };

  function pickOpinion(kind, seed) {
    const arr = OPINIONS[kind] || OPINIONS.mcq;
    return arr[Math.abs(seed) % arr.length];
  }

  // ---- Gentle Web Audio Effects (NO Speech TTS!) ----
  let audioCtx = null;
  function playTone(type) {
    if (!state.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const beep = (freq, start, dur, gain = 0.08, wave = 'sine') => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + start);
        g.gain.setValueAtTime(0.001, now + start);
        g.gain.exponentialRampToValueAtTime(gain, now + start + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(now + start); osc.stop(now + start + dur + 0.02);
      };
      if (type === 'ok')   { beep(523.25, 0, 0.11); beep(659.25, 0.08, 0.16); }
      if (type === 'no')   { beep(240, 0, 0.12, 0.07, 'triangle'); beep(195, 0.09, 0.18, 0.06, 'triangle'); }
      if (type === 'win')  { beep(523.25, 0, 0.11); beep(659.25, 0.09, 0.11); beep(783.99, 0.18, 0.14); beep(1046.5, 0.28, 0.28); }
      if (type === 'tap')  { beep(420, 0, 0.04, 0.035); }
    } catch {}
  }

  function burstConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const colors = ['#f97316', '#fb923c', '#fbbf24', '#ffedd5', '#10b981'];
    const parts = Array.from({ length: 64 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 3,
      size: 6 + Math.random() * 6,
      rot: Math.random() * 6,
      vrot: (Math.random() - 0.5) * 0.25,
      col: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.rot += p.vrot; p.life -= 0.014;
        if (p.life > 0) {
          alive = true;
          ctx.save(); ctx.globalAlpha = p.life; ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = p.col; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(tick);
  }

  function showXpToast(text) {
    const el = document.createElement('div');
    el.className = 'xp-toast';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ---- Persistent Application State ----
  const DEFAULT_STATE = {
    theme: 'dark',
    sound: true,
    fontLg: false,
    view: 'path',
    labTab: 'radar',
    guideCh: 'ch3',
    xp: 0,
    streak: 1,
    completedLessons: [],
    bestExamScore: null,
    mistakes: [],
    masteredCards: {},
    masteredEssays: {},
    revealedEssays: {},
    selfTest: false,
    revealedCards: {},
    compareIdx: 0,
    compareSolved: {},
    session: null,
    exam: null,
    resetStep: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw), resetStep: false };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  let lastNavKey = '';

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, resetStep: false }));
    } catch {}
  }

  function applyThemeAndFont() {
    document.documentElement.classList.toggle('light', state.theme === 'light');
    document.documentElement.classList.toggle('font-lg', !!state.fontLg);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#f6f6f5' : '#181a1d');
  }

  // ---- Lesson Session Builder ----
  function buildSteps(lesson) {
    const steps = [];
    if (lesson.teach) steps.push({ type: 'teach', data: lesson.teach });
    if (lesson.pairs && lesson.pairs.length) {
      const left = lesson.pairs.map((p, i) => ({ id: i, text: p.left }));
      const right = shuffle(lesson.pairs.map((p, i) => ({ id: i, text: p.right })));
      steps.push({ type: 'pairs', left, right, matched: [], selL: null, selR: null, badPair: null });
    }
    (lesson.questions || []).forEach((q, idx) => steps.push({ ...q, isDrill: false, seed: idx }));
    (lesson.drills || []).forEach((q, idx) => steps.push({ ...q, isDrill: true, seed: idx + 100 }));
    return steps;
  }

  function startLesson(lessonId) {
    const lesson = ALL_LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;
    playTone('tap');
    state.session = {
      lessonId,
      title: lesson.title,
      unitColor: lesson.unitColor,
      steps: buildSteps(lesson),
      idx: 0,
      answered: null,
      picked: null,
      showHint: false,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      totalGraded: 0,
      xpEarned: 0,
      done: false
    };
    state.view = 'lesson';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startMistakesSession() {
    if (!state.mistakes.length) return;
    playTone('tap');
    state.session = {
      lessonId: '__mistakes__',
      title: 'بنك أخطائي — مراجعة ذكية',
      unitColor: 'amber',
      steps: state.mistakes.map((m, i) => ({ ...m, seed: i })),
      idx: 0,
      answered: null,
      picked: null,
      showHint: false,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      totalGraded: 0,
      xpEarned: 0,
      done: false
    };
    state.view = 'lesson';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---- Official 50-Mark Final Exam Builder ----
  // Q1: 20 T/F (20 marks) + Q2: 20 MCQ (20 marks) + Q3: 3 Essays from Lec 3-6, Choose 2 (2 x 5 = 10 marks)
  function startMockExam() {
    playTone('tap');
    const tfPicked = [];
    const mcqPicked = [];

    const pickSmart = (arr, n) => {
      const hots = shuffle(arr.filter(x => x.hot));
      const rest = shuffle(arr.filter(x => !x.hot));
      return [...hots, ...rest].slice(0, n);
    };

    DATA.units.forEach(u => {
      const uQs = u.lessons.flatMap(l => [...(l.questions || []), ...(l.drills || [])]).map(q => ({
        ...q,
        source: `${u.lecture} · ${u.title}`
      }));
      tfPicked.push(...pickSmart(uQs.filter(q => q.type === 'tf'), 4));
      mcqPicked.push(...pickSmart(uQs.filter(q => q.type === 'mcq'), 4));
    });

    const allTF = shuffle(Object.values(QUESTION_MAP).filter(q => q.type === 'tf'));
    const allMCQ = shuffle(Object.values(QUESTION_MAP).filter(q => q.type === 'mcq'));
    for (const q of allTF) {
      if (tfPicked.length >= 20) break;
      if (!tfPicked.some(x => x.id === q.id)) tfPicked.push({ ...q, source: `${q.unitLecture} · ${q.unitTitle}` });
    }
    for (const q of allMCQ) {
      if (mcqPicked.length >= 20) break;
      if (!mcqPicked.some(x => x.id === q.id)) mcqPicked.push({ ...q, source: `${q.unitLecture} · ${q.unitTitle}` });
    }

    const q1 = shuffle(tfPicked.slice(0, 20)).map(q => ({ ...q, sec: 1, cat: 'السؤال الأول: صح أم خطأ (20 درجة)' }));
    const q2 = shuffle(mcqPicked.slice(0, 20)).map(q => ({ ...q, sec: 2, cat: 'السؤال الثاني: اختيار من متعدد (20 درجة)' }));

    // 3 Essay options from Lectures 3–6 ONLY (2 priority + 1 other)
    const golden = shuffle(DATA.essayBank.filter(e => e.priority));
    const others = shuffle(DATA.essayBank.filter(e => !e.priority));
    const essayChoices = shuffle([golden[0], golden[1], others[0]]);

    const q3 = {
      id: 'exam_essay_block',
      type: 'essayBlock',
      sec: 3,
      cat: 'السؤال الثالث: المقالي — اختر سؤالين فقط من 3 (10 درجات)',
      source: 'المحاضرات 3 إلى 6 فقط (لا مقالي من المحاضرة 7)',
      choices: essayChoices
    };

    state.exam = {
      questions: [...q1, ...q2, q3],
      idx: 0,
      answers: {},
      pickedEssays: [essayChoices[0].id, essayChoices[1].id],
      essayDrafts: {},
      essayGrades: {},
      submitted: false,
      paletteOpen: false
    };
    state.view = 'exam';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---- Header & Mobile Bottom Nav ----
  function renderHeader() {
    const h = document.getElementById('appHeader');
    if (state.view === 'lesson') { h.innerHTML = ''; return; }
    const tab = state.view;
    h.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand" data-act="go" data-v="path" role="button" tabindex="0">
            ${foxSVG('idle', 42)}
            <div>
              <div class="brand-title">مهارات العرض الفعال</div>
              <div class="brand-sub">مراجعة الفاينل · 50 درجة</div>
            </div>
          </div>
          <nav class="desktop-nav" aria-label="التنقل الرئيسي">
            <button class="nav-item ${tab === 'path' ? 'active' : ''}" data-act="go" data-v="path">${IC.path} المسار</button>
            <button class="nav-item ${tab === 'labs' ? 'active' : ''}" data-act="go" data-v="labs">${IC.book} الشرح والتدريبات</button>
            <button class="nav-item ${tab === 'exam' ? 'active' : ''}" data-act="go" data-v="exam">${IC.trophy} الامتحان النهائي</button>
          </nav>
          <div class="top-right">
            <span class="stat-inline amber" title="حماس الدراسة">${IC.flame} ${state.streak}</span>
            <span class="stat-inline fox" title="نقاط الخبرة">${IC.bolt} ${state.xp}</span>
            <button class="icon-btn ${tab === 'settings' ? 'active' : ''}" data-act="go" data-v="settings" title="الإعدادات" aria-label="الإعدادات">${IC.gear}</button>
          </div>
        </div>
      </header>
    `;
  }

  function renderMobileNav() {
    const n = document.getElementById('appNav');
    if (state.view === 'lesson') { n.innerHTML = ''; return; }
    const tab = state.view;
    n.innerHTML = `
      <nav class="mobile-nav" aria-label="تنقل الهاتف">
        <button class="mnav-btn ${tab === 'path' ? 'active' : ''}" data-act="go" data-v="path">${IC.path}<span>المسار</span></button>
        <button class="mnav-btn ${tab === 'labs' ? 'active' : ''}" data-act="go" data-v="labs">${IC.book}<span>الشرح والتدريبات</span></button>
        <button class="mnav-btn ${tab === 'exam' ? 'active' : ''}" data-act="go" data-v="exam">${IC.trophy}<span>الامتحان النهائي</span></button>
      </nav>
    `;
  }

  // ---- View 1: Duolingo Winding Stepping-Stones Learning Path ----
  function renderPath() {
    const doneSet = new Set(state.completedLessons);
    const total = ALL_LESSONS.length;
    const doneCount = doneSet.size;
    const pct = Math.round((doneCount / total) * 100);
    const nextLesson = ALL_LESSONS.find(l => !doneSet.has(l.id)) || ALL_LESSONS[0];
    const hasResume = state.session && !state.session.done && state.session.lessonId !== '__mistakes__';
    const shifts = [0, -56, -74, -36, 48, 70, 26];
    const chIds = ['ch3', 'ch4', 'ch5', 'ch6', 'ch7'];

    let unitsHtml = '';
    let globalIdx = 0;
    DATA.units.forEach((u, ui) => {
      const uColor = UNIT_COLORS[ui % UNIT_COLORS.length];
      const uDone = u.lessons.filter(l => doneSet.has(l.id)).length;
      const nodesHtml = u.lessons.map(l => {
        const isDone = doneSet.has(l.id);
        const isNext = !isDone && nextLesson && nextLesson.id === l.id;
        const shift = shifts[globalIdx % shifts.length];
        globalIdx++;
        const nodeCls = isDone ? 'done' : isNext ? `next-${uColor}` : '';
        return `
          <div class="node-wrap" style="--shift:${shift}px">
            ${isNext ? `<div class="start-bubble">ابدأ هنا</div>` : ''}
            <button class="path-node ${nodeCls}" data-act="startLesson" data-id="${l.id}" aria-label="${l.title}">
              ${isDone ? IC.check : IC.star}
            </button>
            <div style="text-align:center;margin-top:8px;max-width:225px">
              <div style="font-size:13.5px;font-weight:900;color:var(--text);line-height:1.4">${l.title}</div>
              <div style="font-size:11.5px;font-weight:600;color:var(--text-3);margin-top:2px">${l.subtitle}</div>
            </div>
          </div>
        `;
      }).join('');

      unitsHtml += `
        <section>
          <div class="unit-banner ${uColor}">
            <div style="min-width:0;flex:1">
              <div style="font-size:12px;font-weight:800;opacity:0.9;margin-bottom:3px">${u.lecture} · ${uDone} / ${u.lessons.length} دروس مكتملة</div>
              <h2 style="font-size:19px;font-weight:900;line-height:1.35">${u.title}</h2>
              <div style="font-size:13px;opacity:0.92;margin-top:3px">${u.subtitle}</div>
            </div>
            <button class="guide-btn" data-act="openGuide" data-ch="${chIds[ui] || 'ch3'}">${IC.book} فصول الشرح</button>
          </div>
          <div class="path-col">${nodesHtml}</div>
        </section>
      `;
    });

    const mistakesBanner = state.mistakes.length ? `
      <div class="card amber" style="margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <div style="font-weight:900;font-size:15px;color:var(--amber-text)">لديك ${state.mistakes.length} أخطاء في بنك المراجعة الذكي</div>
          <div style="font-size:13px;color:var(--text-2)">راجعها الآن لتثبت القواعد قبل الامتحان!</div>
        </div>
        <button class="duo-btn amber sm" data-act="startMistakes">${IC.refresh} راجع أخطائي الآن</button>
      </div>
    ` : '';

    return `
      <main class="container">
        <div class="card hero-card">
          <div class="hero-grid">
            <div class="hero-avatar">${foxSVG(doneCount === total ? 'win' : 'idle', 70)}</div>
            <div class="hero-top">
              <div class="hero-title" style="font-size:18px;font-weight:900;color:var(--text)">مهارات العرض الفعال — 50/50</div>
              <span class="pill fox">${doneCount}/${total} · ${pct}%</span>
            </div>
            <div class="hero-prog">
              <div class="prog-track">
                <div class="prog-fill" style="width:${Math.max(pct, 3)}%"></div>
              </div>
              <div class="hero-foot">
                <div style="font-size:13px;color:var(--text-2);font-weight:700;line-height:1.65">
                  ${hasResume
                    ? `متوقف عند: <b style="color:var(--text)">${state.session.title}</b> (${state.session.idx + 1}/${state.session.steps.length})`
                    : state.bestExamScore !== null
                    ? `أفضل نتيجة في الامتحان النهائي: <b style="color:var(--emerald-text)">${state.bestExamScore} / 50</b>`
                    : 'المحاضرات 3 (شرائح 1–12) + 4 + 5 + 6 + 7 · 100 سؤال بدون تكرار + بنك المقالي'}
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  ${hasResume
                    ? `<button class="duo-btn fox sm" data-act="resumeLesson">${IC.bolt} كمّل من حيث توقفت</button>`
                    : `<button class="duo-btn fox sm" data-act="startLesson" data-id="${nextLesson.id}">${IC.bolt} ${doneCount ? 'الدرس التالي' : 'ابدأ أول درس'}</button>`}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="quick-strip">
          <button class="quick-tile" style="border-color:var(--red-border)" data-act="openLab" data-tab="radar">
            <div class="quick-icon red">${IC.flame}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--red-text)">رادار توقعات الامتحان</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">أهم 4 مقالي + فخاخ الموضوعي</div>
            </div>
          </button>
          <button class="quick-tile" data-act="openLab" data-tab="guide">
            <div class="quick-icon fox">${IC.book}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--text)">فصول الشرح الـ 5</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">ملخص بالتظليل الأحمر + تسميع</div>
            </div>
          </button>
          <button class="quick-tile" data-act="openLab" data-tab="essay">
            <div class="quick-icon cocoa">${IC.pen}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--text)">بنك المقالي (2 من 3)</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">10 أسئلة من م3–م6 فقط</div>
            </div>
          </button>
          <button class="quick-tile" data-act="openLab" data-tab="compare">
            <div class="quick-icon amber">${IC.spark}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--text)">تطبيق المقارنات</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">15 موقفًا للتفريق السريع</div>
            </div>
          </button>
        </div>

        ${mistakesBanner}
        ${unitsHtml}
      </main>
    `;
  }

  // ---- View 2: Focused Lesson Runner ----
  function renderLesson() {
    const s = state.session;
    if (!s) { state.view = 'path'; return renderPath(); }

    if (s.done) {
      const acc = s.totalGraded ? Math.round((s.correctCount / s.totalGraded) * 100) : 100;
      return `
        <div class="lesson-shell">
          <main class="lesson-stage" style="align-items:center;justify-content:center;text-align:center;padding-bottom:60px">
            ${foxSVG('win', 118, true)}
            <h1 style="font-size:26px;font-weight:900;margin-top:14px;color:var(--emerald-text)">عاش يا بطل! أنهيت الدرس بنجاح</h1>
            <p style="font-size:14.5px;color:var(--text-2);margin-top:4px;font-weight:700">${s.title}</p>
            <div class="grid-3" style="width:100%;max-width:460px;margin:22px 0">
              <div class="card emerald" style="padding:14px">
                <div style="font-size:12px;font-weight:800;color:var(--emerald-text)">الدقة</div>
                <div style="font-size:22px;font-weight:900">${acc}%</div>
              </div>
              <div class="card amber" style="padding:14px">
                <div style="font-size:12px;font-weight:800;color:var(--amber-text)">أطول سلسلة</div>
                <div style="font-size:22px;font-weight:900">×${Math.max(s.maxCombo, 1)}</div>
              </div>
              <div class="card fox" style="padding:14px">
                <div style="font-size:12px;font-weight:800;color:var(--fox-text)">نقاط XP</div>
                <div style="font-size:22px;font-weight:900">+${s.xpEarned}</div>
              </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
              <button class="duo-btn fox" data-act="go" data-v="path">${IC.path} العودة للمسار</button>
              ${s.lessonId !== '__mistakes__' ? `<button class="duo-btn soft" data-act="startLesson" data-id="${s.lessonId}">${IC.refresh} إعادة التدريب</button>` : ''}
            </div>
          </main>
        </div>
      `;
    }

    const step = s.steps[s.idx];
    const pct = Math.round(((s.idx + (s.answered ? 1 : 0)) / s.steps.length) * 100);
    const mood = s.answered === 'ok' ? 'happy' : s.answered === 'no' ? 'oops' : 'idle';
    const tones = ['fox', 'amber', 'rust', 'cocoa'];
    let bodyHtml = '';

    if (step.type === 'teach') {
      const items = step.data.items;
      const masteredCount = items.filter((_, i) => state.masteredCards[`${s.lessonId}-t-${i}`]).length;
      bodyHtml = `
        <div class="coach-row">
          ${foxSVG('idle', 58)}
          <div class="speech-bubble">${step.data.tip}</div>
        </div>
        <div class="self-test-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="pill emerald">${IC.check} فهمت ${masteredCount}/${items.length}</span>
            <span style="font-size:12.5px;color:var(--text-3);font-weight:700">تظليل أحمر على كلمات الامتحان المهمة</span>
          </div>
          <button class="duo-btn sm ${state.selfTest ? 'fox' : 'soft'}" data-act="toggleSelfTest">
            ${IC.eye} ${state.selfTest ? 'إظهار كل الشرح' : 'وضع الاختبار الذاتي'}
          </button>
        </div>
        <div style="display:grid;gap:12px">
          ${items.map((it, i) => {
            const key = `${s.lessonId}-t-${i}`;
            const tone = tones[i % tones.length];
            const isM = !!state.masteredCards[key];
            const isHidden = state.selfTest && !state.revealedCards[key];
            return `
              <div class="lec-card tone-${tone} ${isM ? 'mastered' : ''}">
                <div class="lec-head">
                  <div class="lec-term ${tone}">${it.head}</div>
                  <div class="lec-actions">
                    <button class="master-btn ${isM ? 'on' : ''}" data-act="toggleMaster" data-key="${key}">
                      ${IC.check} ${isM ? 'حفظتها' : 'فهمتها'}
                    </button>
                  </div>
                </div>
                ${isHidden
                  ? `<button class="reveal-box" data-act="revealCard" data-key="${key}">${IC.eye} اضغط لإظهار الشرح والتحقق من حفظك</button>`
                  : `<div class="lec-body">${it.body}</div>`}
              </div>
            `;
          }).join('')}
        </div>
        <div style="margin-top:20px;display:flex;justify-content:flex-end">
          <button class="duo-btn fox" style="width:100%" data-act="nextStep">فهمت الشرح.. ابدأ التفاعل والتدريب!</button>
        </div>
      `;
    } else if (step.type === 'pairs') {
      const done = step.matched.length === step.left.length;
      bodyHtml = `
        <div class="coach-row">
          ${foxSVG(done ? 'happy' : 'idle', 58, done)}
          <div class="speech-bubble">${done ? 'ممتاز! وصّلت كل المفاهيم بدقة 100%!' : pickOpinion('pairs', 0)}</div>
        </div>
        <div class="pairs-head">
          <div>المصطلح / الفئة</div>
          <div>المعنى والسمة المميزة</div>
        </div>
        <div class="pairs-grid">
          <div class="pairs-col">
            ${step.left.map(it => {
              const ok = step.matched.includes(it.id);
              const sel = step.selL === it.id;
              const no = step.badPair && step.badPair.l === it.id;
              return `<button class="pair-tile term ${ok ? 'ok' : ''} ${sel ? 'sel' : ''} ${no ? 'no anim-shake' : ''}" ${ok ? 'disabled' : ''} data-act="pickPair" data-side="L" data-id="${it.id}">${it.text}</button>`;
            }).join('')}
          </div>
          <div class="pairs-col">
            ${step.right.map(it => {
              const ok = step.matched.includes(it.id);
              const sel = step.selR === it.id;
              const no = step.badPair && step.badPair.r === it.id;
              return `<button class="pair-tile desc ${ok ? 'ok' : ''} ${sel ? 'sel' : ''} ${no ? 'no anim-shake' : ''}" ${ok ? 'disabled' : ''} data-act="pickPair" data-side="R" data-id="${it.id}">${it.text}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    } else if (step.type === 'mcq' || step.type === 'tf') {
      const letters = ['أ', 'ب', 'ج', 'د'];
      const opinion = s.answered === 'ok'
        ? (s.combo >= 3 ? `سلسلة نارية ×${s.combo}! إجابة نموذجية يا بطل!` : 'إجابة دقيقة جدًا! استمر كده.')
        : s.answered === 'no'
        ? 'ولا يهمك! الغلطة هنا بتحميك منها في ورقة الامتحان.'
        : pickOpinion(step.isDrill ? 'drill' : step.type, step.seed || s.idx);

      const optsHtml = step.type === 'mcq'
        ? `<div style="display:grid;gap:10px">
            ${step.options.map((opt, i) => {
              let cls = '';
              if (s.answered) {
                if (i === step.answer) cls = 'ok anim-pop';
                else if (i === s.picked) cls = 'no anim-shake';
              }
              return `<button class="opt-card ${cls}" ${s.answered ? 'disabled' : ''} data-act="answer" data-val="${i}">
                <span class="opt-key">${letters[i] || i + 1}</span>
                <span style="flex:1">${opt}</span>
              </button>`;
            }).join('')}
          </div>`
        : `<div class="tf-grid">
            ${[{ v: 0, l: 'صح ✓' }, { v: 1, l: 'خطأ ✕' }].map(o => {
              let cls = '';
              if (s.answered) {
                if (o.v === step.answer) cls = 'ok anim-pop';
                else if (o.v === s.picked) cls = 'no anim-shake';
              }
              return `<button class="opt-card ${cls}" style="justify-content:center;font-size:16.5px;min-height:66px" ${s.answered ? 'disabled' : ''} data-act="answer" data-val="${o.v}">
                ${o.l}
              </button>`;
            }).join('')}
          </div>`;

      const hintHtml = (!s.answered && step.hint) ? `
        <div class="hint-area">
          <button class="hint-btn ${s.showHint ? 'open' : ''}" data-act="toggleHint">
            ${IC.bulb} ${s.showHint ? 'إخفاء التلميح' : 'إظهار التلميح'}
          </button>
          ${s.showHint ? `<div class="hint-card">${foxSVG('idle', 38)}<div>${step.hint}</div></div>` : ''}
        </div>
      ` : '';

      bodyHtml = `
        <div class="coach-row">
          ${foxSVG(mood, 58, s.answered === 'ok')}
          <div class="speech-bubble">${opinion}</div>
        </div>
        ${step.hot ? `<div style="margin-bottom:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="hot-badge">${IC.flame} مرجّح للامتحان ${step.hot}</span>${step.trap ? `<span class="trap-tag">${step.trap}</span>` : ''}</div>` : (step.trap ? `<div class="trap-tag" style="margin-bottom:6px">${step.trap}</div>` : '')}
        <div class="card" style="margin-bottom:16px">
          <div style="font-size:12px;font-weight:800;color:var(--fox-text);margin-bottom:6px">
            ${step.isDrill ? 'تدريب بصيغة مختلفة · ' : ''}${step.type === 'tf' ? 'صح أم خطأ؟ (ضغطة واحدة فورية)' : 'اختر الإجابة الصحيحة (ضغطة واحدة فورية)'}
          </div>
          <div class="q-prompt">${step.prompt}</div>
        </div>
        ${optsHtml}
        ${hintHtml}
      `;
    }

    return `
      <div class="lesson-shell">
        <div class="lesson-top">
          <div class="lesson-top-inner">
            <button class="icon-btn" data-act="go" data-v="path" title="خروج للرئيسية" aria-label="خروج">${IC.x}</button>
            <div class="prog-track"><div class="prog-fill" style="width:${Math.max(pct, 4)}%"></div></div>
            ${s.combo >= 2 ? `<span class="combo-pill">${IC.flame} ×${s.combo}</span>` : ''}
            <span style="font-size:12.5px;font-weight:800;color:var(--text-3);white-space:nowrap">${s.idx + 1}/${s.steps.length}</span>
          </div>
        </div>
        <main class="lesson-stage">${bodyHtml}</main>
      </div>
    `;
  }

  function renderDrawer() {
    const d = document.getElementById('appDrawer');
    if (state.view !== 'lesson' || !state.session || state.session.done) { d.innerHTML = ''; return; }
    const s = state.session;
    const step = s.steps[s.idx];
    if (!s.answered) { d.innerHTML = ''; return; }

    const ok = s.answered === 'ok';
    const isLast = s.idx >= s.steps.length - 1;
    const expText = step.type === 'pairs' ? 'أحسنت! كل الأزواج متطابقة بدقة 100%.' : (step.exp || '');

    d.innerHTML = `
      <div class="drawer ${ok ? 'ok' : 'no'} anim-drawer">
        <div class="drawer-inner">
          <div style="display:flex;align-items:flex-start;gap:11px;flex:1;min-width:220px">
            <div class="fb-badge ${ok ? 'ok' : 'no'}">${ok ? IC.check : IC.x}</div>
            <div>
              <div style="font-size:15px;font-weight:900;color:${ok ? 'var(--emerald-text)' : 'var(--red-text)'}">
                ${ok ? 'ممتاز! إجابة صحيحة' : 'انتبه للقاعدة الصحيحة:'}
              </div>
              <div class="drawer-exp">${expText}</div>
            </div>
          </div>
          <button class="duo-btn ${ok ? 'emerald' : 'red'}" data-act="nextStep">${isLast ? 'إنهاء الدرس' : 'التالي'}</button>
        </div>
      </div>
    `;
  }

  // ---- View 3: Study & Training Hub (4 Tabs) ----
  function renderLabs() {
    const t = state.labTab;
    let content = '';

    if (t === 'radar') {
      content = `
        <div class="card red" style="margin-bottom:16px">
          <div class="radar-intro-head">
            ${foxSVG('idle', 52)}
            <div style="font-size:16px;font-weight:900;color:var(--red-text);line-height:1.45">رادار توقعات الامتحان — مواصفات الفاينل (50 درجة)</div>
          </div>
          <ul class="lec-bullets lec-body">
            ${DATA.meta.examSpec.map(line => `<li>${line}</li>`).join('')}
          </ul>
          <div style="font-size:13px;color:var(--amber-text);font-weight:800;margin-top:10px;line-height:1.7">${DATA.meta.excludedNote}</div>
        </div>
        <div style="display:grid;gap:13px">
          ${DATA.examRadar.map((r, i) => `
            <div class="radar-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <span class="hot-badge">${IC.flame} ${r.tag}</span>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-size:12px;font-weight:900;color:var(--fox-text)">نسبة التوقع ${r.prob}%</span>
                  <div class="radar-bar-track"><div class="radar-bar-fill" style="width:${r.prob}%"></div></div>
                </div>
              </div>
              <div class="lec-term">${i + 1}. ${r.title}</div>
              <ul class="lec-bullets lec-body">
                ${r.points.map(pt => `<li>${pt}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    } else if (t === 'guide') {
      const ch = DATA.studyChapters.find(c => c.id === state.guideCh) || DATA.studyChapters[0];
      const chIdx = DATA.studyChapters.indexOf(ch);
      const uColor = UNIT_COLORS[chIdx % UNIT_COLORS.length];

      content = `
        <div class="chip-row" style="margin-bottom:16px">
          ${DATA.studyChapters.map(c => `
            <button class="chip ${c.id === ch.id ? 'active' : ''}" data-act="pickGuide" data-ch="${c.id}">
              ${c.badge.split('·')[0].trim()}: ${c.title}
            </button>
          `).join('')}
        </div>
        <div class="card ${uColor}" style="margin-bottom:14px">
          <div style="font-size:12.5px;font-weight:800;opacity:0.9;margin-bottom:4px">${ch.badge}</div>
          <div style="font-size:17.5px;font-weight:900;margin-bottom:6px;line-height:1.4">${ch.title}</div>
          <div class="lec-body">${ch.summary}</div>
        </div>
        <div class="self-test-bar">
          <span style="font-size:12.5px;color:var(--text-2);font-weight:700">فعّل وضع الاختبار الذاتي لإخفاء النقاط وتسميعها لنفسك</span>
          <button class="duo-btn sm ${state.selfTest ? 'fox' : 'soft'}" data-act="toggleSelfTest">
            ${IC.eye} ${state.selfTest ? 'إظهار الكل' : 'وضع الاختبار الذاتي'}
          </button>
        </div>
        <div style="display:grid;gap:12px">
          ${ch.cards.map(c => {
            const key = `ch-${c.id}`;
            const isM = !!state.masteredCards[key];
            const isHidden = state.selfTest && !state.revealedCards[key];
            return `
              <div class="lec-card tone-${uColor} ${isM ? 'mastered' : ''}">
                <div class="lec-head">
                  <div class="lec-term ${uColor}">${c.head}</div>
                  <button class="master-btn ${isM ? 'on' : ''}" data-act="toggleMaster" data-key="${key}">
                    ${IC.check} ${isM ? 'حفظتها' : 'فهمتها'}
                  </button>
                </div>
                ${isHidden
                  ? `<button class="reveal-box" data-act="revealCard" data-key="${key}">${IC.eye} اضغط لإظهار النقاط والتحقق من حفظك</button>`
                  : `<ul class="lec-bullets lec-body">${c.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (t === 'essay') {
      const mCount = DATA.essayBank.filter(e => state.masteredEssays[e.id]).length;
      content = `
        <div class="card cocoa" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-size:16px;font-weight:900;color:var(--cocoa-text)">بنك المقالي (من المحاضرات 3 إلى 6 فقط — بلا مقالي من م7)</div>
            <div style="font-size:13px;color:var(--text)">في الفاينل يعرض 3 أسئلة وتختار سؤالين × 5 درجات = 10 درجات. اختبر نفسك ثم اضغط لإظهار النموذج!</div>
          </div>
          <span class="pill emerald">${IC.check} أتقنت ${mCount} / ${DATA.essayBank.length}</span>
        </div>
        <div style="display:grid;gap:12px">
          ${DATA.essayBank.map((e, idx) => {
            const isOpen = !!state.revealedEssays[e.id];
            const isDone = !!state.masteredEssays[e.id];
            return `
              <div class="essay-card ${isDone ? 'done' : ''}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="pill ${e.priority ? 'fox' : 'cocoa'}">${e.lecture}${e.priority ? ' · مرشح أساسي' : ''}</span>
                    <span class="hot-badge">${IC.flame} توقع ${e.prob}%</span>
                  </div>
                  <button class="master-btn ${isDone ? 'on' : ''}" data-act="toggleEssayMaster" data-id="${e.id}">
                    ${IC.check} ${isDone ? 'حفظته' : 'أتقنته'}
                  </button>
                </div>
                <div style="font-size:15.5px;font-weight:900;color:var(--text)">${idx + 1}. ${e.question}</div>
                ${isOpen
                  ? `<div class="essay-ans"><ul class="lec-bullets">${e.modelPoints.map(pt => `<li>${pt}</li>`).join('')}</ul></div>
                     <button class="duo-btn sm soft" style="justify-self:start" data-act="toggleEssayReveal" data-id="${e.id}">إخفاء الإجابة</button>`
                  : `<button class="reveal-box" data-act="toggleEssayReveal" data-id="${e.id}">${IC.eye} اضغط لإظهار الإجابة النموذجية</button>`}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (t === 'compare') {
      const item = DATA.compareLab[state.compareIdx] || DATA.compareLab[0];
      const solved = state.compareSolved[item.id];
      const solvedCount = Object.values(state.compareSolved).filter(v => v === true).length;
      const letters = ['أ', 'ب', 'ج', 'د'];

      content = `
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div>
            <div style="font-size:16px;font-weight:900">تطبيق المقارنات والتفريق السريع</div>
            <div style="font-size:13px;color:var(--text-3);font-weight:700">مواقف سريعة للتفريق بين فئات المتحدثين، أنواع الكتابة، أنواع ومعوقات القراءة، وتسلسلات المقابلات</div>
          </div>
          <span class="pill emerald">${solvedCount} / ${DATA.compareLab.length} موقف متقن</span>
        </div>
        <div class="chip-row" style="margin-bottom:14px">
          ${DATA.compareLab.map((c, i) => `
            <button class="chip ${i === state.compareIdx ? 'active' : ''}" data-act="pickCompareIdx" data-i="${i}">
              موقف ${i + 1} ${state.compareSolved[c.id] === true ? '✓' : ''}
            </button>
          `).join('')}
        </div>
        <div class="card">
          <div style="margin-bottom:8px"><span class="pill amber">${item.category}</span></div>
          <div class="q-prompt" style="margin-bottom:14px">${item.scenario}</div>
          <div style="display:grid;gap:9px">
            ${item.options.map((opt, i) => {
              let cls = '';
              if (solved === true && i === item.answer) cls = 'ok anim-pop';
              else if (solved === i && i !== item.answer) cls = 'no anim-shake';
              return `<button class="opt-card ${cls}" ${solved === true ? 'disabled' : ''} data-act="tryCompare" data-i="${i}">
                <span class="opt-key">${letters[i]}</span>
                <span>${opt}</span>
              </button>`;
            }).join('')}
          </div>
          ${solved === true ? `
            <div class="card emerald" style="margin-top:14px;padding:13px">
              <div style="font-weight:900;color:var(--emerald-text);margin-bottom:3px">إجابة صحيحة 100%!</div>
              <div style="font-size:14px">${item.exp}</div>
            </div>
          ` : typeof solved === 'number' ? `
            <div class="card red" style="margin-top:14px;padding:13px">
              <div style="font-weight:900;color:var(--red-text)">جرّب اختيارًا آخر! ركّز على الكلمة المفتاحية في الموقف.</div>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:space-between;margin-top:16px;gap:8px">
            <button class="duo-btn sm soft" ${state.compareIdx === 0 ? 'disabled' : ''} data-act="pickCompareIdx" data-i="${state.compareIdx - 1}">السابق</button>
            <button class="duo-btn sm fox" ${state.compareIdx >= DATA.compareLab.length - 1 ? 'disabled' : ''} data-act="pickCompareIdx" data-i="${state.compareIdx + 1}">الموقف التالي</button>
          </div>
        </div>
      `;
    }

    return `
      <main class="container wide">
        <div class="subtabs">
          <button class="subtab ${t === 'radar' ? 'active' : ''}" data-act="openLab" data-tab="radar">توقعات الامتحان (7)</button>
          <button class="subtab ${t === 'guide' ? 'active' : ''}" data-act="openLab" data-tab="guide">فصول الشرح الـ 5</button>
          <button class="subtab ${t === 'essay' ? 'active' : ''}" data-act="openLab" data-tab="essay">بنك المقالي (10)</button>
          <button class="subtab ${t === 'compare' ? 'active' : ''}" data-act="openLab" data-tab="compare">تطبيق المقارنات (15)</button>
        </div>
        ${content}
      </main>
    `;
  }

  // ---- View 4: Official 50-Mark Final Exam Simulator ----
  function calcExamSummary(ex) {
    let tfOk = 0, mcqOk = 0;
    const wrongList = [];
    ex.questions.forEach((q, i) => {
      if (q.type === 'tf') {
        if (ex.answers[i] === q.answer) tfOk++;
        else wrongList.push({ i, q, userAns: ex.answers[i] });
      } else if (q.type === 'mcq') {
        if (ex.answers[i] === q.answer) mcqOk++;
        else wrongList.push({ i, q, userAns: ex.answers[i] });
      }
    });
    let essayScore = 0;
    ex.pickedEssays.forEach(eid => {
      essayScore += Number(ex.essayGrades[eid] || 0);
    });
    const totalScore = tfOk + mcqOk + essayScore;
    const pct = Math.round((totalScore / 50) * 100);
    return { tfOk, mcqOk, essayScore, totalScore, pct, wrongList };
  }

  function renderExam() {
    const ex = state.exam;
    if (!ex) {
      return `
        <main class="container">
          <div class="card" style="text-align:center;padding:28px 22px">
            ${foxSVG('idle', 94)}
            <h1 style="font-size:23px;font-weight:900;margin-top:12px">امتحان الفاينل الرسمي (50 درجة)</h1>
            <p style="font-size:14.5px;color:var(--text-2);max-width:560px;margin:8px auto 18px;line-height:1.9">
              محاكاة مطابقة تمامًا لورقة الامتحان النهائي:<br>
              <span class="imp">السؤال الأول: 20 صح وخطأ (20 درجة)</span> · <span class="imp">السؤال الثاني: 20 اختيار من متعدد (20 درجة)</span> · <span class="imp">السؤال الثالث: 3 مقالي وتختار 2 فقط (10 درجات)</span>
            </p>
            <div class="grid-3" style="max-width:520px;margin:0 auto 20px;text-align:center">
              <div class="card fox" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--fox-text)">س1 صح وخطأ</div><div style="font-size:20px;font-weight:900">20</div></div>
              <div class="card amber" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--amber-text)">س2 اختياري</div><div style="font-size:20px;font-weight:900">20</div></div>
              <div class="card cocoa" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--cocoa-text)">س3 مقالي (2×5)</div><div style="font-size:20px;font-weight:900">10</div></div>
            </div>
            ${state.bestExamScore !== null ? `<div style="margin-bottom:16px"><span class="pill emerald">أفضل درجة سابقة: ${state.bestExamScore} / 50</span></div>` : ''}
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="duo-btn fox" data-act="startExam">${IC.trophy} ابدأ امتحان الفاينل (50 درجة)</button>
              <button class="duo-btn soft" data-act="openLab" data-tab="essay">${IC.pen} مراجعة المقالي</button>
            </div>
          </div>
        </main>
      `;
    }

    if (ex.submitted) {
      const s = calcExamSummary(ex);
      const essayBlock = ex.questions[40];

      return `
        <main class="container">
          <div class="card" style="text-align:center;margin-bottom:18px">
            ${foxSVG(s.totalScore >= 42 ? 'win' : 'happy', 96, true)}
            <h1 style="font-size:26px;font-weight:900;margin-top:10px;color:${s.totalScore >= 40 ? 'var(--emerald-text)' : 'var(--amber-text)'}">نتيجتك النهائية: ${s.totalScore} / 50 (${s.pct}%)</h1>
            <p style="font-size:14px;color:var(--text-2);margin-top:4px">${s.totalScore >= 45 ? 'مستوى امتياز! جاهز تقفّل الفاينل بإذن الله!' : s.totalScore >= 38 ? 'ممتاز جدًا! راجع الأخطاء البسيطة تحت وهتقفّل الـ 50/50.' : 'محاولة قوية! راجع تصحيح الأخطاء وجرّب نموذج فاينل جديد.'}</p>

            <div class="grid-3" style="margin:18px 0 14px">
              <div class="card fox" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--fox-text)">س1 صح وخطأ</div><div style="font-size:19px;font-weight:900">${s.tfOk}/20</div></div>
              <div class="card amber" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--amber-text)">س2 اختياري</div><div style="font-size:19px;font-weight:900">${s.mcqOk}/20</div></div>
              <div class="card cocoa" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--cocoa-text)">س3 مقالي (2×5)</div><div style="font-size:19px;font-weight:900">${s.essayScore}/10</div></div>
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="duo-btn fox" data-act="startExam">${IC.refresh} نموذج فاينل جديد (50 درجة)</button>
              <button class="duo-btn soft" data-act="go" data-v="path">${IC.path} العودة للمسار</button>
            </div>
          </div>

          <h3 style="font-size:16px;font-weight:900;color:var(--amber-text);margin-bottom:10px">تصحيح السؤال الثالث: المقالي المختار (قيّم كل سؤال من 0 إلى 5)</h3>
          <div style="display:grid;gap:12px;margin-bottom:18px">
            ${ex.pickedEssays.map((eid, idx) => {
              const eObj = essayBlock.choices.find(c => c.id === eid);
              if (!eObj) return '';
              const draft = String(ex.essayDrafts[eid] || '').trim();
              const gr = Number(ex.essayGrades[eid] || 0);
              return `
                <div class="card cocoa">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                    <span class="pill cocoa">المقالي المختار ${idx + 1} · ${eObj.lecture}</span>
                    <span class="pill amber">درجتك: ${gr} / 5</span>
                  </div>
                  <div style="font-size:15.5px;font-weight:900;margin-bottom:8px">${eObj.question}</div>
                  <div style="font-size:12.5px;font-weight:800;color:var(--text-3);margin-bottom:4px">إجابتك المكتوبة:</div>
                  <div class="card" style="padding:10px 13px;margin-bottom:10px;font-size:14px;white-space:pre-line">${draft ? escapeHtml(draft) : '<span style="color:var(--text-3)">لم تكتب إجابة</span>'}</div>
                  <div style="font-size:12.5px;font-weight:800;color:var(--emerald-text);margin-bottom:4px">الإجابة النموذجية الكاملة (5 درجات):</div>
                  <div class="essay-ans" style="margin-bottom:10px"><ul class="lec-bullets">${eObj.modelPoints.map(pt => `<li>${pt}</li>`).join('')}</ul></div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <span style="font-size:12.5px;font-weight:800;color:var(--text-2)">قيّم إجابتك:</span>
                    ${[0, 1, 2, 3, 4, 5].map(v => `
                      <button class="duo-btn sm ${gr === v ? 'amber' : 'soft'}" style="min-width:40px;padding:4px 10px" data-act="gradeEssay" data-eid="${eid}" data-v="${v}">${v}</button>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${s.wrongList.length ? `
            <h3 style="font-size:16px;font-weight:900;color:var(--red-text);margin-bottom:12px">مراجعة أخطاء الصح والخطأ والاختياري (${s.wrongList.length})</h3>
            <div style="display:grid;gap:11px">
              ${s.wrongList.map(w => `
                <div class="card red">
                  <div style="font-size:12px;font-weight:800;color:var(--text-3);margin-bottom:4px">سؤال ${w.i + 1} · ${w.q.source}</div>
                  <div style="font-size:15px;font-weight:900;margin-bottom:8px">${w.q.prompt}</div>
                  <div style="font-size:13.5px;color:var(--emerald-text);font-weight:800;margin-bottom:4px">
                    الإجابة الصحيحة: ${w.q.options[w.q.answer]}
                  </div>
                  <div style="font-size:13px;color:var(--text)">${w.q.exp}</div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="card emerald" style="text-align:center;font-weight:900;font-size:16px;color:var(--emerald-text)">بلا أي خطأ في الصح والخطأ والاختياري (40/40)!</div>`}
        </main>
      `;
    }

    const q = ex.questions[ex.idx];
    const objAnswered = ex.questions.slice(0, 40).filter((_, i) => ex.answers[i] !== undefined).length;
    const essayAnswered = ex.pickedEssays.filter(eid => String(ex.essayDrafts[eid] || '').trim().length > 0).length;
    const picked = ex.answers[ex.idx];
    const letters = ['أ', 'ب', 'ج', 'د'];

    let qBodyHtml = '';
    if (q.type === 'tf') {
      qBodyHtml = `
        <div class="tf-grid">
          ${[{ v: 0, l: 'صح ✓' }, { v: 1, l: 'خطأ ✕' }].map(o => `
            <button class="opt-card ${picked === o.v ? 'sel' : ''}" style="justify-content:center;font-size:16.5px;min-height:64px" data-act="examPick" data-val="${o.v}">${o.l}</button>
          `).join('')}
        </div>`;
    } else if (q.type === 'mcq') {
      qBodyHtml = `
        <div style="display:grid;gap:10px">
          ${q.options.map((opt, i) => `
            <button class="opt-card ${picked === i ? 'sel' : ''}" data-act="examPick" data-val="${i}">
              <span class="opt-key">${letters[i] || i + 1}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>`;
    } else if (q.type === 'essayBlock') {
      qBodyHtml = `
        <div class="card amber" style="margin-bottom:12px;padding:13px 16px">
          <div style="font-weight:900;font-size:14px;color:var(--amber-text)">مطلوب اختيار سؤالين فقط من الأسئلة الثلاثة التالية (المختار الآن: ${ex.pickedEssays.length} / 2)</div>
        </div>
        <div style="display:grid;gap:12px">
          ${q.choices.map((c, idx) => {
            const isPicked = ex.pickedEssays.includes(c.id);
            const draft = String(ex.essayDrafts[c.id] || '');
            return `
              <div class="essay-card ${isPicked ? 'picked' : 'skipped'}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="pill ${isPicked ? 'fox' : 'cocoa'}">المقالي ${idx + 1} · ${c.lecture} (5 درجات)</span>
                    ${c.priority ? `<span class="hot-badge">${IC.flame} مرجّح ${c.prob}%</span>` : ''}
                  </div>
                  <button class="duo-btn sm ${isPicked ? 'fox' : 'soft'}" data-act="toggleExamEssay" data-eid="${c.id}">
                    ${isPicked ? `${IC.check} مختار للإجابة` : 'اختر هذا السؤال'}
                  </button>
                </div>
                <div style="font-size:15.5px;font-weight:900;color:var(--text)">${c.question}</div>
                ${isPicked
                  ? `<textarea class="radio-textarea" data-essay-eid="${c.id}" placeholder="اكتب إجابتك في نقاط مختصرة ومنظمة (تُحفظ تلقائيًا)...">${escapeHtml(draft)}</textarea>`
                  : `<div style="font-size:12.5px;color:var(--text-3);font-weight:700">متروك — لإضافته، ألغِ اختيار أحد السؤالين الآخرين أولًا.</div>`}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <main class="container">
        <div class="subtabs">
          <button class="subtab ${q.sec === 1 ? 'active' : ''}" data-act="examJump" data-i="0">س1: صح وخطأ (1–20)</button>
          <button class="subtab ${q.sec === 2 ? 'active' : ''}" data-act="examJump" data-i="20">س2: اختياري (21–40)</button>
          <button class="subtab ${q.sec === 3 ? 'active' : ''}" data-act="examJump" data-i="40">س3: المقالي (اختر 2 من 3)</button>
        </div>

        <div class="pal-wrap">
          <button class="pal-toggle" data-act="toggleExamPal">
            <span>خريطة ورقة الفاينل (الموضوعي: ${objAnswered}/40 · المقالي المكتوب: ${essayAnswered}/2)</span>
            <span>${ex.paletteOpen ? 'إخفاء ▲' : 'عرض الأسئلة ▼'}</span>
          </button>
          ${ex.paletteOpen ? `
            <div class="pal-grid">
              ${ex.questions.map((item, i) => {
                const isAns = item.type === 'essayBlock' ? essayAnswered === 2 : ex.answers[i] !== undefined;
                return `<button class="pal-dot ${i === ex.idx ? 'cur' : isAns ? 'ans' : ''}" data-act="examJump" data-i="${i}">${item.type === 'essayBlock' ? 'م' : i + 1}</button>`;
              }).join('')}
            </div>
          ` : ''}
        </div>

        ${q.type !== 'essayBlock' ? `
          <div class="card" style="margin-bottom:14px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="pill ${q.sec === 1 ? 'fox' : 'amber'}">${q.cat}</span>
                ${q.hot ? `<span class="hot-badge">${IC.flame} مرجّح للامتحان ${q.hot}</span>` : ''}
              </div>
              <span style="font-size:12px;color:var(--text-3);font-weight:700">${q.source} · سؤال ${ex.idx + 1} من 40</span>
            </div>
            <div class="q-prompt">${q.prompt}</div>
          </div>
        ` : ''}

        ${qBodyHtml}

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:18px;flex-wrap:wrap">
          <button class="duo-btn soft sm" ${ex.idx === 0 ? 'disabled' : ''} data-act="examJump" data-i="${ex.idx - 1}">السابق</button>
          <div style="display:flex;gap:8px">
            ${ex.idx < ex.questions.length - 1
              ? `<button class="duo-btn fox sm" data-act="examJump" data-i="${ex.idx + 1}">التالي</button>`
              : ''}
            <button class="duo-btn emerald sm" data-act="submitExam">${IC.check} تسليم وتصحيح الامتحان</button>
          </div>
        </div>
      </main>
    `;
  }

  // ---- View 5: Clean Dedicated Settings Screen ----
  function renderSettings() {
    return `
      <main class="container">
        <div class="set-head">
          <div style="display:flex;align-items:center;gap:10px">
            ${foxSVG('idle', 48)}
            <div>
              <h1 style="font-size:19px;font-weight:900">الإعدادات</h1>
              <div class="set-note">تُحفظ تلقائيًا على جهازك</div>
            </div>
          </div>
          <button class="duo-btn sm soft" data-act="go" data-v="path">${IC.back} رجوع للمسار</button>
        </div>

        <div class="set-stack">
          <div class="set-card">
            <div class="set-label">المظهر والألوان</div>
            <div class="seg-row">
              <button class="seg-btn ${state.theme === 'dark' ? 'active' : ''}" data-act="setTheme" data-val="dark">${IC.moon} داكن مريح</button>
              <button class="seg-btn ${state.theme === 'light' ? 'active' : ''}" data-act="setTheme" data-val="light">${IC.sun} فاتح مريح</button>
            </div>
          </div>

          <div class="set-card">
            <div class="set-label">المؤثرات الصوتية</div>
            <div class="seg-row">
              <button class="seg-btn ${state.sound ? 'active' : ''}" data-act="setSound" data-val="1">${IC.vol} مفعّلة</button>
              <button class="seg-btn ${!state.sound ? 'active' : ''}" data-act="setSound" data-val="0">${IC.mute} صامت</button>
            </div>
          </div>

          <div class="set-card">
            <div class="set-label">حجم خط القراءة</div>
            <div class="seg-row">
              <button class="seg-btn ${!state.fontLg ? 'active' : ''}" data-act="setFont" data-val="0">عادي</button>
              <button class="seg-btn ${state.fontLg ? 'active' : ''}" data-act="setFont" data-val="1">كبير ومريح للعين</button>
            </div>
          </div>

          <div class="set-card danger">
            <div class="set-label" style="color:var(--red-text)">إعادة ضبط التقدم بالكامل</div>
            <div class="set-note">يحذف جميع الدروس المكتملة، النقاط، الأخطاء، ونتائج الامتحان لتبدأ من الصفر.</div>
            ${!state.resetStep
              ? `<button class="duo-btn sm red" style="justify-self:start" data-act="askReset">${IC.trash} تصفير التقدم بالكامل</button>`
              : `<div class="danger-box">
                  <div class="danger-warn">هل أنت متأكد تمامًا من مسح كل تقدمك؟ لا يمكن التراجع عن هذه الخطوة.</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button class="duo-btn sm red" data-act="confirmReset">نعم، امسح كل التقدم</button>
                    <button class="duo-btn sm soft" data-act="cancelReset">إلغاء</button>
                  </div>
                </div>`}
          </div>
        </div>
      </main>
    `;
  }

  // ---- Zero-Flicker Master Renderer ----
  function render() {
    applyThemeAndFont();
    renderHeader();
    renderMobileNav();

    const main = document.getElementById('appMain');
    const navKey = state.view === 'lesson'
      ? `lesson-${state.session?.lessonId}-${state.session?.idx}-${state.session?.done}`
      : state.view === 'labs'
      ? `labs-${state.labTab}-${state.guideCh}-${state.compareIdx}`
      : state.view === 'exam'
      ? `exam-${state.exam ? `${state.exam.idx}-${state.exam.submitted}` : 'landing'}`
      : state.view;

    let html = '';
    if (state.view === 'path') html = renderPath();
    else if (state.view === 'lesson') html = renderLesson();
    else if (state.view === 'labs') html = renderLabs();
    else if (state.view === 'exam') html = renderExam();
    else if (state.view === 'settings') html = renderSettings();

    const animate = navKey !== lastNavKey;
    lastNavKey = navKey;
    main.innerHTML = animate ? `<div class="anim-view">${html}</div>` : html;
    renderDrawer();
  }

  // ---- Input Listener for Essay Textareas (Zero Flicker!) ----
  document.addEventListener('input', (e) => {
    const ta = e.target;
    if (ta && ta.dataset && ta.dataset.essayEid && state.exam) {
      state.exam.essayDrafts[ta.dataset.essayEid] = ta.value;
      saveState();
    }
  });

  // ---- Central Click Delegation ----
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn || btn.disabled) return;
    const act = btn.dataset.act;

    if (act === 'go') {
      playTone('tap');
      state.view = btn.dataset.v;
      state.resetStep = false;
      saveState(); render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (act === 'startLesson') { startLesson(btn.dataset.id); return; }
    if (act === 'resumeLesson') { state.view = 'lesson'; saveState(); render(); return; }
    if (act === 'startMistakes') { startMistakesSession(); return; }

    if (act === 'openGuide') {
      playTone('tap');
      state.view = 'labs'; state.labTab = 'guide'; state.guideCh = btn.dataset.ch;
      saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (act === 'openLab') {
      playTone('tap');
      state.view = 'labs'; state.labTab = btn.dataset.tab;
      saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (act === 'pickGuide') {
      playTone('tap');
      state.guideCh = btn.dataset.ch;
      saveState(); render();
      return;
    }

    // Interactive Learn Cards
    if (act === 'toggleSelfTest') {
      playTone('tap');
      state.selfTest = !state.selfTest;
      state.revealedCards = {};
      saveState(); render();
      return;
    }
    if (act === 'revealCard') {
      playTone('tap');
      state.revealedCards[btn.dataset.key] = true;
      saveState(); render();
      return;
    }
    if (act === 'toggleMaster') {
      playTone('tap');
      const k = btn.dataset.key;
      state.masteredCards[k] = !state.masteredCards[k];
      saveState(); render();
      return;
    }

    // Lesson Step Actions
    if (act === 'toggleHint' && state.session) {
      playTone('tap');
      state.session.showHint = !state.session.showHint;
      saveState(); render();
      return;
    }

    if (act === 'pickPair' && state.session) {
      const step = state.session.steps[state.session.idx];
      if (!step || step.type !== 'pairs') return;
      const side = btn.dataset.side;
      const id = Number(btn.dataset.id);
      step.badPair = null;
      if (side === 'L') step.selL = step.selL === id ? null : id;
      else step.selR = step.selR === id ? null : id;

      if (step.selL !== null && step.selR !== null) {
        if (step.selL === step.selR) {
          playTone('ok');
          step.matched.push(step.selL);
          step.selL = null; step.selR = null;
          if (step.matched.length === step.left.length) {
            state.session.answered = 'ok';
            state.session.xpEarned += 15;
            state.xp += 15;
            showXpToast('+15 XP');
          }
        } else {
          playTone('no');
          step.badPair = { l: step.selL, r: step.selR };
          step.selL = null; step.selR = null;
        }
      } else {
        playTone('tap');
      }
      saveState(); render();
      return;
    }

    if (act === 'answer' && state.session && !state.session.answered) {
      const s = state.session;
      const step = s.steps[s.idx];
      const val = Number(btn.dataset.val);
      const isOk = val === step.answer;
      s.picked = val;
      s.answered = isOk ? 'ok' : 'no';
      s.totalGraded++;
      if (isOk) {
        playTone('ok');
        s.correctCount++;
        s.combo++;
        if (s.combo > s.maxCombo) s.maxCombo = s.combo;
        const pts = s.combo >= 3 ? 15 : 10;
        s.xpEarned += pts; state.xp += pts;
        showXpToast(`+${pts} XP`);
        state.mistakes = state.mistakes.filter(m => m.id !== step.id);
      } else {
        playTone('no');
        s.combo = 0;
        if (!state.mistakes.some(m => m.id === step.id)) {
          state.mistakes.push({ id: step.id, type: step.type, prompt: step.prompt, options: step.options, answer: step.answer, hint: step.hint, exp: step.exp });
        }
      }
      saveState(); render();
      return;
    }

    if (act === 'nextStep' && state.session) {
      const s = state.session;
      playTone('tap');
      if (s.idx < s.steps.length - 1) {
        s.idx++;
        s.answered = null; s.picked = null; s.showHint = false;
        saveState(); render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        s.done = true;
        if (s.lessonId !== '__mistakes__' && !state.completedLessons.includes(s.lessonId)) {
          state.completedLessons.push(s.lessonId);
        }
        state.xp += 25; s.xpEarned += 25;
        playTone('win');
        saveState(); render();
        burstConfetti();
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      return;
    }

    // Essay Bank Actions
    if (act === 'toggleEssayReveal') {
      playTone('tap');
      state.revealedEssays[btn.dataset.id] = !state.revealedEssays[btn.dataset.id];
      saveState(); render();
      return;
    }
    if (act === 'toggleEssayMaster') {
      playTone('ok');
      state.masteredEssays[btn.dataset.id] = !state.masteredEssays[btn.dataset.id];
      saveState(); render();
      return;
    }

    // Compare Lab Actions
    if (act === 'pickCompareIdx') {
      playTone('tap');
      state.compareIdx = Number(btn.dataset.i);
      saveState(); render();
      return;
    }
    if (act === 'tryCompare') {
      const item = DATA.compareLab[state.compareIdx];
      if (!item) return;
      const i = Number(btn.dataset.i);
      if (i === item.answer) {
        playTone('ok');
        if (state.compareSolved[item.id] !== true) { state.xp += 10; showXpToast('+10 XP'); }
        state.compareSolved[item.id] = true;
      } else {
        playTone('no');
        state.compareSolved[item.id] = i;
      }
      saveState(); render();
      return;
    }

    // Official 50-Mark Exam Actions
    if (act === 'startExam') { startMockExam(); return; }
    if (act === 'toggleExamPal' && state.exam) {
      state.exam.paletteOpen = !state.exam.paletteOpen;
      saveState(); render();
      return;
    }
    if (act === 'examJump' && state.exam) {
      playTone('tap');
      state.exam.idx = Number(btn.dataset.i);
      saveState(); render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (act === 'examPick' && state.exam) {
      playTone('tap');
      state.exam.answers[state.exam.idx] = Number(btn.dataset.val);
      saveState(); render();
      return;
    }
    if (act === 'toggleExamEssay' && state.exam && !state.exam.submitted) {
      const eid = btn.dataset.eid;
      const picked = state.exam.pickedEssays;
      if (picked.includes(eid)) {
        state.exam.pickedEssays = picked.filter(x => x !== eid);
        playTone('tap');
      } else if (picked.length >= 2) {
        playTone('no');
        showXpToast('مطلوب سؤالان فقط — ألغِ سؤالًا أولًا');
        return;
      } else {
        picked.push(eid);
        playTone('tap');
      }
      saveState(); render();
      return;
    }
    if (act === 'gradeEssay' && state.exam && state.exam.submitted) {
      playTone('tap');
      state.exam.essayGrades[btn.dataset.eid] = Number(btn.dataset.v);
      const s = calcExamSummary(state.exam);
      if (state.bestExamScore === null || s.totalScore > state.bestExamScore) state.bestExamScore = s.totalScore;
      saveState(); render();
      return;
    }
    if (act === 'submitExam' && state.exam) {
      if (state.exam.pickedEssays.length !== 2) {
        playTone('no');
        showXpToast('اختر سؤالين مقاليين أولًا (2 من 3)');
        state.exam.idx = 40;
        saveState(); render();
        return;
      }
      state.exam.submitted = true;
      state.exam.pickedEssays.forEach(eid => {
        if (state.exam.essayGrades[eid] === undefined) {
          const len = String(state.exam.essayDrafts[eid] || '').trim().length;
          state.exam.essayGrades[eid] = len >= 25 ? 4 : 0;
        }
      });
      const s = calcExamSummary(state.exam);
      if (state.bestExamScore === null || s.totalScore > state.bestExamScore) state.bestExamScore = s.totalScore;
      state.xp += Math.round(s.totalScore * 3);
      playTone('win');
      saveState(); render();
      burstConfetti();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // Settings Actions
    if (act === 'setTheme') { state.theme = btn.dataset.val; playTone('tap'); saveState(); render(); return; }
    if (act === 'setSound') { state.sound = btn.dataset.val === '1'; playTone('tap'); saveState(); render(); return; }
    if (act === 'setFont')  { state.fontLg = btn.dataset.val === '1'; playTone('tap'); saveState(); render(); return; }
    if (act === 'askReset') { state.resetStep = true; playTone('tap'); render(); return; }
    if (act === 'cancelReset') { state.resetStep = false; render(); return; }
    if (act === 'confirmReset') {
      const keepTheme = state.theme;
      const keepSound = state.sound;
      const keepFont = state.fontLg;
      localStorage.removeItem(STORAGE_KEY);
      state = { ...structuredClone(DEFAULT_STATE), theme: keepTheme, sound: keepSound, fontLg: keepFont };
      saveState(); render();
      return;
    }
  });

  // Keyboard shortcuts inside lessons (1-4 & Enter)
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    if (state.view === 'lesson' && state.session && !state.session.done) {
      const s = state.session;
      if (e.key === 'Enter' && s.answered) {
        document.querySelector('[data-act="nextStep"]')?.click();
      } else if (!s.answered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opts = document.querySelectorAll('[data-act="answer"]');
        if (opts[idx]) opts[idx].click();
      }
    }
  });

  // Boot!
  render();
})();
