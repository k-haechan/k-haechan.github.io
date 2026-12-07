/* ═══════════════════════════════════════════════════
   포트폴리오 앱 로직 (v2 — AX 패턴 · 오토플레이 무한 히어로 캐러셀)
═══════════════════════════════════════════════════ */

/* ── Console Easter Egg ─────────────────────────── */
(function consoleEgg() {
  if (!document.body.classList.contains('profile-page')) return;
  console.log('%c김해찬 포트폴리오 v2', 'font-size:20px;font-weight:800;color:#0066FF;letter-spacing:-0.03em;');
  console.log('%c개발자시군요 👋  AI 생산성 · AX & 백엔드 아키텍처를 탐구합니다.', 'font-size:13px;color:#4E5968;');
  console.log('%c백틱(`) 키를 누르면 터미널 이스터에그를 열 수 있습니다.', 'font-size:12px;color:#8B95A1;');
  console.log('%c→ gibbm1127@naver.com  |  github.com/k-haechan', 'font-size:13px;font-weight:600;color:#0066FF;');
})();

// 프로젝트를 index 순 (/ 01 → / 04) 으로 정렬
PROJECTS.sort((a, b) => a.index.localeCompare(b.index));

/* ── Render AX 7-Step Control Patterns ──────────── */
(function renderAxPatterns() {
  const stepsEl = document.getElementById('axSteps');
  const detailEl = document.getElementById('axDetail');
  if (!stepsEl || !detailEl || typeof AX_PATTERNS === 'undefined') return;

  let activeIdx = 0;

  function updateDetail(idx) {
    activeIdx = idx;
    const item = AX_PATTERNS[idx];
    stepsEl.querySelectorAll('.ax-step-btn').forEach((btn, i) => {
      const isActive = i === idx;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    detailEl.innerHTML = `
      <div class="ax-detail-tag">STEP ${item.step} · ${item.key.toUpperCase()}</div>
      <div class="ax-detail-body">
        <strong>${item.key} (${item.ko})</strong> — ${item.desc}
      </div>
    `;
  }

  stepsEl.innerHTML = AX_PATTERNS.map((p, i) => `
    <button
      type="button"
      class="ax-step-btn${i === 0 ? ' active' : ''}"
      id="axStep-${p.key.toLowerCase()}"
      role="tab"
      aria-selected="${i === 0 ? 'true' : 'false'}"
      data-idx="${i}">
      <span class="ax-step-num">${p.step}</span>
      <span class="ax-step-key">${p.key}</span>
      <span class="ax-step-ko">${p.ko}</span>
    </button>
  `).join('');

  stepsEl.querySelectorAll('.ax-step-btn').forEach(btn => {
    btn.addEventListener('click', () => updateDetail(Number(btn.dataset.idx)));
  });

  updateDetail(0);
})();

/* ── Render skills (AI 활용 최상단) ─────────────── */
(function renderSkills() {
  const el = document.getElementById('skillsList');
  if (!el) return;
  el.innerHTML = SKILLS.map(([cat, items, keys], rowIdx) => `
    <div class="skill-row${rowIdx === 0 ? ' skill-row--featured' : ''} reveal">
      <div class="skill-cat">
        ${rowIdx === 0 ? '<span class="skill-featured-tag">PRIMARY · AX</span>' : ''}
        <span>${cat}</span>
      </div>
      <div class="skill-items">
        ${items.map(i => `<span class="skill-chip${keys.includes(i) ? ' key' : ''}">${i}</span>`).join('')}
      </div>
    </div>
  `).join('');
})();

/* ── Featured projects ──────────────────────────── */
(function initProjectCarousel() {
  const shell = document.getElementById('projectCarousel');
  if (!shell || !PROJECTS.length) return;

  const slidesEl = document.getElementById('carouselSlides');
  const stage = slidesEl.parentElement;
  const dotsEl = document.getElementById('carouselDots');
  const counter = document.getElementById('carouselCounter');
  const toggle = document.getElementById('carouselToggle');
  const previousButton = document.getElementById('carouselPrev');
  const nextButton = document.getElementById('carouselNext');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const autoplayDelay = 4800;
  const count = PROJECTS.length;
  let active = 0;
  let timer;
  let paused = motion.matches;
  let hovering = false;
  let focused = false;
  let explicitPlay = false;
  let gesture = null;
  let suppressClick = false;

  slidesEl.innerHTML = PROJECTS.map((p, i) => `
    <article class="gallery-slide" data-project="${p.id}" aria-roledescription="슬라이드"
      aria-label="${i + 1} / ${count} · ${p.name}" ${i ? 'inert aria-hidden="true"' : ''}>
      <a class="gallery-card" href="projects/${p.id}.html" draggable="false" aria-labelledby="project-${p.id} headline-${p.id}">
        <div class="gallery-frame">
          <img src="${p.coverPath}" alt="${p.story.imageAlt}" draggable="false"${i ? '' : ' fetchpriority="high"'}>
        </div>
        <div class="gallery-caption">
          <p class="gallery-credit"><strong id="project-${p.id}">${p.name}</strong><span>${p.story.role}</span></p>
          <h2 id="headline-${p.id}">${p.story.headline}</h2>
        </div>
      </a>
    </article>`).join('');

  dotsEl.innerHTML = PROJECTS.map(p => `
    <button type="button" aria-label="${p.name} 보기"><span></span></button>`).join('');
  const slides = [...slidesEl.children];
  const dots = [...dotsEl.children];

  function schedule() {
    clearTimeout(timer);
    const interacting = (hovering || focused) && !explicitPlay;
    const shouldPlay = count > 1 && !paused && !interacting && !document.hidden && !gesture;
    counter.setAttribute('aria-live', shouldPlay ? 'off' : 'polite');
    if (shouldPlay) {
      timer = setTimeout(() => show(active + 1), autoplayDelay);
    }
    toggle.setAttribute('aria-label', paused ? '자동 재생 시작' : '자동 재생 일시정지');
    toggle.dataset.paused = String(paused);
  }

  function show(index) {
    const moveFocus = slides[active].contains(document.activeElement);
    active = (index + count) % count;
    const previousIndex = (active - 1 + count) % count;
    const nextIndex = (active + 1) % count;
    slides.forEach((slide, i) => {
      const selected = i === active;
      const previous = count > 2 && i === previousIndex;
      const next = count > 1 && i === nextIndex;
      slide.dataset.position = selected ? 'current' : previous ? 'previous' : next ? 'next' : 'away';
      slide.inert = !selected;
      slide.setAttribute('aria-hidden', String(!selected));
      dots[i].setAttribute('aria-current', String(selected));
    });
    previousButton.hidden = count < 3;
    nextButton.hidden = count < 2;
    previousButton.setAttribute('aria-label', '이전 프로젝트: ' + PROJECTS[previousIndex].name);
    nextButton.setAttribute('aria-label', '다음 프로젝트: ' + PROJECTS[nextIndex].name);
    counter.textContent = String(active + 1).padStart(2, '0') + ' / ' + String(count).padStart(2, '0');
    if (moveFocus && !explicitPlay) slides[active].querySelector('a').focus({ preventScroll: true });
    schedule();
  }

  previousButton.addEventListener('click', () => show(active - 1));
  nextButton.addEventListener('click', () => show(active + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  toggle.addEventListener('click', () => {
    paused = !paused;
    explicitPlay = !paused;
    schedule();
  });

  shell.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  shell.addEventListener('pointerenter', event => {
    hovering = event.pointerType === 'mouse';
    explicitPlay = false;
    schedule();
  });
  shell.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  shell.addEventListener('focusin', () => { focused = true; explicitPlay = false; schedule(); });
  shell.addEventListener('focusout', event => {
    focused = shell.contains(event.relatedTarget);
    schedule();
  });

  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      preview: event.target.closest('.gallery-peek'),
    };
    suppressClick = false;
    clearTimeout(timer);
  });
  window.addEventListener('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    const preview = gesture.preview;
    gesture = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true;
      show(active + (dx < 0 ? 1 : -1));
    } else if (event.pointerType === 'touch' && preview && Math.hypot(dx, dy) < 10) {
      suppressClick = true;
      show(active + (preview === previousButton ? -1 : 1));
    } else {
      schedule();
    }
  });
  window.addEventListener('pointercancel', event => {
    if (gesture?.id === event.pointerId) { gesture = null; schedule(); }
  });
  stage.addEventListener('click', event => {
    if (suppressClick && event.detail) {
      event.preventDefault();
      event.stopPropagation();
    }
    suppressClick = false;
  }, { capture: true });
  motion.addEventListener('change', event => {
    if (event.matches) { paused = true; schedule(); }
  });
  document.addEventListener('visibilitychange', schedule);
  show(0);
})();

/* ── Reveal on scroll ──────────────────────────── */
(function reveal() {
  const els = [...document.querySelectorAll('.reveal')];
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  els.forEach(el => io.observe(el));

  function revealVisibleOrPassed() {
    els.forEach(el => {
      if (el.classList.contains('in')) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 20) {
        el.classList.add('in');
        io.unobserve(el);
      }
    });
  }

  requestAnimationFrame(revealVisibleOrPassed);
  window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
})();

function redirectMovedSection() {
  const section = window.location.hash.slice(1);
  if (['about', 'skills', 'career', 'contact'].includes(section)) {
    window.location.replace('profile.html#' + section);
  }
}
if (document.body.classList.contains('projects-page')) {
  redirectMovedSection();
  window.addEventListener('hashchange', redirectMovedSection);
}

/* ── Scroll progress bar ─────────────────────────── */
(function scrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (total > 0) bar.style.width = (window.scrollY / total * 100) + '%';
  }, { passive: true });
})();

/* ── Terminal Easter Egg ─────────────────────────── */
(function terminal() {
  const overlay = document.getElementById('terminalOverlay');
  const body    = document.getElementById('terminalBody');
  const input   = document.getElementById('terminalInput');
  if (!overlay || !body || !input) return;

  function print(cls, text) {
    const line = document.createElement('div');
    line.className = 'terminal-line' + (cls ? ' ' + cls : '');
    line.textContent = text;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
  }

  function openTerm() {
    if (overlay.classList.contains('open')) return;
    body.innerHTML = '';
    print('dim', '╔════════════════════════════════════════════╗');
    print('dim', '║   haechan@portfolio  —  v2.0.0 (AX)       ║');
    print('dim', '╚════════════════════════════════════════════╝');
    print('', '');
    print('ok', '  환영합니다! 백엔드 개발자 김해찬의 터미널입니다.');
    print('', '  도움말: help  |  프로젝트 열기: open hakku  |  닫기: esc');
    print('', '');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input.focus(), 60);
  }

  function closeTerm() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  const CMDS = {
    help() {
      print('', '');
      [
        ['whoami',         '개발자 소개 & 현재 관심사(AX)'],
        ['ls',             '섹션 목록'],
        ['cat <file>',     '내용 출력 (about|ax|skills|projects|contact)'],
        ['projects',       '프로젝트 목록'],
        ['open <id>',      '프로젝트 상세 페이지 이동 (hakku|ssafy|sns|cotree)'],
        ['skills',         '기술 스택 (AI 활용 최상단)'],
        ['cd <section>',   '섹션 이동 (about|skills|projects|career|contact)'],
        ['clear',          '화면 지우기'],
        ['exit',           '터미널 닫기'],
      ].forEach(([c, d]) => print('', `  ${c.padEnd(18)} ${d}`));
      print('', '');
    },
    whoami() {
      print('', '');
      print('ok', '  김해찬 (Kim Haechan)');
      print('', '  Role    : Backend Developer · AX');
      print('', '  Focus   : AI 생산성 극대화 & 워크플로우 병목 해결');
      print('', '  Patterns: Intent · Context · ADR · Spec · Plan · Backlog · Guardrail');
      print('', '  AI Tools: Claude, ChatGPT, Antigravity, Orca, Aside, Gemini, NotebookLM');
      print('', '  Major   : 국민대 정보보안암호수학과');
      print('', '  Email   : gibbm1127@naver.com');
      print('', '');
    },
    ls() {
      print('', '');
      print('cmd', '  about/  skills/  projects/  career/  contact/');
      print('', '');
    },
    projects() {
      print('', '');
      PROJECTS.forEach(p => {
        print('cmd', `  [${p.index}] ${p.id.padEnd(8)} ${p.name}`);
        print('dim', `                   ${p.sub}`);
      });
      print('', '  → 상세 이동: open hakku | open ssafy | open sns | open cotree');
      print('', '');
    },
    skills() {
      print('', '');
      SKILLS.forEach(([cat, items]) => {
        print('cmd', `  ${cat}`);
        print('',    `    └ ${items.join(', ')}`);
      });
      print('', '');
    },
    'cat about'() {
      print('', '');
      print('ok', '  AI 워크플로우의 병목을 해결하고, 시스템으로 구조화하는 백엔드 개발자.');
      print('', '  Intent·Context·ADR·Spec·Plan·Backlog·Guardrail 패턴으로 AI의 사고를 제어하며,');
      print('', '  도메인과 기술에 대한 깊은 이해를 바탕으로 개발과 삶을 AX하고 있습니다.');
      print('', '');
    },
    'cat ax'() {
      print('', '');
      AX_PATTERNS.forEach(p => {
        print('cmd', `  [${p.step}] ${p.key} (${p.ko})`);
        print('',    `      ${p.desc}`);
      });
      print('', '');
    },
    'cat skills'() { CMDS.skills(); },
    'cat projects'() { CMDS.projects(); },
    'cat contact'() {
      print('', '');
      print('ok',  '  gibbm1127@naver.com');
      print('cmd', '  github.com/k-haechan');
      print('', '');
    },
    clear() { body.innerHTML = ''; },
    exit()  { closeTerm(); },
    quit()  { closeTerm(); },
  };

  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    print('cmd', `haechan@portfolio:~$ ${raw}`);

    if (cmd === 'hire me' || cmd === 'sudo hire me') {
      print('', '');
      print('ok', '  ✓ Access granted. 함께 일해봐요!');
      print('ok', '  → gibbm1127@naver.com');
      print('', '');
    } else if (cmd.startsWith('open ')) {
      const id = cmd.slice(5).trim();
      const target = PROJECTS.find(p => p.id === id);
      if (target) {
        print('ok', `  → projects/${target.id}.html 로 이동합니다...`);
        setTimeout(() => { window.location.href = `projects/${target.id}.html`; }, 220);
      } else {
        print('err', `  프로젝트 '${id}'을 찾을 수 없습니다.`);
        print('dim', '  사용: open hakku | ssafy | sns | cotree');
      }
    } else if (cmd.startsWith('cd ')) {
      const id = cmd.slice(3).trim();
      const el = document.getElementById(id);
      if (id === 'projects') window.location.href = './#projects';
      else if (el) { closeTerm(); el.scrollIntoView({ behavior: 'smooth' }); }
      else {
        print('err', `  섹션 '${id}'을 찾을 수 없습니다.`);
        print('dim', '  사용: cd about | skills | projects | career | contact');
      }
    } else if (cmd.startsWith('cat ')) {
      const target = cmd.slice(4).replace(/\.txt$/, '').trim();
      const key = `cat ${target}`;
      if (CMDS[key]) CMDS[key]();
      else {
        print('err', `  cat: ${target}: No such file`);
        print('dim', '  사용: cat about | ax | skills | projects | contact');
      }
    } else if (CMDS[cmd]) {
      CMDS[cmd]();
    } else if (cmd !== '') {
      print('err', `  command not found: ${raw}`);
      print('dim', '  "help" 를 입력해보세요.');
    }
    body.scrollTop = body.scrollHeight;
  }

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter')  { run(input.value); input.value = ''; }
    if (e.key === 'Escape') closeTerm();
    e.stopPropagation();
  });
  overlay.addEventListener('click', e => { if (e.target === overlay) closeTerm(); });

  /* Konami code (↑↑↓↓←→←→BA) or backtick to open */
  const SEQ = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let idx = 0;
  document.addEventListener('keydown', e => {
    if (overlay.classList.contains('open')) return;
    if (document.activeElement.tagName === 'INPUT') return;
    if (e.key === '`') { openTerm(); idx = 0; return; }
    idx = e.key === SEQ[idx] ? idx + 1 : (e.key === SEQ[0] ? 1 : 0);
    if (idx === SEQ.length) { openTerm(); idx = 0; }
  });
})();
