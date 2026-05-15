// ============================================
// MUSIC PLAYER - JAVASCRIPT CODE
// ============================================
 
// ===== PLAYLIST DATA =====
const songs = [
    
{        id: 7,
        title: "ዳስ ጣል",
        artist: "Taddy affro",
        duration: 432,
        url: "music/TEDDY AFRO  - ዳስ ጣል (አንሳው)  - Das Tal (Ansaw)   Track 1 (Official Lyrics Video).m4a"
    },
    {        id: 7,
        title: "Sememene",
        artist: "Taddy affro",
        duration: 432,
        url: "music/TEDDY AFRO  - ስምምነን (ጉሬጌ) - Sememene (GuReggae)   Track 5 (Official Lyrics Video).m4a"
    },
    {        id: 7,
        title: "ሺ ቢባል",
        artist: "Taddy affro",
        duration: 432,
        url: "music/TEDDY AFRO  - ሺ ቢባል (ወደ 90ዎቹ) - Shih Bibal (Back to 90s)   Track 9 (Official Lyrics Video).m4a"
    },
    {        id: 7,
        title: "Tayegn",
        artist: "Taddy affro",
        duration: 432,
        url: "music/TEDDY AFRO  - ታየኝ - Tayegn   Track 10 (Official Lyrics Video).m4a"
    },
    {        id: 7,
        title: "ዥ ፀዳል",
        artist: "Taddy affro",
        duration: 432,
        url: "music/TEDDY AFRO  - ዝ ፀዳል - Ze Tsedal   Track 14 (Official Lyrics Video).m4a"
    },
    {
        id: 1,
        title: "Midnight Dreams",
        artist: "Luna Aurora",
        duration: 225,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        title: "Electric Sunrise",
        artist: "Neon Pulse",
        duration: 198,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        title: "Ocean Waves",
        artist: "Coastal Vibes",
        duration: 240,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        title: "Urban Rhythm",
        artist: "City Lights",
        duration: 215,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        title: "Starlight",
        artist: "Cosmic Journey",
        duration: 270,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: 6,
        title: "Merqeb",
        artist: "Tropical Vibes",
        duration: 200,
        url: "music/TEDDY AFRO  - መርከብ - Merkeb   Track 16 (Official Lyrics Video).m4a" },
  
];
 
// ===== DOM ELEMENTS =====
const audio = new Audio();
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const volumeSlider = document.getElementById('volumeSlider');
const volumeDisplay = document.getElementById('volumeDisplay');
const currentTimeDisplay = document.getElementById('currentTime');
const durationDisplay = document.getElementById('duration');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const totalDuration = document.getElementById('totalDuration');
const playlistDiv = document.getElementById('playlist');
const autoplayCheckbox = document.getElementById('autoplayCheckbox');
const albumArt = document.getElementById('albumArt');
 
// ===== PLAYER STATE =====
let currentSongIndex = 0;
let isPlaying = false;
let autoplay = false;
 
// ============================================
// UTILITY FUNCTIONS
// ============================================
 
/**
 * Format seconds into MM:SS format
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
 
// ============================================
// INITIALIZATION
// ============================================
 
/**
 * Initialize the music player
 */
function init() {
    loadSong(currentSongIndex);
    renderPlaylist();
    setupEventListeners();
    audio.volume = 0.7;
}
 
// ============================================
// SONG LOADING & DISPLAY
// ============================================
 
/**
 * Load a song by index
 * @param {number} index - Index in songs array
 */
function loadSong(index) {
    if (index < 0 || index >= songs.length) return;
    
    const song = songs[index];
    audio.src = song.url;
    
    // Update UI
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    durationDisplay.textContent = formatTime(song.duration);
    totalDuration.textContent = formatTime(song.duration);
    
    // Update progress bar
    progressBar.max = song.duration;
    progress.style.width = '0%';
    currentTimeDisplay.textContent = '0:00';
}
 
/**
 * Render all playlist items
 */
function renderPlaylist() {
    playlistDiv.innerHTML = '';
    
    songs.forEach((song, index) => {
        const playlistItem = document.createElement('div');
        playlistItem.classList.add('playlist-item');
        
        if (index === currentSongIndex) {
            playlistItem.classList.add('active');
        }
        
        playlistItem.innerHTML = `
            <div class="playlist-item-title">${song.title}</div>
            <div class="playlist-item-artist">${song.artist} • ${formatTime(song.duration)}</div>
        `;
        
        playlistItem.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(index);
            renderPlaylist();
            playSong();
        });
        
        playlistDiv.appendChild(playlistItem);
    });
}
 
// ============================================
// PLAYBACK CONTROL FUNCTIONS
// ============================================
 
/**
 * Play the current song
 */
function playSong() {
    audio.play().catch(error => {
        console.log("Playback failed:", error);
    });
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    playBtn.classList.add('active');
    albumArt.classList.add('playing');
}
 
/**
 * Pause the current song
 */
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    playBtn.classList.remove('active');
    albumArt.classList.remove('playing');
}
 
/**
 * Play next song in playlist
 */
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    renderPlaylist();
    playSong();
}
 
/**
 * Play previous song in playlist
 */
function previousSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    renderPlaylist();
    playSong();
}
 
/**
 * Toggle between play and pause
 */
function togglePlayPause() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}
 
// ============================================
// EVENT LISTENERS SETUP
// ============================================
 
/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Play/Pause button
    playBtn.addEventListener('click', togglePlayPause);
 
    // Next/Previous buttons
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', previousSong);
 
    // Audio time update
    audio.addEventListener('timeupdate', updateProgress);
 
    // Progress bar click
    progressBar.addEventListener('click', handleProgressClick);
 
    // Volume slider
    volumeSlider.addEventListener('input', handleVolumeChange);
 
    // Autoplay checkbox
    autoplayCheckbox.addEventListener('change', (e) => {
        autoplay = e.target.checked;
    });
 
    // Audio ended
    audio.addEventListener('ended', handleSongEnd);
 
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyPress);
}
 
/**
 * Update progress bar and time display
 */
function updateProgress() {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + '%';
    currentTimeDisplay.textContent = formatTime(audio.currentTime);
}
 
/**
 * Handle progress bar click
 */
function handleProgressClick(e) {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
}
 
/**
 * Handle volume slider change
 */
function handleVolumeChange(e) {
    const volume = e.target.value;
    audio.volume = volume / 100;
    volumeDisplay.textContent = volume + '%';
}
 
/**
 * Handle song end event
 */
function handleSongEnd() {
    if (autoplay) {
        nextSong();
    } else {
        pauseSong();
        audio.currentTime = 0;
        progress.style.width = '0%';
        currentTimeDisplay.textContent = '0:00';
    }
}
 
/**
 * Handle keyboard shortcuts
 * Space: Play/Pause
 * Right Arrow: Next song
 * Left Arrow: Previous song
 */
function handleKeyPress(e) {
    if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
    } else if (e.code === 'ArrowRight') {
        nextSong();
    } else if (e.code === 'ArrowLeft') {
        previousSong();
    }
}
 
// ============================================
// INITIALIZATION ON PAGE LOAD
// ============================================
 
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}