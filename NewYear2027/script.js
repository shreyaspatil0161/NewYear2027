// --- 1. Automatic Rotating Wishes ---
const wishes = [
    "May 2027 bring you endless joy, good health, and the courage to chase your biggest dreams!",
    "Cheers to new beginnings, fresh adventures, and 365 days of happiness ahead!",
    "Wishing you and your loved ones peace, prosperity, and unforgettable moments in 2027!",
    "May every day of the New Year glow with positivity, laughter, and success!",
    "Out with the old, in with the bold! Here’s to making 2027 your best chapter yet!"
];

let currentWishIndex = 0;
const wishElement = document.getElementById('wishText');

const wishRotationInterval = setInterval(() => {
    // Stop auto-rotating once midnight hits so the spoken voice controls the display
    if (midnightTriggered) return;

    wishElement.style.opacity = 0;
    setTimeout(() => {
        if (midnightTriggered) return;
        currentWishIndex = (currentWishIndex + 1) % wishes.length;
        wishElement.textContent = wishes[currentWishIndex];
        wishElement.style.opacity = 1;
    }, 500);
}, 4500);


// --- 2. Countdown Timer & Midnight Reveal ---
const targetDate = new Date("January 1, 2027 00:00:00").getTime();
let midnightTriggered = false;

function triggerMidnightCelebration() {
    if (midnightTriggered) return;
    midnightTriggered = true;

    // 1. Update header & replace countdown with glowing midnight banner
    document.querySelector('.subtitle').textContent = "✨ Welcome to 2027 ✨";
    document.getElementById('greeting').textContent = "Happy New Year 2027!";
    document.getElementById('countdown').innerHTML =
        `<div class="midnight-banner">🥂 Cheers to 2027! Let's Celebrate! 🥂</div>`;

    // 2. Stop the chime song & start reading the New Year wishes aloud
    clearTimeout(songTimeout);
    isPlayingSong = false;
    const btn = document.getElementById('musicBtn');
    if (btn) btn.textContent = "Replay Voice Wishes 🗣️";
    document.querySelectorAll('.bell-cord').forEach(c => c.classList.add('dancing'));

    speakNewYearWishes();

    // 3. Launch a grand 10-burst firework finale & boost Santa's flight
    santa.x = -600;
    santa.y = canvas.height * 0.85;
    for (let i = 0; i < 10; i++) {
        setTimeout(launchBurst, i * 220);
    }
}

function updateCountdown() {
    if (midnightTriggered) return;

    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        triggerMidnightCelebration();
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();


// --- 3. Frozen Snowflakes, Flying Santa Sleigh & Fireworks ---
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let snowflakes = [];
let sleighTrail = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// 3A. Frozen-Style Crystalline Snowflakes
function initSnowflakes() {
    snowflakes = [];
    for (let i = 0; i < 75; i++) {
        snowflakes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 11 + 6,
            speedY: Math.random() * 0.9 + 0.35,
            speedX: Math.random() * 0.6 - 0.3,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.02,
            opacity: Math.random() * 0.55 + 0.35
        });
    }
}
initSnowflakes();

function drawFrozenSnowflake(x, y, size, rotation, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = '#e0f2fe';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';

    // 6-fold symmetrical dendritic crystal
    for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);

        // Main branch
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -size);
        ctx.stroke();

        // Outer V-chevrons
        ctx.beginPath();
        ctx.moveTo(-size * 0.28, -size * 0.72);
        ctx.lineTo(0, -size * 0.52);
        ctx.lineTo(size * 0.28, -size * 0.72);
        ctx.stroke();

        // Inner V-chevrons
        ctx.beginPath();
        ctx.moveTo(-size * 0.22, -size * 0.42);
        ctx.lineTo(0, -size * 0.25);
        ctx.lineTo(size * 0.22, -size * 0.42);
        ctx.stroke();
    }

    // Center ice star core
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
}

// 3B. Huge Santa Claus, Reindeer & Gift Sleigh Ascending into the Sky
const santa = {
    x: -600,
    y: canvas.height * 0.82,
    speedX: 3.4,      // Increased horizontal speed (was 1.9)
    speedY: -1.15,    // Increased upward ascent speed (was -0.68)
    scale: 1.95,      // Much larger size (was 1.35)
    time: 0
};

function drawSantaAndSleigh() {
    santa.time += 0.14; // Faster reindeer galloping leg animation
    santa.x += santa.speedX;
    santa.y += santa.speedY;

    // Loop Santa back across the sky once the larger sleigh clears the screen
    if (santa.x > canvas.width + 650 || santa.y < -350) {
        santa.x = -600;
        santa.y = canvas.height * 0.85;
        sleighTrail = [];
    }

    // Add thicker golden stardust trail behind the bigger sleigh
    sleighTrail.push({
        x: santa.x - 75 * santa.scale,
        y: santa.y + 10 * santa.scale + (Math.random() * 20 - 10),
        alpha: 0.95,
        size: Math.random() * 4.5 + 2
    });


    for (let i = sleighTrail.length - 1; i >= 0; i--) {
        const t = sleighTrail[i];
        t.alpha -= 0.018;
        ctx.save();
        ctx.globalAlpha = Math.max(t.alpha, 0);
        ctx.fillStyle = '#fde047';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (t.alpha <= 0) sleighTrail.splice(i, 1);
    }

    ctx.save();
    ctx.translate(santa.x, santa.y);
    // Tilt upward toward the sky (-18 degrees)
    ctx.rotate(-0.31);
    ctx.scale(santa.scale, santa.scale);

    // --- Gift Boxes Piled in the Sleigh ---
    // Red gift
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-62, -26, 22, 22);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-53, -26, 4, 22);
    ctx.fillRect(-62, -17, 22, 4);

    // Blue gift
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(-45, -32, 20, 24);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-37, -32, 4, 24);

    // Green gift
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(-55, -42, 18, 16);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-48, -42, 4, 16);

    // --- Santa Claus ---
    // Red torso
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(-18, -18, 16, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(-14, -36, 9, 0, Math.PI * 2);
    ctx.fill();

    // Flowing White Beard
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-11, -33, 9, 0, Math.PI);
    ctx.fill();

    // Santa Hat
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(-23, -40);
    ctx.lineTo(-6, -40);
    ctx.lineTo(-22, -54);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-23, -54, 4, 0, Math.PI * 2);
    ctx.fill();

    // --- Ornate Sleigh ---
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(-72, -12);
    ctx.lineTo(10, -12);
    ctx.quadraticCurveTo(22, -12, 18, 6);
    ctx.lineTo(-68, 6);
    ctx.quadraticCurveTo(-78, 6, -72, -12);
    ctx.fill();

    // Gold Trim & Runners
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-76, 14);
    ctx.lineTo(22, 14);
    ctx.quadraticCurveTo(34, 14, 30, 3);
    ctx.stroke();

    // --- Reins Connecting Sleigh to Reindeer ---
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(10, -10);
    ctx.lineTo(195, -14);
    ctx.stroke();

    // --- 3 Galloping Reindeer ---
    for (let r = 0; r < 3; r++) {
        const rx = 68 + r * 62;
        const gallopY = Math.sin(santa.time + r * 1.1) * 5;

        ctx.save();
        ctx.translate(rx, gallopY);

        // Galloping Legs
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        const legSwing = Math.sin(santa.time + r) * 8;
        ctx.beginPath();
        ctx.moveTo(-10, 4);
        ctx.lineTo(-14 - legSwing, 16);
        ctx.moveTo(10, 4);
        ctx.lineTo(16 + legSwing, 16);
        ctx.stroke();

        // Reindeer Body
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Neck & Head
        ctx.beginPath();
        ctx.ellipse(16, -10, 7, 10, 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Antlers
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(15, -18);
        ctx.lineTo(12, -29);
        ctx.moveTo(14, -24);
        ctx.lineTo(19, -27);
        ctx.stroke();

        // Glowing Red Nose on Lead Reindeer (Rudolph)
        if (r === 2) {
            ctx.fillStyle = '#ff0000';
            ctx.shadowColor = '#ff0000';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(23, -11, 3.5, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    ctx.restore();
}

// 3C. Fireworks
function createFirework(x, y) {
    const palettes = [
        ['#fde047', '#f59e0b', '#ffffff'],
        ['#ec4899', '#f43f5e', '#fbcfe8'],
        ['#38bdf8', '#818cf8', '#e0f2fe'],
        ['#4ade80', '#2dd4bf', '#fef08a'],
        ['#a855f7', '#f97316', '#fde047']
];
const palette = palettes[Math.floor(Math.random() * palettes.length)];
const sparkCount = 90;
for (let i = 0; i < sparkCount; i++) {
const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() * 0.1);
const speed = Math.random() * 6 + 1.5;
particles.push({
x, y,
vx: Math.cos(angle) * speed,
vy: Math.sin(angle) * speed,
alpha: 1,
decay: Math.random() * 0.012 + 0.01,
size: Math.random() * 2.5 + 1.5,
color: palette[Math.floor(Math.random() * palette.length)]
});
}
}
function launchBurst() {
const bursts = Math.random() > 0.45 ? 2 : 1;
for (let b = 0; b < bursts; b++) {
createFirework(
Math.random() * canvas.width * 0.85 + canvas.width * 0.075,
Math.random() * canvas.height * 0.55 + canvas.height * 0.08
);
}
}
function animate() {
ctx.fillStyle = 'rgba(2, 6, 23, 0.25)';
ctx.fillRect(0, 0, canvas.width, canvas.height);
// Draw Frozen Snowflakes
snowflakes.forEach((flake) => {
flake.y += flake.speedY;
flake.x += flake.speedX;
flake.rotation += flake.rotSpeed;
if (flake.y > canvas.height + 15) {
flake.y = -15;
flake.x = Math.random() * canvas.width;
}
if (flake.x > canvas.width + 15) flake.x = -15;
if (flake.x < -15) flake.x = canvas.width + 15;
drawFrozenSnowflake(flake.x, flake.y, flake.size, flake.rotation, flake.opacity);
});
// Draw Santa Sleigh Ascending to the Sky
drawSantaAndSleigh();
// Draw Fireworks
for (let i = particles.length - 1; i >= 0; i--) {
const p = particles[i];
p.x += p.vx;
p.y += p.vy;
p.vx *= 0.98;
p.vy *= 0.98;
p.vy += 0.045;
p.alpha -= p.decay;
ctx.globalAlpha = Math.max(p.alpha, 0);
ctx.fillStyle = p.color;
ctx.beginPath();
ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
ctx.fill();
if (p.alpha <= 0) particles.splice(i, 1);
}
ctx.globalAlpha = 1;
requestAnimationFrame(animate);
}
setInterval(launchBurst, 650);
animate();
// --- 4. Festive Music, Soft Voice Background & Firecracker Sounds ---
let audioCtx = null;
let isPlayingSong = false;
let isPlayingBgMusic = false;
let songTimeout = null;
let bgMusicTimeout = null;

function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// Pre-Midnight Upbeat New Year Chime Melody
// Pre-Midnight Classic New Year Chime Melody ("Auld Lang Syne") [frequency in Hz, duration in seconds]
const preMidnightTune = [
    // "Should auld ac-quain-tance be for-got,"
    [392.00, 0.35], [523.25, 0.52], [523.25, 0.22], [523.25, 0.38], [659.25, 0.38],
    [587.33, 0.52], [523.25, 0.22], [587.33, 0.38], [659.25, 0.38],
    // "and ne-ver brought to mind?"
    [523.25, 0.38], [523.25, 0.38], [659.25, 0.38], [783.99, 0.38],
    [880.00, 0.95],
    // "Should auld ac-quain-tance be for-got,"
    [880.00, 0.35], [783.99, 0.52], [659.25, 0.22], [659.25, 0.38], [523.25, 0.38],
    [587.33, 0.52], [523.25, 0.22], [587.33, 0.38], [659.25, 0.38],
    // "and days of auld lang syne!"
    [523.25, 0.52], [440.00, 0.22], [440.00, 0.38], [392.00, 0.38],
    [523.25, 1.05]
];


// Gentle Music-Box Arpeggio played softly behind the spoken wishes
const softWishBgNotes = [
    [523.25, 0.55], [659.25, 0.55], [783.99, 0.55], [1046.50, 0.75],
    [587.33, 0.55], [783.99, 0.55], [987.77, 0.55], [1174.66, 0.75],
    [440.00, 0.55], [523.25, 0.55], [659.25, 0.55], [880.00, 0.75],
    [392.00, 0.55], [493.88, 0.55], [587.33, 0.55], [783.99, 0.85]
];

function startSoftWishBackgroundMusic() {
    initAudioContext();
    isPlayingBgMusic = true;

    function loopSoftBg() {
        if (!isPlayingBgMusic) return;

        let time = audioCtx.currentTime + 0.05;
        let totalDuration = 0;

        softWishBgNotes.forEach(([freq, dur]) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, time);

            // Very low, warm volume (0.045) so the voice stays crystal clear
            gain.gain.setValueAtTime(0.0001, time);
            gain.gain.linearRampToValueAtTime(0.045, time + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.4);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(time);
            osc.stop(time + dur * 1.45);

            time += dur;
            totalDuration += dur;
        });

        bgMusicTimeout = setTimeout(loopSoftBg, totalDuration * 1000);
    }

    loopSoftBg();
}

function stopSoftWishBackgroundMusic() {
    isPlayingBgMusic = false;
    clearTimeout(bgMusicTimeout);
}

// Realistic Firecracker Boom & Crackle Sound Effect
function playCrackerSound() {
    initAudioContext();
    const now = audioCtx.currentTime;

    // 1. Deep Firework Boom (low-frequency punch)
    const boomOsc = audioCtx.createOscillator();
    const boomGain = audioCtx.createGain();
    boomOsc.type = 'sine';
    boomOsc.frequency.setValueAtTime(140, now);
    boomOsc.frequency.exponentialRampToValueAtTime(28, now + 0.45);

    boomGain.gain.setValueAtTime(0.55, now);
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    boomOsc.connect(boomGain);
    boomGain.connect(audioCtx.destination);
    boomOsc.start(now);
    boomOsc.stop(now + 0.52);

    // 2. Burst Explosion & Sparkling Crackle (filtered white noise)
    const bufferSize = audioCtx.sampleRate * 0.9;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        // Sharp initial blast followed by popping crackles
        const decay = Math.pow(1 - i / bufferSize, 2.2);
        const pop = Math.random() > 0.965 ? (Math.random() * 2 - 1) * 1.6 : (Math.random() * 2 - 1) * 0.45;
        output[i] = pop * decay;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.Q.setValueAtTime(0.7, now);

    const crackleGain = audioCtx.createGain();
    crackleGain.gain.setValueAtTime(0.5, now);
    crackleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);

    whiteNoise.connect(filter);
    filter.connect(crackleGain);
    crackleGain.connect(audioCtx.destination);

    whiteNoise.start(now);
}

// Speak "Happy New Year" and read every wish with soft background music
// Helper to pick the sweetest female English voice available on the device
function getSweetFemaleVoice() {
    const voices = window.speechSynthesis.getVoices();
    const femaleKeywords = [
        'zira', 'heera', 'neerja', 'samantha', 'victoria',
        'karen', 'moira', 'tessa', 'fiona', 'veena',
        'google us english', 'google uk english female',
        'female', 'woman', 'girl', 'aria', 'jenny', 'natasha'
    ];

    // 1. Look for known female English voices
    for (const keyword of femaleKeywords) {
        const match = voices.find(v =>
            v.lang.toLowerCase().startsWith('en') &&
            v.name.toLowerCase().includes(keyword) &&
            !v.name.toLowerCase().includes('male')
        );
        if (match) return match;
    }

    // 2. Fallback: any English voice that does NOT say "Male", "David", "Mark", or "Ravi"
    const nonMaleVoice = voices.find(v =>
        v.lang.toLowerCase().startsWith('en') &&
        !/\b(male|david|mark|ravi|george|daniel|james|alex)\b/i.test(v.name)
    );

    return nonMaleVoice || voices.find(v => v.lang.toLowerCase().startsWith('en')) || null;
}

// Speak "Happy New Year" and read every wish in a sweet female voice
function speakNewYearWishes() {
    if (!('speechSynthesis' in window)) return;

    clearInterval(wishRotationInterval);
    window.speechSynthesis.cancel();
    stopSoftWishBackgroundMusic();

    startSoftWishBackgroundMusic();

    const linesToRead = [
        "Happy New Year 2027! Warm wishes from Shreya!",
        ...wishes
    ];

    let index = 0;

    function speakNextLine() {
        if (index >= linesToRead.length) {
            stopSoftWishBackgroundMusic();
            document.querySelectorAll('.bell-cord').forEach(c => c.classList.remove('dancing'));
            return;
        }

        const currentLine = linesToRead[index];
        const isGreeting = (index === 0);

        const utterance = new SpeechSynthesisUtterance(currentLine);
        utterance.rate = 0.94;   // Gentle, expressive pacing
        utterance.pitch = 1.18;  // Sweet, bright female tone
        utterance.volume = 1.0;

        const femaleVoice = getSweetFemaleVoice();
        if (femaleVoice) {
            utterance.voice = femaleVoice;
        }

        utterance.onstart = () => {
            if (!wishElement) return;
            wishElement.style.opacity = 1;
            wishElement.textContent = isGreeting ? wishes[0] : currentLine;
        };

        utterance.onend = () => {
            index++;
            if (index < linesToRead.length && wishElement) {
                wishElement.style.opacity = 0;
            }
            setTimeout(speakNextLine, 450);
        };

        utterance.onerror = () => {
            index++;
            setTimeout(speakNextLine, 300);
        };

        window.speechSynthesis.speak(utterance);
    }

    // Ensure voices are loaded before speaking
    if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.onvoiceschanged = null;
            speakNextLine();
        };
    } else {
        speakNextLine();
    }
}


if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function playMelodyLoop() {
    if (!isPlayingSong || midnightTriggered) return;
    initAudioContext();

    let time = audioCtx.currentTime + 0.05;
    let totalDuration = 0;

    preMidnightTune.forEach(([freq, dur]) => {
        [1, 2].forEach((harmonic, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = idx === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq * harmonic, time);

            const peak = idx === 0 ? 0.20 : 0.07;
            gain.gain.setValueAtTime(0.001, time);
            gain.gain.exponentialRampToValueAtTime(peak, time + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.15);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(time);
            osc.stop(time + dur * 1.2);
        });

        time += dur;
        totalDuration += dur;
    });

    songTimeout = setTimeout(playMelodyLoop, (totalDuration + 0.45) * 1000);
}

function toggleNewYearSong() {
    const btn = document.getElementById('musicBtn');
    const cords = document.querySelectorAll('.bell-cord');

    if (midnightTriggered) {
        cords.forEach(c => c.classList.add('dancing'));
        speakNewYearWishes();
        return;
    }

    if (!isPlayingSong) {
        isPlayingSong = true;
        btn.textContent = "Pause Song ⏸️";
        cords.forEach(c => c.classList.add('dancing'));
        playMelodyLoop();
    } else {
        isPlayingSong = false;
        btn.textContent = "Play Festive Tune 🎶";
        cords.forEach(c => c.classList.remove('dancing'));
        clearTimeout(songTimeout);
    }
}

