document.addEventListener("DOMContentLoaded", () => {
    const inputEl = document.getElementById("secret-answer");
    const buttonEl = document.getElementById("check-secret-btn");
    const errorEl = document.getElementById("secret-error");
    const hintEl = document.getElementById("secret-hint");

    // Правильные варианты ответа (в нижнем регистре)
    const CORRECT_ANSWERS = ["стрим", "на стриме"];

    // Отмазки и частые опечатки
    const BAD_ANSWERS = [
        "хз",
        "хзз",
        "нк знаю",
        "не знаю",
        "незнаю",
        "не помню",
        "непомню",
        "хз не помню",
        "не помню хз",
        "без понятия",
        "понятия не имею",
        "забыла",
        "забыл"
    ];

    function showError(message) {
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.hidden = false;
            errorEl.style.display = "block";
        }
        if (hintEl) {
            hintEl.hidden = false;
            hintEl.style.display = "block";
        }
    }

    function hideError() {
        if (errorEl) {
            errorEl.hidden = true;
            errorEl.style.display = "none";
        }
        if (hintEl) {
            hintEl.hidden = true;
            hintEl.style.display = "none";
        }
    }

    function checkAnswer() {
        if (!inputEl) return;

        const value = inputEl.value.trim().toLowerCase();if (!value) {
            showError("Напиши сначала ответ!");
            return;
        }

        const isBad = BAD_ANSWERS.some((bad) => value === bad || value.includes(bad));
        if (isBad) {
            showError("Не отмазывайся, такой ответ не засчитан!");
            return;
        }

        if (!CORRECT_ANSWERS.includes(value)) {
            showError("Неверный ответ, попробуй ещё раз!");
            return;
        }

        hideError();
        window.location.href = "page4.html";
    }

    if (buttonEl) {
        buttonEl.addEventListener("click", checkAnswer);
    }

    if (inputEl) {
        inputEl.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                checkAnswer();
            }
        });
    }
});
for (const p of pieces) {
            p.vx *= p.drag;
            p.vy = p.vy * p.drag + p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.vRot;

            if (p.y > canvas.height * 0.75) {
                p.alpha -= 0.02;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        }

        if (pieces.length > 0) {
            animationId = requestAnimationFrame(update);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    createBurst(180, 0.42);
    setTimeout(() => createBurst(90, 0.3), 450);

    cancelAnimationFrame(animationId);
    update();