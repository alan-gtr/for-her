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