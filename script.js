// Header scroll effect
const header = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Random Game Button Logic
const randomGameBtn = document.getElementById('randomGameBtn');
const gameCards = document.querySelectorAll('.game-card');

randomGameBtn.addEventListener('click', () => {
    // Add a quick pulse animation to the button
    randomGameBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        randomGameBtn.style.transform = '';
    }, 150);

    if (gameCards.length > 0) {
        // Pick a random game card
        const randomIndex = Math.floor(Math.random() * gameCards.length);
        const randomCard = gameCards[randomIndex];

        // Scroll to the random game
        randomCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Simulate a hover effect temporarily
        randomCard.style.transform = 'translateY(-8px)';
        randomCard.style.borderColor = 'var(--accent-cyan)';
        randomCard.style.boxShadow = '0 10px 30px rgba(0, 240, 255, 0.15), 0 0 15px rgba(0, 240, 255, 0.1)';

        setTimeout(() => {
            // Reset styles to allow CSS hover to take over again
            randomCard.style.transform = '';
            randomCard.style.borderColor = '';
            randomCard.style.boxShadow = '';
        }, 1500);
    }
});

// Mobile menu toggle (simple version)
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
mobileMenuToggle.addEventListener('click', () => {
    // For a production app this would toggle a mobile nav menu
    alert('Mobile menu clicked! (To be implemented)');
});

// Game Overlay Logic
const gameOverlay = document.getElementById('game-container');
const closeGameBtn = document.getElementById('close-game-btn');
const gameIframe = document.getElementById('game-iframe');
const gameGrid = document.getElementById('gameGrid');

// Use event delegation on the grid to handle any game card clicks
gameGrid.addEventListener('click', (e) => {
    // Find the closest game card that was clicked
    const card = e.target.closest('.game-card');
    if (!card) return; // If we didn't click inside a card, ignore

    // Optional: Only trigger if the play button was clicked inside the card
    // const playBtn = e.target.closest('.play-btn');
    // if (!playBtn) return;

    const gameName = card.querySelector('h3').innerText;
    console.log('Game Loading...');

    // Change Play button state temporarily
    const btn = card.querySelector('.play-btn');
    if (btn) {
        btn.innerText = 'Loading...';
        btn.style.opacity = '0.8';
    }

    setTimeout(() => {
        // Load the specific game for this card
        const gameUrl = card.getAttribute('data-game-url') || 'https://www.google.com/logos/2010/pacman10-i.html';
        gameIframe.src = gameUrl;
        gameOverlay.classList.add('active');

        // Reset button state
        if (btn) {
            btn.innerText = 'Play Now';
            btn.style.opacity = '1';
        }
    }, 500);
});

closeGameBtn.addEventListener('click', () => {
    gameOverlay.classList.remove('active');
    // Clear iframe source to stop game/audio after transition
    setTimeout(() => {
        gameIframe.src = '';
    }, 300);
});
