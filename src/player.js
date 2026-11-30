// Full-screen vertical video feed shown on top of x.com.
(() => {
  'use strict';

  const API = () => globalThis.XRF_API;
  const SUPPORT_URL = 'https://github.com/sponsors/THEYAKUZI';

  const PATHS = {
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    heart: 'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z',
    heartOn: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    bookmark: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15-5-2.18L7 18V5h10v13z',
    bookmarkOn: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
    similar: 'M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z',
    open: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
    sound: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
    soundLow: 'M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z',
    quality: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
    muted: 'M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z',
    play: 'M8 5v14l11-7z',
    up: 'M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z',
    down: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z',
    fullscreen: 'M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z',
    help: 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
    feed: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;

  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null) continue;
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v; // only ever used with the constant icons above
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const c of [].concat(children)) if (c) node.append(c);
    return node;
  }

  const compact = (n) => {
    try { return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n); } catch { return String(n); }
  };

  // ---- settings (remembered between sessions) ----
  // volume: 0..1. quality: highest "720p"-style number to play, 0 = best available.
  const settings = { muted: false, autoNext: false, volume: 1, quality: 0 };
  try {
    chrome.storage.local.get('xrfSettings').then((r) => {
      Object.assign(settings, r?.xrfSettings || {});
      const vol = Number(settings.volume);
      settings.volume = Number.isFinite(vol) ? Math.min(1, Math.max(0, vol)) : 1;
      settings.quality = Math.max(0, Number(settings.quality) || 0);
    }).catch(() => {});
  } catch { /* storage unavailable: use defaults */ }
  let saveTimer = 0;
  function saveSettings() {
    // Debounced, because dragging the volume slider changes the setting many times a second.
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { chrome.storage.local.set({ xrfSettings: { ...settings } }).catch(() => {}); } catch { /* ignore */ }
    }, 300);
  }

  const FEED_TRIES = 12; // requests in a row that may bring nothing new before the feed gives up
  const STOP_ON = new Set([401, 403, 429]); // login problems and rate limits: retrying won't help
  const IDLE_MS = 2500; // fullscreen: hide the controls after the mouse has been still this long
  const CONTROLS = '.xrf-top, .xrf-rail, .xrf-nav, .xrf-info, .xrf-progress';

  // ---- toast (also usable when the player is closed) ----
  let toastEl = null;
  let toastTimer = 0;
  function toast(message, isError = false) {
    if (!toastEl) toastEl = el('div', { class: 'xrf-toast', role: 'status' });
    // Inside the player when it's open, so it stays visible in fullscreen.
    const host = current?.root || document.body;
    if (toastEl.parentNode !== host) host.append(toastEl);
    toastEl.textContent = message;
    toastEl.classList.toggle('xrf-error', isError);
    requestAnimationFrame(() => toastEl.classList.add('xrf-show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('xrf-show'), isError ? 4500 : 2200);
  }

  let current = null;

  class Player {
    constructor(seed) {
      this.seed = seed; // { id, handle }
      this.items = [];
      this.slides = [];
      this.seen = new Set();
      this.active = -1;
      this.gen = 0;
      this.loading = false;
      this.feedSeed = seed;
      this.feedStarted = false;
      this.cursor = null;
      this.emptyPages = 0; // pages in a row from the current list with nothing new
      this.usedSeeds = new Set([seed.id]);
      this.endCard = null;
      this.lastWheel = 0;
      this.lastNav = 0;
      this.build();
      this.start();
    }

    // ---------- DOM ----------
    build() {
      this.scroller = el('div', { class: 'xrf-scroller' });
      this.counter = el('span', { class: 'xrf-counter', text: '' });
      this.autoBtn = el('button', { class: 'xrf-pill', title: 'Go to the next video when one ends (A)', onclick: () => this.toggleAutoNext() });
      this.helpBox = el('div', { class: 'xrf-help' }, [
        el('h3', { text: 'Keyboard shortcuts' }),
        el('dl', {}, [
          ['↓ / J / scroll', 'Next video'], ['↑ / K', 'Previous video'], ['Space', 'Pause / play'],
          ['← / →', 'Back / forward 5s'], ['M', 'Mute'], ['- / +', 'Volume down / up'], ['L', 'Like'], ['B', 'Bookmark'],
          ['S', 'More like this video'], ['O', 'Open post'], ['A', 'Auto-next on/off'], ['F', 'Fullscreen'], ['Esc', 'Close'],
        ].flatMap(([k, d]) => [el('dt', {}, k.split(' / ').flatMap((x, i) => [i ? ' ' : null, el('kbd', { text: x })])), el('dd', { text: d })])),
        el('a', {
          class: 'xrf-support', href: SUPPORT_URL, target: '_blank', rel: 'noopener',
          text: '♥ Enjoying it? Support the project',
        }),
      ]);
      this.upBtn = el('button', { class: 'xrf-iconbtn', title: 'Previous (↑)', html: icon('up'), onclick: () => this.go(this.active - 1) });
      this.downBtn = el('button', { class: 'xrf-iconbtn', title: 'Next (↓)', html: icon('down'), onclick: () => this.go(this.active + 1) });

      this.root = el('div', { class: 'xrf-root', role: 'dialog', 'aria-label': 'Related videos' }, [
        this.scroller,
        el('div', { class: 'xrf-top' }, [
          el('button', { class: 'xrf-iconbtn', title: 'Close (Esc)', html: icon('close'), onclick: () => this.close() }),
          this.counter,
          el('div', { class: 'xrf-spacer' }),
          this.autoBtn,
          el('button', { class: 'xrf-iconbtn', title: 'Fullscreen (F)', html: icon('fullscreen'), onclick: () => this.toggleFullscreen() }),
          el('button', { class: 'xrf-iconbtn', title: 'Keyboard shortcuts (?)', html: icon('help'), onclick: () => this.toggleHelp() }),
        ]),
        this.helpBox,
        el('div', { class: 'xrf-nav' }, [this.upBtn, this.downBtn]),
        el('div', { class: 'xrf-loading-more' }, [el('div', { class: 'xrf-spinner' }), 'Loading more…']),
      ]);

      this.observer = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || e.intersectionRatio < 0.6) continue;
          if (e.target.classList.contains('xrf-card')) {
            // Scrolled onto the loading/end card: pause the video above it.
            const v = this.slides[this.active]?._xrf.video;
            if (v && !v.paused) { v.pause(); this.autoPaused = true; }
            continue;
          }
          const i = Number(e.target.dataset.index);
          if (Number.isNaN(i)) continue;
          if (i !== this.active) this.setActive(i);
          else if (this.autoPaused) this.play(this.slides[i]._xrf.video);
          this.autoPaused = false;
        }
      }, { root: this.scroller, threshold: [0.6] });

      this.onKey = this.onKey.bind(this);
      this.blockKey = (e) => { if (!e.ctrlKey && !e.metaKey && !e.altKey) e.stopImmediatePropagation(); };
      window.addEventListener('keydown', this.onKey, true);
      window.addEventListener('keyup', this.blockKey, true);
      window.addEventListener('keypress', this.blockKey, true);
      this.scroller.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });

      // Fullscreen: controls fade out while the mouse is still and come back when it moves.
      this.onFullscreenChange = () => this.wake();
      document.addEventListener('fullscreenchange', this.onFullscreenChange);
      this.root.addEventListener('mousemove', (e) => {
        // Chrome re-sends the last mouse position after scrolling; only real movement counts.
        if (e.screenX === this.mouseX && e.screenY === this.mouseY) return;
        this.mouseX = e.screenX;
        this.mouseY = e.screenY;
        this.wake();
      });
      this.root.addEventListener('pointerdown', (e) => {
        if (!e.target.closest?.('.xrf-qual')) this.closeMenus();
        this.wake();
      });

      this.prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.append(this.root);
      this.renderTop();
      this.showCard('loading');
    }

    makeSlide(item, index) {
      const video = el('video', { class: 'xrf-video', playsinline: '', preload: 'none', poster: item.video.poster || null });
      const fill = el('div', { class: 'xrf-progress-fill' });
      const progress = el('div', { class: 'xrf-progress', title: 'Seek' }, [el('div', { class: 'xrf-progress-track' }, fill)]);
      const text = el('p', { class: 'xrf-text', text: item.text, title: 'Click to expand' });
      text.addEventListener('click', () => text.classList.toggle('xrf-expanded'));

      const act = (name, title, iconName, onclick) => {
        const b = el('button', { class: 'xrf-act', 'data-act': name, title, onclick }, [
          el('span', { class: 'xrf-act-icon', html: icon(iconName) }),
          el('span', { class: 'xrf-act-label' }),
        ]);
        return b;
      };
      const likeBtn = act('like', 'Like (L)', 'heart', () => this.toggleLike(index));
      const bookmarkBtn = act('bookmark', 'Bookmark (B)', 'bookmark', () => this.toggleBookmark(index));
      const similarBtn = act('similar', 'Show more videos like this one (S)', 'similar', () => this.reseed(index));
      const openBtn = act('open', 'Open the post in a new tab (O)', 'open', () => this.openPost(index));
      const muteBtn = act('mute', 'Mute (M)', 'sound', () => this.toggleMute());
      similarBtn.lastChild.textContent = 'Similar';
      openBtn.lastChild.textContent = 'Open';

      // Volume slider pops out when hovering the sound button.
      const volSlider = el('input', { class: 'xrf-vol-slider', type: 'range', min: '0', max: '100', step: '1', 'aria-label': 'Volume' });
      volSlider.addEventListener('input', () => this.setVolume(volSlider.value / 100));
      const volBox = el('div', { class: 'xrf-vol' }, [
        el('div', { class: 'xrf-vol-pop', title: 'Volume (- / +, or scroll here)' }, volSlider),
        muteBtn,
      ]);

      // Quality menu, listing the sizes X has for this video.
      const sizes = [...new Set((item.video.qualities || []).filter(Boolean))].sort((a, b) => b - a);
      const qualityBtn = act('quality', 'Video quality', 'quality', () => this.toggleQualityMenu(index));
      const qualityMenu = el('div', { class: 'xrf-menu', role: 'menu', 'aria-label': 'Video quality' }, [
        el('h4', { text: 'Quality' }),
        ...[0, ...sizes].map((q) => el('button', {
          class: 'xrf-menu-item', role: 'menuitemradio', 'data-q': String(q),
          text: q ? `${q}p` : 'Best available',
          onclick: () => this.setQuality(q),
        })),
      ]);
      const qualityBox = el('div', { class: 'xrf-qual' }, [qualityMenu, qualityBtn]);
      if (sizes.length < 2) qualityBox.style.display = 'none'; // GIFs and single-version videos

      const stage = el('div', { class: 'xrf-stage' }, [
        video,
        el('div', { class: 'xrf-tap', onclick: () => this.togglePlay(), ondblclick: () => this.toggleFullscreen() }, [
          el('div', { class: 'xrf-paused-icon', html: icon('play') }),
        ]),
        item.video.isGif ? el('div', { class: 'xrf-badge', text: 'GIF' }) : null,
        el('div', { class: 'xrf-unavailable', text: 'This video couldn’t be played.' }),
        el('div', { class: 'xrf-info' }, [
          el('a', { class: 'xrf-user', href: `/${item.screenName}`, target: '_blank', rel: 'noopener' }, [
            el('img', { class: 'xrf-avatar', src: item.avatar || null, alt: '', loading: 'lazy' }),
            el('span', { class: 'xrf-name', text: item.name }),
            el('span', { class: 'xrf-handle', text: `@${item.screenName}` }),
          ]),
          text,
        ]),
        progress,
      ]);
      const ar = item.video.aspect && item.video.aspect[0] && item.video.aspect[1] ? item.video.aspect[0] / item.video.aspect[1] : 9 / 16;

      const slide = el('section', { class: 'xrf-slide', 'data-index': String(index) }, [
        stage,
        el('div', { class: 'xrf-rail' }, [likeBtn, bookmarkBtn, similarBtn, openBtn, volBox, qualityBox]),
      ]);
      // On the slide, not the stage, so the side buttons can line up with the video in fullscreen.
      slide.style.setProperty('--ar', String(ar));

      progress.addEventListener('click', (e) => {
        const r = progress.getBoundingClientRect();
        if (video.duration) video.currentTime = ((e.clientX - r.left) / r.width) * video.duration;
      });
      video.addEventListener('timeupdate', () => {
        if (video.duration) fill.style.width = `${(video.currentTime / video.duration) * 100}%`;
      });
      video.addEventListener('play', () => {
        slide.classList.remove('xrf-paused');
        if (index === this.active) this.armIdle();
      });
      video.addEventListener('pause', () => {
        slide.classList.add('xrf-paused');
        // Pausing brings the controls back (but not a video simply ending before auto-next).
        if (index === this.active && !video.ended) this.wake();
      });
      video.addEventListener('ended', () => {
        if (settings.autoNext && index === this.active) this.go(index + 1);
      });
      video.addEventListener('error', () => this.onVideoError(index));

      slide._xrf = {
        video, likeBtn, bookmarkBtn, muteBtn, volSlider, qualityBtn, qualityMenu, qualityBox,
        variant: this.pickVariant(item),
      };
      this.renderActions(slide, item);
      return slide;
    }

    renderActions(slide, item) {
      const { likeBtn, bookmarkBtn, muteBtn, volSlider, qualityBtn, qualityMenu } = slide._xrf;
      const setIcon = (btn, name) => {
        if (btn.dataset.icon === name) return;
        btn.dataset.icon = name;
        btn.firstChild.innerHTML = icon(name);
      };
      likeBtn.classList.toggle('xrf-on', item.favorited);
      setIcon(likeBtn, item.favorited ? 'heartOn' : 'heart');
      likeBtn.lastChild.textContent = item.likes ? compact(item.likes) : 'Like';
      bookmarkBtn.classList.toggle('xrf-on', item.bookmarked);
      setIcon(bookmarkBtn, item.bookmarked ? 'bookmarkOn' : 'bookmark');
      bookmarkBtn.lastChild.textContent = item.bookmarked ? 'Saved' : 'Save';

      const vol = settings.muted ? 0 : settings.volume;
      setIcon(muteBtn, vol === 0 ? 'muted' : vol < 0.5 ? 'soundLow' : 'sound');
      muteBtn.lastChild.textContent = settings.muted ? 'Muted' : `${Math.round(settings.volume * 100)}%`;
      volSlider.value = String(Math.round(vol * 100));

      const playing = item.video.qualities?.[slide._xrf.variant] || 0;
      qualityBtn.lastChild.textContent = playing ? `${playing}p` : 'Quality';
      for (const b of qualityMenu.querySelectorAll('.xrf-menu-item')) {
        const q = Number(b.dataset.q);
        const on = q === 0 ? !settings.quality : !!settings.quality && q === playing;
        b.classList.toggle('xrf-on', on);
        b.setAttribute('aria-checked', String(on));
      }
    }

    renderTop() {
      const total = this.items.length;
      this.counter.textContent = total ? `${this.active + 1} / ${total}${this.endCard?.dataset.kind === 'end' ? '' : '+'}` : '';
      this.autoBtn.textContent = settings.autoNext ? 'Auto-next: on' : 'Auto-next: off';
      this.autoBtn.classList.toggle('xrf-on', settings.autoNext);
      this.upBtn.disabled = this.active <= 0;
      this.downBtn.disabled = this.active >= total - 1 && !this.loading;
    }

    showCard(kind, error) {
      if (this.endCard) {
        this.observer.unobserve(this.endCard);
        this.endCard.remove();
      }
      this.endCard = null;
      if (!kind) return;
      let card;
      if (kind === 'loading') {
        card = el('div', { class: 'xrf-card' }, [el('div', { class: 'xrf-spinner' }), el('p', { text: 'Finding related videos…' })]);
      } else if (kind === 'end') {
        card = el('div', { class: 'xrf-card' }, [
          el('h2', { text: 'That’s all for now' }),
          el('p', { text: 'X didn’t return any more related videos. Try “Similar” on a video you liked to branch off in a new direction.' }),
          el('button', { class: 'xrf-pill', text: 'Try again', onclick: () => { this.showCard(null); this.usedSeeds.clear(); this.fill(); } }),
        ]);
      } else {
        card = el('div', { class: 'xrf-card' }, [
          el('h2', { text: 'Couldn’t load related videos' }),
          el('p', { text: error?.message || String(error) }),
          el('button', { class: 'xrf-pill', text: 'Retry', onclick: () => { this.showCard(null); this.fill(); } }),
        ]);
      }
      card.dataset.kind = kind;
      this.endCard = card;
      this.scroller.append(card);
      this.observer.observe(card);
      this.renderTop();
    }

    // ---------- data ----------
    async start() {
      const gen = this.gen;
      let seedItem = null;
      try {
        seedItem = await API().tweet(this.seed.id);
      } catch (e) {
        if (!this.seed.handle) { this.showCard('error', e); return; }
      }
      if (this.closed || gen !== this.gen) return;
      if (seedItem) {
        if (!this.seed.handle) this.seed.handle = seedItem.screenName;
        this.feedSeed = { id: this.seed.id, handle: this.seed.handle || seedItem.screenName };
        this.usedSeeds.add(seedItem.id);
        this.add([seedItem]);
      }
      await this.fill();
      if (!this.items.length && !this.closed && this.endCard?.dataset.kind !== 'error') {
        this.showCard('error', new Error('No playable videos found for this post.'));
      }
    }

    add(items) {
      let added = 0;
      for (const item of items || []) {
        if (!item || this.seen.has(item.id)) continue;
        this.seen.add(item.id);
        const index = this.items.length;
        this.items.push(item);
        const slide = this.makeSlide(item, index);
        this.slides.push(slide);
        if (this.endCard) this.scroller.insertBefore(slide, this.endCard);
        else this.scroller.append(slide);
        this.observer.observe(slide);
        added++;
      }
      if (added && this.active < 0) {
        this.scroller.scrollTop = 0;
        this.setActive(0);
      }
      this.renderTop();
      return added;
    }

    nextSeed() {
      // Branch off from the video being watched, then from the newest videos in the list.
      // Newer ones are less likely to bring back videos already shown.
      const order = [this.active];
      for (let i = this.items.length - 1; i >= 0; i--) if (i !== this.active) order.push(i);
      for (const i of order) {
        const it = this.items[i];
        if (it && !this.usedSeeds.has(it.id)) return { id: it.id, handle: it.screenName };
      }
      return null;
    }

    async fill() {
      if (this.loading || this.closed || this.endCard?.dataset.kind === 'end' || this.endCard?.dataset.kind === 'error') return;
      const gen = this.gen;
      this.loading = true;
      this.root.classList.toggle('xrf-is-loading', this.items.length > 0);
      if (!this.items.length) this.showCard('loading');
      try {
        // When one video's related list runs out, branch off other videos, and only give up
        // after many requests in a row bring nothing new.
        let added = 0;
        let failures = 0;
        let lastError = null;
        for (let tries = 0; !added && tries < FEED_TRIES; tries++) {
          let seed = this.feedSeed;
          const cursor = this.feedStarted ? this.cursor : null;
          if (this.feedStarted && !cursor) {
            seed = this.nextSeed();
            if (!seed) break;
            this.usedSeeds.add(seed.id);
          }
          let res;
          try {
            res = await API().relatedVideos(seed.id, seed.handle, cursor);
          } catch (e) {
            if (gen !== this.gen || this.closed) return;
            if (STOP_ON.has(e.status) || ++failures >= 3) throw e;
            // May be just this one post (deleted, private…): branch off another video instead.
            lastError = e;
            this.feedStarted = true;
            this.cursor = null;
            continue;
          }
          if (gen !== this.gen || this.closed) return;
          failures = 0;
          lastError = null;
          this.feedSeed = seed;
          this.feedStarted = true;
          added = this.add(res.items);
          // Keep paging this video's list while it brings new videos, allowing one page of repeats.
          if (!cursor) this.emptyPages = 0;
          this.emptyPages = added ? 0 : this.emptyPages + 1;
          this.cursor = res.cursor && res.cursor !== cursor && this.emptyPages < 2 ? res.cursor : null;
        }
        if (gen !== this.gen || this.closed) return;
        if (!added && lastError) throw lastError;
        if (this.endCard?.dataset.kind === 'loading') this.showCard(null);
        if (!added) this.showCard('end');
      } catch (e) {
        if (gen !== this.gen || this.closed) return;
        if (this.items.length) toast(e.message || String(e), true);
        this.showCard('error', e);
      } finally {
        if (gen === this.gen) {
          this.loading = false;
          this.root.classList.remove('xrf-is-loading');
          this.renderTop();
        }
      }
    }

    reseed(index = this.active) {
      const item = this.items[index];
      if (!item) return;
      this.gen++;
      this.loading = false;
      this.root.classList.remove('xrf-is-loading');
      for (const s of this.slides.splice(index + 1)) {
        this.unloadVideo(s._xrf.video);
        this.observer.unobserve(s);
        s.remove();
      }
      this.items.splice(index + 1);
      this.showCard(null);
      this.feedSeed = { id: item.id, handle: item.screenName };
      this.feedStarted = false;
      this.cursor = null;
      this.usedSeeds.add(item.id);
      if (index !== this.active) this.go(index);
      toast('Finding more videos like this one…');
      const gen = this.gen;
      this.fill().then(() => {
        if (this.closed || gen !== this.gen) return;
        if (this.items.length > index + 1) toast('Scroll down for similar videos');
        else if (this.endCard?.dataset.kind === 'end') toast('X didn’t find more videos like this one.');
      });
    }

    // ---------- playback ----------
    setActive(i) {
      if (i === this.active || !this.slides[i]) return;
      this.active = i;
      this.closeMenus();
      this.slides.forEach((s, j) => {
        const v = s._xrf.video;
        s.classList.toggle('xrf-active', j === i);
        if (Math.abs(j - i) <= 1) {
          if (!v.getAttribute('src')) {
            v.preload = j === i || j === i + 1 ? 'auto' : 'metadata';
            const variant = this.pickVariant(this.items[j]); // also retries the chosen quality after an earlier error
            if (variant !== s._xrf.variant) {
              s._xrf.variant = variant;
              this.renderActions(s, this.items[j]);
            }
            v.src = this.items[j].video.urls[variant] || this.items[j].video.url;
          }
        } else if (v.getAttribute('src')) {
          this.unloadVideo(v);
        }
        if (j !== i && !v.paused) v.pause();
      });
      const s = this.slides[i];
      const v = s._xrf.video;
      v.loop = !settings.autoNext || this.items[i].video.isGif;
      v.volume = settings.volume;
      v.muted = settings.muted;
      this.renderActions(s, this.items[i]);
      this.play(v);
      this.renderTop();
      if (i >= this.items.length - 4) this.fill();
    }

    play(v) {
      const p = v.play();
      if (p && p.catch) {
        p.catch((err) => {
          if (err?.name === 'NotAllowedError' && !v.muted) {
            v.muted = true;
            v.play().catch(() => {});
            toast('Sound was blocked by the browser. Press M to unmute.');
          }
        });
      }
    }

    unloadVideo(v) {
      v.pause();
      v.removeAttribute('src');
      try { v.load(); } catch { /* ignore */ }
    }

    onVideoError(index) {
      const s = this.slides[index];
      const item = this.items[index];
      if (!s || !item || !s._xrf.video.getAttribute('src')) return;
      s._xrf.variant++;
      const next = item.video.urls[s._xrf.variant];
      if (next) {
        s._xrf.video.src = next; // try a lower quality version
        if (index === this.active) this.play(s._xrf.video);
      } else {
        s.classList.add('xrf-broken');
      }
    }

    go(i) {
      if (i < 0) return;
      if (i >= this.items.length) {
        this.fill();
        if (this.endCard) this.endCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      this.lastNav = performance.now();
      this.slides[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    togglePlay() {
      const v = this.slides[this.active]?._xrf.video;
      if (!v) return;
      if (v.paused) this.play(v);
      else v.pause();
    }

    seek(delta) {
      const v = this.slides[this.active]?._xrf.video;
      if (v && v.duration) v.currentTime = Math.max(0, Math.min(v.duration - 0.1, v.currentTime + delta));
    }

    toggleMute() {
      const s = this.slides[this.active];
      // Go by the video itself: the browser may have muted it to allow autoplay.
      settings.muted = !(s ? s._xrf.video.muted : settings.muted);
      if (!settings.muted && settings.volume === 0) settings.volume = 0.5;
      saveSettings();
      if (s) {
        s._xrf.video.volume = settings.volume;
        s._xrf.video.muted = settings.muted;
        if (!settings.muted && s._xrf.video.paused) this.play(s._xrf.video);
      }
      this.slides.forEach((sl, j) => this.renderActions(sl, this.items[j]));
    }

    setVolume(vol, announce = false) {
      settings.volume = Math.min(1, Math.max(0, vol));
      if (settings.volume > 0) settings.muted = false; // turning it up unmutes
      saveSettings();
      const s = this.slides[this.active];
      if (!s) return;
      s._xrf.video.volume = settings.volume;
      s._xrf.video.muted = settings.muted;
      // Only the visible video; the others catch up when they become active.
      this.renderActions(s, this.items[this.active]);
      if (announce) toast(`Volume ${Math.round(settings.volume * 100)}%`);
    }

    // Keys and wheel step from the last volume, even when muted.
    nudgeVolume(step, round = true) {
      const vol = settings.volume + step;
      this.setVolume(round ? Math.round(vol * 10) / 10 : vol, round);
    }

    // Index into item.video.urls to play: the biggest version at or below the chosen quality,
    // or the smallest one if all are bigger. Ties go to the earlier one (higher bitrate).
    pickVariant(item) {
      const qs = item.video.qualities || [];
      const cap = settings.quality || Infinity;
      let fit = -1;
      let smallest = -1;
      qs.forEach((q, i) => {
        if (!q) return;
        if (q <= cap && (fit < 0 || q > qs[fit])) fit = i;
        if (smallest < 0 || q < qs[smallest]) smallest = i;
      });
      return fit >= 0 ? fit : smallest >= 0 ? smallest : 0;
    }

    setQuality(q) {
      settings.quality = q;
      saveSettings();
      this.closeMenus();
      this.slides.forEach((s, j) => {
        const item = this.items[j];
        const want = this.pickVariant(item);
        const v = s._xrf.video;
        if (want !== s._xrf.variant) {
          s._xrf.variant = want;
          s.classList.remove('xrf-broken'); // the other version may play fine
          if (v.getAttribute('src')) this.swapSource(v, item.video.urls[want], j === this.active);
        }
        this.renderActions(s, item);
      });
      toast(q ? `Quality set to ${q}p` : 'Quality set to best available');
    }

    // Change a video's file, keeping its position and play state.
    swapSource(v, url, isActive) {
      const t = v.currentTime;
      const wasPlaying = !v.paused;
      v.src = url;
      if (t > 0) v.addEventListener('loadedmetadata', () => { v.currentTime = Math.min(t, v.duration || t); }, { once: true });
      if (isActive && wasPlaying) this.play(v);
    }

    toggleQualityMenu(index = this.active) {
      const box = this.slides[index]?._xrf.qualityBox;
      if (!box) return;
      const open = !box.classList.contains('xrf-open');
      this.closeMenus();
      box.classList.toggle('xrf-open', open);
    }

    closeMenus() {
      for (const b of this.root.querySelectorAll('.xrf-qual.xrf-open')) b.classList.remove('xrf-open');
    }

    // ---------- fullscreen: hide the controls while the mouse is still ----------
    armIdle() {
      clearTimeout(this.idleTimer);
      if (document.fullscreenElement === this.root) this.idleTimer = setTimeout(() => this.goIdle(), IDLE_MS);
    }

    wake() {
      this.root.classList.remove('xrf-idle');
      this.armIdle();
    }

    goIdle() {
      if (this.closed || document.fullscreenElement !== this.root) return;
      const v = this.slides[this.active]?._xrf.video;
      // Keep them up while paused, while the mouse is on a control, or while a menu is open.
      const busy = !v || v.paused || this.root.querySelector(
        `:is(${CONTROLS}):hover, .xrf-help.xrf-show, .xrf-qual.xrf-open`,
      );
      if (busy) this.armIdle();
      else this.root.classList.add('xrf-idle');
    }

    toggleAutoNext() {
      settings.autoNext = !settings.autoNext;
      saveSettings();
      const s = this.slides[this.active];
      if (s) s._xrf.video.loop = !settings.autoNext || this.items[this.active].video.isGif;
      this.renderTop();
      toast(settings.autoNext ? 'Auto-next on: plays the next video when one ends' : 'Auto-next off: videos loop');
    }

    toggleFullscreen() {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else this.root.requestFullscreen?.().catch(() => {});
    }

    toggleHelp() {
      this.helpBox.classList.toggle('xrf-show');
    }

    openPost(index = this.active) {
      const it = this.items[index];
      if (it) window.open(`/${it.screenName}/status/${it.id}`, '_blank', 'noopener');
    }

    async toggleLike(index = this.active) {
      const it = this.items[index];
      const s = this.slides[index];
      if (!it || !s) return;
      const on = !it.favorited;
      it.favorited = on;
      it.likes = Math.max(0, it.likes + (on ? 1 : -1));
      this.renderActions(s, it);
      try {
        await API().setLike(it.id, on);
      } catch (e) {
        it.favorited = !on;
        it.likes = Math.max(0, it.likes + (on ? -1 : 1));
        this.renderActions(s, it);
        toast(`Couldn’t update like: ${e.message}`, true);
      }
    }

    async toggleBookmark(index = this.active) {
      const it = this.items[index];
      const s = this.slides[index];
      if (!it || !s) return;
      const on = !it.bookmarked;
      it.bookmarked = on;
      this.renderActions(s, it);
      try {
        await API().setBookmark(it.id, on);
        toast(on ? 'Added to your Bookmarks' : 'Removed from your Bookmarks');
      } catch (e) {
        it.bookmarked = !on;
        this.renderActions(s, it);
        toast(`Couldn’t update bookmark: ${e.message}`, true);
      }
    }

    // ---------- input ----------
    onWheel(e) {
      if (e.target.closest?.('.xrf-text.xrf-expanded, .xrf-help')) return;
      e.preventDefault();
      if (e.target.closest?.('.xrf-menu')) return;
      if (e.target.closest?.('.xrf-vol')) {
        // Scrolling over the sound button changes the volume. Up = louder, 5% per mouse-wheel notch.
        this.nudgeVolume(Math.max(-0.05, Math.min(0.05, -e.deltaY / 2000)), false);
        return;
      }
      if (Math.abs(e.deltaY) < 2) return;
      const now = performance.now();
      // One swipe/flick = one video. A continuous scroll keeps going about once a second.
      const newGesture = now - this.lastWheel > 160;
      this.lastWheel = now;
      if (newGesture || now - this.lastNav > 1000) this.go(this.active + Math.sign(e.deltaY));
    }

    onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      let handled = true;
      switch (e.key) {
        case 'Escape':
          if (this.root.querySelector('.xrf-qual.xrf-open')) this.closeMenus();
          else if (this.helpBox.classList.contains('xrf-show')) this.toggleHelp();
          else this.close();
          break;
        case 'ArrowDown': case 'PageDown': case 'j': case 'J': this.go(this.active + 1); break;
        case 'ArrowUp': case 'PageUp': case 'k': case 'K': this.go(this.active - 1); break;
        case ' ': case 'Spacebar': this.togglePlay(); break;
        case 'ArrowRight': this.seek(5); break;
        case 'ArrowLeft': this.seek(-5); break;
        case 'm': case 'M': this.toggleMute(); break;
        case '-': case '_': this.nudgeVolume(-0.1); break;
        case '=': case '+': this.nudgeVolume(0.1); break;
        case 'l': case 'L': this.toggleLike(); break;
        case 'b': case 'B': this.toggleBookmark(); break;
        case 's': case 'S': this.reseed(); break;
        case 'o': case 'O': this.openPost(); break;
        case 'a': case 'A': this.toggleAutoNext(); break;
        case 'f': case 'F': this.toggleFullscreen(); break;
        case '?': this.toggleHelp(); break;
        default: handled = false;
      }
      // Stop x.com's own shortcuts (j/k/l…) from acting on the page underneath.
      e.stopImmediatePropagation();
      if (handled) e.preventDefault();
    }

    close() {
      if (this.closed) return;
      this.closed = true;
      this.gen++;
      this.observer.disconnect();
      for (const s of this.slides) this.unloadVideo(s._xrf.video);
      window.removeEventListener('keydown', this.onKey, true);
      window.removeEventListener('keyup', this.blockKey, true);
      window.removeEventListener('keypress', this.blockKey, true);
      document.removeEventListener('fullscreenchange', this.onFullscreenChange);
      clearTimeout(this.idleTimer);
      if (document.fullscreenElement === this.root) document.exitFullscreen().catch(() => {});
      this.root.remove();
      document.documentElement.style.overflow = this.prevOverflow;
      if (current === this) current = null;
    }
  }

  function open(seed) {
    if (!seed || !seed.id) return;
    if (current) current.close();
    current = new Player({ id: String(seed.id), handle: seed.handle || '' });
  }

  globalThis.XRF_PLAYER = { open, toast, icon, isOpen: () => !!current };
})();
