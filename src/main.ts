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
const audioPlaceholders = [
  'https://actions.google.com/sounds/v1/alarms/beep_short.ogg',
  'https://actions.google.com/sounds/v1/animals/cat_purr_close.ogg',
  'https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg',
  'https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg',
  'https://actions.google.com/sounds/v1/cartoon/pop_reverb.ogg',
  'https://actions.google.com/sounds/v1/cartoon/slide_whistle.ogg',
  'https://actions.google.com/sounds/v1/cartoon/slip_and_fall.ogg',
  'https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg',
  'https://actions.google.com/sounds/v1/doors/wood_door_open.ogg',
  'https://actions.google.com/sounds/v1/human_voices/human_snoring.ogg',
  'https://actions.google.com/sounds/v1/water/bubbles_short.ogg',
  'https://actions.google.com/sounds/v1/weapons/retro_pew_pew.ogg'
];

const soundboardData: SoundItem[] = Array.from({ length: 12 }).map((_, i) => {
  return {
    id: `sound-${i + 1}`,
    name: `Sonido ${i + 1}`,
    // picsum is a reliable placeholder generator
    image: `https://picsum.photos/seed/${i + 100}/200/200`,
    audio: audioPlaceholders[i]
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
