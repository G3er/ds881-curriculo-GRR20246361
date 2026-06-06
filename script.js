// ==================== LANGUAGE SWITCHING ==================== 
let currentLanguage = localStorage.getItem('language') || 'pt';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize language
    setLanguage(currentLanguage);
    
    // Language button listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
            localStorage.setItem('language', lang);
        });
    });
});

function setLanguage(lang) {
    currentLanguage = lang;
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    
    // Update all translatable elements
    document.querySelectorAll('[data-pt]').forEach(element => {
        const ptText = element.getAttribute('data-pt');
        const enText = element.getAttribute('data-en');
        const translatedText = lang === 'pt' ? ptText : enText;
        
        if (element.tagName === 'A' || element.tagName === 'BUTTON') {
            // For links and buttons
            const childText = element.querySelector('span');
            if (childText) {
                childText.textContent = translatedText;
            } else {
                element.textContent = translatedText;
            }
        } else if (element.classList.contains('content-pt') || element.classList.contains('content-en')) {
            // Skip content divs - they're handled separately
        } else if (element.children.length > 0) {
            const textTarget = Array.from(element.children).find(child =>
                child.hasAttribute('data-pt')
            );

            if (textTarget) {
                textTarget.textContent = translatedText;
            }
        } else {
            element.textContent = translatedText;
        }
    });
    
    // Handle about section content
    const contentPt = document.querySelector('.content-pt');
    const contentEn = document.querySelector('.content-en');
    if (contentPt && contentEn) {
        if (lang === 'pt') {
            contentPt.style.display = 'block';
            contentEn.style.display = 'none';
        } else {
            contentPt.style.display = 'none';
            contentEn.style.display = 'block';
        }
    }
}

// ==================== SMOOTH HERO ANIMATIONS ====================
let nameElement = document.querySelector('.name');
let subtitleElement = document.querySelector('.subtitle');

window.addEventListener('DOMContentLoaded', () => {
    // Hero section animations with staggered timing
    setTimeout(() => {
        nameElement.classList.add('show');
        setTimeout(() => {
            subtitleElement.classList.add('show');
        }, 500);
    }, 800);
});

// ==================== SCROLL ANIMATIONS ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skill tags and cards for staggered animation
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.skill-category, .education-card, .achievement-card').forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });
});

// ==================== MOBILE MENU ==================== 
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar-links');
let menuLinks = document.querySelector('.menu');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuLinks.classList.toggle('active');
});

// Close menu when link clicked
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuLinks.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLL FOR ANCHORS ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ==================== ACTIVE NAVIGATION INDICATOR ==================== 
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== FORM SUBMISSION ==================== 
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Form will be submitted via Web3Forms
        console.log('Form submitted');
    });
}

// ==================== FLAPPY BIRD GAME (simple) ====================
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('flappyCanvas');
    const scoreEl = document.getElementById('gameScore');
    const bestScoreEl = document.getElementById('bestScore');
    if (!canvas || !scoreEl || !bestScoreEl) return;

    const ctx = canvas.getContext('2d');
    const cw = canvas.width;
    const ch = canvas.height;

    const gravity = 0.14;
    const jump = -4.6;
    const maxFallSpeed = 2.8;
    const pipeWidth = 36;
    const gap = 165;
    const pipeSpeed = 1.7;
    const pipeSpawnInterval = 150;
    const safeFramesBeforeFirstPipe = 240;

    let bird = { x: 60, y: ch / 2, r: 12, collisionR: 8, vel: 0 };
    let pipes = [];
    let frame = 0;
    let score = 0;
    let bestScore = Number(localStorage.getItem('flappyBestScore')) || 0;
    let started = false;
    let gameOver = false;
    let countdownValue = 0;
    let countdownTimer = null;

    function reset() {
        bird = { x: 60, y: ch / 2, r: 12, collisionR: 8, vel: 0 };
        pipes = [];
        frame = 0;
        score = 0;
        started = false;
        gameOver = false;
        countdownValue = 0;

        if (countdownTimer) {
            clearInterval(countdownTimer);
            countdownTimer = null;
        }

        updateScore();
    }

    function startCountdown() {
        if (countdownTimer || started) return;

        countdownValue = 3;
        bird.vel = 0;

        countdownTimer = setInterval(() => {
            countdownValue -= 1;

            if (countdownValue <= 0) {
                clearInterval(countdownTimer);
                countdownTimer = null;
                countdownValue = 0;
                started = true;
                bird.vel = jump;
            }
        }, 1000);
    }

    function spawnPipe() {
        const top = Math.floor(Math.random() * (ch - gap - 80)) + 40;
        pipes.push({ x: cw + 10, top: top, passed: false });
    }

    function updateScore() {
        scoreEl.textContent = score;
        if (score > bestScore) {
            bestScore = score;
            localStorage.setItem('flappyBestScore', String(bestScore));
        }
        bestScoreEl.textContent = bestScore;
    }

    function draw() {
        // background
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, cw, ch);

        // pipes
        ctx.fillStyle = '#064e55';
        pipes.forEach(p => {
            ctx.fillStyle = '#08323a';
            ctx.fillRect(p.x, 0, pipeWidth, p.top);
            ctx.fillRect(p.x, p.top + gap, pipeWidth, ch - (p.top + gap));
            // pipe border
            ctx.strokeStyle = 'rgba(99,102,241,0.15)';
            ctx.strokeRect(p.x, 0, pipeWidth, p.top);
            ctx.strokeRect(p.x, p.top + gap, pipeWidth, ch - (p.top + gap));
        });

        // bird
        ctx.beginPath();
        ctx.fillStyle = '#ffd166';
        ctx.arc(bird.x, bird.y, bird.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.closePath();

        // simple wing
        ctx.beginPath();
        ctx.fillStyle = '#ff9f1c';
        ctx.ellipse(bird.x - 2, bird.y - 2, 6, 3, Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.closePath();

        // UI hints
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(0, 0, cw, 28);
    }

    function loop() {
        frame++;

        if (started && !gameOver) {
            bird.vel += gravity;
            bird.vel = Math.min(bird.vel, maxFallSpeed);
            bird.y += bird.vel;

            if (frame > safeFramesBeforeFirstPipe && frame % pipeSpawnInterval === 0) {
                spawnPipe();
            }

            // move pipes
            for (let i = pipes.length - 1; i >= 0; i--) {
                const p = pipes[i];
                p.x -= pipeSpeed;

                // scoring
                if (!p.passed && p.x + pipeWidth < bird.x) {
                    p.passed = true;
                    score++;
                    updateScore();
                }

                // remove off-screen
                if (p.x + pipeWidth < 0) pipes.splice(i, 1);
            }

            // collisions: ground/ceiling
            if (bird.y + bird.collisionR > ch || bird.y - bird.collisionR < 0) {
                gameOver = true;
            }

            // collisions with pipes
            for (let p of pipes) {
                if (bird.x + bird.collisionR > p.x && bird.x - bird.collisionR < p.x + pipeWidth) {
                    if (bird.y - bird.collisionR < p.top || bird.y + bird.collisionR > p.top + gap) {
                        gameOver = true;
                    }
                }
            }
        }

        draw();

        // overlay text
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.textAlign = 'center';
        if (!started) {
            if (countdownValue > 0) {
                ctx.font = '600 42px Poppins, sans-serif';
                ctx.fillText(String(countdownValue), cw / 2, ch / 2 - 10);
                ctx.font = '12px Poppins, sans-serif';
                ctx.fillText('Prepare-se...', cw / 2, ch / 2 + 22);
            } else {
                ctx.font = '16px Poppins, sans-serif';
                ctx.fillText('Clique para começar', cw / 2, ch / 2 - 20);
                ctx.font = '12px Poppins, sans-serif';
                ctx.fillText('Clique ou pressione Espaço para pular', cw / 2, ch / 2);
            }
        }

        if (gameOver) {
            ctx.font = '600 16px Poppins, sans-serif';
            ctx.fillText('Game Over', cw / 2, ch / 2 - 8);
            ctx.font = '12px Poppins, sans-serif';
            ctx.fillText('Clique para reiniciar', cw / 2, ch / 2 + 16);
        }

        requestAnimationFrame(loop);
    }

    // input
    canvas.addEventListener('click', () => {
        if (gameOver) {
            reset();
            startCountdown();
            return;
        }
        if (!started) {
            startCountdown();
            return;
        }
        bird.vel = jump;
    });

    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            if (gameOver) {
                reset();
                startCountdown();
                return;
            }
            if (!started) {
                startCountdown();
                return;
            }
            bird.vel = jump;
        }
    });

    // initialize
    reset();
    loop();
});
