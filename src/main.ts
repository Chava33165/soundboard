import './style.css';

// 1. Define the Interface for our Data
interface SoundItem {
  id: string;
  name: string;
  image: string;
  audio: string;
}

// 2. The List of 15 Sound Items
// Note: We use placeholder images from Unsplash and placeholder audio URLs for demonstration.
// The user can later replace these assets in the /public/assets/ folder.
interface InstrumentData {
  name: string;
  image: string;
  audio: string;
}

const instruments: InstrumentData[] = [
  {
    name: "Guitarra Eléctrica",
    image: "/assets/images/guitarra.webp",
    audio: "/assets/audio/guitarra.mp3"
  },
  {
    name: "Batería",
    image: "/assets/images/bateria.jpg",
    audio: "/assets/audio/bateria.mp3"
  },
  {
    name: "Piano",
    image: "/assets/images/piano.avif",
    audio: "/assets/audio/piano.mp3"
  },
  {
    name: "Violín",
    image: "/assets/images/violin.webp",
    audio: "/assets/audio/violin.mp3"
  },
  {
    name: "Trompeta",
    image: "/assets/images/trompeta.jpeg",
    audio: "/assets/audio/trompeta.mp3"
  },
  {
    name: "Saxofón",
    image: "/assets/images/saxofon.jpeg",
    audio: "/assets/audio/saxofon.mp3"
  },
  {
    name: "Flauta",
    image: "/assets/images/flauta.jpg",
    audio: "/assets/audio/flauta.mp3"
  },
  {
    name: "Bajo",
    image: "/assets/images/bajo.jpg",
    audio: "/assets/audio/bajo.mp3"
  },
  {
    name: "Sintetizador",
    image: "/assets/images/sintetizador.jpeg",
    audio: "/assets/audio/sintetizador.mp3"
  },
  {
    name: "Pandero",
    image: "/assets/images/pandero.jpeg",
    audio: "/assets/audio/pandero.mp3"
  },
  {
    name: "Arpa",
    image: "/assets/images/arpa.jpeg",
    audio: "/assets/audio/arpa.mp3"
  },
  {
    name: "Maracas",
    image: "/assets/images/maracas.webp",
    audio: "/assets/audio/maracas.mp3"
  }
];

const soundboardData: SoundItem[] = instruments.map((inst, i) => {
  return {
    id: `sound-${i + 1}`,
    name: inst.name,
    image: inst.image,
    audio: inst.audio
  };
});

// 3. Application State
const state = {
  currentAudio: null as HTMLAudioElement | null,
  activeButtonId: null as string | null
};

// 4. Initialize the App
function initApp() {
  const container = document.getElementById('soundboard');
  const audioContainer = document.getElementById('audio-container');
  
  if (!container || !audioContainer) return;

  // Render Buttons
  soundboardData.forEach((item, index) => {
    // Create Audio Element
    const audioEl = document.createElement('audio');
    audioEl.id = `audio-${item.id}`;
    audioEl.src = item.audio;
    audioEl.preload = 'auto'; // Preload for instant playback
    audioContainer.appendChild(audioEl);

    // Create Button Element
    const btn = document.createElement('button');
    btn.className = 'sound-btn';
    btn.id = `btn-${item.id}`;
    btn.style.setProperty('--stagger', index.toString()); // For staggered animation

    // Content: Image + Label structured for perfect scaling
    btn.innerHTML = `
      <div class="icon-container">
        <img src="${item.image}" alt="${item.name}" class="btn-icon" loading="lazy" />
      </div>
      <span class="btn-label">${item.name}</span>
    `;

    // Click Event Listener
    btn.addEventListener('click', () => {
      playSound(item.id);
    });

    container.appendChild(btn);
  });
}

// 5. Play Sound Logic
function playSound(id: string) {
  const audioElement = document.getElementById(`audio-${id}`) as HTMLAudioElement;
  const buttonElement = document.getElementById(`btn-${id}`);
  
  if (!audioElement || !buttonElement) return;

  // Stop currently playing audio (if desired behavior is to cut off previous sound)
  if (state.currentAudio && state.currentAudio !== audioElement) {
    state.currentAudio.pause();
    state.currentAudio.currentTime = 0;
    
    // Remove playing class from previous button
    if (state.activeButtonId) {
       const oldBtn = document.getElementById(`btn-${state.activeButtonId}`);
       if (oldBtn) oldBtn.classList.remove('playing');
    }
  }

  // Play new audio
  audioElement.currentTime = 0; // Rewind
  audioElement.play().catch(e => console.error("Error playing audio:", e));
  
  // Update state
  state.currentAudio = audioElement;
  state.activeButtonId = id;

  // Add visual feedback class
  buttonElement.classList.add('playing');

  // Remove class when audio ends
  audioElement.onended = () => {
    buttonElement.classList.remove('playing');
    if (state.currentAudio === audioElement) {
        state.currentAudio = null;
        state.activeButtonId = null;
    }
  };
}

// Ensure DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);
