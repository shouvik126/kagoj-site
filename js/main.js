// Kagoj site: small, dependency-free interactions.
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Sticky nav shadow + mobile menu
  var nav = $('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    var btn = $('.menu-btn'), menu = $('#menu');
    if (btn && menu) {
      btn.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
      });
      $$('a', menu).forEach(function (a) {
        a.addEventListener('click', function () { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); });
      });
    }
  }

  // Reveal on scroll
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // Fold video: step chips follow playback and seek on click
  var video = $('#foldVideo');
  if (video) {
    var chips = $$('.stepbar button');
    var starts = chips.map(function (c) { return parseFloat(c.dataset.t); });
    var toggle = $('.play-toggle');
    video.addEventListener('timeupdate', function () {
      var t = video.currentTime, idx = 0;
      starts.forEach(function (s, i) { if (t >= s) idx = i; });
      chips.forEach(function (c, i) { c.classList.toggle('on', i === idx); });
    });
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        video.currentTime = parseFloat(c.dataset.t) + 0.05;
        video.play();
      });
    });
    var sync = function () {
      toggle.textContent = video.paused ? '▶' : '❚❚';
      toggle.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
    };
    toggle.addEventListener('click', function () { video.paused ? video.play() : video.pause(); });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { video.removeAttribute('autoplay'); video.pause(); }
    // Only play while on screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          if (e.isIntersecting) { var p = video.play(); if (p && p.catch) p.catch(function () {}); } else video.pause();
        });
      }, { threshold: 0.25 }).observe(video);
    }
  }

  // Truck picker
  var trucks = {
    'fire-rescue-engine': ['Fire Rescue Engine', 'Ladder, lockers and flashing lights.'],
    'mega-monster-truck': ['Mega Monster Truck', 'Giant wheels and a big toothy grin.'],
    'mighty-dump-truck': ['Mighty Dump Truck', 'A construction tipper with a load of rocks.'],
    'big-haul-lorry': ['Big Haul Lorry', 'A colourful six-wheel lorry with a big load.'],
    'police-patrol-car': ['Police Patrol Car', 'Flashing lights and a shiny star badge.']
  };
  var pick = $$('.truck-picker button');
  var img3d = $('#truck3d'), sheet = $('#truckSheet'), nameEl = $('#truckName'), lineEl = $('#truckLine');
  pick.forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.dataset.truck, info = trucks[key];
      if (!info) return;
      pick.forEach(function (o) { o.classList.toggle('on', o === b); o.setAttribute('aria-selected', o === b); });
      img3d.classList.add('swap'); sheet.classList.add('swap');
      setTimeout(function () {
        img3d.src = 'assets/img/toys/' + key + '.webp';
        img3d.alt = '3D paper ' + info[0];
        sheet.src = 'assets/img/sheets/' + key + '.jpg';
        sheet.alt = 'Printable sheets for the ' + info[0] + ' with cut lines, fold lines and numbered glue tabs';
        nameEl.textContent = info[0];
        lineEl.textContent = info[1];
        var done = function () { img3d.classList.remove('swap'); sheet.classList.remove('swap'); };
        sheet.onload = done; setTimeout(done, 600);
      }, 200);
    });
  });
  // Preload truck images after load
  window.addEventListener('load', function () {
    Object.keys(trucks).forEach(function (k) { new Image().src = 'assets/img/sheets/' + k + '.jpg'; });
  });

  // Screenshot rail + lightbox
  var rail = $('#rail');
  if (rail) {
    $$('.rail-nav button').forEach(function (b) {
      b.addEventListener('click', function () {
        rail.scrollBy({ left: parseInt(b.dataset.dir, 10) * rail.clientWidth * 0.8, behavior: 'smooth' });
      });
    });
    var links = $$('a', rail), box = $('#lightbox'), boxImg = $('img', box), cur = 0, lastFocus = null;
    var show = function (i) {
      cur = (i + links.length) % links.length;
      boxImg.src = links[cur].getAttribute('href');
      boxImg.alt = $('img', links[cur]).alt;
    };
    var close = function () { box.classList.remove('open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); lastFocus = a; show(i);
        box.classList.add('open'); document.body.style.overflow = 'hidden'; $('.x', box).focus();
      });
    });
    $('.x', box).addEventListener('click', close);
    $('.prev', box).addEventListener('click', function () { show(cur - 1); });
    $('.next', box).addEventListener('click', function () { show(cur + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  }
})();
