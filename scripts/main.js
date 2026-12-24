(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  const { projects, scenes, categories, notes, skills, experience } = window.SITE;
  const header = $('#topbar'), menu = $('.menu'), navLinks = $$('#nav a');
  const sections = navLinks.map(link => $(link.hash));
  function setMenu(open) {
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  }
  menu.onclick = () => setMenu(!header.classList.contains('open'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menu.focus(); }
  });
  function updateHeader() {
    header.classList.toggle('scrolled', scrollY > 32);
    const active = sections.findLastIndex(s => s.getBoundingClientRect().top < innerHeight * .33);
    navLinks.forEach((a,i) => i === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  }
  addEventListener('scroll', updateHeader, {passive:true});
  addEventListener('resize', updateHeader);

  // Only the selected scene gets a video source. A poster stays visible while it buffers.
  const hero = $('.hero'), motion = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = $('[data-toggle]'), dialog = $('dialog'), body = $('.dialog-body');
  let video = $('.landscape'), index = 0, inView = true;
  let paused = motion.matches || !!navigator.connection?.saveData;
  function playback() {
    const target = video;
    const shouldPlay = !paused && inView && !document.hidden && !dialog.open;
    toggle.setAttribute('aria-label', paused ? '播放背景视频' : '暂停背景视频');
    $('use', toggle).setAttribute('href',paused ? '#play' : '#pause');
    if (!shouldPlay) { target.pause(); return; }
    if (!target.hasAttribute('src')) target.src = `assets/video/${scenes[index]}.mp4`;
    target.muted = true;
    target.play().catch(error => {
      if (video !== target || error.name === 'AbortError') return;
      paused = true;
      playback();
    });
  }
  function changeScene(step) {
    index = (index + step + scenes.length) % scenes.length;
    const old = video;
    old.pause();
    video = old.cloneNode(false);
    video.removeAttribute('src');
    video.poster = `assets/poster/${scenes[index]}.webp`;
    old.replaceWith(video);
    if (!motion.matches) video.animate([{opacity:.35},{opacity:1}],{duration:420});
    $('.counter b').textContent = String(index + 1).padStart(2,'0');
    $('.track i').style.transform = `translateX(${index * 100}%)`;
    playback();
  }
  $('[data-prev]').onclick = () => changeScene(-1);
  $('[data-next]').onclick = () => changeScene(1);
  toggle.onclick = () => {paused = !paused; playback();};
  document.addEventListener('visibilitychange', playback);
  motion.addEventListener('change', () => {paused = motion.matches; playback();});
  new IntersectionObserver(([entry]) => {inView = entry.isIntersecting; playback();}).observe(hero);
  hero.addEventListener('pointermove', e => {
    if (motion.matches || paused || e.pointerType !== 'mouse') return;
    hero.style.setProperty('--x', `${(e.clientX/innerWidth - .5) * -1.9}%`);
    hero.style.setProperty('--y', `${(e.clientY/innerHeight - .5) * -1.9}%`);
  });
  hero.addEventListener('pointerleave', () => {hero.style.removeProperty('--x');hero.style.removeProperty('--y');});
  let startX, startY;
  hero.addEventListener('touchstart', e => {startX=e.touches[0].clientX; startY=e.touches[0].clientY;}, {passive:true});
  hero.addEventListener('touchend', e => {
    const x=e.changedTouches[0].clientX-startX, y=e.changedTouches[0].clientY-startY;
    if (Math.abs(x)>65 && Math.abs(x)>2*Math.abs(y)) changeScene(x>0 ? -1 : 1);
  },{passive:true});

  // Project data is local editorial content, never URL or form input.
  const links = project => `<div class="project-links">${project.links.map(([title,url],i) =>
    `<a class="pill ${i ? 'glass':'solid'}" target="_blank" rel="noopener" href="${url}">${title} ${icon('ext')}</a>`).join('')}</div>`;
  const star = project => `<dl class="star">${project.star.map((text,i)=>
    `<div><dt><b>${'STAR'[i]}</b>${['背景','目标','行动','结果'][i]}</dt><dd>${text}</dd></div>`).join('')}</dl>`;
  function feature(p) {
    return `<article class="featured">
      <button class="proof" data-photo aria-label="放大查看大湾区黑客松参赛照">
        <img loading="lazy" width="1350" height="1800" src="assets/poster/${p.cover}" alt="大湾区黑客松现场，挂着 BAYHACK 参赛证的成员和三台展示灵语桥的设备">
        <span class="caption">${icon('expand')} 参赛现场</span>
      </button>
      <div class="feature-copy"><p class="kicker">${p.year}　/　${p.subtitle}</p>
        <h3>${p.title}</h3><p class="lead">${p.desc}</p>${star(p)}${links(p)}
      </div></article>`;
  }
  function card(p) {
    return `<button class="project ${p.video?'film':'code'}" data-project="${p.id}">
      ${p.video? `<span class="poster"><img src="assets/poster/${p.cover}" alt="" width="960" height="540" loading="lazy"><span>${icon('play')}${p.duration}</span></span>` : ''}
      <span class="project-info"><strong>${p.title}</strong>${icon('ext')}</span>
      <span class="project-summary">${p.subtitle}</span></button>`;
  }
  function filmCard(p) {
    const demo = p.id === 'signbridge' ? `<a class="demo" href="${p.links[0][1]}" target="_blank" rel="noopener">${p.links[0][0]} ${icon('ext')}</a>` : '';
    return `<article>${card(p)}${demo}</article>`;
  }
  function filter(category) {
    $$('.filters button').forEach(button => button.setAttribute('aria-pressed',String(button.textContent===category)));
    const list = projects.filter(p => category === categories[0] || p.tags.includes(category));
    const selected = list.find(p => p.id==='bayhack');
    $('#projects').innerHTML = (selected ? feature(selected):'') +
      `<div class="films">${list.filter(p=>p.video).map(filmCard).join('')}</div>` +
      `<div class="code-list">${list.filter(p=>!p.cover).map(card).join('')}</div>`;
  }
  $('.filters').innerHTML = categories.map(t=>`<button>${t}</button>`).join('');
  $$('.filters button').forEach(button=>button.onclick=()=>filter(button.textContent));
  filter(categories[0]);
  $('#notes').innerHTML = notes.map(n=>`<details><summary><span>${n.tag}</span><strong>${n.title}</strong><i></i></summary><div class="article">${n.body.map(t=>`<p>${t}</p>`).join('')}</div></details>`).join('');
  $('#skills').innerHTML = skills.map(([label,items])=>`<p><b>${label}</b><span>${items}</span></p>`).join('');
  $('#experience').innerHTML = experience.map(([year,name,result,url])=>{
    const row=`<span>${year}</span><strong>${name}</strong><small>${result}${url?icon('ext'):''}</small>`;
    return url?`<a href="${url}" ${url.startsWith('https:')?'target="_blank" rel="noopener"':''}>${row}</a>`:`<div>${row}</div>`;
  }).join('');
  $('#experience a[href="#work"]').onclick=()=>filter(categories[0]);

  function show(content, type) {
    dialog.className = type;
    body.innerHTML = content;
    dialog.showModal();
    dialog.scrollTop = 0;
    playback();
  }
  const player = p => `<video controls playsinline autoplay preload="metadata" src="assets/video/${p.video}" poster="assets/poster/${p.cover}" aria-label="${p.title} 演示短片"></video>`;
  function showProject(p) {
    show(`${p.video?player(p):''}<div class="case-copy"><p class="kicker">${p.year}　/　${p.subtitle}</p><h2 id="dialog-title">${p.title}</h2>${star(p)}${links(p)}</div>`, 'case');
  }
  $('#projects').onclick = e => {
    if (e.target.closest('[data-photo]')) {
      show(`<img src="assets/poster/bayhack.webp" alt="灵语桥现场参赛照"><p id="dialog-title">2026 大湾区黑客松 · 灵语桥参赛现场</p>`, 'photo');
    }
    const button = e.target.closest('[data-project]');
    if (button) showProject(projects.find(p=>p.id===button.dataset.project));
  };
  const films=projects.filter(p=>p.video);
  function showReel(p) {
    show(`${player(p)}<div class="reel-footer"><h2 id="dialog-title">作品短片</h2><div class="reel-list">${films.map(f=>`<button data-film="${f.id}" aria-pressed="${p===f}">${f.title}</button>`).join('')}</div></div>`, 'reel');
  }
  $('[data-reel]').onclick=()=>showReel(films[0]);
  $('.dismiss').onclick=()=>dialog.close();
  dialog.onclick = e => {
    if (e.target===dialog) dialog.close();
    const button=e.target.closest('[data-film]');
    if (button) {
      showReel(films.find(p=>p.id===button.dataset.film));
      $('[aria-pressed="true"]',dialog).focus({preventScroll:true});
    }
  };
  dialog.addEventListener('close',()=>{body.replaceChildren();playback();});
  let noticeTimer;
  $('[data-copy]').onclick=async()=>{
    const address=$('.contact-links a').href.slice(7);
    let result;
    try { await navigator.clipboard.writeText(address); result='邮箱地址已复制'; }
    catch { window.prompt('请手动复制邮箱地址',address); return; }
    const notice=$('.toast');notice.textContent=result;notice.classList.add('visible');
    clearTimeout(noticeTimer); noticeTimer=setTimeout(()=>notice.classList.remove('visible'),2200);
  };
  updateHeader();
})();
