console.log("events.js carregado");

const baseEvents = [
  {
    id: "rat",
    text: "🐭 Um rato selvagem aparece!",
    image: "Assets/Vector emojis/64px/Outline/mouse.png",
    options: [
      { label: "Atacar", effect: "damage" },
      { label: "Fugir", effect: "none" }
    ]
  },

  {
    id: "cheese",
    text: "🧀 Você encontrou um queijo no chão.",
    image: "Assets/Vector emojis/64px/Outline/cheese.png",
    options: [
      { label: "Comer", effect: "heal" },
      { label: "Largar", effect: "none" }
    ]
  },

  {
    id: "mine",
    text: "💣 Mina abandonada adiante.",
    image: "Assets/Vector emojis/64px/Outline/abandon_mine.png",
    options: [
      { label: "Avançar", effect: "damage" },
      { label: "Recuar", effect: "none" }
    ]
  },

  {
    id: "vortex",
    text: "🌀 Vórtex misterioso surge.",
    image: "Assets/Vector emojis/64px/Outline/vortex.png",
    options: [
      { label: "Entrar", effect: "heal" },
      { label: "Ignorar", effect: "none" }
    ]
  },

  {
    id: "earthquake",
    text: "🌍 O chão treme.",
    image: "Assets/Vector emojis/64px/Outline/earthquake.png",
    options: [
      { label: "Correr", effect: "damage" },
      { label: "Firmar", effect: "none" }
    ]
  },

  {
    id: "merchant",
    text: "🧥 Um mercador aparece.",
    image: "Assets/Vector emojis/64px/Outline/merchant.png",
    options: [
      { label: "Negociar", effect: "heal" },
      { label: "Roubar", effect: "damage" }
    ]
  },

  {
    id: "portal",
    text: "🌀 Um portal instável abre.",
    image: "Assets/Vector emojis/64px/Outline/portal.png",
    options: [
      { label: "Entrar", effect: "heal" },
      { label: "Ignorar", effect: "none" }
    ]
  },

  {
    id: "skeleton",
    text: "💀 Ossos se movem.",
    image: "Assets/Vector emojis/64px/Outline/skeleton.png",
    options: [
      { label: "Atacar", effect: "damage" },
      { label: "Recuar", effect: "none" }
    ]
  },

  {
    id: "noise",
    text: "🔊 Um som estranho ecoa.",
    image: "Assets/Vector emojis/64px/Outline/weird_noise.png",
    options: [
      { label: "Investigar", effect: "damage" },
      { label: "Ignorar", effect: "none" }
    ]
  }
];

let lastId = null;

function getRandomEvent() {
  let ev;

  do {
    ev = baseEvents[Math.floor(Math.random() * baseEvents.length)];
  }
  while (ev.id === lastId);

  lastId = ev.id;

  return ev;
}

window.getRandomEvent = getRandomEvent;