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
}));
document.querySelectorAll('[data-day]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-day]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('#demo-day-label').textContent = `${button.dataset.day} · Apresentação do site`;
}));
document.querySelectorAll('[data-lamp]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-lamp]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('.product-scene').classList.toggle('blue-product', button.dataset.lamp === 'blue');
}));
// Reveal sections as they enter the viewport, including a short fade on reduced motion.
const revealItems = [...document.querySelectorAll('.interface-card, .featured-project, .project-card, .about-grid, .section-heading, .knowledge > h2, .knowledge-intro, .faq, .contact')];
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

// Type and erase only the visual subtitle; screen readers get a stable phrase.
const typedRole = document.querySelector('#typed-role');
if (typedRole) {
  const rolePhrase = 'Desenvolvedor de sites';
  const letters = Array.from(rolePhrase);
  let letterIndex = 0;
  let typingCycle = 0;
  let deletingRole = false;
  let roleTimer;
  function scheduleRole(delay) {
    clearTimeout(roleTimer);
    if (!document.hidden) roleTimer = setTimeout(advanceRole, delay);
  }
  function advanceRole() {
    if (document.hidden) return;
    if (!deletingRole) {
      letterIndex++;
      typedRole.textContent = letters.slice(0, letterIndex).join('');
      if (letterIndex === letters.length) {
        typingCycle++;
        if (typingCycle >= 3) return;
        deletingRole = true;
        scheduleRole(2600);
      } else scheduleRole(76 + (letterIndex % 4) * 12);
    } else {
      letterIndex--;
      typedRole.textContent = letters.slice(0, letterIndex).join('');
      if (letterIndex === 0) {
        deletingRole = false;
        scheduleRole(600);
      } else scheduleRole(42);
    }
  }
  typedRole.textContent = '';
  scheduleRole(450);
  document.addEventListener('visibilitychange', () => {
    clearTimeout(roleTimer);
    if (!document.hidden && typingCycle < 3) scheduleRole(250);
  });
}
