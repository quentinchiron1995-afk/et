// -----------------------------
// ELEMENTS
// -----------------------------
const pages = {
    sound: document.getElementById('page-sound'),
    home: document.getElementById('page-home'),
    rules: document.getElementById('page-rules'),
    menu: document.getElementById('page-menu'),
    game: document.getElementById('page-game')
};

const btnActivateSound = document.getElementById('btn-activate-sound');
const btnPlay = document.getElementById('btn-play');
const diffs = document.querySelectorAll('.diff');
const btnEndGame = document.getElementById('btn-end-game');
const btnBacks = document.querySelectorAll('.btn-back');
const chronoEl = document.getElementById('chrono');

// AUDIO
const bgMusic = document.getElementById("music");
bgMusic.volume = 1;

const coupsAudio = document.getElementById("sound-coups");
coupsAudio.volume = 1;

// -----------------------------
// FONCTION DE PAGES
// -----------------------------
function showPage(page){
    Object.values(pages).forEach(p => p.classList.remove('active'));
    page.classList.add('active');
}

// -----------------------------
// CHRONO
// -----------------------------
let timerInterval = null;
let timeLeft = 0;

function startTimer(duration){
    clearInterval(timerInterval);
    timeLeft = duration;
    updateChrono();
    btnEndGame.style.display = 'none';

    timerInterval = setInterval(() => {
        timeLeft--;
        updateChrono();

        if(timeLeft <= 0){
            clearInterval(timerInterval);
            chronoEl.textContent = '00:00';
            btnEndGame.style.display = 'block';

            // Jouer le son coups
            coupsAudio.currentTime = 0;
            coupsAudio.play().catch(e => console.log("Erreur lecture coups :", e));
        }
    }, 1000);
}

function updateChrono(){
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    chronoEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// -----------------------------
// EVENEMENTS
// -----------------------------

// 1️⃣ Débloquer le son au clic initial
btnActivateSound.addEventListener('click', () => {
    // Jouer la musique de fond
    bgMusic.play().catch(e => console.log("Erreur musique :", e));

    // Jouer puis pause coups pour débloquer canal audio Safari
    coupsAudio.currentTime = 0;
    coupsAudio.play().then(() => coupsAudio.pause()).catch(e => console.log("Erreur SFX :", e));

    // Passer à la page accueil
    showPage(pages.home);
});

// 2️⃣ Jouer -> menu difficulté
btnPlay.addEventListener('click', () => showPage(pages.menu));

// 3️⃣ Choix difficulté -> lancer chrono
diffs.forEach(d => {
    d.addEventListener('click', () => {
        const sec = parseInt(d.dataset.sec);
        startTimer(sec);
        showPage(pages.game);
    });
});

// 4️⃣ Fin du chrono -> retour au menu
btnEndGame.addEventListener('click', () => {
    showPage(pages.menu);
    btnEndGame.style.display = 'none';
});

// 5️⃣ Boutons retour -> accueil
btnBacks.forEach(b => b.addEventListener('click', () => {
    clearInterval(timerInterval);
    btnEndGame.style.display = 'none';
    showPage(pages.home);
}));
