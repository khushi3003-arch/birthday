// ============================================
// FLOATING BACKGROUND STARS
// ============================================

const starField = document.getElementById("starField");

if (starField) {
    for (let i = 0; i < 100; i++) {
        const star = document.createElement("span");

        star.classList.add("star");

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.setProperty("--duration", (4 + Math.random() * 6) + "s");
        star.style.setProperty("--twinkle", (1 + Math.random() * 3) + "s");

        star.style.animationDelay = Math.random() * 5 + "s";

        starField.appendChild(star);
    }
}


// ============================================
// FLOATING HEARTS (gentle sway as they rise)
// ============================================

const heartsContainer = document.getElementById("hearts");

function createHeart() {
    if (!heartsContainer) return;

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.innerHTML = ["💗", "💕", "♡", "🌸", "🌹"][
        Math.floor(Math.random() * 5)
    ];

    const duration = 8 + Math.random() * 6;

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (14 + Math.random() * 18) + "px";
    heart.style.color = ["#C87570", "#8C3F4D", "#E8B6A0"][Math.floor(Math.random() * 3)];
    heart.style.animationDuration = duration + "s";
    heart.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(createHeart, 900);


// ============================================
// PETAL BURST (used when the envelope opens)
// ============================================

function createPetalBurst(originElement) {

    const rect = originElement.getBoundingClientRect();

    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height * 0.35;

    const petals = ["🌸", "🌹", "💗", "✨", "♡"];

    for (let i = 0; i < 26; i++) {

        const petal = document.createElement("span");

        petal.className = "petal";
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];

        petal.style.fontSize = (14 + Math.random() * 16) + "px";
        petal.style.color = "#C87570";

        petal.style.setProperty("--sx", startX + "px");
        petal.style.setProperty("--sy", startY + "px");
        petal.style.setProperty("--dx", (Math.random() * 360 - 180) + "px");
        petal.style.setProperty("--dy", (Math.random() * 420 - 120) + "px");
        petal.style.setProperty("--rot", (Math.random() * 540 - 270) + "deg");

        petal.style.animationDelay = (Math.random() * 0.25) + "s";

        document.body.appendChild(petal);

        setTimeout(() => petal.remove(), 2400);
    }
}


// ============================================
// SECTION NAVIGATION
// ============================================

function showSection(id) {

    const sections = ["home", "letter", "jar", "memories", "cake", "lanterns", "choice", "dream", "voice", "finale"];

    sections.forEach(section => {
        const element = document.getElementById(section);

        if (element) {
            element.classList.add("hidden");
        }
    });

    const target = document.getElementById(id);

    if (target) {
        target.classList.remove("hidden");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    document.dispatchEvent(new CustomEvent("sectionchange", { detail: id }));
}


// ============================================
// START SURPRISE
// ============================================

function startSurprise() {
    showSection("letter");
}


// ============================================
// ENVELOPE + LETTER READER
// ============================================

let letterOpened = false;
let letterReaderOpened = false;

let currentLetterPage = 0;


function openLetter() {

    const envelope = document.getElementById("envelope");
    const reader = document.getElementById("letterReader");

    const instruction = document.getElementById("envelopeInstruction");
    const hint = document.getElementById("envelopeHint");

    if (!envelope || !reader) return;


    // FIRST TAP: OPEN ENVELOPE

    if (!letterOpened) {

        letterOpened = true;

        envelope.classList.add("open");

        createPetalBurst(envelope);

        if (instruction) {
            instruction.textContent = "Your little letter is here 💌";
        }

        if (hint) {
            hint.textContent = "Tap the envelope once more to read ✨";
        }

        return;
    }


    // SECOND TAP: OPEN FULL-SCREEN LETTER

    if (!letterReaderOpened) {

        letterReaderOpened = true;

        currentLetterPage = 0;

        const pages = document.querySelectorAll(".letter-page");

        pages.forEach((page, index) => {
            page.classList.toggle("active", index === 0);
        });

        changeLetterPage(0);

        reader.setAttribute("aria-hidden", "false");

        document.body.classList.add("reading-letter");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                reader.classList.add("reader-visible");
            });
        });
    }
}


// ============================================
// LETTER PAGE NAVIGATION
// ============================================

function changeLetterPage(direction) {

    const pages = document.querySelectorAll(".letter-page");

    const previousButton = document.getElementById("prevLetterPage");
    const nextButton = document.getElementById("nextLetterPage");

    const counter = document.getElementById("pageCounter");

    if (!pages.length) return;

    const oldPage = currentLetterPage;

    currentLetterPage += direction;

    currentLetterPage = Math.max(
        0,
        Math.min(currentLetterPage, pages.length - 1)
    );

    pages.forEach((page, index) => {
        page.classList.toggle(
            "active",
            index === currentLetterPage
        );
    });

    // restart the page-in animation when the page actually changes
    if (oldPage !== currentLetterPage || direction === 0) {
        const activePage = pages[currentLetterPage];
        activePage.style.animation = "none";
        activePage.offsetHeight;
        activePage.style.animation = "";
    }

    if (previousButton) {
        previousButton.disabled = currentLetterPage === 0;
    }

    if (nextButton) {
        nextButton.disabled = currentLetterPage === pages.length - 1;
    }

    if (counter) {
        counter.textContent =
            String(currentLetterPage + 1).padStart(2, "0") +
            " / " +
            String(pages.length).padStart(2, "0");
    }
}


// ============================================
// CLOSE LETTER READER
// ============================================

function closeLetterReader() {

    const reader = document.getElementById("letterReader");

    if (!reader) return;

    reader.classList.remove("reader-visible");

    reader.setAttribute("aria-hidden", "true");

    document.body.classList.remove("reading-letter");

    const nextButton = document.getElementById("letterNext");

    if (nextButton) {
        nextButton.classList.remove("hidden");
    }

    letterReaderOpened = false;

    currentLetterPage = 0;

    changeLetterPage(0);
}


// ============================================
// MUSIC + BEAT DROP REVEAL
// ============================================

const bgMusic = document.getElementById("bgMusic");

const musicToggle = document.getElementById("musicToggle");

const musicGate = document.getElementById("musicGate");

const starBurst = document.getElementById("starBurst");

let gateOpened = false;

const DROP_TIME = 20;


// ============================================
// UPDATE MUSIC BUTTON
// ============================================

function updateMusicButton() {

    if (!bgMusic || !musicToggle) return;

    if (bgMusic.paused) {

        musicToggle.innerHTML = "♫ Music OFF";

        musicToggle.classList.remove("playing");

    } else {

        musicToggle.innerHTML = "♫ Music ON";

        musicToggle.classList.add("playing");
    }
}


// ============================================
// MUSIC BUTTON
// ============================================

if (musicToggle && bgMusic) {

    musicToggle.addEventListener("click", async () => {

        if (bgMusic.paused) {

            try {

                await bgMusic.play();

                updateMusicButton();

            } catch (error) {

                console.error("Music could not start:", error);

                musicToggle.innerHTML = "Tap to Play ♫";
            }

        } else {

            bgMusic.pause();

            updateMusicButton();
        }
    });

    bgMusic.addEventListener("play", updateMusicButton);
    bgMusic.addEventListener("pause", updateMusicButton);
    bgMusic.addEventListener("ended", updateMusicButton);
}


// ============================================
// STAR EXPLOSION (rose & gold palette)
// ============================================

function createStarExplosion() {

    if (!starBurst) return;

    starBurst.innerHTML = "";

    const symbols = [
        "✦", "✧", "✶", "⋆", "✷", "✴", "·", "♡"
    ];

    const colors = [
        "#E9C98F",
        "#E8B6A0",
        "#C87570",
        "#FFF1DC",
        "#E9C98F",
        "#FFFFFF"
    ];

    const waves = [85, 85, 80];

    waves.forEach((count, wave) => {

        for (let i = 0; i < count; i++) {

            const star = document.createElement("span");

            star.className = "burst-star";

            star.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            const angle = Math.random() * Math.PI * 2;

            const distance = 250 + Math.random() * 850;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            star.style.setProperty("--x", x + "px");
            star.style.setProperty("--y", y + "px");

            star.style.color =
                colors[Math.floor(Math.random() * colors.length)];

            star.style.fontSize =
                (12 + Math.random() * 35) + "px";

            star.style.setProperty(
                "--rotation",
                (Math.random() * 720 - 360) + "deg"
            );

            star.style.animationDelay =
                (wave * 0.12 + Math.random() * 0.15) + "s";

            starBurst.appendChild(star);
        }
    });
}


// ============================================
// REVEAL BIRTHDAY PAGE
// ============================================

function revealBirthdayPage() {

    if (gateOpened) return;

    gateOpened = true;

    createStarExplosion();

    document.body.classList.add("birthday-started");

    if (musicGate) {
        musicGate.classList.add("gate-hide");
    }

    setTimeout(() => {

        if (musicGate) {
            musicGate.style.display = "none";
        }

    }, 1500);

    setTimeout(() => {

        if (starBurst) {
            starBurst.innerHTML = "";
        }

    }, 3000);
}


// ============================================
// WAIT FOR 00:20 BEAT DROP
// ============================================

if (bgMusic) {

    bgMusic.addEventListener("timeupdate", () => {

        if (
            !bgMusic.paused &&
            !gateOpened &&
            bgMusic.currentTime >= DROP_TIME
        ) {
            revealBirthdayPage();
        }
    });
}


// ============================================
// INITIALISE
// ============================================

updateMusicButton();

changeLetterPage(0);


// ============================================
// CAKE + CANDLES + WISH
// ============================================

const cakeSection = document.getElementById("cake");
const candlesBox = document.getElementById("candles");
const cakeEl = document.getElementById("cake");
const cakeInstruction = document.getElementById("cakeInstruction");
const wishBox = document.getElementById("wishBox");
const wishBtn = document.getElementById("wishBtn");
const wishResult = document.getElementById("wishResult");

const CANDLE_COUNT = 5;
const CANDLE_HEIGHTS = [38, 48, 56, 46, 40];

let candlesOut = 0;
let hasWished = false;
let finished = false;


function buildCandles() {

    if (!candlesBox) return;

    candlesBox.innerHTML = "";

    for (let i = 0; i < CANDLE_COUNT; i++) {

        const candle = document.createElement("div");

        candle.className = "candle";
        candle.style.height = CANDLE_HEIGHTS[i] + "px";

        candle.innerHTML =
            '<div class="flame-wrap"><div class="flame"></div></div>' +
            '<div class="smoke"></div>';

        candle.addEventListener("click", () => tapCandle(candle));

        candlesBox.appendChild(candle);
    }
}


// ---------- tapping a candle ----------

function tapCandle(candle) {

    // candles wait for the wish first
    if (!hasWished) {

        candle.classList.remove("nudge");
        candle.offsetWidth;
        candle.classList.add("nudge");

        if (cakeInstruction) {
            cakeInstruction.textContent = "Make your wish first 🌠 then blow them out ♡";
        }

        return;
    }

    if (candle.classList.contains("out")) return;

    candle.classList.add("out");

    candlesOut++;

    if (candlesOut >= CANDLE_COUNT) {
        celebrateWish();
    }
}


// ---------- the wish animation ----------

function cakeCenter() {

    const rect = cakeEl.getBoundingClientRect();

    return {
        x: rect.left + rect.width / 2,
        y: rect.top
    };
}


function launchShootingStar() {

    const star = document.createElement("div");

    star.className = "shooting-star";

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 1700);
}


function launchWishOrb() {

    const { x, y } = cakeCenter();

    const orb = document.createElement("div");

    orb.className = "wish-orb";
    orb.style.left = x + "px";
    orb.style.top = y + "px";

    document.body.appendChild(orb);

    setTimeout(() => orb.remove(), 3100);
}


function makeWish() {

    if (hasWished) return;

    hasWished = true;

    if (wishBtn) wishBtn.disabled = true;

    if (cakeInstruction) {
        cakeInstruction.textContent = "Close your eyes... make your wish 💫";
    }

    cakeSection.classList.add("wishing");

    launchShootingStar();

    setTimeout(launchWishOrb, 500);

    setTimeout(() => createPetalBurst(cakeEl), 900);

    setTimeout(() => {

        cakeSection.classList.remove("wishing");

        if (wishBox) wishBox.classList.add("done");

        document.querySelectorAll(".candle").forEach(candle => {
            candle.classList.add("ready");
        });

        if (cakeInstruction) {
            cakeInstruction.textContent = "Wish made 💫 Now tap each candle to blow it out 🕯️";
        }

    }, 2600);
}


// ---------- celebration ----------

function createConfetti() {

    const colors = ["#E9C98F", "#E8B6A0", "#C87570", "#FFF1DC", "#8C3F4D"];

    for (let i = 0; i < 90; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti";

        const size = 6 + Math.random() * 7;

        piece.style.width = size + "px";
        piece.style.height = size * (Math.random() > .5 ? 1 : 2) + "px";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.borderRadius = Math.random() > .5 ? "50%" : "2px";
        piece.style.left = Math.random() * 100 + "vw";

        piece.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
        piece.style.setProperty("--r", (Math.random() * 900 - 450) + "deg");

        piece.style.animationDuration = (3 + Math.random() * 3) + "s";
        piece.style.animationDelay = (Math.random() * 0.8) + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 7000);
    }
}


function celebrateWish() {

    if (finished) return;

    finished = true;

    cakeSection.classList.add("all-out");

    // 1. the screen goes black
    const blackout = document.createElement("div");

    blackout.className = "blackout";

    blackout.innerHTML =
        '<div class="blackout-stars"></div>' +
        '<div class="dark-orb"></div>' +
        '<p class="blackout-text">your wish is on its way...</p>';

    document.body.appendChild(blackout);

    const darkStars = blackout.querySelector(".blackout-stars");
    const darkOrb = blackout.querySelector(".dark-orb");
    const darkText = blackout.querySelector(".blackout-text");

    for (let i = 0; i < 70; i++) {

        const star = document.createElement("span");

        star.className = "star";

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.setProperty("--duration", (4 + Math.random() * 6) + "s");
        star.style.setProperty("--twinkle", (1 + Math.random() * 3) + "s");
        star.style.animationDelay = Math.random() * 3 + "s";

        darkStars.appendChild(star);
    }

    requestAnimationFrame(() => {
        requestAnimationFrame(() => blackout.classList.add("on"));
    });


    // 2. in the dark, a tiny wish star glows and the sky twinkles
    setTimeout(() => {
        darkStars.classList.add("show");
        darkOrb.classList.add("show");
        darkText.classList.add("show");
    }, 1500);


    // 3. the wish star bursts into a shower of stars and confetti
    setTimeout(() => {

        darkOrb.classList.add("burst");
        darkText.classList.remove("show");

        createStarExplosion();
        createConfetti();

        const floating = document.createElement("div");

        floating.className = "wish-float";
        floating.innerHTML = "<b>🌟</b>your wish ♡";

        document.body.appendChild(floating);

        setTimeout(() => floating.remove(), 5200);

    }, 4300);


    // 4. the lights slowly come back on
    setTimeout(() => {
        blackout.classList.add("fade");
    }, 5800);

    setTimeout(() => {

        blackout.remove();

        if (starBurst) starBurst.innerHTML = "";

        if (cakeInstruction) {
            cakeInstruction.textContent = "All candles out - your wish is on its way 💫";
        }

        if (wishResult) wishResult.classList.add("show");

    }, 7600);
}



if (wishBtn) wishBtn.addEventListener("click", makeWish);

buildCandles();



// ============================================
// CHOICE: KEEP LISTENING OR SKIP THE MUSIC
// ============================================

const keepMusicBtn = document.getElementById("keepMusicBtn");
const skipMusicBtn = document.getElementById("skipMusicBtn");

function fadeOutMusic() {

    if (!bgMusic || bgMusic.paused) return;

    const startVolume = bgMusic.volume;

    let volume = startVolume;

    const timer = setInterval(() => {

        volume -= startVolume / 15;

        if (volume <= 0) {

            clearInterval(timer);

            bgMusic.pause();
            bgMusic.volume = startVolume;

        } else {
            bgMusic.volume = volume;
        }

    }, 80);
}


function goToVoice() {

    stopDream();

    document.body.classList.add("voice-mode");

    showSection("voice");
}


if (skipMusicBtn) {
    skipMusicBtn.addEventListener("click", () => {
        fadeOutMusic();
        goToVoice();
    });
}

if (keepMusicBtn) {
    keepMusicBtn.addEventListener("click", startDream);
}

const dreamNextBtn = document.getElementById("dreamNextBtn");

if (dreamNextBtn) {
    dreamNextBtn.addEventListener("click", goToVoice);
}


// ============================================
// DREAMY PAGE (plays until the song ends)
// ============================================

const dreamHearts = document.getElementById("dreamHearts");
const dreamSparkles = document.getElementById("dreamSparkles");
const dreamLine = document.getElementById("dreamLine");
const dreamProgress = document.getElementById("dreamProgress");
const dreamTime = document.getElementById("dreamTime");

const DREAM_LINES = [
    "close your eyes and let it wash over you",
    "this one is for you, always you",
    "breathe in... breathe out... smile",
    "you are so loved, more than you know",
    "no rush, just stay here a little longer"
];

let dreamActive = false;
let dreamHeartTimer = null;
let dreamLineTimer = null;
let dreamLineIndex = 0;


function formatTime(seconds) {

    if (!isFinite(seconds)) return "0:00";

    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);

    return m + ":" + String(s).padStart(2, "0");
}


function spawnDreamHeart() {

    if (!dreamHearts) return;

    const heart = document.createElement("span");

    heart.className = "dream-float";

    heart.textContent = ["💗", "💕", "💖", "🌸", "✨", "♡", "🤍"][
        Math.floor(Math.random() * 7)
    ];

    const duration = 8 + Math.random() * 7;

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (16 + Math.random() * 34) + "px";
    heart.style.animationDuration = duration + "s";
    heart.style.setProperty("--sway", (Math.random() * 140 - 70) + "px");

    dreamHearts.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000);
}


function revealDreamNext() {

    if (dreamNextBtn) dreamNextBtn.classList.remove("hidden");

    if (dreamLine) dreamLine.textContent = "that was lovely, wasn't it? 💗";
}


function startDream() {

    dreamActive = true;

    showSection("dream");

    if (dreamNextBtn) dreamNextBtn.classList.add("hidden");

    // sparkles
    if (dreamSparkles && !dreamSparkles.children.length) {

        for (let i = 0; i < 45; i++) {

            const spark = document.createElement("span");

            spark.className = "dream-spark";
            spark.style.left = Math.random() * 100 + "%";
            spark.style.top = Math.random() * 100 + "%";
            spark.style.setProperty("--size", (2 + Math.random() * 4) + "px");
            spark.style.animationDelay = (Math.random() * 4) + "s";
            spark.style.animationDuration = (2.5 + Math.random() * 3) + "s";

            dreamSparkles.appendChild(spark);
        }
    }

    // floating hearts
    for (let i = 0; i < 10; i++) setTimeout(spawnDreamHeart, i * 250);

    dreamHeartTimer = setInterval(spawnDreamHeart, 500);

    // gentle rotating words
    dreamLineIndex = 0;

    if (dreamLine) dreamLine.textContent = DREAM_LINES[0];

    dreamLineTimer = setInterval(() => {

        if (!dreamLine) return;

        dreamLine.style.opacity = 0;

        setTimeout(() => {

            dreamLineIndex = (dreamLineIndex + 1) % DREAM_LINES.length;

            dreamLine.textContent = DREAM_LINES[dreamLineIndex];
            dreamLine.style.opacity = 1;

        }, 900);

    }, 6000);

    // let the song play through to the end
    if (bgMusic) {

        bgMusic.loop = false;

        if (bgMusic.paused || bgMusic.ended) {
            bgMusic.play().catch(() => revealDreamNext());
        }
    }
}


function stopDream() {

    dreamActive = false;

    clearInterval(dreamHeartTimer);
    clearInterval(dreamLineTimer);

    if (dreamHearts) dreamHearts.innerHTML = "";
}


if (bgMusic) {

    bgMusic.addEventListener("timeupdate", () => {

        if (!dreamActive || !bgMusic.duration) return;

        if (dreamProgress) {
            dreamProgress.style.width = (bgMusic.currentTime / bgMusic.duration * 100) + "%";
        }

        if (dreamTime) {
            dreamTime.textContent =
                formatTime(bgMusic.currentTime) + " / " + formatTime(bgMusic.duration);
        }
    });

    bgMusic.addEventListener("ended", () => {
        if (dreamActive) revealDreamNext();
    });

    bgMusic.addEventListener("error", () => {
        if (dreamActive) revealDreamNext();
    });
}


// ============================================
// VOICE NOTE PLAYER
// ============================================

const voiceAudio = document.getElementById("voiceAudio");
const voiceCard = document.getElementById("voiceCard");
const voiceWave = document.getElementById("voiceWave");
const voicePlay = document.getElementById("voicePlay");
const voiceBack = document.getElementById("voiceBack");
const voiceFwd = document.getElementById("voiceFwd");
const voiceSpeed = document.getElementById("voiceSpeed");
const voiceCurrent = document.getElementById("voiceCurrent");
const voiceTotal = document.getElementById("voiceTotal");
const voiceStatus = document.getElementById("voiceStatus");
const voiceEnd = document.getElementById("voiceEnd");

const VOICE_BARS = 52;
const VOICE_SPEEDS = [1, 1.25, 1.5, 0.75];

let voiceSpeedIndex = 0;
let voiceBarEls = [];


if (voiceWave) {

    for (let i = 0; i < VOICE_BARS; i++) {

        const bar = document.createElement("span");

        const height = 24 + Math.abs(Math.sin(i * 0.55) * 38 + Math.sin(i * 1.7) * 22);

        bar.className = "bar";
        bar.style.height = Math.min(height, 100) + "%";
        bar.style.setProperty("--i", i);

        voiceWave.appendChild(bar);
        voiceBarEls.push(bar);
    }
}


function updateVoiceProgress() {

    if (!voiceAudio) return;

    const duration = voiceAudio.duration;

    const ratio = isFinite(duration) && duration > 0
        ? voiceAudio.currentTime / duration
        : 0;

    voiceBarEls.forEach((bar, index) => {
        bar.classList.toggle("played", index < ratio * VOICE_BARS);
    });

    if (voiceCurrent) voiceCurrent.textContent = formatTime(voiceAudio.currentTime);
}


if (voiceAudio) {

    voiceAudio.addEventListener("loadedmetadata", () => {
        if (voiceTotal) voiceTotal.textContent = formatTime(voiceAudio.duration);
    });

    voiceAudio.addEventListener("timeupdate", updateVoiceProgress);

    voiceAudio.addEventListener("play", () => {

        // never play over the background song
        if (bgMusic && !bgMusic.paused) bgMusic.pause();

        voiceCard.classList.add("playing");
        voicePlay.textContent = "❚❚";
        voicePlay.setAttribute("aria-label", "Pause");

        if (voiceStatus) voiceStatus.textContent = "playing...";
    });

    voiceAudio.addEventListener("pause", () => {

        voiceCard.classList.remove("playing");
        voicePlay.textContent = "▶";
        voicePlay.setAttribute("aria-label", "Play");

        if (voiceStatus && !voiceAudio.ended) voiceStatus.textContent = "paused";
    });

    voiceAudio.addEventListener("ended", () => {

        voiceAudio.currentTime = 0;

        updateVoiceProgress();

        if (voiceStatus) voiceStatus.textContent = "tap play to listen again";

        if (voiceEnd) voiceEnd.classList.add("show");

        revealVoiceNext();
    });

    voiceAudio.addEventListener("error", () => {
        if (voiceStatus) voiceStatus.textContent = "add your recording as voice.mp3 ♡"; revealVoiceNext();
    }, true);
}


if (voicePlay) {
    voicePlay.addEventListener("click", () => {

        if (voiceAudio.paused) {
            voiceAudio.play().catch(() => {
                if (voiceStatus) voiceStatus.textContent = "add your recording as voice.mp3 ♡"; revealVoiceNext();
            });
        } else {
            voiceAudio.pause();
        }
    });
}

if (voiceBack) {
    voiceBack.addEventListener("click", () => {
        voiceAudio.currentTime = Math.max(0, voiceAudio.currentTime - 10);
    });
}

if (voiceFwd) {
    voiceFwd.addEventListener("click", () => {
        if (isFinite(voiceAudio.duration)) {
            voiceAudio.currentTime = Math.min(voiceAudio.duration, voiceAudio.currentTime + 10);
        }
    });
}

if (voiceSpeed) {
    voiceSpeed.addEventListener("click", () => {

        voiceSpeedIndex = (voiceSpeedIndex + 1) % VOICE_SPEEDS.length;

        voiceAudio.playbackRate = VOICE_SPEEDS[voiceSpeedIndex];

        voiceSpeed.textContent = VOICE_SPEEDS[voiceSpeedIndex] + "x";
    });
}

// tap anywhere on the waveform to jump there
if (voiceWave) {
    voiceWave.addEventListener("click", (event) => {

        if (!isFinite(voiceAudio.duration)) return;

        const rect = voiceWave.getBoundingClientRect();

        const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));

        voiceAudio.currentTime = ratio * voiceAudio.duration;

        updateVoiceProgress();
    });
}



// ============================================
// FIREFLY JAR
// ============================================

// change these little notes however you like (one per firefly)
const FIREFLY_NOTES = [
    "You make ordinary days feel magical ✨",
    "Your laugh is my favorite sound 💗",
    "Thank you for always being you.",
    "You deserve every good thing coming your way 🌸",
    "You're braver and stronger than you know.",
    "Never stop shining, you light up every room 🕯️"
];

const jarStage = document.getElementById("jarStage");
const jarSparkles = document.getElementById("jarSparkles");
const jarInstruction = document.getElementById("jarInstruction");
const fireflyNote = document.getElementById("fireflyNote");
const fireflyCount = document.getElementById("fireflyCount");
const jarNextBtn = document.getElementById("jarNextBtn");

const FIREFLY_SPOTS = [[32, 52], [66, 47], [50, 63], [30, 77], [68, 75], [50, 85]];

let firefliesFreed = 0;


if (jarSparkles) {

    for (let i = 0; i < 40; i++) {

        const spark = document.createElement("span");

        spark.className = "dream-spark";
        spark.style.left = Math.random() * 100 + "%";
        spark.style.top = Math.random() * 100 + "%";
        spark.style.setProperty("--size", (2 + Math.random() * 3) + "px");
        spark.style.animationDelay = (Math.random() * 4) + "s";
        spark.style.animationDuration = (2.5 + Math.random() * 3) + "s";

        jarSparkles.appendChild(spark);
    }
}


function freeFirefly(firefly, index) {

    if (firefly.classList.contains("free")) return;

    firefly.classList.add("free");

    firefly.style.setProperty("--fx", "0px");

    const stageW = jarStage.offsetWidth;
    const stageH = jarStage.offsetHeight;

    const startX = parseFloat(firefly.style.left) / 100 * stageW;
    const startY = parseFloat(firefly.style.top) / 100 * stageH;

    // step 1: rise straight up through the open lid
    firefly.style.setProperty("--fx", (stageW / 2 - startX).toFixed(0) + "px");
    firefly.style.setProperty("--fy", (-24 - startY).toFixed(0) + "px");

    // step 2: drift off to a spot that is always outside the jar
    const pick = Math.random();

    let targetX, targetY;

    if (pick < 0.5) {
        targetX = -40 + Math.random() * (stageW + 80);
        targetY = -140 + Math.random() * 115;
    } else if (pick < 0.75) {
        targetX = -62 + Math.random() * 26;
        targetY = 40 + Math.random() * 200;
    } else {
        targetX = stageW + 38 + Math.random() * 26;
        targetY = 40 + Math.random() * 200;
    }

    setTimeout(() => {
        firefly.style.setProperty("--fx", (targetX - startX).toFixed(0) + "px");
        firefly.style.setProperty("--fy", (targetY - startY).toFixed(0) + "px");
        firefly.style.setProperty("--ax", "22px");
        firefly.style.setProperty("--ay", "16px");
    }, 1500);


    jarStage.classList.add("open");

    firefliesFreed++;

    if (fireflyCount) {
        fireflyCount.textContent = firefliesFreed + " / " + FIREFLY_NOTES.length + " lights set free";
    }

    showFireflyNote(firefly, index);

    if (firefliesFreed >= FIREFLY_NOTES.length) {

        setTimeout(() => {

            if (jarInstruction) {
                jarInstruction.textContent = "They'll keep you company now ✨";
            }

            if (jarNextBtn) jarNextBtn.classList.remove("hidden");

        }, 2600);
    }
}


if (jarStage) {

    FIREFLY_NOTES.forEach((note, index) => {

        const spot = FIREFLY_SPOTS[index % FIREFLY_SPOTS.length];

        const firefly = document.createElement("div");

        firefly.className = "firefly";
        firefly.style.left = spot[0] + "%";
        firefly.style.top = spot[1] + "%";

        firefly.style.setProperty("--ax", (8 + Math.random() * 8).toFixed(0) + "px");
        firefly.style.setProperty("--ay", (8 + Math.random() * 8).toFixed(0) + "px");
        firefly.style.setProperty("--wt", (2.5 + Math.random() * 2.5).toFixed(1) + "s");
        firefly.style.setProperty("--bt", (1.2 + Math.random() * 1.6).toFixed(1) + "s");

        firefly.innerHTML = '<div class="fly-dot"></div>';

        firefly.addEventListener("click", () => freeFirefly(firefly, index));

        jarStage.appendChild(firefly);
    });
}

if (jarNextBtn) {
    jarNextBtn.addEventListener("click", () => showSection("memories"));
}


// ============================================
// POLAROID MEMORIES (one string across the screen)
// ============================================

// put your photos in a "photos" folder next to index.html
// and change the captions - add or remove lines as you like
const MEMORIES = [
    { src: "photos/memory1.jpg", caption: "our first adventure" },
    { src: "photos/memory2.jpg", caption: "that silly day" },
    { src: "photos/memory3.jpg", caption: "my favorite smile" },
    { src: "photos/memory4.jpg", caption: "forever grateful" }
];

const POLAROID_TILTS = [-3, 2.5, -2, 3, -2.5, 2];

const polaroidBoard = document.getElementById("polaroidBoard");
const memoriesNextBtn = document.getElementById("memoriesNextBtn");

let polaroidTimers = [];
let polaroidPerRow = 0;


function buildPolaroids() {

    if (!polaroidBoard) return;

    const perRow = window.matchMedia("(max-width: 650px)").matches ? 2 : 4;

    if (perRow === polaroidPerRow && polaroidBoard.children.length) return;

    polaroidPerRow = perRow;
    polaroidBoard.innerHTML = "";

    let currentRow = null;

    MEMORIES.forEach((memory, index) => {

        if (index % perRow === 0) {
            currentRow = document.createElement("div");
            currentRow.className = "polaroid-row";
            polaroidBoard.appendChild(currentRow);
        }

        const slot = document.createElement("div");

        slot.className = "polaroid-slot";
        slot.style.setProperty("--rot", POLAROID_TILTS[index % POLAROID_TILTS.length] + "deg");
        slot.style.setProperty("--i", index);

        const figure = document.createElement("figure");

        figure.className = "polaroid";

        const photo = document.createElement("div");

        photo.className = "polaroid-photo";
        photo.innerHTML = '<span class="photo-fallback">📷</span>';

        const img = new Image();

        img.src = memory.src;
        img.alt = memory.caption;
        img.onerror = () => img.remove();

        photo.appendChild(img);

        const caption = document.createElement("figcaption");

        caption.textContent = memory.caption;

        figure.appendChild(photo);
        figure.appendChild(caption);
        slot.appendChild(figure);

        slot.addEventListener("click", (event) => {

            event.stopPropagation();

            const wasFocused = slot.classList.contains("focus");

            document.querySelectorAll(".polaroid-slot.focus").forEach(s => s.classList.remove("focus"));

            if (!wasFocused) slot.classList.add("focus");
        });

        currentRow.appendChild(slot);
    });
}


// draws the string edge to edge with a gentle sag, hangs each polaroid on it
function layoutPolaroids() {

    const ns = "http://www.w3.org/2000/svg";

    document.querySelectorAll(".polaroid-row").forEach((row) => {

        const width = row.clientWidth;

        if (!width) return;

        const sag = Math.min(50, width * 0.055);

        const oldString = row.querySelector("svg.string");

        if (oldString) oldString.remove();

        row.querySelectorAll(".bulb").forEach(b => b.remove());

        const svg = document.createElementNS(ns, "svg");

        svg.setAttribute("class", "string");
        svg.setAttribute("width", width);
        svg.setAttribute("height", sag + 10);
        svg.setAttribute("viewBox", "0 0 " + width + " " + (sag + 10));

        const path = document.createElementNS(ns, "path");

        path.setAttribute("d", "M0 4 Q " + (width / 2) + " " + (4 + 2 * sag) + " " + width + " 4");

        svg.appendChild(path);
        row.prepend(svg);

        // fairy lights along the string
        const bulbCount = Math.floor(width / 52);

        for (let i = 0; i < bulbCount; i++) {

            const f = (i + 0.5) / bulbCount;

            const bulb = document.createElement("span");

            bulb.className = "bulb";
            bulb.style.left = (f * width) + "px";
            bulb.style.top = (4 + 4 * sag * f * (1 - f) + 2) + "px";
            bulb.style.setProperty("--bi", i);

            row.appendChild(bulb);
        }

        // each polaroid hangs from the curve at its own spot
        row.querySelectorAll(".polaroid-slot").forEach((slot) => {

            const f = (slot.offsetLeft + slot.offsetWidth / 2) / width;

            slot.style.marginTop = (4 + 4 * sag * f * (1 - f) + 8) + "px";
        });
    });
}


function dropPolaroids() {

    polaroidTimers.forEach(clearTimeout);
    polaroidTimers = [];

    buildPolaroids();
    layoutPolaroids();

    const slots = document.querySelectorAll(".polaroid-slot");

    slots.forEach(s => s.classList.remove("dropped", "focus"));

    if (memoriesNextBtn) memoriesNextBtn.classList.add("hidden");

    slots.forEach((slot, index) => {
        polaroidTimers.push(setTimeout(() => slot.classList.add("dropped"), 600 + index * 750));
    });

    polaroidTimers.push(setTimeout(() => {
        if (memoriesNextBtn) memoriesNextBtn.classList.remove("hidden");
    }, 600 + slots.length * 750 + 1500));
}


document.addEventListener("click", () => {
    document.querySelectorAll(".polaroid-slot.focus").forEach(s => s.classList.remove("focus"));
});

let polaroidResizeTimer = null;

window.addEventListener("resize", () => {

    clearTimeout(polaroidResizeTimer);

    polaroidResizeTimer = setTimeout(() => {

        const section = document.getElementById("memories");

        if (!section || section.classList.contains("hidden")) return;

        buildPolaroids();
        layoutPolaroids();

        document.querySelectorAll(".polaroid-slot").forEach(s => s.classList.add("dropped"));

    }, 200);
});

buildPolaroids();

document.addEventListener("sectionchange", (event) => {
    if (event.detail === "memories") dropPolaroids();
});

if (memoriesNextBtn) {
    memoriesNextBtn.addEventListener("click", () => showSection("cake"));
}


// ============================================
// GLOWING FIREFLY NOTES
// ============================================

function showFireflyNote(firefly, index) {

    if (!fireflyNote) return;

    const from = firefly.getBoundingClientRect();

    fireflyNote.classList.remove("show");

    fireflyNote.innerHTML = FIREFLY_NOTES[index]
        .split(" ")
        .map((word, i) => '<span class="w" style="--d:' + (i * 0.12).toFixed(2) + 's">' + word + "</span>")
        .join(" ");

    const to = fireflyNote.getBoundingClientRect();

    const startX = from.left + from.width / 2;
    const startY = from.top + from.height / 2;

    // a little ball of light flies from the firefly into the note
    const spark = document.createElement("div");

    spark.className = "note-spark";
    spark.style.left = startX + "px";
    spark.style.top = startY + "px";

    document.body.appendChild(spark);

    const dx = to.left + to.width / 2 - startX;
    const dy = to.top + to.height / 2 - startY;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            spark.style.transform = "translate(" + dx + "px," + dy + "px) scale(.7)";
        });
    });

    setTimeout(() => {
        spark.remove();
        fireflyNote.classList.add("show");
        fireflyNote.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 1000);
}


// ============================================
// SPARKLE TRAIL (every page)
// ============================================

const trailLayer = document.createElement("div");

trailLayer.className = "trail-layer";
document.body.appendChild(trailLayer);

const TRAIL_SYMBOLS = ["✦", "✧", "⋆", "♡", "✶"];
const TRAIL_COLORS = ["#E9C98F", "#E8B6A0", "#FFF1DC", "#C87570", "#FF9EBB"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lastTrailX = -100;
let lastTrailY = -100;
let lastTrailTime = 0;


function addTrail(x, y, force) {

    if (reduceMotion) return;

    const now = performance.now();

    if (!force && (Math.hypot(x - lastTrailX, y - lastTrailY) < 14 || now - lastTrailTime < 28)) return;

    if (trailLayer.childElementCount > 70) return;

    lastTrailX = x;
    lastTrailY = y;
    lastTrailTime = now;

    const sparkle = document.createElement("span");

    sparkle.className = "trail-sparkle";
    sparkle.textContent = TRAIL_SYMBOLS[Math.floor(Math.random() * TRAIL_SYMBOLS.length)];
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    sparkle.style.color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
    sparkle.style.fontSize = (9 + Math.random() * 12) + "px";
    sparkle.style.setProperty("--dx", (Math.random() * 40 - 20) + "px");
    sparkle.style.setProperty("--dy", (12 + Math.random() * 34) + "px");
    sparkle.style.setProperty("--rot", (Math.random() * 240 - 120) + "deg");

    trailLayer.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 950);
}


document.addEventListener("pointermove", (e) => addTrail(e.clientX, e.clientY));

document.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];
    if (touch) addTrail(touch.clientX, touch.clientY);
}, { passive: true });

document.addEventListener("pointerdown", (e) => {
    for (let i = 0; i < 7; i++) {
        addTrail(e.clientX + (Math.random() * 30 - 15), e.clientY + (Math.random() * 30 - 15), true);
    }
});


// ============================================
// SKY LANTERNS + SCRATCH COUPONS
// ============================================

// change these coupons however you like (one per lantern)
const COUPONS = [
    { emoji: "🤗", short: "Virtual hug", title: "One BIG virtual hug", text: "Redeemable anytime, any day, no questions asked." },
    { emoji: "🎮", short: "Your pick", title: "Your pick on Roblox", text: "We play whatever you want. I won't complain (much)." },
    { emoji: "🎶", short: "A song", title: "A song just for you", text: "You pick the mood, I'll find the perfect song." },
    { emoji: "🌙", short: "Late-night call", title: "One long late-night call", text: "I'll listen to every single story you have." },
    { emoji: "✨", short: "One wish", title: "One wish, granted", text: "Within reason. Okay, maybe a little beyond reason." }
];

const lanternRow = document.getElementById("lanternRow");
const lanternSparkles = document.getElementById("lanternSparkles");
const lanternInstruction = document.getElementById("lanternInstruction");
const lanternNextBtn = document.getElementById("lanternNextBtn");
const couponCount = document.getElementById("couponCount");
const couponChips = document.getElementById("couponChips");

const couponOverlay = document.getElementById("couponOverlay");
const scratchCanvas = document.getElementById("scratchCanvas");
const couponEmoji = document.getElementById("couponEmoji");
const couponTitle = document.getElementById("couponTitle");
const couponText = document.getElementById("couponText");
const couponHint = document.getElementById("couponHint");
const couponKeepBtn = document.getElementById("couponKeepBtn");

let couponsClaimed = 0;
let lanternBusy = false;
let activeCoupon = 0;

let scratchCtx = null;
let scratching = false;
let scratchLast = { x: 0, y: 0 };
let scratchMoves = 0;
let scratchRevealed = false;


function updateCouponCount() {
    if (couponCount) {
        couponCount.textContent = "🎟️ " + couponsClaimed + " / " + COUPONS.length + " coupons collected";
    }
}

updateCouponCount();


if (lanternSparkles) {

    for (let i = 0; i < 50; i++) {

        const spark = document.createElement("span");

        spark.className = "dream-spark";
        spark.style.left = Math.random() * 100 + "%";
        spark.style.top = Math.random() * 100 + "%";
        spark.style.setProperty("--size", (2 + Math.random() * 3) + "px");
        spark.style.animationDelay = (Math.random() * 4) + "s";
        spark.style.animationDuration = (2.5 + Math.random() * 3) + "s";

        lanternSparkles.appendChild(spark);
    }
}


if (lanternRow) {

    COUPONS.forEach((coupon, index) => {

        const lantern = document.createElement("div");

        lantern.className = "lantern";
        lantern.style.setProperty("--i", index);
        lantern.style.setProperty("--sway", (Math.random() * 90 - 45).toFixed(0) + "px");

        lantern.innerHTML = '<div class="lantern-body"></div><div class="lantern-flame"></div>';

        lantern.addEventListener("click", () => sendLantern(lantern, index));

        lanternRow.appendChild(lantern);
    });
}


function sendLantern(lantern, index) {

    if (lanternBusy || lantern.classList.contains("launched")) return;

    lanternBusy = true;

    lantern.classList.add("launched");

    if (lanternInstruction) lanternInstruction.textContent = "Watch it rise... 🏮";

    setTimeout(() => openCoupon(index), 1800);
}


// ---------- scratch card ----------

function setupScratch() {

    const dpr = window.devicePixelRatio || 1;
    const w = scratchCanvas.clientWidth;
    const h = scratchCanvas.clientHeight;

    scratchCanvas.width = w * dpr;
    scratchCanvas.height = h * dpr;

    scratchCtx = scratchCanvas.getContext("2d");
    scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scratchCtx.globalCompositeOperation = "source-over";

    const foil = scratchCtx.createLinearGradient(0, 0, w, h);

    foil.addColorStop(0, "#E9C98F");
    foil.addColorStop(0.5, "#E8B6A0");
    foil.addColorStop(1, "#C87570");

    scratchCtx.fillStyle = foil;
    scratchCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < 70; i++) {
        scratchCtx.fillStyle = "rgba(255, 241, 220, " + (Math.random() * 0.6).toFixed(2) + ")";
        scratchCtx.beginPath();
        scratchCtx.arc(Math.random() * w, Math.random() * h, Math.random() * 2.2 + 0.5, 0, Math.PI * 2);
        scratchCtx.fill();
    }

    scratchCtx.fillStyle = "#8C3F4D";
    scratchCtx.font = "600 15px Poppins, sans-serif";
    scratchCtx.textAlign = "center";
    scratchCtx.textBaseline = "middle";
    scratchCtx.fillText("✦ scratch here ✦", w / 2, h / 2);

    scratchCtx.globalCompositeOperation = "destination-out";

    scratchRevealed = false;
    scratchMoves = 0;
}


function scratchPoint(e) {

    const rect = scratchCanvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * (scratchCanvas.clientWidth / rect.width),
        y: (e.clientY - rect.top) * (scratchCanvas.clientHeight / rect.height)
    };
}


function checkScratch() {

    if (!scratchCtx || scratchRevealed) return;

    const data = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;

    let total = 0;
    let cleared = 0;

    for (let i = 3; i < data.length; i += 4 * 37) {
        total++;
        if (data[i] < 40) cleared++;
    }

    if (cleared / total >= 0.5) revealCoupon();
}


function revealCoupon() {

    scratchRevealed = true;
    scratching = false;

    scratchCanvas.classList.add("done");

    if (couponHint) couponHint.textContent = "you got it! 💗";

    if (couponKeepBtn) couponKeepBtn.classList.remove("hidden");

    const rect = scratchCanvas.getBoundingClientRect();

    for (let i = 0; i < 16; i++) {
        addTrail(
            rect.left + Math.random() * rect.width,
            rect.top + Math.random() * rect.height,
            true
        );
    }
}


if (scratchCanvas) {

    scratchCanvas.addEventListener("pointerdown", (e) => {

        if (scratchRevealed || !scratchCtx) return;

        scratching = true;

        scratchCanvas.setPointerCapture(e.pointerId);

        scratchLast = scratchPoint(e);

        scratchCtx.beginPath();
        scratchCtx.arc(scratchLast.x, scratchLast.y, 17, 0, Math.PI * 2);
        scratchCtx.fill();
    });

    scratchCanvas.addEventListener("pointermove", (e) => {

        if (!scratching || scratchRevealed) return;

        const point = scratchPoint(e);

        scratchCtx.lineWidth = 34;
        scratchCtx.lineCap = "round";
        scratchCtx.lineJoin = "round";

        scratchCtx.beginPath();
        scratchCtx.moveTo(scratchLast.x, scratchLast.y);
        scratchCtx.lineTo(point.x, point.y);
        scratchCtx.stroke();

        scratchLast = point;

        scratchMoves++;

        if (scratchMoves % 6 === 0) checkScratch();
    });

    const stopScratch = () => {
        if (!scratching) return;
        scratching = false;
        checkScratch();
    };

    scratchCanvas.addEventListener("pointerup", stopScratch);
    scratchCanvas.addEventListener("pointercancel", stopScratch);
}


function openCoupon(index) {

    activeCoupon = index;

    const coupon = COUPONS[index];

    couponEmoji.textContent = coupon.emoji;
    couponTitle.textContent = coupon.title;
    couponText.textContent = coupon.text;

    couponHint.textContent = "scratch to reveal ✨";

    couponKeepBtn.classList.add("hidden");

    scratchCanvas.classList.remove("done");

    couponOverlay.classList.add("show");

    setupScratch();
}


function claimCoupon() {

    couponOverlay.classList.remove("show");

    couponsClaimed++;

    updateCouponCount();

    const coupon = COUPONS[activeCoupon];

    const chip = document.createElement("span");

    chip.className = "coupon-chip";
    chip.textContent = coupon.emoji + " " + coupon.short;

    couponChips.appendChild(chip);

    lanternBusy = false;

    if (couponsClaimed >= COUPONS.length) {

        if (lanternInstruction) {
            lanternInstruction.textContent = "Every lantern is in the sky, and every coupon is yours ♡";
        }

        setTimeout(() => lanternNextBtn.classList.remove("hidden"), 900);

    } else if (lanternInstruction) {
        lanternInstruction.textContent = "Send another one up ✨";
    }
}


if (couponKeepBtn) couponKeepBtn.addEventListener("click", claimCoupon);

if (lanternNextBtn) lanternNextBtn.addEventListener("click", () => showSection("choice"));


// ============================================
// VOICE -> FINALE BUTTON
// ============================================

const voiceNextBtn = document.getElementById("voiceNextBtn");

function revealVoiceNext() {
    if (voiceNextBtn) voiceNextBtn.classList.remove("hidden");
}


// ============================================
// FIREWORKS FINALE (dark sky)
// ============================================

const finaleSection = document.getElementById("finale");
const fwCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fwCanvas ? fwCanvas.getContext("2d") : null;
const finaleTitle = document.getElementById("finaleTitle");
const finaleSub = document.getElementById("finaleSub");

// change the closing words here
const FINALE_TITLE = "Happy Birthday, Ankit";

const FW_COLORS = ["#E9C98F", "#E8B6A0", "#C87570", "#FFF1DC", "#FF9EBB", "#F3D690"];

let fwRockets = [];
let fwSparks = [];
let fwRunning = false;
let fwTimer = null;
let fwW = 0;
let fwH = 0;
let typeTimers = [];


function fwResize() {

    if (!fwCanvas) return;

    const dpr = window.devicePixelRatio || 1;

    fwW = fwCanvas.clientWidth;
    fwH = fwCanvas.clientHeight;

    fwCanvas.width = fwW * dpr;
    fwCanvas.height = fwH * dpr;

    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    fwCtx.fillStyle = "#0A0508";
    fwCtx.fillRect(0, 0, fwW, fwH);
}


function fwLaunch(targetX, targetY) {

    const tx = targetX !== undefined ? targetX : fwW * (0.15 + Math.random() * 0.7);
    const ty = targetY !== undefined ? targetY : fwH * (0.12 + Math.random() * 0.38);

    fwRockets.push({
        x: tx + (Math.random() * 80 - 40),
        y: fwH,
        tx: tx,
        ty: ty,
        color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)]
    });

    playLaunch();
}


function fwExplode(x, y, color) {

    const heart = Math.random() < 0.3;
    const count = heart ? 64 : 90;

    playBoom(heart);

    for (let i = 0; i < count; i++) {

        let vx;
        let vy;
        let gravity;

        if (heart) {

            const t = (i / count) * Math.PI * 2;

            vx = 16 * Math.pow(Math.sin(t), 3) * 0.15;
            vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.15;
            gravity = 0.008;

        } else {

            const angle = Math.random() * Math.PI * 2;
            const speed = 1 + Math.random() * 3.2;

            vx = Math.cos(angle) * speed;
            vy = Math.sin(angle) * speed;
            gravity = 0.026;
        }

        fwSparks.push({
            x: x,
            y: y,
            vx: vx,
            vy: vy,
            gravity: gravity,
            alpha: 1,
            decay: 0.006 + Math.random() * 0.008,
            size: 1.4 + Math.random() * 1.6,
            color: Math.random() < 0.8 ? color : "#FFF1DC"
        });
    }
}


function fwLoop() {

    if (!fwRunning) return;

    fwCtx.globalCompositeOperation = "source-over";
    fwCtx.fillStyle = "rgba(10, 5, 8, 0.17)";
    fwCtx.fillRect(0, 0, fwW, fwH);

    fwCtx.globalCompositeOperation = "lighter";

    // rockets
    fwRockets = fwRockets.filter((rocket) => {

        const dx = rocket.tx - rocket.x;
        const dy = rocket.ty - rocket.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 5) {
            fwExplode(rocket.tx, rocket.ty, rocket.color);
            return false;
        }

        rocket.x += (dx / dist) * 5;
        rocket.y += (dy / dist) * 5;

        fwSparks.push({
            x: rocket.x, y: rocket.y, vx: Math.random() - 0.5, vy: Math.random() * 0.8,
            gravity: 0.02, alpha: 0.7, decay: 0.07, size: 1.4, color: "#FFF1DC"
        });

        fwCtx.globalAlpha = 1;
        fwCtx.fillStyle = "#FFF1DC";
        fwCtx.beginPath();
        fwCtx.arc(rocket.x, rocket.y, 2.2, 0, Math.PI * 2);
        fwCtx.fill();

        return true;
    });

    // sparks
    fwSparks = fwSparks.filter((spark) => {

        spark.vx *= 0.975;
        spark.vy *= 0.975;
        spark.vy += spark.gravity;
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.alpha -= spark.decay;

        if (spark.alpha <= 0) return false;

        fwCtx.globalAlpha = spark.alpha;
        fwCtx.fillStyle = spark.color;
        fwCtx.beginPath();
        fwCtx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        fwCtx.fill();

        return true;
    });

    fwCtx.globalAlpha = 1;

    requestAnimationFrame(fwLoop);
}


function typeText(element, text, speed, done) {

    const chars = Array.from(text);

    let i = 0;

    element.textContent = "";

    const timer = setInterval(() => {

        element.textContent += chars[i];

        i++;

        if (i >= chars.length) {
            clearInterval(timer);
            if (done) done();
        }

    }, speed);

    typeTimers.push(timer);
}


function startFinale() {

    if (!fwCanvas || fwRunning) return;

    fwResize();

    fwAudioInit();

    fwRunning = true;

    fwLoop();

    // an opening volley, then a steady show
    for (let i = 0; i < 4; i++) {
        setTimeout(() => fwLaunch(), 500 + i * 900);
    }

    fwTimer = setInterval(() => {
        fwLaunch();
        if (Math.random() < 0.4) setTimeout(() => fwLaunch(), 800);
    }, 2400);

    typeTimers.forEach(clearInterval);
    typeTimers = [];

    if (finaleTitle) finaleTitle.textContent = "";
    if (finaleSub) finaleSub.textContent = "";

    setTimeout(() => {
        typeText(finaleTitle, FINALE_TITLE, 110);
    }, 900);
}


if (finaleSection) {

    finaleSection.addEventListener("pointerdown", (e) => {

        if (!fwRunning) return;

        fwAudioInit();

        const rect = fwCanvas.getBoundingClientRect();

        fwLaunch(e.clientX - rect.left, e.clientY - rect.top);
    });
}

window.addEventListener("resize", () => {
    if (fwRunning) fwResize();
});

document.addEventListener("sectionchange", (event) => {
    if (event.detail === "finale") startFinale();
});



// ============================================
// FIREWORK SOUNDS (made with the Web Audio API, no files needed)
// ============================================

let fwAudio = null;
let fwMaster = null;
let fwNoiseBuffer = null;
let fwMuted = false;

const fwSoundBtn = document.getElementById("fwSound");


function fwAudioInit() {

    if (fwAudio) {
        if (fwAudio.state === "suspended") fwAudio.resume();
        return;
    }

    try {

        fwAudio = new (window.AudioContext || window.webkitAudioContext)();

        fwMaster = fwAudio.createGain();
        fwMaster.gain.value = fwMuted ? 0 : 0.8;
        fwMaster.connect(fwAudio.destination);

        const length = fwAudio.sampleRate * 2;

        fwNoiseBuffer = fwAudio.createBuffer(1, length, fwAudio.sampleRate);

        const data = fwNoiseBuffer.getChannelData(0);

        for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;

    } catch (error) {
        fwAudio = null;
    }
}


function fwNoise() {

    const source = fwAudio.createBufferSource();

    source.buffer = fwNoiseBuffer;
    source.loop = true;

    return source;
}


// a rising whoosh as the rocket climbs
function playLaunch() {

    if (!fwAudio) return;

    const t = fwAudio.currentTime;

    const source = fwNoise();
    const filter = fwAudio.createBiquadFilter();
    const gain = fwAudio.createGain();

    filter.type = "bandpass";
    filter.Q.value = 1.4;
    filter.frequency.setValueAtTime(350, t);
    filter.frequency.exponentialRampToValueAtTime(2200, t + 1.1);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(fwMaster);

    source.start(t, Math.random());
    source.stop(t + 1.3);
}


// a deep boom, a burst of noise, then little crackles
function playBoom(heart) {

    if (!fwAudio) return;

    const t = fwAudio.currentTime;

    // low thump
    const osc = fwAudio.createOscillator();
    const thump = fwAudio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(140 + Math.random() * 30, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.55);

    thump.gain.setValueAtTime(0.0001, t);
    thump.gain.exponentialRampToValueAtTime(0.6, t + 0.02);
    thump.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);

    osc.connect(thump);
    thump.connect(fwMaster);

    osc.start(t);
    osc.stop(t + 0.75);

    // blast
    const blast = fwNoise();
    const lowpass = fwAudio.createBiquadFilter();
    const blastGain = fwAudio.createGain();

    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(2400, t);
    lowpass.frequency.exponentialRampToValueAtTime(180, t + 0.8);

    blastGain.gain.setValueAtTime(0.0001, t);
    blastGain.gain.exponentialRampToValueAtTime(0.4, t + 0.015);
    blastGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);

    blast.connect(lowpass);
    lowpass.connect(blastGain);
    blastGain.connect(fwMaster);

    blast.start(t, Math.random());
    blast.stop(t + 1);

    // crackle
    const crackles = heart ? 7 : 13;

    for (let i = 0; i < crackles; i++) {

        const ct = t + 0.2 + Math.random() * 1.2;

        const click = fwNoise();
        const band = fwAudio.createBiquadFilter();
        const clickGain = fwAudio.createGain();

        band.type = "bandpass";
        band.frequency.value = 3500 + Math.random() * 3500;
        band.Q.value = 4;

        clickGain.gain.setValueAtTime(0.0001, ct);
        clickGain.gain.exponentialRampToValueAtTime(0.05 + Math.random() * 0.04, ct + 0.005);
        clickGain.gain.exponentialRampToValueAtTime(0.0001, ct + 0.05);

        click.connect(band);
        band.connect(clickGain);
        clickGain.connect(fwMaster);

        click.start(ct, Math.random());
        click.stop(ct + 0.07);
    }
}


if (fwSoundBtn) {

    fwSoundBtn.addEventListener("pointerdown", (e) => e.stopPropagation());

    fwSoundBtn.addEventListener("click", () => {

        fwMuted = !fwMuted;

        fwSoundBtn.textContent = fwMuted ? "🔇" : "🔊";

        if (fwMaster) fwMaster.gain.value = fwMuted ? 0 : 0.8;
    });
}