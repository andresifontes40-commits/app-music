const songs = [
  {
    title: "Pista de ejemplo 1",
    artist: "Artista Uno",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Pista de ejemplo 2",
    artist: "Artista Dos",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Pista de ejemplo 3",
    artist: "Artista Tres",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

const searchInput = document.getElementById("searchInput");
const songList = document.getElementById("songList");
const audioPlayer = document.getElementById("audioPlayer");
const nowPlaying = document.getElementById("nowPlaying");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let filteredSongs = [...songs];
let currentIndex = -1;

function renderSongs() {
  songList.innerHTML = "";

  if (filteredSongs.length === 0) {
    songList.innerHTML = `<li class="song-item">No se encontraron canciones.</li>`;
    return;
  }

  filteredSongs.forEach((song, index) => {
    const li = document.createElement("li");
    li.className = "song-item" + (index === currentIndex ? " active" : "");
    li.innerHTML = `
      <span class="song-title">${song.title}</span>
      <span class="song-artist">${song.artist}</span>
    `;
    li.addEventListener("click", () => playSong(index));
    songList.appendChild(li);
  });
}

function playSong(index) {
  if (index < 0 || index >= filteredSongs.length) return;
  currentIndex = index;
  const song = filteredSongs[currentIndex];
  audioPlayer.src = song.url;
  nowPlaying.textContent = `Reproduciendo: ${song.title} — ${song.artist}`;
  audioPlayer.play();
  playPauseBtn.textContent = "Pausar";
  renderSongs();
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query)
  );
  currentIndex = -1;
  renderSongs();
});

playPauseBtn.addEventListener("click", () => {
  if (!audioPlayer.src && filteredSongs.length > 0) {
    playSong(0);
    return;
  }
  if (audioPlayer.paused) {
    audioPlayer.play();
    playPauseBtn.textContent = "Pausar";
  } else {
    audioPlayer.pause();
    playPauseBtn.textContent = "Reproducir";
  }
});

prevBtn.addEventListener("click", () => {
  if (filteredSongs.length === 0) return;
  const prevIndex = currentIndex <= 0 ? filteredSongs.length - 1 : currentIndex - 1;
  playSong(prevIndex);
});

nextBtn.addEventListener("click", () => {
  if (filteredSongs.length === 0) return;
  const nextIndex = currentIndex >= filteredSongs.length - 1 ? 0 : currentIndex + 1;
  playSong(nextIndex);
});

audioPlayer.addEventListener("ended", () => {
  nextBtn.click();
});

renderSongs();
