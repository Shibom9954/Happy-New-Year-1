const startButton = document.getElementById('startButton');
const popupContainer = document.getElementById('popupContainer');
const popupMessage = document.getElementById('popupMessage');
const choiceButtons = document.getElementById('choiceButtons');
const finalMessageCard = document.getElementById('finalMessageCard');
const mainCard = document.querySelector('.main-card');
const emojiShower = document.getElementById('emojiShower');

let currentStep = 0;

// Define your interactive steps and choices here
const storySteps = [
    {
        message: "Meri jaan.....kya tum tayyar ho ek jaadui safar ke liye........jo hamare iss bonding ko naye saal tak le jayega? ✨",
        choices: [
            { text: "Hamesha ready! 🥰", next: 1 },
            { text: "Tumhare saath kahi bhi! 💖", next: 1 }
        ]
    },
    {
        message: "Achha batao....hamara sabse pasandida pal kon sa hai jo tumhe sabse zada yaad aata hai? 🤔",
        choices: [
            { text: "Jab hum pehli baar mile the... 🥺", next: 2 },
            { text: "Jab tumne mujhe surprise diya tha... 🎁", next: 2 }
        ]
    },
    {
        message: "Naye saal mein tum mujhse kya expect karti ho? Koi ek wish jo main poori kar sakuu... 🧚‍♀️",
        choices: [
            { text: "Bas tumhara pyaar aur saath... 🫂", next: 3 },
            { text: "Ek romantic trip... ✈️", next: 3 }
        ]
    },
    {
        message: "Agar humara pyaar ek song hota, toh uska title kya hota? 🎶",
        choices: [
            { text: "Endless Love ❤️", next: 4 },
            { text: "Pyaar Humara Amar Rahega ♾️", next: 4 }
        ]
    },
    {
        message: "Mujhe pta hai ki tum iss bonding ko frienship mante ho....definitely i appreciate it....fir bhi Ek aakhri sawal... Kya tum mujhse utna hi pyaar karti ho jitna main tumse karta hoon? 💖",
        choices: [
            { text: "Beshaq! Tumse zyada! 😍", next: 'end' },
            { text: "Tum soch bhi nahi sakte kitna! 😘", next: 'end' }
        ]
    }
];

startButton.addEventListener('click', () => {
    mainCard.classList.add('hidden'); // Hide the initial card
    popupContainer.classList.add('active');
    loadStep(currentStep);
});

function loadStep(stepIndex) {
    if (stepIndex === 'end') {
        showFinalMessage();
        return;
    }

    const step = storySteps[stepIndex];
    popupMessage.textContent = step.message;
    choiceButtons.innerHTML = ''; // Clear previous choices

    step.choices.forEach(choice => {
        const button = document.createElement('button');
        button.textContent = choice.text;
        button.addEventListener('click', () => handleChoice(choice.next));
        choiceButtons.appendChild(button);
    });
}

function handleChoice(nextStep) {
    currentStep = nextStep;
    if (currentStep === 'end') {
        popupContainer.classList.remove('active');
        showFinalMessage();
    } else {
        loadStep(currentStep);
    }
}

function showFinalMessage() {
    finalMessageCard.classList.remove('hidden');
    // Trigger fireworks and emoji shower
    startFireworks();
    startEmojiShower();
}

// ----------------------------------------------------------------------
// Fireworks Animation (Canvas based) - From previous example, slightly adjusted
// ----------------------------------------------------------------------
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const hue = 300; // Pink/Purple hue

function Particle(x, y, hue) {
    this.x = x;
    this.y = y;
    this.speedX = Math.random() * 6 - 3;
    this.speedY = Math.random() * 6 - 3;
    this.size = Math.random() * 4 + 2;
    this.color = `hsl(${hue}, 100%, 50%)`;
    this.alpha = 1;
    this.gravity = 0.05;
    this.friction = 0.99;
}

Particle.prototype.update = function() {
    this.speedX *= this.friction;
    this.speedY *= this.friction;
    this.speedY += this.gravity;
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha -= 0.015;
}

Particle.prototype.draw = function() {
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
}

function createParticles(x, y) {
    let particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(x, y, hue + Math.random() * 50 - 25)); // Slight hue variation
    }
}

function animateFireworks() {
    requestAnimationFrame(animateFireworks);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].alpha <= 0.05) {
            particles.splice(i, 1);
            i--;
        }
    }
}

let fireworksInterval;
function startFireworks() {
    if (fireworksInterval) clearInterval(fireworksInterval); // Clear any existing interval
    fireworksInterval = setInterval(() => {
        createParticles(Math.random() * canvas.width, Math.random() * canvas.height * 0.7); // Limit height
    }, 500); // Create new bursts every 0.5 seconds
    animateFireworks();
}


// ----------------------------------------------------------------------
// Emoji Shower
// ----------------------------------------------------------------------
const emojis = ['❤️', '💖', '🥰', '😘', '✨', '🌟', '🥂', '💍'];

function startEmojiShower() {
    const emojiInterval = setInterval(() => {
        const emoji = document.createElement('span');
        emoji.classList.add('floating-emoji');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.fontSize = Math.random() * 2 + 1 + 'rem'; // 1 to 3rem
        emoji.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5 to 10 seconds
        emoji.style.animationDelay = Math.random() * 2 + 's'; // Delay for staggered effect
        emojiShower.appendChild(emoji);

        emoji.addEventListener('animationend', () => {
            emoji.remove();
        });
    }, 200); // Create an emoji every 200ms

    // Add CSS for floating-emoji dynamically if not already present
    if (!document.querySelector('style#emoji-animation-style')) {
        const styleTag = document.createElement('style');
        styleTag.id = 'emoji-animation-style';
        styleTag.innerHTML = `
            .floating-emoji {
                position: fixed;
                bottom: -50px; /* Start below the viewport */
                opacity: 0;
                pointer-events: none;
                animation: floatAndFade ease-in forwards;
                z-index: 101; /* Above other elements */
            }

            @keyframes floatAndFade {
                0% {
                    transform: translateY(0) scale(1);
                    opacity: 0;
                }
                20% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-120vh) scale(1.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styleTag);
    }

    // Stop emoji shower after some time (e.g., 30 seconds)
    setTimeout(() => clearInterval(emojiInterval), 30000); 
}

// Adjust canvas size on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Initial call for fireworks animation loop
animateFireworks();