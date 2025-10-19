const songs = [
    {
        title: "muslim-ii-khaled-essam-ii-ahmed-kamel-ii-meshet.mp3",
        src: "SourceAudio/muslim-ii-khaled-essam-ii-ahmed-kamel-ii-meshet.mp3",
        cover: "img/sound1.jpg"
    },
    {
        title: "Billie_Eilish_-_WILDFLOWER__Official",
        src: "SourceAudio/Billie_Eilish_-_WILDFLOWER__Official_Lyric_Video_(128k).mp3",
        cover: "img/5e7bf410789d01a90983b2641b88e5bd.1000x1000x1.png"
    },
    {
        title: "MUSLIM_II_MAHA_II_EH_",
        src: "SourceAudio/مسلم_ومها_فتوني_اي_الجديد_MUSLIM_II_MAHA_II_EH_ELGEGED48k.mp3",
        cover: "img/6007819053172902695.jpg"
    },

];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");

document.getElementById("play").addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

document.getElementById("next").addEventListener("click", nextSong);
document.getElementById("prev").addEventListener("click", prevSong);

audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

function nextSong() {
    index = (index + 1) % songs.length;
    loadSong();
    audio.play();
}

function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong();
    audio.play();
}

function loadSong() {
    const song = songs[index];
    audio.src = song.src;
    title.textContent = song.title;
    cover.src = song.cover;
}

loadSong();
