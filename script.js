
// Song playlist

const songs = [
    {
        title: "Summer Vibes",
        artist: "Audio Library",
        src: "music/song1.mp3",
        cover: "images/cover1.jpg"
    },

    {
        title: "Dreams",
        artist: "Audio Library",
        src: "music/song2.mp3",
        cover: "images/cover2.jpg"
    },

    {
        title: "Peaceful Morning",
        artist: "Audio Library",
        src: "music/song3.mp3",
        cover: "images/cover3.jpg"
    },

    {
        title: "Night Drive",
        artist: "Audio Library",
        src: "music/song4.mp3",
        cover: "images/cover4.jpg"
    }
];

// Get HTML elements

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

let songIndex = 0;

// Load selected song

function loadSong(index) {

    songIndex = index;

    const song = songs[songIndex];

    title.textContent = song.title;
    artist.textContent = song.artist;

    audio.src = song.src;
    cover.src = song.cover;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    updatePlaylist();
}

// Play song

function playSong() {

    audio.play()
        .then(() => {
            playBtn.textContent = "⏸";
        })
        .catch(error => {
            console.log("Unable to play audio:", error);
            playBtn.textContent = "▶";
        });

}

// Pause song

function pauseSong() {

    audio.pause();
    playBtn.textContent = "▶";

}

// Play / Pause button

playBtn.addEventListener("click", () => {

    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }

});

// Next song

function nextSong() {

    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();

}

// Previous song

function prevSong() {

    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();

}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Format time

function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}

// Update duration

audio.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audio.duration);

});

// Update progress bar

audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        const percent =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percent;

        currentTime.textContent =
            formatTime(audio.currentTime);

    }

});

// Change song position using progress bar

progress.addEventListener("input", () => {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});

// Volume control

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});

// Playlist display

function updatePlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const item = document.createElement("div");

        item.classList.add("song-item");

        if (index === songIndex) {
            item.classList.add("active");
        }

        item.innerHTML = `
            <span>♫</span>
            <span class="song-name">${song.title}</span>
            <span>${index + 1}</span>
        `;

        item.addEventListener("click", () => {

            loadSong(index);
            playSong();

        });

        playlist.appendChild(item);

    });

}

// Autoplay next song when current song ends

audio.addEventListener("ended", () => {

    nextSong();

});

// Initial setup

audio.volume = 1;

loadSong(songIndex);
