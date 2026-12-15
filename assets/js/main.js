/* Friends & Family Dental — v2 interactions */
(() => {
  'use strict';

  /* ================= CONFIG (edit me) ================= */
  const CONFIG = {
    email: 'info@friendsfamilydental.com',
    phone: '(623) 842-1075',
    closedDays: [0],            // 0 = Sunday … 6 = Saturday. Days the office can't take requests.
    bookAheadDays: 90,          // how far ahead patients can request
    amSlots: ['8:00', '9:00', '10:00', '10:30', '11:00', '11:30'],
    pmSlots: ['1:00', '1:30', '2:00', '3:00', '3:30', '4:00'],
    practiceStart: 1998
  };

  /* ================= DATA (from friendsfamilydental.com) ================= */
  // Each service: card text + detail drawer content (summarised from the old service pages).
  const services = [
    { name: 'Oral Hygiene', cat: 'Preventive', img: 'svc-oral-hygiene',
      desc: 'Routine exams and thorough cleanings every six months, quick, easy and as painless as possible.',
      intro: 'Scheduling a checkup and professional cleaning about once every six months is one of the best ways to keep your teeth and gums healthy, and to catch small problems before they become big ones.',
      points: ['An exam by one of our qualified hygienists, checking for inflamed gums (gingivitis) and other concerns', 'Bitewing and periapical x-rays that reveal early decay, bone loss, abscesses or cysts', 'A thorough professional cleaning that removes plaque and tartar', 'Personal tips to keep your smile healthy at home'],
      facts: ['Every 6 months', 'X-rays included in checkups', 'Great first visit'] },
    { name: 'Dental Fillings', cat: 'Restorative', img: 'svc-fillings',
      desc: 'Composite, amalgam, porcelain or gold fillings that restore a tooth’s strength after a cavity.',
      intro: 'A filling cleans out tooth decay and seals the cavity so bacteria can’t keep spreading, restoring your tooth’s integrity and function. Your comfort is a top priority throughout.',
      points: ['The area is numbed first, so the process goes smoothly', 'Dr. Lee removes the decay and sterilises the cavity', 'The filling is moulded and shaped to match your surrounding teeth', 'Some materials are cured with a light; any numbness wears off in a couple of hours'],
      facts: ['Composite', 'Amalgam (silver)', 'Ceramic / porcelain', 'Gold'] },
    { name: 'Cosmetic Dentistry', cat: 'Cosmetic', img: 'svc-cosmetic',
      desc: 'Whitening, veneers, bonding, enamel shaping and more to help you achieve your dream smile.',
      intro: 'Whether you want your teeth whiter, straighter, or have chips filled in, cosmetic dentistry goes the extra mile to make your smile look the way you imagine, and many treatments have restorative benefits too.',
      points: ['Teeth whitening for a brighter smile', 'Dental veneers and bonding to improve shape and cover chips', 'Enamel shaping: quick, painless, and usually done in under an hour', 'Crowns, inlays and onlays, and dental implants'],
      facts: ['Teeth whitening', 'Veneers', 'Bonding', 'Enamel shaping', 'Implants'] },
    { name: 'Periodontal Therapy', cat: 'Gum & Surgery', img: 'svc-periodontal',
      desc: 'Treatment for gum disease that protects the foundation of your smile.',
      intro: 'If plaque and tartar go unchecked for too long, gum disease can develop. Watch for gums that bleed easily, swelling, receding gums, or gums that look darker red or purple. Dr. Lee will assess your needs.',
      points: ['Scaling and root planing (SRP) to deep-clean below the gumline', 'Gum grafting for receding gums', 'Periodontal laser treatment', 'Crown lengthening surgery and dental implants when needed'],
      facts: ['Bleeding gums?', 'Swollen gums?', 'Receding gums?'] },
    { name: 'Crowns & Bridges', cat: 'Restorative', img: 'svc-crowns',
      desc: 'Durable restorations that rebuild damaged teeth and fill the gaps left by missing ones.',
      intro: 'A crown covers and protects a damaged tooth; a bridge fills the gap where teeth are missing, so neighbouring teeth don’t shift and affect your bite. Both can also improve a tooth’s appearance, shape and alignment.',
      points: ['Dr. Lee prepares the tooth and takes an exact impression for a secure fit', 'You wear a temporary crown or bridge while yours is made', 'Porcelain is colour-matched to blend with your natural teeth', 'The permanent restoration is cemented in place'],
      facts: ['Colour-matched porcelain', 'Protects weak teeth', 'Improves your bite'] },
    { name: 'Dentures & Repairs', cat: 'Restorative', img: 'svc-dentures',
      desc: 'Comfortable full or partial dentures, plus adjustments, relines and repairs.',
      intro: 'Dentures restore your smile and your ability to eat and speak comfortably. Even with the best care they’re typically replaced every 5–8 years, with repairs in between when needed.',
      points: ['Conventional full dentures and immediate full dentures', 'Partial dentures to replace a few missing teeth', 'Adjustments, relines and rebases for a better fit', 'Cracked denture repair'],
      facts: ['Full & partial', 'Repairs', 'Replace every 5–8 yrs'] },
    { name: 'Tooth Extraction', cat: 'Gum & Surgery', img: 'svc-extraction',
      desc: 'Gentle, careful removal when a tooth can’t be saved.',
      intro: 'Our goal is always to keep your natural teeth healthy, but sometimes removing a tooth is the best option for your long-term oral health.',
      points: ['Severe decay or infection that can’t be treated', 'Teeth at risk of future infection', 'A crowded mouth without enough room for all your teeth', 'Wisdom teeth'],
      facts: ['Gentle care', 'Thorough numbing', 'Aftercare guidance'] },
    { name: 'Root Canals', cat: 'Restorative', img: 'svc-root-canal',
      desc: 'Safe, common and no more painful than a filling, leaving healthier, stronger teeth.',
      intro: 'A root canal removes infected pulp from inside a tooth, eliminating the bacteria and pain. Saving your natural tooth is always preferred, because nothing looks or feels quite like it.',
      points: ['Common signs: sensitive teeth, cracked teeth, or problems with old fillings', 'The area is thoroughly numbed so you won’t feel the procedure', 'The canals are cleaned, disinfected and sealed', 'Afterwards: healthier, stronger and less sensitive teeth'],
      facts: ['No more painful than a filling', 'Saves your natural tooth'] }
  ];
  const svcCats = ['Preventive', 'Restorative', 'Cosmetic', 'Gum & Surgery'];

  // Reviews: as published on the previous site. *text* = highlighted phrase. t = themes.
  const THEMES = { gentle: 'Gentle & painless', team: 'Friendly team', costs: 'No surprise bills', office: 'Clean, modern office' };
  const reviews = [
    { n: 'Ashley Duncan', q: 'Easily *the best dentist* I’ve been to.', t: [] },
    { n: 'Corey Bowen', q: 'I love Dr. Lee and Patrice, they always make me feel like *I’m with family*, and that I can trust them to take care of me.', t: ['team'] },
    { n: 'klung am', q: 'I’ve always had *pleasant visits* with Dr. Lee and Patrice. Very accommodating.', t: ['team'] },
    { n: 'Rob Lee', q: 'I must say Dr. Lee is one of the best caring and *gentle dentists in the Valley* with no surprise on your bill.', t: ['gentle', 'costs'] },
    { n: 'Jason Morris', q: 'They make sure we understand our costs and insurance coverage before my work is done, *with no surprises.* Dr Lee works as gentle as he can, and routinely asks if you’re comfortable.', t: ['costs', 'gentle', 'team'] },
    { n: 'Rachel Lee', q: 'The most personable, gentle, and hygienic dentist you’ll ever have. His staff is kind, and his office equipment is very up-to-date. *I would give him 6 stars* if I could.', t: ['gentle', 'office', 'team'] },
    { n: 'Patty suppa', q: 'I love my regular visits with this office. Amazing staff and clean teeth is what I always leave with, *plus my smile as my bonus!*', t: ['team'] },
    { n: 'Jamie bittle', q: 'Love Dr Lee and his staff. Had to have a crown done and he made sure *I wasn’t feeling any pain.* Thank you Dr Lee!', t: ['gentle', 'team'] },
    { n: 'Helen muro', q: 'He is the best dentist. *I’m so relaxed I almost fall asleep,* he is that good.', t: ['gentle'] },
    { n: 'Larry B', q: 'Welcomed by some of the friendliest staff, and a Dr. that *truly cares* about me and my dental needs. It makes something I don’t really like to do a pleasure.', t: ['team'] }
  ];
  const faqs = [
    ['Do you accept my insurance?', 'We accept most PPO insurance plans, including Delta Dental, MetLife, Cigna, Anthem, Humana, Principal and Assurant. Call ' + CONFIG.phone + ' and our staff will clarify your benefits and co-payments before treatment.'],
    ['Where is the office?', '4444 W Northern Ave, Ste A-3, Glendale, AZ 85301, serving Glendale and the greater Phoenix area. There’s plenty of parking.'],
    ['Do you treat the whole family?', 'Yes. From routine checkups and cleanings to periodontal therapy, crowns, dentures and root canals, we care for patients of all ages.'],
    ['Are root canals painful?', 'Modern root canals are very common, safe and no more painful than a filling. Dr. Lee has years of experience performing them with your comfort top of mind.'],
    ['How often should I get a cleaning?', 'We recommend a routine checkup and thorough cleaning once every six months.'],
    ['What are your office hours?', 'Please call ' + CONFIG.phone + ' for current hours and availability.']
  ];
  const insurers = ['delta', 'metlife', 'cigna', 'anthem', 'humana', 'principal', 'assurant'];
  const INS_NAMES = { delta: 'Delta Dental', metlife: 'MetLife', cigna: 'Cigna', anthem: 'Anthem', humana: 'Humana', principal: 'Principal', assurant: 'Assurant' };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

  /* ================= RENDER CONTENT ================= */
  // marquee
  const mqItem = services.map((s, i) => `<span class="marquee__item">${i % 2 ? `<span class="serif">${esc(s.name)}</span>` : esc(s.name)}<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.8 9.2L24 12l-9.2 2.8L12 24l-2.8-9.2L0 12l9.2-2.8z"/></svg></span>`).join('');
  $('#marquee').innerHTML = mqItem + mqItem;

  // services grid (Framer-style cards that open a detail drawer)
  const ast = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 2v12M2.8 5l10.4 6M2.8 11l10.4-6"/></svg>';
  const check = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3.5 8.5l3 3 6-7"/></svg>';
  $('#svcGrid').innerHTML = services.map((s, i) => `
    <article class="svc" data-cat="${esc(s.cat)}" data-reveal style="--d:${(i % 3) * 0.08}s">
      <div class="svc__img"><img src="assets/img/${s.img}.webp" alt="" loading="lazy"><span class="svc__cat">${esc(s.cat)}</span><span class="svc__num">${String(i + 1).padStart(2, '0')}</span></div>
      <div class="svc__body"><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
        <button type="button" class="svc__go" data-open="${i}" aria-haspopup="dialog"><span class="u">Explore ${esc(s.name)}</span><span class="ast-dot">${ast}</span></button></div>
    </article>`).join('') + `
    <article class="svc svc--help" data-cat="*" data-reveal style="--d:.16s">
      <span class="ring" aria-hidden="true"></span>
      <div><span class="tag" style="background:transparent;border-color:rgba(255,255,255,.2);color:#fff"><span class="ldot"></span>Not sure?</span>
        <h3>Start with a <span class="serif">check-up.</span></h3>
        <p>Not sure what you need? Book a regular visit and Dr. Lee will walk you through your options, with costs explained up front.</p></div>
      <a class="btn btn--lime" href="#appointment" data-svc="Not sure yet"><span class="roll"><span data-t="Book a visit">Book a visit</span></span><span class="ic ast">${ast}</span></a>
    </article>`;
  $('#footSvc').innerHTML = services.slice(0, 6).map(s => `<li><a href="#services">${esc(s.name)}</a></li>`).join('');

  // faq
  $('#faq').innerHTML = faqs.map(([q, a], i) => `
    <div class="qa${i === 0 ? ' open' : ''}" data-reveal style="--d:${i * 0.05}s">
      <button type="button" aria-expanded="${i === 0}" aria-controls="qa${i}">${esc(q)}<span class="pm" aria-hidden="true"></span></button>
      <div class="qa__a" id="qa${i}" role="region"><div><p>${esc(a)}</p></div></div>
    </div>`).join('');
  $('#faq').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const item = b.parentElement, open = !item.classList.contains('open');
    $$('.qa', $('#faq')).forEach(q => { q.classList.remove('open'); q.firstElementChild.setAttribute('aria-expanded', 'false'); });
    if (open) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  });

  $('#yr').textContent = new Date().getFullYear();
  $$('[data-count="years"]').forEach(el => el.dataset.count = new Date().getFullYear() - CONFIG.practiceStart);

  /* ================= SPLIT HEADINGS INTO WORDS ================= */
  $$('[data-split]').forEach(el => {
    let wi = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'wd';
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--wi', wi++);
            w.appendChild(inner); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.wd', el).forEach(w => w.setAttribute('aria-hidden', 'true'));
  });

  // about statement: word-by-word highlight on scroll
  const st = $('#statement');
  st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
  const stWords = $$('.w', st);

  /* ================= REVEAL ON SCROLL ================= */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in'); io.unobserve(en.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  const observeAll = () => $$('[data-reveal],[data-clip],[data-split],#timeline').forEach(el => io.observe(el));

  // counters
  const countIO = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now(), dur = 1600;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(end * e);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick); countIO.unobserve(el);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ================= PRELOADER + LOGO INTRO ================= */
  const loader = $('#loader');
  const drawLogo = el => el && requestAnimationFrame(() => el.classList.add('is-drawn'));
  const hero = $('#hero');
  const start = () => {
    observeAll();
    drawLogo($('#navLogo'));
    hero.classList.add('is-live');
    setTimeout(() => hero.classList.add('settled'), 2500);
  };
  const seen = (() => { try { return sessionStorage.getItem('ffd-seen'); } catch { return null; } })();
  if (reduced || seen) {
    loader.remove();
    $$('.ff-logo.intro').forEach(l => l.classList.add('is-drawn'));
    start();
  } else {
    document.body.style.overflow = 'hidden';
    drawLogo($('#loaderLogo'));
    const finish = () => {
      loader.classList.add('is-done');
      document.body.style.overflow = '';
      try { sessionStorage.setItem('ffd-seen', '1'); } catch {}
      setTimeout(start, 250);
      setTimeout(() => loader.remove(), 1200);
    };
    let ready = document.readyState === 'complete';
    window.addEventListener('load', () => { ready = true; });
    const t0 = performance.now();
    (function wait() {
      const el = performance.now() - t0;
      if ((ready && el > 2100) || el > 4000) finish(); else requestAnimationFrame(wait);
    })();
  }
  // footer logo draws when scrolled into view
  const footIO = new IntersectionObserver(([en]) => { if (en.isIntersecting) { drawLogo($('#footLogo')); footIO.disconnect(); } }, { threshold: 0.5 });
  footIO.observe($('#footLogo'));

  /* ================= NAV ================= */
  const nav = $('#nav'), burger = $('#burger');
  let lastY = scrollY;
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    nav.classList.remove('is-hidden');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('#mmenu a').forEach((a, i) => {
    a.style.transitionDelay = (0.25 + i * 0.06) + 's';
    a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; });
  });
  // active link
  const secIO = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const href = en.target.id === 'hero' ? '#top' : '#' + en.target.id;
    $$('.nav__links a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === href));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['hero', 'about', 'services', 'reviews', 'visit'].forEach(id => secIO.observe(document.getElementById(id)));

  /* ================= SCROLL-DRIVEN EFFECTS ================= */
  const progress = $('#progress');
  const parallax = $$('[data-speed]');
  const steps = $$('.step');
  const hs = $('#hscroll'), hTrack = $('#hTrack'), hBar = $('#hBar');
  const mqTrack = $('#marquee');
  const heroCard = $('#heroCard'), heroContent = $('#heroContent');
  const hsActive = () => !reduced && innerWidth > 900;
  let mqX = 0, mqDir = -1, velocity = 0;

  const sizeHScroll = () => {
    if (!hsActive()) { hs.style.removeProperty('--h'); hTrack.style.transform = ''; return; }
    const dist = hTrack.scrollWidth - innerWidth;
    hs.style.setProperty('--h', (innerHeight + dist) + 'px');
  };

  const onScroll = () => {
    const y = scrollY, vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    // nav: shrink + hide on scroll down
    nav.classList.toggle('is-scrolled', y > 40);
    if (!document.body.classList.contains('menu-open')) nav.classList.toggle('is-hidden', y > lastY && y > 500);
    velocity = y - lastY;
    if (velocity !== 0) mqDir = velocity > 0 ? -1 : 1;
    lastY = y;

    if (reduced) return;

    // hero: image drifts slower than the page, copy lifts and fades as you scroll away
    if (y < vh * 1.2 && innerWidth > 900) {
      heroCard.style.setProperty('--py', (y * 0.18).toFixed(1) + 'px');
      heroContent.style.transform = `translate3d(0,${(-y * 0.12).toFixed(1)}px,0)`;
      heroContent.style.opacity = Math.max(0, 1 - y / (vh * 0.75)).toFixed(3);
    }

    // parallax images
    parallax.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const c = (r.top + r.height / 2 - vh / 2);
      img.style.transform = `translate3d(0,${c * +img.dataset.speed}px,0)`;
    });

    // statement words light up
    const sr = st.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.85 - sr.top) / (sr.height + vh * 0.35)));
    const lit = Math.round(p * stWords.length);
    stWords.forEach((w, i) => w.classList.toggle('is-lit', i < lit));

    // stacking cards: scale down the cards behind
    steps.forEach((s, i) => {
      const next = steps[i + 1]; if (!next) return;
      const nr = next.getBoundingClientRect(), sr2 = s.getBoundingClientRect();
      const overlap = Math.min(1, Math.max(0, (sr2.bottom - nr.top) / sr2.height));
      s.style.transform = `scale(${1 - overlap * 0.06})`;
      s.style.filter = `brightness(${1 - overlap * 0.12})`;
    });

    // horizontal gallery
    if (hsActive()) {
      const r = hs.getBoundingClientRect();
      const dist = hTrack.scrollWidth - innerWidth;
      const hp = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      hTrack.style.transform = `translate3d(${-hp * dist}px,0,0)`;
      hBar.style.transform = `scaleX(${hp})`;
    }
  };

  // marquee that follows scroll direction & speeds up with velocity
  const mqLoop = () => {
    if (!reduced) {
      const half = mqTrack.scrollWidth / 2;
      mqX += mqDir * (0.6 + Math.min(Math.abs(velocity), 60) * 0.12);
      velocity *= 0.9;
      if (mqX <= -half) mqX += half;
      if (mqX > 0) mqX -= half;
      mqTrack.style.transform = `translate3d(${mqX}px,0,0)`;
    }
    requestAnimationFrame(mqLoop);
  };
  requestAnimationFrame(mqLoop);

  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });
  addEventListener('resize', () => { sizeHScroll(); onScroll(); moveTabPill(); });
  addEventListener('load', () => { sizeHScroll(); onScroll(); });
  sizeHScroll(); onScroll();

  /* ================= CURSOR + MAGNETIC ================= */
  if (finePointer && !reduced) {
    // hero photo follows the mouse a little (eased)
    let hx = 0, hy = 0, htx = 0, hty = 0;
    heroCard.addEventListener('mousemove', e => {
      const r = heroCard.getBoundingClientRect();
      htx = ((e.clientX - r.left) / r.width - 0.5) * -22;
      hty = ((e.clientY - r.top) / r.height - 0.5) * -14;
    });
    heroCard.addEventListener('mouseleave', () => { htx = hty = 0; });
    (function heroLoop() {
      hx += (htx - hx) * 0.06; hy += (hty - hy) * 0.06;
      heroCard.style.setProperty('--px', hx.toFixed(2) + 'px');
      heroCard.querySelector('.hero__bg').style.translate = `0 ${hy.toFixed(2)}px`;
      requestAnimationFrame(heroLoop);
    })();

    const cur = $('#cursor');
    let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
    (function loop() { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => cur.classList.toggle('is-hover', !!e.target.closest('a,button,label,input,textarea')));

    const cta = $('#cta');
    cta.addEventListener('mousemove', e => {
      const r = cta.getBoundingClientRect();
      cta.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      cta.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  /* ================= SERVICES: FILTER (FLIP), TILT, DRAWER ================= */
  const tabs = $('#tabs'), pill = $('.pill', tabs);
  tabs.insertAdjacentHTML('beforeend', [['all', 'All', services.length], ...svcCats.map(c => [c, c, services.filter(s => s.cat === c).length])]
    .map(([f, label, n], i) => `<button type="button" role="tab" class="${i ? '' : 'is-on'}" aria-selected="${!i}" data-f="${esc(f)}">${esc(label)}<sup>${n}</sup></button>`).join(''));
  function moveTabPill() {
    const on = $('.is-on', tabs); if (!on) return;
    pill.style.width = on.offsetWidth + 'px';
    pill.style.transform = `translate(${on.offsetLeft}px,${on.offsetTop}px)`;
  }
  const countEl = $('#svcCount');
  const tweenCount = to => {
    const from = +countEl.textContent, t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0) / 500); countEl.textContent = Math.round(from + (to - from) * p); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', tabs).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    moveTabPill();
    const f = b.dataset.f, cards = $$('.svc', $('#svcGrid'));
    const before = new Map(cards.filter(c => !c.classList.contains('is-hidden')).map(c => [c, c.getBoundingClientRect()]));
    cards.forEach(c => c.classList.toggle('is-hidden', !(f === 'all' || c.dataset.cat === f || c.dataset.cat === '*')));
    tweenCount(f === 'all' ? services.length : services.filter(s => s.cat === f).length);
    if (!reduced) cards.filter(c => !c.classList.contains('is-hidden')).forEach((c, i) => {
      const old = before.get(c), now = c.getBoundingClientRect();
      const kf = old
        ? [{ transform: `translate(${old.left - now.left}px,${old.top - now.top}px)` }, { transform: 'none' }]
        : [{ opacity: 0, transform: 'translateY(30px) scale(.95)' }, { opacity: 1, transform: 'none' }];
      c.animate(kf, { duration: 700, delay: old ? 0 : i * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    });
    onScroll();
  });
  document.fonts?.ready.then(moveTabPill); moveTabPill();

  // 3D tilt + lime spotlight following the pointer
  if (finePointer && !reduced) $$('.svc').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--sx', x * 100 + '%'); card.style.setProperty('--sy', y * 100 + '%');
      card.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg'); card.style.setProperty('--ry', ((x - 0.5) * 6).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });

  // detail drawer
  const dw = $('#svcDrawer'), dwBody = $('#dwBody');
  let dwIndex = 0, dwCloser = null;
  const fillDrawer = i => {
    const s = services[i];
    dwIndex = i;
    $('#dwImg').src = `assets/img/${s.img}.webp`; $('#dwImg').alt = s.name;
    $('#dwCat').textContent = s.cat;
    $('#dwNum').textContent = `${String(i + 1).padStart(2, '0')} / ${String(services.length).padStart(2, '0')}`;
    $('#dwTitle').textContent = s.name;
    $('#dwIntro').textContent = s.intro;
    $('#dwList').innerHTML = s.points.map(p => `<li><i>${check}</i><span>${esc(p)}</span></li>`).join('');
    $('#dwFacts').innerHTML = s.facts.map(f => `<span>${esc(f)}</span>`).join('');
    const book = `Book ${s.name}`;
    $('#dwBookTxt').textContent = book; $('#dwBookTxt').dataset.t = book;
    $('#dwBook').dataset.svc = s.name;
    $('#dwPrevName').textContent = services[(i - 1 + services.length) % services.length].name;
    $('#dwNextName').textContent = services[(i + 1) % services.length].name;
  };
  const openDrawer = (i, opener) => {
    fillDrawer(i);
    dwCloser = opener;
    dw.showModal();
    document.documentElement.style.overflow = 'hidden';
    $('.drawer__panel', dw).scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => dw.classList.add('is-open')));
  };
  const closeDrawer = () => {
    if (!dw.open) return;
    dw.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    setTimeout(() => { dw.close(); dwCloser?.focus({ preventScroll: true }); }, reduced ? 0 : 550);
  };
  const stepDrawer = d => {
    fillDrawer((dwIndex + d + services.length) % services.length);
    $('.drawer__panel', dw).scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    if (!reduced) { dwBody.classList.remove('swap'); void dwBody.offsetWidth; dwBody.classList.add('swap'); }
  };
  $('#svcGrid').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openDrawer(+b.dataset.open, b); });
  $('#dwClose').addEventListener('click', closeDrawer);
  $('#dwPrev').addEventListener('click', () => stepDrawer(-1));
  $('#dwNext').addEventListener('click', () => stepDrawer(1));
  dw.addEventListener('cancel', e => { e.preventDefault(); closeDrawer(); });
  dw.addEventListener('click', e => { if (e.target === dw) closeDrawer(); });
  dw.addEventListener('keydown', e => { if (e.key === 'ArrowRight') stepDrawer(1); if (e.key === 'ArrowLeft') stepDrawer(-1); });
  $('#dwBook').addEventListener('click', e => {
    e.preventDefault();
    closeDrawer();
    setTimeout(() => $('#appointment').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }), reduced ? 0 : 300);
  });

  /* ================= REVIEWS: ONE STACKED-CARD SLIDER ================= */
  const rvSec = $('.rv'), deck = $('#rvDeck'), people = $('#rvPeople'), prog = $('#rvProg');
  const initials = n => n.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase();
  const plain = q => q.replace(/\*/g, '');
  const qMark = '<svg class="q" viewBox="0 0 64 48" aria-hidden="true"><path fill="currentColor" d="M0 48V28C0 12 8 2 24 0l3 7C17 10 13 16 13 24h11v24zm36 0V28C36 12 44 2 60 0l3 7c-10 3-14 9-14 17h11v24z"/></svg>';
  const quoteHTML = q => {
    let wi = 0;
    return q.split('*').map((seg, k) => {
      const h = seg.split(/\s+/).filter(Boolean).map(w => `<span class="w" style="--i:${wi++}">${esc(w)}</span>`).join(' ');
      return k % 2 ? `<em>${h}</em>` : h;
    }).join(' ');
  };
  let pool = reviews.slice(), theme = 'all', cur = 0, timer = null, paused = reduced, inView = false, remaining = 0, startedAt = 0;
  const durFor = r => Math.min(11000, 4500 + plain(r.q).length * 32);

  $('#rvThemes').innerHTML = [['all', 'All', reviews.length], ...Object.entries(THEMES).map(([k, v]) => [k, v, reviews.filter(r => r.t.includes(k)).length])]
    .map(([k, v, c], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-th="${k}">${esc(v)}<sup>${c}</sup></button>`).join('');

  const buildDeck = () => {
    deck.innerHTML = pool.map((r, i) => `
      <article class="rcard v${i % 3}" data-i="${i}" aria-roledescription="slide" aria-label="Review ${i + 1} of ${pool.length}">
        <div class="rcard__in">${qMark}<p aria-label="${esc(plain(r.q))}">${quoteHTML(r.q)}</p></div>
        <div class="rcard__foot rcard__in">
          <div class="rcard__who"><span class="av">${esc(initials(r.n))}</span><div><b>${esc(r.n)}</b><span>Patient review</span></div></div>
          ${r.t.length ? `<div class="rcard__tags">${r.t.slice(0, 2).map(k => `<span>${esc(THEMES[k])}</span>`).join('')}</div>` : ''}
        </div>
      </article>`).join('');
    people.innerHTML = pool.map((r, i) => `<button type="button" data-i="${i}" title="${esc(r.n)}" aria-label="Show review by ${esc(r.n)}">${esc(initials(r.n))}</button>`).join('');
    $('#rvTotal').textContent = String(pool.length).padStart(2, '0');
    sizeDeck();
  };
  // deck height = tallest card, so nothing jumps while sliding
  function sizeDeck() {
    const cards = $$('.rcard', deck); if (!cards.length) return;
    deck.classList.add('measuring');
    const h = Math.max(...cards.map(c => c.offsetHeight));
    deck.classList.remove('measuring');
    deck.style.setProperty('--deck-h', h + 'px');
  }
  const layout = dir => {
    const n = pool.length;
    $$('.rcard', deck).forEach(c => {
      const i = +c.dataset.i;
      let pos = (i - cur + n) % n;
      if (n > 2 && pos === n - 1) pos = -1;           // previous card waits off to the left
      else if (pos > 3) pos = 3;
      c.dataset.pos = pos;
      c.setAttribute('aria-hidden', pos !== 0);
      c.style.transform = '';
      // replay word animation on the new front card
      if (pos === 0) $$('.w', c).forEach(w => { w.style.animation = 'none'; void w.offsetWidth; w.style.animation = ''; });
    });
    $$('button', people).forEach(b => b.setAttribute('aria-current', +b.dataset.i === cur));
    $('#rvNow').textContent = String(cur + 1).padStart(2, '0');
    restartProgress();
  };
  const go = i => { cur = (i + pool.length) % pool.length; layout(); };

  // autoplay with progress bar
  const restartProgress = () => {
    const d = durFor(pool[cur]);
    prog.classList.remove('run'); void prog.offsetWidth;
    prog.style.setProperty('--dur', d + 'ms');
    if (!reduced) prog.classList.add('run');
    remaining = d; startedAt = performance.now();
    clearTimeout(timer);
    if (!paused && inView && !reduced) timer = setTimeout(() => go(cur + 1), d);
  };
  const hold = on => {
    if (on) { if (!rvSec.classList.contains('is-paused')) remaining -= performance.now() - startedAt; clearTimeout(timer); rvSec.classList.add('is-paused'); }
    else if (!paused && inView && !reduced) { rvSec.classList.remove('is-paused'); startedAt = performance.now(); clearTimeout(timer); timer = setTimeout(() => go(cur + 1), Math.max(300, remaining)); }
  };
  $('#rvNext').addEventListener('click', () => go(cur + 1));
  $('#rvPrev').addEventListener('click', () => go(cur - 1));
  people.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  $('#rvPause').addEventListener('click', e => {
    paused = !paused;
    e.currentTarget.classList.toggle('is-paused', paused);
    e.currentTarget.setAttribute('aria-label', paused ? 'Play auto-play' : 'Pause auto-play');
    hold(paused);
  });
  if (reduced) $('#rvPause').classList.add('is-paused');
  deck.addEventListener('pointerenter', () => hold(true));
  deck.addEventListener('pointerleave', () => hold(false));
  deck.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; hold(!inView); }, { threshold: 0.3 }).observe(deck);
  document.addEventListener('visibilitychange', () => hold(document.hidden));

  // swipe / drag the front card
  let sx = 0, dx = 0, drag = null;
  deck.addEventListener('pointerdown', e => {
    const c = e.target.closest('.rcard[data-pos="0"]'); if (!c) return;
    drag = c; sx = e.clientX; dx = 0; c.classList.add('dragging'); c.setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointermove', e => {
    if (!drag) return;
    dx = e.clientX - sx;
    drag.style.transform = `translate3d(${dx}px,${Math.abs(dx) * 0.06}px,0) rotate(${dx / 22}deg)`;
  });
  const endDrag = () => {
    if (!drag) return;
    const c = drag; drag = null; c.classList.remove('dragging');
    if (Math.abs(dx) > 80) go(dx < 0 ? cur + 1 : cur - 1); else c.style.transform = '';
  };
  deck.addEventListener('pointerup', endDrag);
  deck.addEventListener('pointercancel', endDrag);

  // theme filter
  $('#rvThemes').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', $('#rvThemes')).forEach(x => x.setAttribute('aria-selected', x === b));
    theme = b.dataset.th;
    pool = theme === 'all' ? reviews.slice() : reviews.filter(r => r.t.includes(theme));
    cur = 0; buildDeck(); layout();
  });

  addEventListener('resize', sizeDeck);
  document.fonts?.ready.then(sizeDeck);
  buildDeck(); layout();

  /* ================= INSURANCE: LOGO GRID + PLAN CHECKER ================= */
  const insGrid = $('#insGrid'), insInput = $('#insInput'), insResult = $('#insResult'), insClear = $('#insClear');
  insGrid.innerHTML = insurers.map((k, i) => `<div class="tile" data-k="${k}" style="--i:${i}"><img src="assets/img/ins-${k}.png" alt="${esc(INS_NAMES[k])}" loading="lazy"></div>`).join('')
    + `<div class="tile tile--more" style="--i:${insurers.length}"><b>+ PPO</b><span>Most PPO plans accepted</span></div>`;
  $('#insList').innerHTML = insurers.map(k => `<option value="${esc(INS_NAMES[k])}">`).join('');
  new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { $$('.tile', insGrid).forEach(t => t.classList.add('pop')); ob.disconnect(); } }, { threshold: 0.3 }).observe(insGrid);
  const norm = s => s.toLowerCase().replace(/[^a-z]/g, '');
  const checkPlan = () => {
    const v = norm(insInput.value);
    insClear.hidden = !insInput.value;
    $$('.tile', insGrid).forEach(t => t.classList.remove('hit', 'dim'));
    if (v.length < 3) { insResult.innerHTML = ''; return; }
    const hit = insurers.find(k => { const n = norm(INS_NAMES[k]); return n.includes(v) || v.includes(norm(k)); });
    let html;
    if (hit) {
      $$('.tile[data-k]', insGrid).forEach(t => t.classList.add(t.dataset.k === hit ? 'hit' : 'dim'));
      html = `<i>✓</i><span>Good news: we work with <b>${esc(INS_NAMES[hit])}</b>. Call ${CONFIG.phone} and we'll confirm your plan's benefits.</span>`;
    } else if (v.includes('ppo')) {
      html = `<i>✓</i><span>We accept most PPO plans. Call ${CONFIG.phone} and we'll check your specific plan.</span>`;
    } else {
      html = `<i>?</i><span>Not on our list above, but we accept most PPO plans. Call ${CONFIG.phone} and we'll check your coverage for you.</span>`;
    }
    if (insResult.innerHTML !== html) { insResult.innerHTML = html; insResult.classList.remove('show'); void insResult.offsetWidth; insResult.classList.add('show'); }
  };
  insInput.addEventListener('input', checkPlan);
  insClear.addEventListener('click', () => { insInput.value = ''; checkPlan(); insInput.focus(); });
  insGrid.addEventListener('click', e => { const t = e.target.closest('.tile[data-k]'); if (t) { insInput.value = INS_NAMES[t.dataset.k]; checkPlan(); } });

  // glow follows the mouse on the dark insurance card
  if (finePointer && !reduced) {
    const im = $('.ins2__main');
    im.addEventListener('mousemove', e => { const r = im.getBoundingClientRect(); im.style.setProperty('--gx', (e.clientX - r.left) + 'px'); im.style.setProperty('--gy', (e.clientY - r.top) + 'px'); });
  }

  /* ================= APPOINTMENT FORM ================= */
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const firstBookable = new Date(today); firstBookable.setDate(today.getDate() + 1);
  const lastBookable = new Date(today); lastBookable.setDate(today.getDate() + CONFIG.bookAheadDays);
  const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const isOpen = d => d >= firstBookable && d <= lastBookable && !CONFIG.closedDays.includes(d.getDay());

  const S = { svc: null, date: null, time: null, view: new Date(today.getFullYear(), today.getMonth(), 1) };
  if (!isOpenMonth(S.view)) S.view = new Date(firstBookable.getFullYear(), firstBookable.getMonth(), 1);
  function isOpenMonth(m) { const end = new Date(m.getFullYear(), m.getMonth() + 1, 0); return end >= firstBookable; }

  // service chips
  const svcChips = $('#svcChips');
  svcChips.innerHTML = [...services.map(s => s.name), 'Not sure yet'].map(n => `<button type="button" aria-pressed="false" data-v="${esc(n)}">${esc(n)}</button>`).join('');
  const setSvc = v => {
    S.svc = v;
    $$('button', svcChips).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    update();
  };
  svcChips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setSvc(b.dataset.v); });
  // any "book this" link pre-selects its service
  document.addEventListener('click', e => { const a = e.target.closest('[data-svc]'); if (a) setSvc(a.dataset.svc); });

  // calendar
  const calDays = $('#calDays'), calTitle = $('#calTitle'), prevB = $('#calPrev'), nextB = $('#calNext');
  function renderCal(dir) {
    const y = S.view.getFullYear(), m = S.view.getMonth();
    calTitle.textContent = `${MONTHS[m]} ${y}`;
    const first = new Date(y, m, 1).getDay(), count = new Date(y, m + 1, 0).getDate();
    let html = '';
    for (let i = 0; i < first; i++) html += '<span></span>';
    for (let d = 1; d <= count; d++) {
      const date = new Date(y, m, d), open = isOpen(date);
      const label = `${DAYS[date.getDay()]}, ${MONTHS[m]} ${d}${open ? '' : ' (unavailable)'}`;
      html += `<button type="button" data-d="${d}" ${open ? '' : 'disabled'} class="${sameDay(date, today) ? 'today' : ''}" aria-pressed="${sameDay(date, S.date)}" aria-label="${label}">${d}</button>`;
    }
    calDays.innerHTML = html;
    prevB.disabled = new Date(y, m, 0) < firstBookable;
    nextB.disabled = new Date(y, m + 1, 1) > lastBookable;
    if (dir && !reduced) { calDays.classList.remove('anim-l', 'anim-r'); void calDays.offsetWidth; calDays.classList.add(dir < 0 ? 'anim-l' : 'anim-r'); }
  }
  prevB.addEventListener('click', () => { S.view = new Date(S.view.getFullYear(), S.view.getMonth() - 1, 1); renderCal(-1); });
  nextB.addEventListener('click', () => { S.view = new Date(S.view.getFullYear(), S.view.getMonth() + 1, 1); renderCal(1); });
  calDays.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    S.date = new Date(S.view.getFullYear(), S.view.getMonth(), +b.dataset.d);
    $$('button', calDays).forEach(x => x.setAttribute('aria-pressed', x === b));
    renderDay(); update();
  });
  // keyboard: arrows move between days
  calDays.addEventListener('keydown', e => {
    const map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (!(e.key in map)) return;
    const btns = $$('button', calDays), i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    let j = i + map[e.key];
    while (btns[j] && btns[j].disabled) j += Math.sign(map[e.key]);
    btns[j]?.focus();
  });

  function renderDay() {
    const d = S.date, body = $('#dvBody');
    body.innerHTML = d
      ? `<div class="swap"><div class="dv-num">${d.getDate()}</div><div class="dv-day">${DAYS[d.getDay()]}</div><div class="dv-month">${MONTHS[d.getMonth()]} ${d.getFullYear()}</div></div>`
      : '<p class="dv-empty">Tap a date on the calendar to see your day here.</p>';
  }

  // hero mini calendar (decorative)
  (() => {
    const mc = $('#miniCal'); if (!mc) return;
    const y = today.getFullYear(), m = today.getMonth();
    const first = new Date(y, m, 1).getDay(), count = Math.min(new Date(y, m + 1, 0).getDate(), 35 - first);
    let pick = firstBookable.getMonth() === m ? firstBookable.getDate() : 1;
    while (CONFIG.closedDays.includes(new Date(y, m, pick).getDay()) && pick < count) pick++;
    let h = '';
    for (let i = 0; i < first; i++) h += '<i></i>';
    for (let d = 1; d <= count; d++) h += `<i class="${d === pick ? 'on' : ''}">${d}</i>`;
    mc.innerHTML = h;
  })();

  // time slots
  const slotBtn = t => `<button type="button" aria-pressed="false" data-t="${t}">${t}</button>`;
  $('#amSlots').innerHTML = CONFIG.amSlots.map(t => slotBtn(t + ' AM')).join('');
  $('#pmSlots').innerHTML = CONFIG.pmSlots.map(t => slotBtn(t + ' PM')).join('');
  $('#slots').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    S.time = b.dataset.t;
    $$('#slots button').forEach(x => x.setAttribute('aria-pressed', x === b));
    update();
  });

  // patient type toggle with sliding pill
  const tog = $('#ptype'), togPill = $('i', tog);
  const moveTog = () => {
    const l = $('input:checked', tog).parentElement;
    togPill.style.width = l.offsetWidth + 'px';
    togPill.style.transform = `translateX(${l.offsetLeft - 4}px)`;
    setTicket('tType', $('input:checked', tog).value);
  };
  tog.addEventListener('change', moveTog);
  document.fonts?.ready.then(moveTog); moveTog();

  // phone formatting
  const fPhone = $('#fPhone'), fName = $('#fName');
  fPhone.addEventListener('input', () => {
    const d = fPhone.value.replace(/\D/g, '').slice(0, 11);
    const n = d.length === 11 && d[0] === '1' ? d.slice(1) : d.slice(0, 10);
    fPhone.value = n.length > 6 ? `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}` : n.length > 3 ? `(${n.slice(0, 3)}) ${n.slice(3)}` : n;
    update();
  });
  fName.addEventListener('input', update);

  // summary ticket + progress
  function setTicket(id, val) {
    const el = $('#' + id);
    const next = val || 'Not selected';
    if (el.textContent === next) return;
    el.textContent = next;
    el.classList.toggle('empty', !val);
    if (val && !reduced) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 900); }
  }
  const fmtDate = d => `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  const phoneOk = () => fPhone.value.replace(/\D/g, '').length >= 10;
  function update() {
    setTicket('tSvc', S.svc);
    setTicket('tDay', S.date ? DAYS[S.date.getDay()] : null);
    setTicket('tDate', S.date ? fmtDate(S.date) : null);
    setTicket('tTime', S.time);
    const done = [!!S.svc, !!S.date, !!S.time, !!fName.value.trim() && phoneOk()];
    done.forEach((ok, i) => $('#fs' + (i + 1)).classList.toggle('is-done', ok));
    const n = done.filter(Boolean).length;
    $('#stepsFill').style.setProperty('--p', n / 4);
    $('#stepsTxt').textContent = `${n} of 4`;
  }

  // submit -> builds a ready-to-send email request
  const form = $('#apptForm'), msg = $('#formMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    $$('.field').forEach(f => f.classList.remove('err'));
    const missing = [];
    if (!S.svc) missing.push('a service');
    if (!S.date) missing.push('a date');
    if (!S.time) missing.push('a time');
    if (!fName.value.trim()) { missing.push('your name'); fName.parentElement.classList.add('err'); }
    if (!phoneOk()) { missing.push('a valid phone number'); fPhone.parentElement.classList.add('err'); }
    if (missing.length) {
      msg.textContent = 'Almost there. Please add ' + missing.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.';
      msg.classList.remove('show'); void msg.offsetWidth; msg.classList.add('show');
      const firstBad = !S.svc ? '#fs1' : !S.date ? '#fs2' : !S.time ? '#fs3' : '#fs4';
      $(firstBad).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      return;
    }
    msg.classList.remove('show');
    const type = $('input:checked', tog).value;
    const when = `${DAYS[S.date.getDay()]}, ${fmtDate(S.date)} at ${S.time}`;
    const subject = `Appointment request: ${S.svc}, ${when}`;
    const body = [
      'Hello Friends & Family Dental,', '',
      'I would like to request an appointment:', '',
      `Service: ${S.svc}`, `Day: ${DAYS[S.date.getDay()]}`, `Date: ${fmtDate(S.date)}`, `Time: ${S.time}`, `Patient: ${type}`, '',
      `Name: ${fName.value.trim()}`, `Phone: ${fPhone.value}`, `Email: ${$('#fEmail').value.trim() || '-'}`,
      `Notes: ${$('#fNotes').value.trim() || '-'}`, '', 'Please call me to confirm. Thank you!'
    ].join('\n');
    const href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#successMail').href = href;
    $('#successTitle').textContent = `Thanks, ${fName.value.trim().split(' ')[0]}!`;
    $('#successText').textContent = `Your request for ${S.svc} on ${when} is ready. Your email app should open with it filled in. Just press send, and we'll call ${fPhone.value} to confirm.`;
    $('#formBody').style.display = 'none';
    $('#success').classList.add('show');
    form.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.location.href = href;
  });
  $('#again').addEventListener('click', () => {
    $('#success').classList.remove('show');
    $('#formBody').style.display = '';
  });

  // "How can we help" card: quick day pills that pre-select a date in the calendar
  const helpDays = $('#helpDays');
  if (helpDays) {
    const picks = [];
    for (let d = new Date(firstBookable); picks.length < 4 && d <= lastBookable; d.setDate(d.getDate() + 1)) {
      if (isOpen(d)) picks.push(new Date(d));
    }
    helpDays.innerHTML = picks.map(d => `<button type="button" data-date="${d.getTime()}" aria-label="Choose ${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}">${DAYS[d.getDay()].slice(0, 3)}<b>${d.getDate()}</b></button>`).join('');
    helpDays.addEventListener('click', e => {
      const b = e.target.closest('[data-date]'); if (!b) return;
      S.date = new Date(+b.dataset.date);
      const dir = S.date.getMonth() !== S.view.getMonth() ? 1 : 0;
      S.view = new Date(S.date.getFullYear(), S.date.getMonth(), 1);
      renderCal(dir); renderDay(); update();
      $('#fs2').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });
  }

  renderCal(); renderDay(); update();
})();
