/* Interacciones de Intuición Pisciana: cada turno muestra una sola carta. */
const cards = {
  reina: {
    name: 'Reina de Copas', theme: 'Intuición y emociones',
    meaning: 'Sensibilidad, conexión interior, empatía y sabiduría emocional.',
    reflection: 'Escucha tus emociones y confía en esa voz interior que muchas veces te orienta.',
    number: 'III', className: 'reina', symbol: '♜', detail: '≈'
  },
  emperatriz: {
    name: 'La Emperatriz', theme: 'Creatividad y abundancia',
    meaning: 'Crecimiento, fertilidad creativa, amor propio y capacidad de crear nuevas oportunidades.',
    reflection: 'Permite que tus ideas florezcan. Reconoce tu valor y date la oportunidad de crecer.',
    number: 'III', className: 'emperatriz', symbol: '♀', detail: '✿'
  },
  mundo: {
    name: 'El Mundo', theme: 'Logros y nuevos ciclos',
    meaning: 'Realización, integración, culminación de etapas y apertura a nuevas experiencias.',
    reflection: 'Reconoce cuánto has avanzado. Cada etapa que concluye te prepara para comenzar algo nuevo.',
    number: 'XXI', className: 'mundo', symbol: '✧', detail: '☼'
  }
};

const welcomeScreen = document.querySelector('.welcome-screen');
const selectionScreen = document.querySelector('.selection-screen');
const revealScreen = document.querySelector('.reveal-screen');
const cardButtons = [...document.querySelectorAll('.tarot-card')];
let turnLocked = false;

function showScreen(screen) {
  [welcomeScreen, selectionScreen, revealScreen].forEach((item) => {
    const active = item === screen;
    item.hidden = !active;
    item.classList.toggle('is-active', active);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function illustrationMarkup(card) {
  return `<div class="revealed-card" aria-label="Ilustración de ${card.name}">
    <div class="card-face"><div class="illustration illustration-${card.className}">
      <span class="card-number">${card.number}</span>
      <svg viewBox="0 0 180 230" role="img" aria-label="Símbolo ilustrado de ${card.name}" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="90" cy="111" r="64" opacity=".6"/><circle cx="90" cy="111" r="52" opacity=".35"/>
          <path d="M90 35v14M90 173v14M14 111h14M152 111h14M36 57l10 10M134 155l10 10M144 57l-10 10M46 155l-10 10" opacity=".7"/>
          <path d="M90 55l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" opacity=".85"/>
          <path d="M69 116h42l-4 39H73z"/><path d="M75 116c0-13 7-22 15-22s15 9 15 22M72 128h36M76 139h28"/>
          <path d="M55 177c10-8 19-8 29 0s19 8 29 0 19-8 29 0M55 190c10-8 19-8 29 0s19 8 29 0 19-8 29 0" opacity=".65"/>
        </g>
        <text x="90" y="146" text-anchor="middle" fill="currentColor" font-size="23" font-family="Georgia,serif">${card.symbol}</text>
        <text x="90" y="77" text-anchor="middle" fill="currentColor" font-size="16" font-family="Georgia,serif">${card.detail}</text>
      </svg>
      <span class="card-name">${card.name.toLocaleUpperCase('es')}</span>
    </div></div>
  </div>`;
}

function revealCard(key, selectedButton) {
  if (turnLocked || !cards[key]) return;
  turnLocked = true;
  cardButtons.forEach((button) => {
    button.disabled = true;
    button.setAttribute('aria-pressed', String(button === selectedButton));
    button.classList.toggle('is-selected', button === selectedButton);
    button.classList.toggle('is-dimmed', button !== selectedButton);
  });

  const card = cards[key];
  document.querySelector('#reveal-card-wrap').innerHTML = illustrationMarkup(card);
  document.querySelector('#reveal-title').textContent = card.name;
  document.querySelector('#reveal-theme').textContent = card.theme;
  document.querySelector('#reveal-meaning').textContent = card.meaning;
  document.querySelector('#reveal-reflection').textContent = card.reflection;
  window.setTimeout(() => showScreen(revealScreen), 320);
}

document.querySelector('#start-button').addEventListener('click', () => showScreen(selectionScreen));
cardButtons.forEach((button) => button.addEventListener('click', () => revealCard(button.dataset.card, button)));
document.querySelector('#restart-button').addEventListener('click', () => {
  turnLocked = false;
  cardButtons.forEach((button) => {
    button.disabled = false;
    button.setAttribute('aria-pressed', 'false');
    button.classList.remove('is-selected', 'is-dimmed');
  });
  showScreen(selectionScreen);
});
