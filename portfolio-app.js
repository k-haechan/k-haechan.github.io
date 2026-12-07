/* ═══════════════════════════════════════════════════
   포트폴리오 앱 로직 (v2 — AX 패턴 · 오토플레이 무한 히어로 캐러셀)
═══════════════════════════════════════════════════ */

/* ── Console Easter Egg ─────────────────────────── */
(function consoleEgg() {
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

/* ── Autoplay Infinite-Loop Hero Carousel ───────── */
(function initProjectCarousel() {
  const shell = document.getElementById('projectCarousel');
  const viewport = document.getElementById('carouselViewport');
  const track = document.getElementById('carouselTrack');
  const barsEl = document.getElementById('carouselBars');
  const counterEl = document.getElementById('carouselCounter');
  const infoEl = document.getElementById('carouselInfo');
  const indexStripEl = document.getElementById('carouselIndexStrip');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const toggleBtn = document.getElementById('carouselToggle');

  if (!shell || !viewport || !track || PROJECTS.length === 0) return;

  const N = PROJECTS.length;
  const CLONES = 2; // 좌우 각 2장 복제 → peeking 시에도 빈 공간 없는 완벽한 무한루프
  const AUTOPLAY_MS = 4800;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // [N-2, N-1, 0, 1, ..., N-1, 0, 1]
  const extended = [
    ...PROJECTS.slice(N - CLONES).map((p, i) => ({ project: p, realIdx: N - CLONES + i, clone: true })),
    ...PROJECTS.map((p, i) => ({ project: p, realIdx: i, clone: false })),
    ...PROJECTS.slice(0, CLONES).map((p, i) => ({ project: p, realIdx: i, clone: true })),
  ];

  track.innerHTML = extended.map((item, tIdx) => {
    const p = item.project;
    const href = `projects/${p.id}.html`;
    return `
      <div class="car-slide" data-track-idx="${tIdx}" data-real-idx="${item.realIdx}" data-id="${p.id}">
        <a
          class="car-thumb-link"
          href="${href}"
          id="${item.clone ? '' : `carouselThumb-${p.id}`}"
          aria-label="${p.name} — ${p.sub} 상세 페이지로 이동"
          draggable="false">
          <div class="car-thumb-media">
            <img src="${p.coverPath}" alt="${p.name} 프로젝트 썸네일" draggable="false" loading="eager">
            <div class="car-thumb-scrim"></div>
            <div class="car-thumb-top">
              <span class="car-thumb-index">${p.index}</span>
              ${p.badge ? `<span class="car-thumb-badge">${p.badge}</span>` : ''}
            </div>
            <div class="car-thumb-bottom">
              <div class="car-thumb-meta">
                <span class="car-thumb-name">${p.name}</span>
                <span class="car-thumb-sub">${p.sub}</span>
              </div>
              <span class="car-thumb-cta">
                상세 보기
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
              </span>
            </div>
          </div>
        </a>
      </div>
    `;
  }).join('');

  // Progress bar segments
  barsEl.innerHTML = PROJECTS.map((p, i) => `
    <button
      type="button"
      class="car-bar${i === 0 ? ' active' : ''}"
      id="carouselBar-${p.id}"
      role="tab"
      aria-selected="${i === 0 ? 'true' : 'false'}"
      aria-label="${p.name} 보기"
      data-real-idx="${i}">
      <span class="car-bar-fill"></span>
    </button>
  `).join('');

  // Quick-jump index strip (all 4 projects visible at a glance)
  indexStripEl.innerHTML = PROJECTS.map((p, i) => `
    <div class="car-idx-card${i === 0 ? ' active' : ''}" data-real-idx="${i}">
      <button type="button" class="car-idx-select" id="carouselQuick-${p.id}" data-real-idx="${i}">
        <span class="car-idx-num">${p.index}</span>
        <span class="car-idx-text">
          <strong>${p.name}</strong>
          <span>${p.sub}</span>
        </span>
      </button>
      <a class="car-idx-go" href="projects/${p.id}.html" aria-label="${p.name} 상세 페이지 열기" title="상세 페이지로 이동">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
      </a>
    </div>
  `).join('');

  const slides = [...track.querySelectorAll('.car-slide')];
  const bars = [...barsEl.querySelectorAll('.car-bar')];
  const idxCards = [...indexStripEl.querySelectorAll('.car-idx-card')];

  let trackIdx = CLONES; // realIdx 0
  let isPausedManual = prefersReduced;
  let isHoverPaused = false;
  let autoplayTimer = null;
  let isDragging = false;
  let dragStartX = 0;
  let dragDeltaX = 0;
  let baseOffset = 0;
  let suppressNextClick = false;

  function getRealIdx(tIdx) {
    return ((tIdx - CLONES) % N + N) % N;
  }

  function computeOffset(tIdx) {
    const slide = slides[tIdx];
    if (!slide) return 0;
    const vpWidth = viewport.clientWidth;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    return vpWidth / 2 - slideCenter;
  }

  function applyPosition(animate) {
    if (!animate) {
      track.classList.add('no-transition');
    } else {
      track.classList.remove('no-transition');
    }
    baseOffset = computeOffset(trackIdx);
    track.style.transform = `translate3d(${baseOffset}px, 0, 0)`;
    if (!animate) {
      track.offsetHeight; // force reflow
      track.classList.remove('no-transition');
    }
  }

  function renderActiveInfo(realIdx) {
    const p = PROJECTS[realIdx];
    const href = `projects/${p.id}.html`;
    const numStr = String(realIdx + 1).padStart(2, '0');
    const totalStr = String(N).padStart(2, '0');
    counterEl.textContent = `${numStr} / ${totalStr}`;

    infoEl.innerHTML = `
      <div class="car-info-main">
        <div class="car-info-meta">
          <span class="car-info-idx">${p.index}</span>
          <span class="car-info-type">${p.type}</span>
          <span class="car-info-period">${p.period}</span>
        </div>
        <h3 class="car-info-title">
          <a href="${href}">${p.name}</a>
        </h3>
        <p class="car-info-sub">${p.sub}</p>
        <p class="car-info-tagline">${p.tagline}</p>
        <div class="car-info-foot">
          <span class="car-info-stack">${p.stackMini}</span>
          <a href="${href}" class="btn btn-fill car-info-btn" id="carouselDetailCta">
            케이스 스터디 보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
      <div class="car-info-metrics">
        ${p.metrics.map(m => `
          <div class="car-metric">
            <div class="car-metric-val">${m.val}</div>
            <div class="car-metric-lab">${m.lab}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function syncUI(realIdx) {
    slides.forEach((s, i) => {
      const isActive = i === trackIdx;
      const isNeighbor = Math.abs(i - trackIdx) === 1;
      s.classList.toggle('is-active', isActive);
      s.classList.toggle('is-neighbor', isNeighbor);
      s.setAttribute('aria-hidden', String(!isActive));
    });

    bars.forEach((b, i) => {
      const isActive = i === realIdx;
      b.classList.remove('active', 'animating');
      b.setAttribute('aria-selected', String(isActive));
      if (isActive) {
        b.classList.add('active');
        // Restart CSS progress animation cleanly
        void b.offsetWidth;
        if (!isPausedManual && !isHoverPaused && !document.hidden) {
          b.classList.add('animating');
        }
      }
    });

    idxCards.forEach((card, i) => {
      card.classList.toggle('active', i === realIdx);
    });

    renderActiveInfo(realIdx);
  }

  function normalizeLoopIfNeeded() {
    if (trackIdx >= CLONES + N) {
      trackIdx -= N;
      applyPosition(false);
      syncActiveClassesOnly();
    } else if (trackIdx < CLONES) {
      trackIdx += N;
      applyPosition(false);
      syncActiveClassesOnly();
    }
  }

  function syncActiveClassesOnly() {
    slides.forEach((s, i) => {
      const isActive = i === trackIdx;
      const isNeighbor = Math.abs(i - trackIdx) === 1;
      s.classList.toggle('is-active', isActive);
      s.classList.toggle('is-neighbor', isNeighbor);
      s.setAttribute('aria-hidden', String(!isActive));
    });
  }

  function goToTrackIdx(nextTrackIdx, animate = true) {
    const delta = nextTrackIdx - trackIdx;
    if (trackIdx >= CLONES + N || trackIdx < CLONES) {
      normalizeLoopIfNeeded();
      nextTrackIdx = trackIdx + delta;
    }
    trackIdx = Math.max(0, Math.min(slides.length - 1, nextTrackIdx));
    applyPosition(animate);
    syncUI(getRealIdx(trackIdx));
    restartAutoplay();
  }

  function nextSlide() {
    if (trackIdx >= CLONES + N) normalizeLoopIfNeeded();
    goToTrackIdx(trackIdx + 1, true);
  }

  function prevSlide() {
    if (trackIdx < CLONES) normalizeLoopIfNeeded();
    goToTrackIdx(trackIdx - 1, true);
  }

  function goToRealIdx(realIdx) {
    if (trackIdx >= CLONES + N || trackIdx < CLONES) normalizeLoopIfNeeded();
    goToTrackIdx(CLONES + realIdx, true);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearTimeout(autoplayTimer);
      autoplayTimer = null;
    }
    bars.forEach(b => b.classList.remove('animating'));
  }

  function restartAutoplay() {
    stopAutoplay();
    const shouldRun = !isPausedManual && !isHoverPaused && !document.hidden;
    shell.classList.toggle('is-paused', !shouldRun);
    toggleBtn.classList.toggle('is-paused', isPausedManual);
    toggleBtn.setAttribute('aria-pressed', String(isPausedManual));
    toggleBtn.setAttribute('aria-label', isPausedManual ? '자동 재생 시작' : '자동 재생 일시정지');

    if (!shouldRun) return;

    const activeBar = bars[getRealIdx(trackIdx)];
    if (activeBar) {
      void activeBar.offsetWidth;
      activeBar.classList.add('animating');
    }
    autoplayTimer = setTimeout(() => {
      nextSlide();
    }, AUTOPLAY_MS);
  }

  track.addEventListener('transitionend', e => {
    if (e.target !== track || e.propertyName !== 'transform') return;
    normalizeLoopIfNeeded();
  });

  // Slide click: peeking slide centers itself; active slide navigates to subpage
  slides.forEach((slide, i) => {
    const link = slide.querySelector('.car-thumb-link');
    link.addEventListener('click', e => {
      if (suppressNextClick) {
        e.preventDefault();
        suppressNextClick = false;
        return;
      }
      if (i !== trackIdx) {
        e.preventDefault();
        goToTrackIdx(i, true);
      }
    });
  });

  // Buttons & indicators
  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);
  toggleBtn.addEventListener('click', () => {
    isPausedManual = !isPausedManual;
    restartAutoplay();
  });

  bars.forEach(bar => {
    bar.addEventListener('click', () => goToRealIdx(Number(bar.dataset.realIdx)));
  });

  indexStripEl.querySelectorAll('.car-idx-select').forEach(btn => {
    btn.addEventListener('click', () => goToRealIdx(Number(btn.dataset.realIdx)));
  });

  // Hover & focus pause
  shell.addEventListener('mouseenter', () => {
    isHoverPaused = true;
    restartAutoplay();
  });
  shell.addEventListener('mouseleave', () => {
    isHoverPaused = false;
    restartAutoplay();
  });
  shell.addEventListener('focusin', () => {
    isHoverPaused = true;
    restartAutoplay();
  });
  shell.addEventListener('focusout', e => {
    if (!shell.contains(e.relatedTarget)) {
      isHoverPaused = false;
      restartAutoplay();
    }
  });

  // Keyboard navigation when carousel is focused
  shell.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); nextSlide(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
  });

  // Pointer drag / touch swipe
  viewport.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    normalizeLoopIfNeeded();
    isDragging = true;
    dragStartX = e.clientX;
    dragDeltaX = 0;
    suppressNextClick = false;
    baseOffset = computeOffset(trackIdx);
    track.classList.add('no-transition');
    stopAutoplay();
  });

  window.addEventListener('pointermove', e => {
    if (!isDragging) return;
    dragDeltaX = e.clientX - dragStartX;
    if (Math.abs(dragDeltaX) > 10) suppressNextClick = true;
    track.style.transform = `translate3d(${baseOffset + dragDeltaX}px, 0, 0)`;
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove('no-transition');
    const threshold = Math.min(90, viewport.clientWidth * 0.12);
    if (dragDeltaX < -threshold) {
      nextSlide();
    } else if (dragDeltaX > threshold) {
      prevSlide();
    } else {
      applyPosition(true);
      restartAutoplay();
    }
    setTimeout(() => { suppressNextClick = false; }, 60);
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // Page visibility & resize sync
  document.addEventListener('visibilitychange', () => {
    restartAutoplay();
  });

  let resizeRaf = null;
  window.addEventListener('resize', () => {
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
      normalizeLoopIfNeeded();
      applyPosition(false);
    });
  });

  // Initial layout (after font/layout settles)
  shell.style.setProperty('--autoplay-ms', `${AUTOPLAY_MS}ms`);
  requestAnimationFrame(() => {
    applyPosition(false);
    syncUI(0);
    restartAutoplay();
  });
  window.addEventListener('load', () => applyPosition(false));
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

/* ── Nav scroll state + active link ────────────── */
const nav = document.getElementById('nav');
const sections = [...document.querySelectorAll('section[id]')];
const navAnchors = [...document.querySelectorAll('.nav-links a:not(.nav-cta)')];

function syncNavScroll() {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);

  let cur = 'home';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) cur = s.id; });
  const activeKey = cur === 'home' ? 'projects' : cur;
  navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + activeKey));
}

window.addEventListener('scroll', syncNavScroll, { passive: true });
syncNavScroll();

/* ── Mobile menu ───────────────────────────────── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

if (burger && mobileMenu) {
  function toggleMenu(force) {
    const open = force !== undefined ? force : !burger.classList.contains('open');
    burger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => toggleMenu());
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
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
      if (el) { closeTerm(); el.scrollIntoView({ behavior: 'smooth' }); }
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
