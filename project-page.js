/* ═══════════════════════════════════════════════════
   프로젝트 상세 하위페이지 렌더러
═══════════════════════════════════════════════════ */

(function renderProjectSubpage() {
  const root = document.getElementById('projectDetailRoot');
  const switcherEl = document.getElementById('projNavSwitcher');
  if (!root || typeof PROJECTS === 'undefined') return;

  PROJECTS.sort((a, b) => a.index.localeCompare(b.index));

  const projectId = root.dataset.projectId || new URLSearchParams(window.location.search).get('id');
  const currentIdx = Math.max(0, PROJECTS.findIndex(p => p.id === projectId));
  const p = PROJECTS[currentIdx];
  const prevP = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextP = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  // Top nav project switcher
  if (switcherEl) {
    switcherEl.innerHTML = PROJECTS.map(item => `
      <a href="${item.id}.html" class="subnav-pill${item.id === p.id ? ' active' : ''}" id="subnav-${item.id}" ${item.id === p.id ? 'aria-current="page"' : ''}>
        <span class="subnav-num">${item.index.replace('/ ', '')}</span>
        <span>${item.name.split(' ')[0]}</span>
      </a>
    `).join('');
  }

  // Build dynamic section anchor links
  const hasHighlights = Boolean(p.highlights);
  const hasMedia = Boolean(p.video || (p.gallery && p.gallery.length));
  const tocItems = [
    { id: 'sec-overview', label: '개요 · 목적' },
    ...(hasHighlights ? [{ id: 'sec-highlights', label: '아키텍처 · 하이라이트' }] : []),
    ...(hasMedia ? [{ id: 'sec-media', label: p.video ? '발표 영상' : '서비스 화면' }] : []),
    { id: 'sec-problems', label: '문제 해결' },
    { id: 'sec-rationale', label: '기술 선택 근거' },
    { id: 'sec-stack', label: 'Tech Stack' },
  ];

  const leadWithFlow = p.id === 'hakku' || p.id === 'cotree';

  function renderFlow(h) {
    if (!h?.flowSteps?.length) return '';
    return `
      <div class="case-flow">
        <p class="case-subhead">${h.flowTitle}</p>
        <div class="case-flow-steps">
          ${h.flowSteps.map(step => `<div class="case-flow-step">
            <span class="case-flow-label">${step.label}</span>
            <p class="case-flow-text">${step.text}</p>
          </div>`).join('')}
        </div>
      </div>`;
  }

  function renderHighlights(h) {
    if (!h) return '';
    return `
      <section class="case-block reveal" id="sec-highlights">
        <div class="case-block-head">
          <span class="case-block-num">02</span>
          <h2 class="case-block-title">${h.title}</h2>
        </div>

        ${h.statsStrip ? `
          <div class="case-stat-strip">
            ${h.statsStrip.map(s => `
              <div class="case-stat-box">
                <div class="case-stat-val">${s.val}</div>
                <div class="case-stat-lab">${s.lab}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${h.roles ? `
          <div class="case-role-grid">
            ${h.roles.map(r => `
              <div class="case-role-card">
                <div class="case-role-top">
                  <span class="case-role-area">${r.area}</span>
                  <span class="case-role-badge">${r.role}</span>
                </div>
                <p class="case-role-summary">${r.summary}</p>
                <p class="case-role-stack">${r.stack}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${leadWithFlow ? '' : renderFlow(h)}

        ${h.lectures ? `
          <div class="case-lectures">
            <p class="case-subhead">직접 제작 · 업로드한 YouTube 온라인 강의 (5편)</p>
            <div class="case-lecture-list">
              ${h.lectures.map(l => `
                <a class="case-lecture-item" href="${l.url}" target="_blank" rel="noopener">
                  <span class="case-lec-no">${l.no}</span>
                  <span class="case-lec-title">${l.title}</span>
                  <span class="case-lec-dur">${l.duration}</span>
                  <span class="case-lec-go">시청 ↗</span>
                </a>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${h.reviewPoints ? `
          <div class="case-reviews">
            <p class="case-subhead">PR 코드리뷰 핵심 피드백 포인트 (195건 · 인라인 181건)</p>
            <div class="m-rationale">
              ${h.reviewPoints.map(rv => `
                <div class="m-rat-item">
                  <div class="m-rat-tech">${rv.topic}</div>
                  <div class="m-rat-reason">${rv.detail}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderMedia() {
    if (!hasMedia) return '';
    return `
      <section class="case-block reveal" id="sec-media">
        <div class="case-block-head">
          <span class="case-block-num">${hasHighlights ? '03' : '02'}</span>
          <h2 class="case-block-title">${p.video ? '발표 영상' : '서비스 화면 · 운영 기록'}</h2>
        </div>

        ${p.video ? `
          <div class="m-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${p.video.youtube}?rel=0"
              title="${p.name} 발표 영상"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
              loading="lazy"></iframe>
          </div>
          ${p.video.caption ? `<p class="m-video-cap">${p.video.caption}</p>` : ''}
        ` : ''}

        ${p.gallery && p.gallery.length ? `
          <div class="case-gallery">
            ${p.gallery.map((g, i) => `
              <figure class="case-shot" data-shot-idx="${i}">
                <button type="button" class="case-shot-btn" data-src="../${g.src}" data-cap="${g.caption}" aria-label="${g.caption} 크게 보기">
                  <img src="../${g.src}" alt="${g.caption}" loading="lazy">
                  <span class="case-shot-zoom">크게 보기 +</span>
                </button>
                <figcaption>${g.caption}</figcaption>
              </figure>
            `).join('')}
          </div>
        ` : ''}
      </section>
    `;
  }

  let blockCounter = 1;
  const overviewNum = String(blockCounter++).padStart(2, '0');
  if (hasHighlights) blockCounter++;
  if (hasMedia) blockCounter++;
  const problemsNum = String(blockCounter++).padStart(2, '0');
  const rationaleNum = String(blockCounter++).padStart(2, '0');
  const stackNum = String(blockCounter++).padStart(2, '0');

  root.innerHTML = `
    <!-- Hero Header -->
    <header class="case-hero">
      <div class="wrap">
        <div class="case-breadcrumb">
          <a href="../index.html#projects">← 전체 프로젝트</a>
          <span class="crumb-sep">/</span>
          <span class="crumb-idx">${p.index.slice(2)}</span>
          <span class="crumb-type">${p.type}</span>
          <span class="crumb-period">${p.period}</span>
        </div>

        <div class="case-identity">
          <span class="case-project-name">${p.name}</span>
          <span>${p.story.role}</span>
        </div>
        <h1 class="case-title">${p.story.headline}</h1>
        <p class="case-intro">${p.story.introduction}</p>
      </div>
    </header>

    <!-- Sticky TOC -->
    <div class="case-toc-bar">
      <div class="wrap case-toc-inner">
        ${tocItems.map(t => `<a href="#${t.id}" class="case-toc-link">${t.label}</a>`).join('')}
      </div>
    </div>

    <!-- Body Content -->
    <div class="wrap case-content">
      <section class="case-evidence" aria-label="대표 사례 자료">
        ${leadWithFlow ? renderFlow(p.highlights) : `
          <figure class="case-figure">
            <a href="../${p.originalCoverPath || p.coverPath}" target="_blank" rel="noopener" aria-label="${p.story.imageAlt} 원본 열기">
              <img src="../${p.coverPath}" alt="${p.story.imageAlt}">
            </a>
            <figcaption>${p.story.imageAlt} <a href="../${p.originalCoverPath || p.coverPath}" target="_blank" rel="noopener">원본 보기 ↗</a></figcaption>
          </figure>`}
      </section>
      <section class="case-block reveal" id="sec-overview">
        <div class="case-block-head">
          <span class="case-block-num">${overviewNum}</span>
          <h2 class="case-block-title">개요 · 목적</h2>
        </div>
        <p class="m-overview case-overview">${p.overview}</p>
        <div class="case-links">
          ${p.links.map(l => `<a class="case-link" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}
        </div>
        <div class="m-metrics case-metrics">
          ${p.metrics.map(m => `<div class="m-metric"><div class="mm-val">${m.val}</div><div class="mm-lab">${m.lab}</div></div>`).join('')}
        </div>
      </section>

      ${renderHighlights(p.highlights)}
      ${renderMedia()}

      <section class="case-block reveal" id="sec-problems">
        <div class="case-block-head">
          <span class="case-block-num">${problemsNum}</span>
          <h2 class="case-block-title">직면한 문제와 해결</h2>
        </div>
        ${p.problems.map(pr => `
          <div class="m-problem">
            <span class="m-problem-tag">${pr.tag}</span>
            <h3 class="m-problem-title">${pr.title}</h3>
            <div class="m-pq problem">
              <span class="pq-label">PROBLEM</span>
              <span class="pq-text">${pr.problem}</span>
            </div>
            <div class="m-pq solution">
              <span class="pq-label">SOLUTION</span>
              <span class="pq-text">${pr.solution}</span>
            </div>
            ${pr.code ? `<pre class="m-codeblock">${pr.code}</pre>` : ''}
          </div>
        `).join('')}
      </section>

      <section class="case-block reveal" id="sec-rationale">
        <div class="case-block-head">
          <span class="case-block-num">${rationaleNum}</span>
          <h2 class="case-block-title">기술 선택 근거</h2>
        </div>
        <div class="m-rationale">
          ${p.rationale.map(r => `
            <div class="m-rat-item">
              <div class="m-rat-tech">${r.tech}</div>
              <div class="m-rat-reason">${r.reason}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="case-block reveal" id="sec-stack">
        <div class="case-block-head">
          <span class="case-block-num">${stackNum}</span>
          <h2 class="case-block-title">Tech Stack</h2>
        </div>
        <div class="m-stack">
          ${p.stack.map(s => `<span class="m-stack-chip">${s}</span>`).join('')}
        </div>
      </section>

      <!-- Prev / Next Project Navigation -->
      <nav class="case-pager reveal" aria-label="이전 · 다음 프로젝트">
        <a href="${prevP.id}.html" class="case-pager-card prev" id="pagerPrev">
          <span class="pager-dir">← 이전 프로젝트 · ${prevP.index}</span>
          <strong class="pager-name">${prevP.name}</strong>
          <span class="pager-sub">${prevP.sub}</span>
        </a>
        <a href="${nextP.id}.html" class="case-pager-card next" id="pagerNext">
          <span class="pager-dir">다음 프로젝트 · ${nextP.index} →</span>
          <strong class="pager-name">${nextP.name}</strong>
          <span class="pager-sub">${nextP.sub}</span>
        </a>
      </nav>
    </div>

    <!-- Lightweight Screenshot Lightbox -->
    <div class="lightbox-backdrop" id="shotLightbox" aria-hidden="true">
      <div class="lightbox-inner">
        <button type="button" class="lightbox-close" id="lightboxClose" aria-label="이미지 닫기">✕</button>
        <img id="lightboxImg" alt="">
        <p id="lightboxCap" class="lightbox-cap"></p>
      </div>
    </div>
  `;

  // Lightbox interaction
  const lb = document.getElementById('shotLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCap');
  const lbClose = document.getElementById('lightboxClose');

  function openLightbox(src, cap) {
    lbImg.src = src;
    lbImg.alt = cap;
    lbCap.textContent = cap;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  root.querySelectorAll('.case-shot-btn').forEach(btn => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.src, btn.dataset.cap));
  });
  lbClose.addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLightbox(); });

  // Scroll progress & nav scrolled state
  const bar = document.getElementById('scrollProgress');
  const nav = document.getElementById('nav');
  const tocLinks = [...document.querySelectorAll('.case-toc-link')];
  const caseSecs = tocItems.map(t => document.getElementById(t.id)).filter(Boolean);

  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 16);
    if (bar) {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) bar.style.width = (window.scrollY / total * 100) + '%';
    }
    let cur = caseSecs[0] ? caseSecs[0].id : '';
    caseSecs.forEach(s => { if (window.scrollY >= s.offsetTop - 150) cur = s.id; });
    tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }, { passive: true });

  // Reveal on scroll (also reveals skipped sections if user jumps directly down)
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
