console.log("events.js carregado 🎲");

const baseEvents = [
  {
    id: "rat",
    text: "🐭 Um rato selvagem aparece!",
    image: "assets/rat.png",
    options: [
      { label: "Atacar", effect: "damage" },
      { label: "Fugir", effect: "none" }
    ]
  },

  {
    id: "cheese",
    text: "🧀 Você encontrou um queijo no chão.",
    image: "assets/cheese.png",
    options: [
      { label: "Comer", effect: "heal" },
      { label: "Largar", effect: "none" }
    ]
  },

  {
    id: "mine",
    text: "💣 Mina abandonada adiante.",
    image: "assets/mine.png",
    options: [
      { label: "Avançar", effect: "damage" },
      { label: "Recuar", effect: "none" }
    ]
  },

  {
    id: "vortex",
    text: "🌀 Vórtex misterioso surge.",
    image: "assets/vortex.png",
    options: [
      { label: "Entrar", effect: "heal" },
      { label: "Ignorar", effect: "none" }
    ]
  },

  {
    id: "earthquake",
    text: "🌍 O chão treme violentamente.",
    image: "assets/earthquake.png",
    options: [
      { label: "Correr", effect: "damage" },
      { label: "Firmar", effect: "none" }
    ]
  },

  {
    id: "merchant",
    text: "🧥 Um mercador aparece da névoa.",
    image: "assets/merchant.png",
    options: [
      { label: "Negociar", effect: "heal" },
      { label: "Roubar", effect: "damage" }
    ]
  },

  {
    id: "portal",
    text: "🌀 Um portal instável abre.",
    image: "assets/portal.png",
    options: [
      { label: "Entrar", effect: "heal" },
      { label: "Ignorar", effect: "none" }
    ]
  },

  {
    id: "skeleton",
    text: "💀 Ossos se movem sozinhos.",
    image: "assets/skeleton.png",
    options: [
      { label: "Atacar", effect: "damage" },
      { label: "Recuar", effect: "none" }
    ]
  },

  {
    id: "noise",
    text: "🔊 Um som estranho ecoa.",
    image: "assets/noise.png",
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
  } while (ev.id === lastId);

  lastId = ev.id;
  return ev;
}

window.getRandomEvent = getRandomEvent;