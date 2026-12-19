(() => {
  const ROOT_ID = 'filt-common-menu-v2';
  if (window.__FILT_COMMON_MENU_V2_LOADED) return;
  window.__FILT_COMMON_MENU_V2_LOADED = true;
  document.getElementById('filt-common-menu')?.remove();
  document.getElementById('filt-common-menu-styles')?.remove();

  function mount() {
    if (!document.body || document.getElementById(ROOT_ID)) return;

    const root = document.createElement('div');
    root.id = ROOT_ID;

    const sidebarMarkup = [
      '  <!-- ✅ 사이드메뉴 -->',
      '<aside class="side-panel" id="panel">',
      '  <a class="logo-btn" id="logoBtn" href="/home" aria-label="홈으로 이동">',
      '    <svg viewBox="0 0 240 410" xmlns="http://www.w3.org/2000/svg">',
      '      <path id="f-2" class="cls-1" d="M28.2,265.02v54.66"/>',
      '      <path id="f-1" class="cls-1" d="M25.78,267.47h19.22"/>',
      '      <path id="f-3" class="cls-1" d="M18,289.07h6"/>',
      '      <path id="f-4" class="cls-1" d="M32.4,289.07h9.6"/>',
      '      <path id="i-1" class="cls-1" d="M42,289.07h9.6"/>',
      '      <path id="t-2" class="cls-1" d="M60,289.07h24"/>',
      '      <path id="l-2" class="cls-1" d="M55.8,289.07v30.6"/>',
      '      <path id="l-1" class="cls-1" d="M55.8,264.47v24.6"/>',
      '      <path id="t-3" class="cls-1" d="M72,293.27v26.4"/>',
      '      <path id="t-1" class="cls-1" d="M72,264.47v20.4"/>',
      '      <path id="i-2" class="cls-1" d="M42,293.27v26.4"/>',
      '      <path id="l-3" class="cls-1" d="M67.81,317.17h-14.46"/>',
      '    </svg>',
      '  </a>',
      '  <div class="office-name" id="officeName"><p>필트아키텍츠<br>건축사사무소</p></div>',
      '  <div class="vert"></div>',
      '  <div class="divider-top"></div>',
      '  <nav class="panel-menu"><ul>',
      '    <li><a href="/office">OFFICE</a></li>',
      '    <li><a href="/news">NEWS</a></li>',
      '    <li><a href="/works_list">WORKS</a></li>',
      '  </ul></nav>',
      '  <footer class="panel-footer">',
      '    <svg width="100%" height="100%" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">',
      '      <defs><mask id="filt-contact-cutout" x="0" y="0" width="100%" height="100%" style="mask-type:luminance">',
      '        <rect width="100%" height="100%" fill="white"/>',
      '        <g fill="black" style="font-size:12px;font-weight:400;letter-spacing:.4px">',
      '          <text x="20" y="16.5" dominant-baseline="central">T | +82 (0)2 336 9729</text>',
      '          <text x="20" y="35.5" dominant-baseline="central">E | office@filt.kr</text>',
      '        </g>',
      '      </mask></defs>',
      '      <rect width="100%" height="100%" fill="black" mask="url(#filt-contact-cutout)"/>',
      '    </svg><div class="filt-menu-contact"><a href="tel:+8223369729">T | +82 (0)2 336 9729</a><a href="mailto:office@filt.kr">E | office@filt.kr</a></div>',
      '  </footer>',
      '</aside>'
    ].join('\n');

    const mobileMarkup = [
      '<button type="button" class="header-menu-btn" id="openMenuBtn" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mobileMenuPanel">',
      '  <span class="menu-plus" aria-hidden="true"></span>',
      '</button>',
      '<aside class="mobile-menu-panel" id="mobileMenuPanel" aria-hidden="true" inert aria-label="FILT 사이트 메뉴">',
      '  <nav class="menu-middle" aria-label="주요 메뉴">',
      '    <a href="/works_list?filt_intro=skip">WORKS</a>',
      '    <a href="/office">OFFICE</a>',
      '    <a href="/news">NEWS</a>',
      '  </nav>',
      '  <div class="menu-bottom"><div class="filt-menu-contact"><a href="tel:+8223369729">T | +82 (0)2 336 9729</a><a href="mailto:office@filt.kr">E | office@filt.kr</a></div></div>',
      '</aside>'
    ].join('\n');

    root.innerHTML = sidebarMarkup + '\n' + mobileMarkup;

    const css = [
      '#filt-common-menu-v2, #filt-common-menu-v2 * { box-sizing:border-box; }',
      '#filt-common-menu-v2 { font-family:var(--filt-font-family, "Suit","Pretendard Variable","Pretendard","Noto Sans KR",sans-serif); color:#000; letter-spacing:.4px; }',
      '#filt-common-menu-v2 .side-panel, #filt-common-menu-v2 .side-panel * { font-family:var(--filt-font-family, "Suit","Pretendard Variable","Pretendard","Noto Sans KR",sans-serif) !important; letter-spacing:.4px; }',
      '#filt-common-menu-v2 .side-panel { position:fixed; top:0; left:calc(var(--filt-menu-hide, 210px) * -1); width:240px; height:100vh; height:100dvh; margin:0; padding:0; border-right:1px solid #000; background:rgba(255,255,255,0); z-index:999991; transition:left var(--filt-motion-panel, .35s) ease; }',
      '#filt-common-menu-v2 .side-panel.open { left:0; }',
      '#filt-common-menu-v2 .vert { position:absolute; top:0; left:230px; z-index:10000; width:10px; height:410px; background:#000; cursor:pointer; }',
      '#filt-common-menu-v2 .divider-top { position:absolute; top:410px; left:0; z-index:20; width:240px; height:.5px; background:#000; }',
      '#filt-common-menu-v2 .logo-btn { position:absolute; top:0; left:0; z-index:11; width:240px; height:410px; cursor:pointer; background:none; }',
      '#filt-common-menu-v2 .logo-btn svg { width:100%; height:100%; fill:none; stroke:var(--filt-logo-color, #000); stroke-width:var(--filt-logo-stroke, 5); transition:transform .3s ease, opacity .3s ease; }',
      '#filt-common-menu-v2 .logo-btn:hover svg { opacity:.7; }',
      '#filt-common-menu-v2 .office-name { position:absolute; top:330px; left:20px; width:180px; color:#000; font-size:12px; font-weight:600; line-height:1; letter-spacing:0; }',
      '#filt-common-menu-v2 .office-name p { margin:0; }',
      '#filt-common-menu-v2 .panel-menu { position:absolute; top:420px; left:20px; z-index:20; }',
      '#filt-common-menu-v2 .panel-menu ul { margin:0; padding:0; list-style:none; }',
      '#filt-common-menu-v2 .panel-menu a { display:block; color:#000; font-size:var(--filt-size-menu, 12px); font-weight:var(--filt-weight-menu, 400); line-height:var(--filt-line-menu, 1.6); text-decoration:none !important; transition:all var(--filt-motion-hover, .2s) ease; }',
      '#filt-common-menu-v2 .panel-menu a:hover { color:var(--filt-key, #BD005E); font-weight:700; transform:translateX(3px); }',
      '#filt-common-menu-v2 .panel-footer { position:absolute; bottom:0; left:0; width:100%; height:53px; padding:0; border-top:1px solid #000; background:transparent; }',
      '#filt-common-menu-v2 .filt-menu-contact { position:absolute; right:20px; bottom:12px; text-align:left; white-space:nowrap; }',
      '#filt-common-menu-v2 .filt-menu-contact a { display:block; font-size:12px; font-weight:400; line-height:1.55; color:#fff; text-decoration:none; }',
      '#filt-common-menu-v2 .filt-menu-contact a:hover, #filt-common-menu-v2 .filt-menu-contact a:focus-visible { text-decoration:underline; }',
      '#filt-common-menu-v2 .panel-footer .filt-menu-contact { position:absolute; top:7px; left:20px; right:auto; bottom:auto; text-align:left; white-space:nowrap; }',
      '#filt-common-menu-v2 .panel-footer .filt-menu-contact a { display:block; width:max-content; font-size:12px; font-weight:400; line-height:19px; color:transparent !important; text-decoration:none; }',
      '#filt-common-menu-v2 .panel-footer .filt-menu-contact a:is(:hover,:focus-visible) { box-shadow:inset 0 -1px #fff; }',
      '#filt-common-menu-v2 .side-panel:not(.open) .filt-menu-contact { visibility:hidden; }',
      '@media (max-height:545px) { #filt-common-menu-v2 .side-panel { overflow-y:auto; scrollbar-width:none; } #filt-common-menu-v2 .panel-footer { top:493px; bottom:auto; } }',
      '#filt-common-menu-v2 .panel-footer svg { display:block; width:100%; height:100%; }',
      '#filt-common-menu-v2 .header-menu-btn, #filt-common-menu-v2 .mobile-menu-panel { display:none; }',
      (document.querySelector("[data-filt-works]") ? '@media (max-width: 1024px), (any-pointer: coarse) {' : (document.querySelector('[data-filt-project], .filt-project-mount, .filt-page[data-page="office"], .filt-page[data-page="news"]') ? '@media (max-width: 1024px), (any-pointer: coarse) {' : '@media (max-width:768px) {')),
      // The host tablet rule scales the body even though this layout already fits the viewport.
      '  body.doz_sys:has(.filt-page, .filt-works, .filt-project-mount) { zoom:1 !important; }',
      '  .filt-page .info-mobile .divider-hr { width:100%; }',
      '  .filt-page .info-mobile .people-block { margin-left:0; }',
      '  #filt-common-menu-v2 .side-panel { display:none; }',
      '  #filt-common-menu-v2 .filt-home-button.filt-home-button--mobile { z-index:999989 !important; }',
      '  #filt-common-menu-v2 .header-menu-btn { position:fixed; top:0; right:0; z-index:999992; display:flex; width:40px; height:40px; margin:0; padding:0; align-items:center; justify-content:center; border:0; background:transparent; cursor:pointer; appearance:none; -webkit-appearance:none; }',
      '  #filt-common-menu-v2 .menu-plus { position:relative; width:20px; height:20px; color:#000; transition:transform .42s ease,color .15s .48s; }',
      '  #filt-common-menu-v2 .menu-plus::before, #filt-common-menu-v2 .menu-plus::after { content:""; position:absolute; left:0; top:9px; width:20px; height:2px; background:currentColor; }',
      '  #filt-common-menu-v2 .menu-plus::after { transform:rotate(90deg); }',
      '  #filt-common-menu-v2 .header-menu-btn[aria-expanded="true"] .menu-plus { transform:rotate(45deg); color:#fff; transition-delay:0s; }',
      '  #filt-common-menu-v2 .mobile-menu-panel { position:fixed; inset:0; z-index:999991; display:flex; width:100%; height:100vh; height:100dvh; max-width:none; max-height:none; flex-direction:column; border:0; background:#000; color:#fff; visibility:hidden; pointer-events:none; clip-path:circle(0px at calc(100% - 20px) 20px); transition:clip-path .65s cubic-bezier(.65,0,.25,1), visibility 0s linear .65s; }',
      '  #filt-common-menu-v2 .mobile-menu-panel.open { visibility:visible; pointer-events:auto; clip-path:circle(142% at calc(100% - 20px) 20px); transition:clip-path .65s cubic-bezier(.65,0,.25,1), visibility 0s; }',
      '  #filt-common-menu-v2.is-navigating .mobile-menu-panel:not(.open) { transition:clip-path .30s cubic-bezier(.28,0,.18,1),visibility 0s linear .30s; }',
      '  #filt-common-menu-v2.is-navigating .header-menu-btn[aria-expanded="false"] .menu-plus { transition:transform .25s ease,color .08s .17s; }',
      '  #filt-common-menu-v2 .menu-middle { flex:1 1 auto; min-height:0; overflow-y:auto; display:flex; flex-direction:column; align-items:center; margin-top:40px; position:relative; padding:8px 20px; border-bottom:0.7px solid #fff; text-align:center; }',
      '  #filt-common-menu-v2 .mobile-menu-panel::before { content:""; position:absolute; top:0; left:0; width:100%; height:40px; box-sizing:border-box; border-bottom:0.7px solid #fff; pointer-events:none; }',
      '  #filt-common-menu-v2 .menu-middle a { flex:none; display:block; color:#fff; font-size:clamp(26px,calc(var(--filt-size-menu-mobile,12px) * 2.5),36px); font-weight:var(--filt-weight-menu,400); line-height:1.6; padding-inline:14px; text-decoration:none; transition:color .2s; }',
      '  #filt-common-menu-v2 .menu-middle a:first-child { margin-top:auto; }',
      '  #filt-common-menu-v2 .menu-middle a:last-child { margin-bottom:auto; }',
      '  #filt-common-menu-v2 .menu-middle a:hover { color:var(--filt-key,#BD005E); }',
      '  #filt-common-menu-v2 .menu-bottom { position:relative; flex:0 0 calc(72px + env(safe-area-inset-bottom,0px)); padding:10px 20px; background:#000; text-align:right; }',
      '  #filt-common-menu-v2 .menu-bottom .filt-menu-contact { bottom:calc(12px + env(safe-area-inset-bottom,0px)); }',
      '  #filt-common-menu-v2 .menu-bottom .filt-menu-contact a { line-height:24px; }',
      '  @media (max-height:400px) { #filt-common-menu-v2 .menu-middle a { font-size:26px; line-height:1.5; } }',
      '}',
      // HOME (window.FILT_MENU_MODE = 'home'): the panel stays open over the photos; no mobile menu.
      '#filt-common-menu-v2.is-home .side-panel { transition:none; cursor:default; }',
      '#filt-common-menu-v2.is-home .vert { pointer-events:none; }', /* as on the original HOME, the bar sits under the logo: a click morphs the logo */
      '#filt-common-menu-v2.is-home .header-menu-btn, #filt-common-menu-v2.is-home .mobile-menu-panel { display:none !important; }',
      '@media (prefers-reduced-motion:reduce) { #filt-common-menu-v2 *, #filt-common-menu-v2 *::before, #filt-common-menu-v2 *::after { transition-duration:.01ms !important; transition-delay:0s !important; } }'
    ].join('\n');

    const style = document.createElement('style');
    style.id = ROOT_ID + '-styles';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
    document.body.appendChild(root);

    const panel = root.querySelector('#panel');
    const logoBtn = root.querySelector('#logoBtn');
    const logo = logoBtn.querySelector('svg');
    const paths = logo.querySelectorAll('path');
    const vert = root.querySelector('.vert');
    const mobilePanel = root.querySelector('#mobileMenuPanel');
    const mobileButton = root.querySelector('#openMenuBtn');

    const initialPaths = Array.from(paths, path => path.getAttribute('d'));
    const HOME_LOGO_OPEN = [
      [49.37, -0.25, 49.37, 270.57], [85.87, 261.57, 124.87, 261.57],
      [-0.13, 289.07, 68.87, 289.07], [45, 301.57, 98.87, 301.57],
      [93.37, 327.57, 120.87, 327.57], [164.87, 299.07, 240, 299.07],
      [93.37, 314.57, 93.37, 389.57], [114.87, 270.35, 114.87, 315.58],
      [149.87, 382.37, 149.87, 410], [209.87, 296.57, 209.87, 338.57],
      [68.87, 258.57, 68.87, 291.57], [239.87, 355.57, 114.87, 355.57],
    ];
    const cubicInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    // GSAP ease names (logo.ease) without GSAP: powerN / quad.. / sine / expo / circ, .in .out .inOut.
    const gsapEase = (name) => {
      const [kind, mode = "out"] = String(name || "").trim().split(".");
      const powers = { power0: 1, linear: 1, none: 1, power1: 2, quad: 2, power2: 3, cubic: 3, power3: 4, quart: 4, power4: 5, quint: 5, strong: 5 };
      let easeIn;
      if (powers[kind]) easeIn = (t) => Math.pow(t, powers[kind]);
      else if (kind === "sine") easeIn = (t) => 1 - Math.cos((t * Math.PI) / 2);
      else if (kind === "expo") easeIn = (t) => (t === 0 ? 0 : Math.pow(2, 10 * (t - 1)));
      else if (kind === "circ") easeIn = (t) => 1 - Math.sqrt(1 - t * t);
      else return cubicInOut;
      if (mode === "in") return easeIn;
      if (mode === "inOut") return (t) => (t < 0.5 ? easeIn(t * 2) / 2 : 1 - easeIn((1 - t) * 2) / 2);
      return (t) => 1 - easeIn(1 - t);
    };
    const designValue = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    // A CSS time ("0.8s" / "800ms") in milliseconds.
    const designMs = (name, fallback) => {
      const value = designValue(name);
      const number = parseFloat(value);
      if (!value || !Number.isFinite(number)) return fallback;
      return /ms$/.test(value) ? number : number * 1000;
    };
    const parseSegment = (d) => {
      const values = d.match(/-?\d*\.?\d+/g).map(Number);
      const command = d.match(/[hHvVlL]/)[0];
      const [x, y, a, b] = values;
      if (command === "h") return [x, y, x + a, y];
      if (command === "v") return [x, y, x, y + a];
      if (command === "H") return [x, y, a, y];
      if (command === "V") return [x, y, x, a];
      return [x, y, a, b];
    };
    const segments = initialPaths.map(parseSegment);
    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let returning = false;
    let logoFrame;
    function resetLogo() {
      cancelAnimationFrame(logoFrame);
      returning = false;
      paths.forEach((path, i) => path.setAttribute('d', initialPaths[i]));
    }
    window.addEventListener('pageshow', event => { if (event.persisted) resetLogo(); });
    const homeMode = window.FILT_MENU_MODE === 'home';
    let panelOpen = homeMode;
    if (homeMode) {
      root.classList.add('is-home');
      panel.classList.add('open');
    }
    function toggleDesktopPanel() {
      if (homeMode || returning) return;
      panelOpen = !panelOpen;
      panel.classList.toggle('open', panelOpen);
      logoBtn.tabIndex = panelOpen ? 0 : -1;
    }

    vert.addEventListener('click', event => {
      event.stopPropagation();
      toggleDesktopPanel();
    });
    panel.addEventListener('click', event => {
      if (event.target.closest('a') || event.target.closest('#logoBtn') || event.target.closest('.vert')) return;
      toggleDesktopPanel();
    });
    logoBtn.tabIndex = panelOpen ? 0 : -1;
    logoBtn.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!panelOpen) { toggleDesktopPanel(); return; }
      if (returning) return;
      returning = true;
      const duration = reduced() ? 0 : designMs('--filt-logo-morph', 800);
      const ease = gsapEase(designValue('--filt-logo-ease') || 'power2.inOut');
      const start = performance.now();
      const tick = now => {
        const t = duration > 0 ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
        paths.forEach((path, i) => {
          const v = segments[i].map((value, j) => value + (HOME_LOGO_OPEN[i][j] - value) * ease(t));
          path.setAttribute('d', 'M' + v[0] + ',' + v[1] + 'L' + v[2] + ',' + v[3]);
        });
        if (t < 1) logoFrame = requestAnimationFrame(tick);
        else {
          try { sessionStorage.setItem('filt-logo-return', String(Date.now())); } catch (_) {}
          location.assign(logoBtn.href);
          if (window !== window.top) setTimeout(resetLogo, 1000);
        }
      };
      logoFrame = requestAnimationFrame(tick);
    });

    const scrollLock = [];
    function setMobileMenu(open) {
      if (mobilePanel.classList.contains('open') === open) return;
      if (open) root.classList.remove('is-navigating');
      mobilePanel.classList.toggle('open', open);
      mobileButton.setAttribute('aria-expanded', String(open));
      mobileButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      if (open) {
        mobilePanel.inert = false;
        mobilePanel.setAttribute('aria-hidden', 'false');
        for (const el of [document.documentElement, document.body]) {
          const style = el.style;
          scrollLock.push([style, style.getPropertyValue('overflow-y'), style.getPropertyPriority('overflow-y')]);
          style.setProperty('overflow-y', 'hidden', 'important');
        }
        mobileButton.focus({ preventScroll:true });
      } else {
        if (mobilePanel.contains(document.activeElement)) mobileButton.focus({ preventScroll:true });
        mobilePanel.inert = true;
        mobilePanel.setAttribute('aria-hidden', 'true');
        for (const [style, value, priority] of scrollLock.splice(0)) {
          if (value) style.setProperty('overflow-y', value, priority);
          else style.removeProperty('overflow-y');
        }
      }
    }
    let pending = null;
    function cancelPending() {
      if (!pending) return;
      clearTimeout(pending.timer);
      pending = null;
    }
    function navigate() {
      if (!pending) return;
      const href = pending.href;
      cancelPending();
      location.assign(href);
    }
    mobileButton.addEventListener('click', () => {
      cancelPending();
      setMobileMenu(!mobilePanel.classList.contains('open'));
    });
    const closeMobileMenu = () => setMobileMenu(false);
    mobilePanel.addEventListener('transitionend', event => {
      if (event.target === mobilePanel && event.propertyName === 'clip-path' &&
          !mobilePanel.classList.contains('open')) navigate();
    });
    mobilePanel.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || link.target === '_blank' || link.hasAttribute('download') ||
          !/^https?:$/.test(link.protocol)) return;
      event.preventDefault();
      if (pending) return;
      // Start loading the destination during the closing motion, not after it.
      root.classList.add('is-navigating');
      pending = { href:link.href, timer:setTimeout(navigate, 130) };
      closeMobileMenu();
      if (reduced()) navigate();
    });
    window.addEventListener('pagehide', cancelPending);
    window.addEventListener('resize', () => {
      if (!mobileButton.getClientRects().length) closeMobileMenu();
    });
    window.addEventListener('pagehide', closeMobileMenu);
    root.addEventListener('keydown', event => {
      if (event.key !== 'Tab' || !mobilePanel.classList.contains('open')) return;
      const controls = [mobileButton, ...mobilePanel.querySelectorAll('a[href]')];
      if (event.shiftKey && document.activeElement === controls[0]) {
        event.preventDefault();
        controls.at(-1).focus();
      } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
        event.preventDefault();
        controls[0].focus();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if (mobilePanel.classList.contains('open')) closeMobileMenu();
        else if (panelOpen) toggleDesktopPanel();
      }
    });

  }

  if (document.readyState === 'loading' && !document.body) {
    document.addEventListener('DOMContentLoaded', mount, { once:true });
  } else {
    mount();
  }
})();
