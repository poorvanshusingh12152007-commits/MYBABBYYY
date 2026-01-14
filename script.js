function nextPage(pageId) {
    // Play music when she clicks a button
    const music = document.getElementById('bgMusic');
    music.play().catch(() => {});

    // Switch screen
    document.querySelectorAll('section').forEach(sec => sec.style.display = 'none');
    const next = document.getElementById(pageId);
    next.style.display = 'flex';

    // Clear and redraw 15 "MWAH" messages (3x increase)
    spawnMwahs();
}

function spawnMwahs() {
    const layer = document.getElementById('mwah-layer');
    layer.innerHTML = ''; 
    for(let i=0; i<15; i++) {
        const mwah = document.createElement('div');
        mwah.className = 'mwah-text';
        mwah.innerText = 'MWAHHHHHHHHHH I LOVE YOU SUNSHINE!';
        mwah.style.left = Math.random() * 80 + 5 + '%';
        mwah.style.top = Math.random() * 90 + 5 + '%';
        layer.appendChild(mwah);
    }
}

// Background Floating Hearts
function createHeart() {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

// Runaway "No" Button logic
const noBtn = document.getElementById('noBtn');
if (noBtn) {
    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        noBtn.style.position = 'fixed';
        noBtn.style.left = x + 'px';
        noBtn.style.top = y + 'px';
    });
}

// Initialize MWAHs for the first page
spawnMwahs();