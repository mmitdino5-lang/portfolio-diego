const projects = {
  dom: { title: 'Clube Dom Pedro II', description: 'Uma proposta elegante para um clube de tênis em Juiz de Fora: imagens em destaque, apresentação do clube e navegação clara.', desktop: 'assets/dom-pedro-desktop-hd.jpg', mobile: 'assets/dom-pedro-mobile-v2.jpg' },
  nika: { title: 'Nika Padel', description: 'Uma proposta visual com personalidade: cores marcantes, quadras em destaque e uma apresentação direta das atividades do clube.', desktop: 'assets/nika-desktop-hd.jpg', mobile: 'assets/nika-mobile-v2.jpg' },
  dez: { title: 'Dez Padel', description: 'Uma proposta esportiva e objetiva, com foco em apresentar o espaço e facilitar o caminho até as informações de contato e reservas.', desktop: 'assets/dez-desktop-hd.jpg', mobile: 'assets/dez-mobile-v2.jpg' }
};
const dialog = document.querySelector('#project-dialog');
const projectDetails = {
  dom: { objective: 'Apresentar o clube e ajudar o visitante a conhecer seus espaços e encontrar informações de contato.', features: ['Apresentação do clube e dos espaços', 'Acesso à localização e ao Instagram', 'Layout adaptado para celular'] },
  nika: { objective: 'Facilitar o caminho entre conhecer as quadras e consultar um horário com a equipe.', features: ['Escolha de dia e horário para consulta pelo WhatsApp', 'Convite para reunir jogadores', 'Informações sobre aulas e localização'] },
  dez: { objective: 'Reunir as principais informações do espaço e facilitar consultas sobre reservas.', features: ['Seleção de dia e turno para consulta pelo WhatsApp', 'Galeria de fotos do espaço', 'Mapa e informações de contato'] }
};
const details = document.createElement('div');
details.className = 'project-details';
const objectiveBlock = document.createElement('section');
const objectiveTitle = document.createElement('h3');
objectiveTitle.textContent = 'Objetivo do projeto';
const objectiveText = document.createElement('p');
objectiveBlock.append(objectiveTitle, objectiveText);
const featuresBlock = document.createElement('section');
const featuresTitle = document.createElement('h3');
featuresTitle.textContent = 'O que o projeto oferece';
const featuresList = document.createElement('ul');
featuresBlock.append(featuresTitle, featuresList);
details.append(objectiveBlock, featuresBlock);
document.querySelector('#dialog-description').after(details);
const previewImage = document.querySelector('#dialog-image');
let currentProject = projects.dom;
let trigger;
function setView(view) {
  previewImage.src = currentProject[view];
  previewImage.alt = `Prévia de ${currentProject.title} para ${view === 'mobile' ? 'celular' : 'computador'}`;
  document.querySelector('.dialog-image-wrap').classList.toggle('mobile', view === 'mobile');
  document.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  currentProject = projects[button.dataset.project];
  const detail = projectDetails[button.dataset.project];
  objectiveText.textContent = detail.objective;
  featuresList.replaceChildren(...detail.features.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  trigger = button;
  document.querySelector('#dialog-title').textContent = currentProject.title;
  document.querySelector('#dialog-description').textContent = currentProject.description;
  setView('desktop');
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
}));
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); trigger?.focus(); });

// Small, browser-only demonstrations; all values are illustrative.
const demoPeriods = {
  week: { orders: '48', visits: '1.240', bars: [35, 57, 42, 72, 60, 86, 74] },
  month: { orders: '196', visits: '5.480', bars: [48, 32, 68, 52, 80, 65, 95] }
};
document.querySelectorAll('[data-period]').forEach(button => button.addEventListener('click', () => {
  const data = demoPeriods[button.dataset.period];
  document.querySelector('#demo-orders').textContent = data.orders;
  document.querySelector('#demo-visits').textContent = data.visits;
  document.querySelectorAll('[data-period]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('.bar-chart i').forEach((bar, index) => bar.style.setProperty('--bar', `${data.bars[index]}%`));
  const path = button.dataset.period === 'month' ? 'M 12 121 C 38 121 38 105 67 102 S 109 99 135 104 S 175 62 207 67 S 251 35 278 46 S 322 13 350 8' : 'M 12 116 C 38 116 34 86 67 91 S 107 126 135 82 S 180 92 207 58 S 251 80 278 38 S 322 52 350 15';
  const chartLine = document.querySelector('.growth-line');
  const chartArea = document.querySelector('.growth-area');
  if (chartLine) chartLine.setAttribute('d', path);
  if (chartArea) chartArea.setAttribute('d', path + ' L350 138 L12 138Z');
}));
document.querySelectorAll('[data-day]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-day]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('#demo-day-label').textContent = `${button.dataset.day} · Apresentação do site`;
}));
document.querySelectorAll('[data-lamp]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-lamp]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('.product-scene').classList.toggle('blue-product', button.dataset.lamp === 'blue');
  document.querySelector('#demo-finish').textContent = button.dataset.lamp === 'blue' ? 'Azul acetinado' : 'Dourado acetinado';
}));
// Reveal sections as they enter the viewport, including a short fade on reduced motion.
const revealItems = [...document.querySelectorAll('.showcase-card, .interface-card, .featured-project, .project-card, .about-grid, .section-heading, .knowledge > h2, .knowledge-intro, .faq, .contact')];
const pendingReveals = new Set();
function showReveal(item) {
  item.classList.remove('reveal-pending');
  item.classList.add('reveal-visible', 'in-view');
  pendingReveals.delete(item);
}
revealItems.forEach(item => {
  item.classList.add('scroll-reveal');
  if (item.getBoundingClientRect().top < window.innerHeight - 60) showReveal(item);
  else {
    item.classList.add('reveal-pending');
    pendingReveals.add(item);
  }
  item.addEventListener('focusin', () => showReveal(item));
});
let revealFrame = 0;
function checkReveals() {
  revealFrame = 0;
  pendingReveals.forEach(item => {
    if (item.getBoundingClientRect().top < window.innerHeight - 60) showReveal(item);
  });
}
function queueRevealCheck() {
  if (!revealFrame) revealFrame = requestAnimationFrame(checkReveals);
}
window.addEventListener('scroll', queueRevealCheck, { passive: true });
window.addEventListener('resize', queueRevealCheck, { passive: true });
window.addEventListener('pageshow', queueRevealCheck);
if (typeof IntersectionObserver === 'function') {
  const reveals = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      showReveal(entry.target);
      reveals.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
  pendingReveals.forEach(item => reveals.observe(item));
}

// Real CSS planes; movement follows only the user's pointer on the hero.
const computerScene = document.querySelector('.laptop-scene');
const computer = document.querySelector('.laptop');
let computerFrame = 0;
let computerPointer;
computerScene.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse') return;
  computerPointer = { x: event.clientX, y: event.clientY };
  if (computerFrame) return;
  computerFrame = requestAnimationFrame(() => {
    computerFrame = 0;
    const bounds = computerScene.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (computerPointer.x - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (computerPointer.y - bounds.top) / bounds.height));
    computer.style.setProperty('--computer-rx', `${8 + (0.5 - y) * 12}deg`);
    computer.style.setProperty('--computer-ry', `${-17 + (x - 0.5) * 22}deg`);
  });
});
computerScene.addEventListener('pointerleave', () => {
  if (computerFrame) cancelAnimationFrame(computerFrame);
  computerFrame = 0;
  computer.style.removeProperty('--computer-rx');
  computer.style.removeProperty('--computer-ry');
});


// Type static text when its section enters the screen. Preserve the full accessible text.
const typingSelector = [
  'main h1', 'main h2', 'main h3', 'main p', '.header nav a', '.concept-kicker', '.concept-hint>span:last-child',
  '.hero-actions a', '.project-info .button', '.card-info .text-link',
  '.about-details>span', '.faq summary', '.contact .button', '.footer p',
  '.mock-top>span:not(.mock-logo)', '.mock-toolbar>span',
  '.mock-stats>div>span', '.chart-title', '.calendar-title>strong',
  '.calendar-title>span', '.appointment strong', '.product-info strong',
  '.product-info>div>span:not(#demo-finish)', '.product-caption', '.chart-labels>span'
].join(',');
const typingStates = [];
const typingActive = new Set();
let textFrame = 0;
function finishText(state) {
  state.chars.forEach(char => char.classList.add('is-typed'));
  state.cursor?.classList.remove('typing-caret');
  state.done = true;
  typingActive.delete(state);
}
document.querySelectorAll(typingSelector).forEach((element, index) => {
  if (element.parentElement?.closest('.typing-target')) return;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.textContent.trim() && !node.parentElement.closest('svg, [aria-hidden="true"], .cursor, .type-run')) nodes.push(node);
  }
  const chars = [];
  nodes.forEach(node => {
    const text = node.textContent;
    const run = document.createElement('span');
    run.className = 'type-run';
    const accessible = document.createElement('span');
    accessible.className = 'type-a11y';
    accessible.textContent = text;
    const visual = document.createElement('span');
    visual.className = 'type-visible';
    visual.setAttribute('aria-hidden', 'true');
    Array.from(text).forEach(letter => {
      const char = document.createElement('span');
      char.className = 'type-char';
      char.textContent = letter;
      visual.append(char);
      chars.push(char);
    });
    run.append(accessible, visual);
    node.replaceWith(run);
  });
  if (!chars.length) return;
  element.classList.add('typing-target');
  const state = { element, chars, shown: 0, done: false, started: false, cursor: null,
    duration: Math.min(2400, Math.max(550, chars.length * 34)), delay: (index % 3) * 85 };
  typingStates.push(state);
  element.addEventListener('focusin', () => finishText(state));
});
function animateText(now) {
  textFrame = 0;
  typingActive.forEach(state => {
    if (state.done || !state.element.isConnected) { typingActive.delete(state); return; }
    const progress = Math.min(1, Math.max(0, (now - state.start) / state.duration));
    const count = Math.min(state.chars.length, Math.floor(progress * state.chars.length));
    if (count > state.shown) {
      state.cursor?.classList.remove('typing-caret');
      for (let index = state.shown; index < count; index++) state.chars[index].classList.add('is-typed');
      state.cursor = state.chars[count - 1];
      state.cursor.classList.add('typing-caret');
      state.shown = count;
    }
    if (progress === 1) {
      state.done = true;
      typingActive.delete(state);
      setTimeout(() => state.cursor?.classList.remove('typing-caret'), 950);
    }
  });
  if (typingActive.size) textFrame = requestAnimationFrame(animateText);
}
function startVisibleText() {
  typingStates.forEach(state => {
    if (state.done || state.started || !state.element.getClientRects().length) return;
    const rect = state.element.getBoundingClientRect();
    if (rect.top >= innerHeight - 45 || rect.bottom <= 0) return;
    state.started = true;
    state.start = performance.now() + state.delay;
    typingActive.add(state);
  });
  if (typingActive.size && !textFrame) textFrame = requestAnimationFrame(animateText);
}
let typingScrollFrame = 0;
function queueVisibleText() {
  if (typingScrollFrame) return;
  typingScrollFrame = requestAnimationFrame(() => { typingScrollFrame = 0; startVisibleText(); });
}
window.addEventListener('scroll', queueVisibleText, { passive: true });
window.addEventListener('resize', queueVisibleText, { passive: true });
window.addEventListener('pageshow', queueVisibleText);
document.querySelectorAll('details').forEach(details => details.addEventListener('toggle', queueVisibleText));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) queueVisibleText();
});
startVisibleText();
