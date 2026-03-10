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
    image: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/alarms/bugle_tune.ogg" // closest available free tone
  },
  {
    name: "Batería",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/weapons/retro_pew_pew.ogg" // placeholder percussion-like
  },
  {
    name: "Piano",
    image: "https://images.unsplash.com/photo-1552422535-c45813c61732?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg" // placeholder melodic
  },
  {
    name: "Violín",
    image: "https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/cartoon/slide_whistle.ogg" // placeholder high pitch string
  },
  {
    name: "Trompeta",
    image: "https://images.unsplash.com/photo-1573871666457-7c7329118fc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/cartoon/cartoon_cowbell.ogg" // placeholder brass-ish
  },
  {
    name: "Saxofón",
    image: "https://images.unsplash.com/photo-1520614830154-1b12b59610ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg" // placeholder wind
  },
  {
    name: "Flauta",
    image: "https://images.unsplash.com/photo-1621215456209-4089c2c62c9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/water/bubbles_short.ogg" // placeholder soft wind
  },
  {
    name: "Bajo",
    image: "https://images.unsplash.com/photo-1550291652-6cb9158d8137?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg" // placeholder low string
  },
  {
    name: "Sintetizador",
    image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/science_fiction/scifi_hum.ogg" // synth sound
  },
  {
    name: "Pandero",
    image: "https://images.unsplash.com/photo-1628189673998-0c64cda2f33c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/cartoon/pop_reverb.ogg" // placeholder pop
  },
  {
    name: "Arpa",
    image: "https://images.unsplash.com/photo-1601004664805-d14a79663d27?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/human_voices/human_snoring.ogg" // placeholder soft string
  },
  {
    name: "Maracas",
    image: "https://images.unsplash.com/photo-1582294451006-2c1c91c06203?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    audio: "https://actions.google.com/sounds/v1/animals/cat_purr_close.ogg" // placeholder shake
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

    // Content: Image + Label
    btn.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="btn-icon" loading="lazy" />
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
