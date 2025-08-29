let musicPlaying = false;
const audio = document.getElementById('bgMusic');
const clickSound = document.getElementById('clickSound');
const interactiveElements = ['❇️', '🌸', '🎂', '🌼', '⭐', '🥰', '🎊'];
let interactiveInterval;

// Buka halaman utama
function openMainPage() {
    const openingPage = document.getElementById('opening-page');
    const mainPage = document.getElementById('main-page');

    openingPage.style.opacity = '0';

    setTimeout(() => {
        openingPage.style.display = 'none';
        mainPage.style.display = 'block';

        setTimeout(() => {
            mainPage.style.opacity = '1';
            startAnimations();
            playMusic();
            startInteractiveElements();
        }, 100);
    }, 1000);
}

// Animasi dekorasi
function startAnimations() {
    createConfetti();
    createBalloons();
}

function createConfetti() {
    const colors = ['#f39c12', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6'];
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = Math.random() * 100 + 'vh';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        document.getElementById('main-page').appendChild(confetti);
        animateConfetti(confetti);
    }
}

function animateConfetti(element) {
    const animationDuration = Math.random() * 3 + 2;
    element.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${Math.random() * 100}vh) translateX(${Math.random() * 100}vw) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration: animationDuration * 1000, iterations: Infinity });
}

function createBalloons() {
    const colors = ['#e74c3c', '#3498db', '#f39c12', '#2ecc71', '#9b59b6'];
    for (let i = 0; i < 15; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDelay = Math.random() * 5 + 's';
        document.getElementById('main-page').appendChild(balloon);
    }
}

// Elemen interaktif
function startInteractiveElements() {
    interactiveInterval = setInterval(createInteractiveElement, 10000);
    setTimeout(createInteractiveElement, 1000);
}

function createInteractiveElement() {
    const element = document.createElement('div');
    element.className = 'interactive-element';
    element.innerHTML = interactiveElements[Math.floor(Math.random() * interactiveElements.length)];
    element.style.left = Math.random() * 80 + 10 + 'vw';
    element.style.top = Math.random() * 80 + 10 + 'vh';
    element.style.fontSize = (Math.random() * 30 + 30) + 'px';
    element.style.pointerEvents = 'auto';

    element.addEventListener('click', function(e) {
        e.stopPropagation();
        playClickSound();
        createSparkles(this.offsetLeft, this.offsetTop);
        this.remove();
    });

    document.getElementById('main-page').appendChild(element);

    setTimeout(() => { if (element.parentNode) element.remove(); }, 5000);
}

// Efek suara
function playClickSound() {
    clickSound.currentTime = 0;
    clickSound.play().catch(err => console.log('Efek suara gagal:', err));
}

// Sparkles
function createSparkles(x, y) {
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        sparkle.style.animationDelay = (i * 0.05) + 's';

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 100 + 50;

        sparkle.animate([
            { transform: 'translate(0, 0) scale(0)' },
            { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(2)` }
        ], { duration: 1000, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)', fill: 'forwards' });

        document.getElementById('main-page').appendChild(sparkle);
        setTimeout(() => { if (sparkle.parentNode) sparkle.remove(); }, 1000);
    }
}

// Musik
function playMusic() {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            const message = document.createElement('div');
            message.style.position = 'fixed';
            message.style.bottom = '20px';
            message.style.left = '50%';
            message.style.transform = 'translateX(-50%)';
            message.style.backgroundColor = 'rgba(0,0,0,0.7)';
            message.style.color = 'white';
            message.style.padding = '10px 20px';
            message.style.borderRadius = '5px';
            message.style.zIndex = '1000';
            message.textContent = 'Klik dimana saja untuk memutar musik 🎶';
            document.body.appendChild(message);

            const enableMusic = () => {
                audio.play();
                musicPlaying = true;
                document.removeEventListener('click', enableMusic);
                if (document.body.contains(message)) message.remove();
            };
            document.addEventListener('click', enableMusic);
        });
    }
}

// Hover button animasi
window.onload = function() {
    const button = document.querySelector('.open-button');
    button.addEventListener('mouseenter', () => button.style.transform = 'scale(1.1)');
    button.addEventListener('mouseleave', () => button.style.transform = 'scale(1)');
};
