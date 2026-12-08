document.addEventListener("DOMContentLoaded", () => {
    const arena = document.getElementById("gameArena");
    const startBtn = document.getElementById("startGameBtn");
    const scoreDisplay = document.getElementById("scoreDisplay");
    const livesDisplay = document.getElementById("livesDisplay");
    const timerDisplay = document.getElementById("timerDisplay");

    const resultPanel = document.getElementById("resultPanel");
    const resultText = document.getElementById("resultText");
    const wishInput = document.getElementById("wishInput");
    const sendTgBtn = document.getElementById("sendTgBtn");
    const tgStatus = document.getElementById("tgStatus");
    const retryBtn = document.getElementById("retryBtn");

    const GAME_DURATION = 10;const MAX_LIVES = 3;
    const TG_USERNAME = "zerokk166";

    let score = 0;
    let lives = MAX_LIVES;
    let timeLeft = GAME_DURATION;
    let isPlaying = false;
    let timerInterval = null;
    let spawnInterval = null;
    let rafId = null;
    let activeItems = [];

    function renderHud() {
        scoreDisplay.textContent = `Очки: ${score}`;
        livesDisplay.textContent = "❤️".repeat(Math.max(0, lives)) || "💔";
        timerDisplay.textContent = `⏱ ${timeLeft}с`;
    }

    function clearItems() {
        activeItems.forEach((item) => {
            if (item.el && item.el.parentNode) {
                item.el.parentNode.removeChild(item.el);
            }
        });
        activeItems = [];
    }

    function stopLoops() {
        isPlaying = false;
        clearInterval(timerInterval);
        clearInterval(spawnInterval);
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        clearItems();
    }

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (_) {
                // fallback
            }
        }
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try {
            ok = document.execCommand("copy");
        } catch (_) {
            ok = false;
        }
        document.body.removeChild(ta);
        return ok;
    }

    function finishGame(lostByBombs) {
        stopLoops();
        renderHud();

        resultPanel.classList.remove("hidden");
        tgStatus.classList.add("hidden");

        if (lostByBombs) {
            score = 0;
            renderHud();
            resultText.textContent =
                "Ты поймала 3бомбочки 💣 и проиграла — очки не засчитались! Попробуй ещё раз, а пока можешь написать, что бы ты ещё хотела на Новый год.";
            retryBtn.classList.remove("hidden");
        } else {
            resultText.textContent =
                `Ты собрала ${score} очков, теперь ты получишь ${score} пачек мармеладок 🍬, и напиши, что бы ты ещё хотела на Новый год.`;
            retryBtn.classList.add("hidden");
        }
    }

    function spawnItem() {
        if (!isPlaying) return;

        const roll = Math.random();
        let kind = "heart";
        let symbol = "💗";

        if (roll < 0.38) {
            kind = "bomb";
            symbol = "💣";
        } else if (roll < 0.68) {
            kind = "flower";
            symbol = "🌸";
        }

        const el = document.createElement("button");
        el.type = "button";
        el.className = "falling-item";
        el.textContent = symbol;

        const arenaWidth = arena.clientWidth || 320;
        const maxLeft = Math.max(10, arenaWidth - 44);
        const startX = Math.floor(Math.random() * maxLeft);
        const startY = -36;
        const speed =
            kind === "bomb"
                ? 1.45 + Math.random() * 0.9
                : 3.1 + Math.random() * 2.1;

        el.style.left = `${startX}px`;
        el.style.top = `${startY}px`;

        const itemObj = { el, kind, y: startY, speed };

        el.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            if (!isPlaying) return;

            if (kind === "bomb") {
                lives -= 1;
                renderHud();
                if (lives <= 0) {
                    finishGame(true);
                    return;
                }
            } else {
                score += 1;
                renderHud();
            }

            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
            activeItems = activeItems.filter((x) => x !== itemObj);
        });

        arena.appendChild(el);
        activeItems.push(itemObj);
    }
    function updateLoop() {
        if (!isPlaying) return;

        const arenaHeight = arena.clientHeight || 290;
        const remaining = [];

        for (const item of activeItems) {
            item.y += item.speed;
            item.el.style.top = `${item.y}px`;

            if (item.y > arenaHeight + 10) {
                if (item.el.parentNode) {
                    item.el.parentNode.removeChild(item.el);
                }
            } else {
                remaining.push(item);
            }
        }

        activeItems = remaining;
        rafId = requestAnimationFrame(updateLoop);
    }

    function startGame() {
        stopLoops();
        score = 0;
        lives = MAX_LIVES;
        timeLeft = GAME_DURATION;
        isPlaying = true;

        startBtn.classList.add("hidden");
        resultPanel.classList.add("hidden");
        retryBtn.classList.add("hidden");
        wishInput.value = "";
        renderHud();

        spawnItem();
        spawnInterval = setInterval(spawnItem, 440);

        timerInterval = setInterval(() => {
            timeLeft -= 1;
            renderHud();
            if (timeLeft <= 0) {
                finishGame(false);
            }
        }, 1000);

        rafId = requestAnimationFrame(updateLoop);
    }

    startBtn.addEventListener("click", startGame);
    retryBtn.addEventListener("click", startGame);

    sendTgBtn.addEventListener("click", async () => {
        const wish = wishInput.value.trim();
        const message = wish
            ? `Мини-игра: очков — ${score} (мармеладок: ${score}). Пожелание на Новый год: ${wish}`
            : `Мини-игра: очков — ${score} (мармеладок: ${score}). Пожелание на Новый год не указано.`;

        const copied = await copyToClipboard(message);
        tgStatus.classList.remove("hidden");
        tgStatus.textContent = copied
            ? "Текст скопирован! Открываю Telegram — просто вставь сообщение (Ctrl+V)."
            : "Открываю Telegram — напиши ей результат и желание.";

        window.open(`https://t.me/${TG_USERNAME}`, "_blank", "noopener,noreferrer");
    });

    renderHud();
});