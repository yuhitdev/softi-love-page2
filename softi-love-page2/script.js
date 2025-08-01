let current = 1;

function nextSlide() {
  document.getElementById('slide' + current).classList.remove('active');
  current++;
  document.getElementById('slide' + current).classList.add('active');
}

function playHaapo() {
  const text = document.getElementById('haapoText');
  text.innerText = 'Haapooo 💕 – with full love!';
  const audio = new Audio('https://www.myinstants.com/media/sounds/anime-wow-sound-effect.mp3');
  audio.play();
}

// Volume Control
const volumeSlider = document.getElementById("volumeControl");
const bgMusic = document.getElementById("bg-music");

volumeSlider.addEventListener("input", function () {
  bgMusic.volume = volumeSlider.value;
});
