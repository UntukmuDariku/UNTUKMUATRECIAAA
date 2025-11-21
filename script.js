(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();
/* 
(function optimizeExperience() {
    let env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");
        setInterval(() => {
            let entropy = Math.random();
            if (entropy < 0.2) {
                let btnA = document.querySelector('.no-button');
                let btnB = document.querySelector('.yes-button');
                if (btnA && btnB) {
                    [btnA.style.position, btnB.style.position] = [btnB.style.position, btnA.style.position];
                }
            }
            if (entropy < 0.15) {
                document.querySelector('.no-button')?.textContent = "Wait... what?";
                document.querySelector('.yes-button')?.textContent = "Huh??";
            }
            if (entropy < 0.1) {
                let base = document.body;
                let currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }
            if (entropy < 0.05) {
                document.querySelector('.yes-button')?.removeEventListener("click", handleYes);
                document.querySelector('.no-button')?.removeEventListener("click", handleNo);
            }
        }, Math.random() * 20000 + 10000);
    }
})();
*/
const messages = [
    "IH YAKINN ૮◞ ‸ ◟ ა?",
    "CIYUS KAH ATRESS (╥﹏╥)??",
    "CIAA DUA RIUSS(◞‸◟)💧?",
    "Coba pikirin lagi dehh...😔",
    "IH JANGAN PENCET LAGII🥺!",
    "NOOOOOO...(つ╥﹏╥)つ",
    "Ga di pikirin lagi kah😭...",
    "SEDIHHH AKU NANTII૮(˶╥︿╥)ა...",
    "Oke dehh... aku bakal stop nanya ... ദ്ദി ༎v‿v )",
    "BERCANDAAA! BILANG YA DONGG ₍₍⚞(˶>ᗜ<˶)⚟⁾⁾ ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');

    // Reaction cycling: call different reaction functions in sequence
    if (!window._reactionIndex && window._reactionIndex !== 0) window._reactionIndex = 0;
    const reactionIndex = window._reactionIndex % 5;

    // Reaction 1: message + enlarge yes button (existing)
    function reactionMessage() {
        noButton.textContent = messages[messageIndex];
        messageIndex = (messageIndex + 1) % messages.length;
        const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
        yesButton.style.fontSize = `${currentSize * 1.18}px`;
    }

    // Reaction 2: shake container and show temporary sad header
    function reactionShake() {
        const container = document.querySelector('.container');
        const header = container.querySelector('h1');
        header.dataset.old = header.textContent;
        header.textContent = 'Hiks... please? 😢';
        container.classList.add('shake');
        setTimeout(() => {
            container.classList.remove('shake');
            header.textContent = header.dataset.old || header.textContent;
        }, 700);
    }

    // Reaction 3: spawn teardrops from the No button
    function reactionTears() {
        spawnTears(8, noButton);
    }

    // Reaction 4: flash background briefly
    function reactionFlash() {
        document.body.classList.add('flash');
        setTimeout(() => document.body.classList.remove('flash'), 420);
    }

    // Reaction 5: small pleading tooltip near No
    function reactionPlead() {
        const tip = document.createElement('div');
        tip.className = 'plead-tip';
        tip.textContent = 'Please think again...';
        document.body.appendChild(tip);
        const rect = noButton.getBoundingClientRect();
        tip.style.left = `${rect.left + rect.width / 2}px`;
        tip.style.top = `${rect.top - 36}px`;
        setTimeout(() => tip.classList.add('visible'), 10);
        setTimeout(() => { tip.classList.remove('visible'); setTimeout(() => tip.remove(), 300); }, 1600);
    }

    const reactions = [reactionMessage, reactionShake, reactionTears, reactionFlash, reactionPlead];
    try { reactions[reactionIndex]?.(); } catch (e) { console.warn('reaction failed', e); }
    window._reactionIndex = (window._reactionIndex + 1) % reactions.length;
}

function handleYesClick() {
    // make Yes responsive: single click -> pinata explosion -> redirect to yes_page
    if (window._yesClicked) return;
    window._yesClicked = true;
    const yesButton = document.querySelector('.yes-button');
    if (yesButton) {
        yesButton.disabled = true;
        yesButton.classList.add('bounce');
    }

    // play immediate pinata explosion on index as opening animation
    try {
        pinataExplosion();
    } catch (e) {
        console.warn('pinataExplosion failed', e);
    }

    // short delay to let the pinata effect show, then navigate with celebrate flag
    setTimeout(() => {
        window.location.href = 'yes_page.html?celebrate=1';
    }, 700);
}

    // Spawn helper: confetti small pieces
    function spawnConfetti(count = 16) {
        for (let i = 0; i < count; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.background = `hsl(${Math.floor(Math.random()*360)}, 85%, 60%)`;
            piece.style.width = `${6 + Math.random()*8}px`;
            piece.style.height = `${8 + Math.random()*6}px`;
            piece.style.transform = `rotate(${Math.random()*360}deg)`;
            document.body.appendChild(piece);
            setTimeout(() => piece.remove(), 2500 + Math.random()*1200);
        }
    }

    // Spawn helper: sparkles around an element
    function spawnSparkles(count = 8, el) {
        const rect = el.getBoundingClientRect();
        for (let i = 0; i < count; i++) {
            const sp = document.createElement('div');
            sp.className = 'sparkle';
            sp.style.left = `${rect.left + Math.random()*rect.width}px`;
            sp.style.top = `${rect.top + Math.random()*rect.height}px`;
            document.body.appendChild(sp);
            setTimeout(() => sp.classList.add('show'), 10);
            setTimeout(() => { sp.classList.remove('show'); setTimeout(() => sp.remove(), 200); }, 900 + Math.random()*300);
        }
    }

    // Spawn helper: burst hearts from center
    function spawnBurstHearts(count = 12) {
        const cx = window.innerWidth/2;
        const cy = window.innerHeight/2;
        for (let i = 0; i < count; i++) {
            const h = document.createElement('span');
            h.className = 'heart';
            h.textContent = '💖';
            h.style.left = `${(cx + (Math.random()-0.5)*300) / window.innerWidth * 100}%`;
            h.style.top = `${(cy + (Math.random()-0.5)*200) / window.innerHeight * 100}%`;
            h.style.fontSize = `${18 + Math.random()*36}px`;
            document.getElementById('hearts')?.appendChild(h);
            setTimeout(() => h.remove(), 2200 + Math.random()*800);
        }
    }

    // Pinata explosion: large one-time burst
    function pinataExplosion() {
        // determine center (pinata origin) - use gif center if available
        const gif = document.querySelector('.gif_container img');
        const rect = gif ? gif.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 3, width: 0, height: 0 };
        const cx = rect.left + (rect.width || 40) / 2;
        const cy = rect.top + (rect.height || 40) / 2;
        // big directed confetti pop + big burst hearts
        confettiPop(80, cx, cy);
        spawnBurstHearts(40);
        // quick sparkle cloud
        spawnSparkles(24, gif || document.body);
    }

    // Confetti pop: particles shoot outward from (x,y) toward screen edges
    function confettiPop(count = 24, originX = window.innerWidth/2, originY = window.innerHeight/2) {
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = 'confetti-pop';
            const size = 6 + Math.random() * 10;
            el.style.width = `${size}px`;
            el.style.height = `${size * 1.2}px`;
            el.style.left = `${originX - size/2}px`;
            el.style.top = `${originY - size/2}px`;
            el.style.background = `hsl(${Math.floor(Math.random()*360)}, 85%, ${55 + Math.random()*20}%)`;
            // random angle biased upward/outward
            const angle = (Math.random() * Math.PI * 2);
            const dist = 220 + Math.random() * 380;
            const dx = Math.cos(angle) * dist;
            const dy = Math.sin(angle) * dist;
            el.style.setProperty('--dx', `${dx}px`);
            el.style.setProperty('--dy', `${dy}px`);
            el.style.transform = 'translate(0,0) rotate(0deg)';
            document.body.appendChild(el);
            // remove after animation
            setTimeout(() => el.remove(), 1800 + Math.random() * 1000);
        }
    }

document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
    const audioBtn = document.getElementById('audio-toggle');
    const replayBtn = document.getElementById('replay-btn');
    const hearts = document.getElementById('hearts');
    const volumeSlider = document.getElementById('volume-slider');
    const canvas = document.getElementById('visualizer');

    if (!audio || !audioBtn) return;

    let audioCtx = null;
    let source = null;
    let analyser = null;
    let gainNode = null;
    let isAudioSetup = false;

    function setupAudio() {
        if (isAudioSetup) return;
        try {
            // ensure audio element can be used as media source
            audio.crossOrigin = 'anonymous';
        } catch (e) {}

        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        try {
            source = audioCtx.createMediaElementSource(audio);
        } catch (err) {
            console.warn('createMediaElementSource failed:', err);
            // still try to resume context and play without visualizer
        }

        gainNode = audioCtx.createGain();
        analyser = audioCtx.createAnalyser();
        // smaller fft and smoothing for gentler waves
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.85;

        if (source) source.connect(gainNode);
        gainNode.connect(analyser);
        analyser.connect(audioCtx.destination);

        // set initial volume from slider if available
        const initial = parseFloat(volumeSlider?.value ?? 0.8);
        gainNode.gain.value = isNaN(initial) ? 0.8 : initial;

        // start visualizer loop
        if (canvas && analyser) startVisualizer();

        isAudioSetup = true;
    }

    // persistent effect state and controllers
    let celebrateInterval = null;
    let sadInterval = null;

    function startPersistentCelebration() {
        // spawn small confetti and sparkles periodically until stopped
        if (celebrateInterval) return;
        celebrateInterval = setInterval(() => {
            spawnConfetti(6);
            spawnSparkles(4, document.querySelector('.gif_container img') || document.body);
            spawnBurstHearts(6);
        }, 1500 + Math.random() * 1200);
    }

    function stopPersistentCelebration() {
        if (celebrateInterval) {
            clearInterval(celebrateInterval);
            celebrateInterval = null;
        }
    }

    function startSadPersistent() {
        if (sadInterval) return;
        document.body.classList.add('sad-overlay');
        sadInterval = setInterval(() => {
            spawnTears(2, document.querySelector('.no-button'));
        }, 950 + Math.random() * 800);
    }

    function stopSadPersistent() {
        if (sadInterval) {
            clearInterval(sadInterval);
            sadInterval = null;
            document.body.classList.remove('sad-overlay');
        }
    }

    audioBtn.addEventListener('click', async () => {
        if (!isAudioSetup) setupAudio();
        if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
        if (audio.paused) {
            audio.play().catch(() => {});
            audioBtn.textContent = 'Pause Music';
            spawnHearts(12);
        } else {
            audio.pause();
            audioBtn.textContent = 'Play Music';
        }
    });

    replayBtn?.addEventListener('click', async () => {
        if (!isAudioSetup) setupAudio();
        if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
        audio.currentTime = 0;
        audio.play().catch(() => {});
        spawnHearts(20);
    });

    volumeSlider?.addEventListener('input', (e) => {
        const v = parseFloat(e.target.value);
        if (gainNode) gainNode.gain.value = v;
    });

    function spawnHearts(count = 8) {
        if (!hearts) return;
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const s = document.createElement('span');
                s.className = 'heart';
                s.textContent = '❤️';
                s.style.left = Math.random() * 100 + '%';
                s.style.bottom = '-10px';
                s.style.fontSize = (16 + Math.random() * 28) + 'px';
                hearts.appendChild(s);
                void s.offsetWidth;
                setTimeout(() => s.remove(), 3600);
            }, i * 120);
        }
    }

    // Spawn teardrops near a given element (falls down)
    function spawnTears(count = 6, fromEl) {
        if (!hearts) return;
        const rect = fromEl ? fromEl.getBoundingClientRect() : { left: window.innerWidth/2, width: 0, top: 100 };
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const t = document.createElement('span');
                t.className = 'tear';
                t.textContent = '💧';
                const x = rect.left + (rect.width || 20) * (0.2 + Math.random() * 0.6);
                t.style.left = `${Math.min(100, (x / window.innerWidth) * 100)}%`;
                t.style.top = `${(rect.top / window.innerHeight) * 100}%`;
                const size = 12 + Math.random() * 14;
                t.style.fontSize = `${size}px`;
                hearts.appendChild(t);
                void t.offsetWidth;
                setTimeout(() => t.remove(), 1800);
            }, i * 90);
        }
    }

    const gif = document.querySelector('.gif_container img');
    gif?.addEventListener('click', () => spawnHearts(10));

    // Visualizer: draw waveform that follows the audio
    function startVisualizer() {
        const ctx = canvas.getContext('2d');

        function resizeCanvas() {
            const dpr = window.devicePixelRatio || 1;
            const w = canvas.clientWidth || 800;
            const h = canvas.clientHeight || 120;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        // smoothing arrays for visual stability
        let prevYs = null;

        function draw() {
            requestAnimationFrame(draw);
            analyser.getByteTimeDomainData(dataArray);
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            ctx.clearRect(0, 0, width, height);

            // background subtle (softer)
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, 'rgba(255,122,150,0.03)');
            grad.addColorStop(1, 'rgba(255,122,150,0.01)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Parameters to reduce harshness
            const amp = height * 0.16; // lower amplitude
            const smoothing = 0.14; // frame-to-frame smoothing (0..1)
            const sampleStep = Math.max(2, Math.floor(bufferLength / 160));

            // prepare reduced sample points
            const points = [];
            for (let i = 0; i < bufferLength; i += sampleStep) {
                let sum = 0;
                let cnt = 0;
                for (let j = i; j < i + sampleStep && j < bufferLength; j++) { sum += dataArray[j]; cnt++; }
                const avg = sum / cnt;
                const v = (avg - 128) / 128.0; // -1..1
                const x = (i / (bufferLength - 1)) * width;
                const yTarget = height / 2 + v * amp;
                points.push({ x, yTarget });
            }

            // allocate prevYs if needed
            if (!prevYs || prevYs.length !== points.length) prevYs = new Float32Array(points.length);

            // smooth values across frames
            for (let i = 0; i < points.length; i++) {
                const t = points[i].yTarget;
                prevYs[i] = prevYs[i] * (1 - smoothing) + t * smoothing;
            }

            // draw smooth curve using quadratic segments
            ctx.lineWidth = 1.6;
            // soft stroke color
            const strokeGrad = ctx.createLinearGradient(0, 0, width, 0);
            strokeGrad.addColorStop(0, 'rgba(255,102,146,0.9)');
            strokeGrad.addColorStop(1, 'rgba(255,128,170,0.9)');
            ctx.strokeStyle = strokeGrad;
            ctx.beginPath();
            if (points.length > 0) {
                ctx.moveTo(points[0].x, prevYs[0]);
                for (let i = 1; i < points.length; i++) {
                    const cx = (points[i - 1].x + points[i].x) / 2;
                    const cy = (prevYs[i - 1] + prevYs[i]) / 2;
                    ctx.quadraticCurveTo(points[i - 1].x, prevYs[i - 1], cx, cy);
                }
                // last segment
                ctx.lineTo(points[points.length - 1].x, prevYs[points.length - 1]);
            }
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.stroke();

            // soft fill under the curve
            ctx.save();
            ctx.globalAlpha = 0.08;
            ctx.beginPath();
            if (points.length > 0) {
                ctx.moveTo(points[0].x, prevYs[0]);
                for (let i = 1; i < points.length; i++) {
                    const cx = (points[i - 1].x + points[i].x) / 2;
                    const cy = (prevYs[i - 1] + prevYs[i]) / 2;
                    ctx.quadraticCurveTo(points[i - 1].x, prevYs[i - 1], cx, cy);
                }
                ctx.lineTo(points[points.length - 1].x, height);
                ctx.lineTo(points[0].x, height);
                ctx.closePath();
                ctx.fillStyle = 'rgba(255,142,170,0.14)';
                ctx.fill();
            }
            ctx.restore();
        }

        draw();
    }

    // autoplay attempt: try to play on load, otherwise show overlay to let user enable sound
    const overlay = document.getElementById('enable-audio-overlay');
    const enableBtn = document.getElementById('enable-audio-btn');
    const overlayMsg = document.getElementById('overlay-msg');

    function showOverlayMessage(text, show = true) {
        try {
            if (overlayMsg) overlayMsg.textContent = text || '';
            if (overlay) overlay.setAttribute('aria-hidden', show ? 'false' : 'true');
        } catch (e) { console.warn('overlay update failed', e); }
    }

    // attach audio diagnostics events so we can see why it fails to connect/play
    audio.addEventListener('error', (ev) => {
        const code = audio.error ? audio.error.code : 'unknown';
        const msg = `Audio element error (code=${code}). Check file path, server MIME type and CORS.`;
        console.error(msg, ev, audio.error);
        showOverlayMessage(msg, true);
    });

    audio.addEventListener('stalled', () => {
        console.warn('Audio stalled (network issue)');
        showOverlayMessage('Audio stalled while loading. Check network or file path.', true);
    });

    audio.addEventListener('suspend', () => {
        console.warn('Audio suspended');
    });

    audio.addEventListener('loadeddata', () => {
        console.log('Audio loadeddata event');
        showOverlayMessage('', false);
    });

    audio.addEventListener('canplay', () => {
        console.log('Audio canplay event');
        showOverlayMessage('', false);
    });

    audio.addEventListener('playing', () => {
        console.log('Audio playing');
        showOverlayMessage('', false);
        // ensure persistent modes stop when audio ends
        audio.addEventListener('ended', () => {
            stopPersistentCelebration();
            stopSadPersistent();
        });
    });

    async function tryAutoPlay() {
        try {
            setupAudio();
            if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
            await audio.play();
            audioBtn.textContent = 'Pause Music';
            spawnHearts(6);
            if (overlay) overlay.setAttribute('aria-hidden', 'true');
            // if we landed on yes_page with celebrate flag, start persistent celebration
            const url = new URL(window.location.href);
            if (url.searchParams.get('celebrate') === '1') {
                // small pinata explosion first
                pinataExplosion();
                startPersistentCelebration();
            }
        } catch (err) {
            console.warn('Autoplay blocked or failed:', err);
            if (overlay) overlay.setAttribute('aria-hidden', 'false');
        }
    }

    enableBtn?.addEventListener('click', async () => {
        try {
            if (overlay) overlay.setAttribute('aria-hidden', 'true');
            if (!isAudioSetup) setupAudio();
            if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
            await audio.play();
            audioBtn.textContent = 'Pause Music';
            spawnHearts(12);
            const url = new URL(window.location.href);
            if (url.searchParams.get('celebrate') === '1') {
                pinataExplosion();
                startPersistentCelebration();
            }
        } catch (err) {
            console.error('Enable audio failed:', err);
        }
    });

    // attempt autoplay once DOM is ready
    tryAutoPlay();
});