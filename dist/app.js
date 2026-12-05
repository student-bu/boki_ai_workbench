(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const sections = [...document.querySelectorAll('.stack-section')];
  let stacks = [];
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  // Scenes retain two cards per desktop row. On narrow screens they become six
  // individual layers, so every card remains readable without nested scrolling.
  const sceneStage = document.querySelector('.scene-stage');
  const sceneCards = [...document.querySelectorAll('.scene-card')];
  function configure() {
    const mobile = innerWidth <= 600;
    sections.forEach(s => s.classList.remove('is-stacked', 'mobile-stacked'));
    const wantMode = mobile ? 'single' : 'pairs';
    if (sceneStage.dataset.mode !== wantMode) {
      sceneStage.replaceChildren();
      for (let i = 0; i < sceneCards.length; i += mobile ? 1 : 2) {
        const row = document.createElement('div'); row.className = 'stack-layer scene-row';
        row.append(...sceneCards.slice(i, i + (mobile ? 1 : 2))); sceneStage.append(row);
      }
      sceneStage.dataset.mode = wantMode;
      const progress = document.querySelector('.scenes .stack-progress');
      progress.replaceChildren(...[...sceneStage.children].map(() => document.createElement('span')));
    }
    stacks = [];
    sections.forEach(section => {
      const layers = [...section.querySelectorAll('.stack-layer')];
      layers.forEach(layer => { layer.style.cssText = ''; });
      // Keep the full natural layout for reduced motion, short landscape screens,
      // and browser zoom sizes where a pinned card would clip text.
      if (reduceMotion.matches || (!mobile && innerWidth <= 900) || innerHeight < (mobile ? 740 : 700)) return;
      const desktop = !mobile;
      let height = Math.ceil(Math.max(...layers.map(layer => layer.getBoundingClientRect().height)));
      if (mobile && section.classList.contains('workflow')) height = 432;
      const heading = section.querySelector('.section-heading').getBoundingClientRect().height;
      if (mobile && height + heading + 144 > innerHeight) return;
      const pinHeight = desktop ? 208 + heading + (section.classList.contains('workflow') ? 64 : 48) + height : innerHeight;
      const pinTop = Math.min(0, innerHeight - pinHeight);
      const stride = Math.max(innerHeight * .9, 640);
      section.style.setProperty('--stage-height', `${height}px`);
      section.style.setProperty('--pin-height', `${pinHeight}px`);
      section.style.setProperty('--pin-top', `${pinTop}px`);
      section.style.setProperty('--runway', `${pinHeight + (layers.length - 1) * stride + stride * .6}px`);
      section.classList.add('is-stacked');
      if (mobile) section.classList.add('mobile-stacked');
      layers.forEach((layer, i) => { layer.style.zIndex = i + 1; });
      stacks.push({ section, layers, stride, pinTop, dots: [...section.querySelectorAll('.stack-progress span')] });
    });
    render();
  }
  function render() {
    stacks.forEach(({section, layers, stride, pinTop, dots}) => {
      const rect = section.getBoundingClientRect();
      const progress = clamp((-rect.top + pinTop - stride * .2) / stride, 0, layers.length - 1);
      layers.forEach((layer, i) => {
        const incoming = clamp(progress - i + 1);
        const covered = clamp(progress - i, 0, layers.length - 1);
        const y = i === 0 ? -covered * 16 : (1 - incoming) * (innerHeight + 64) - covered * 16;
        layer.style.transform = `translate3d(0,${y}px,0) scale(${1 - covered * .035})`;
        layer.style.filter = `brightness(${1 - Math.min(covered, 2) * .045})`;
        layer.style.visibility = i > 0 && incoming === 0 ? 'hidden' : 'visible';
      });
      dots.forEach((dot, i) => dot.classList.toggle('active', i === Math.round(progress)));
    });
  }
  let scheduled = false;
  addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(() => { render(); scheduled = false; }); } }, {passive:true});
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(configure, 120); });
  reduceMotion.addEventListener('change', configure);
  if (!reduceMotion.matches) {
    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target);}
    }), {threshold: .12});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
  configure(); document.fonts.ready.then(configure);
  const dialog = document.querySelector('#preview-dialog');
  const copy = {
    start: ['尽调，从这里开始', '当前为首页交互预览，工作台与账号服务尚未接入。后续将从这里进入企业预调，上传已获授权的资料并开始分析。'],
    login: ['登录工作台', '登录功能将在工作台接入后开放。当前可以浏览融资场景、工作流程与常见问题。'],
    contact: ['联系我们', '联系渠道将在正式上线前补充。当前页面不收集个人信息或企业资料。'],
    privacy: ['服务条款与隐私政策', '当前为首页预览，不接收企业资料、不创建账号。正式产品的数据处理、保存期限、删除机制和服务条款，将在开放使用前完整公布。']
  };
  document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.dialog === 'login' || button.dataset.dialog === 'start') { location.href = 'login.html'; return; }
    const [title, body] = copy[button.dataset.dialog];
    document.querySelector('#dialog-title').textContent = title;
    document.querySelector('#dialog-copy').textContent = body;
    dialog.showModal();
  }));
  dialog.querySelectorAll('.dialog-close, .dialog-done').forEach(b => b.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', e => {if(e.target === dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
})();
