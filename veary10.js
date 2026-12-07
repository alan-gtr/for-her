document.addEventListener("DOMContentLoaded", () => {
    const notice = document.getElementById("outingNotice");
    const choiceButtons = document.querySelectorAll(".outing-btn[data-choice]");

    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (_) {
                // fallback ниже
            }
        }
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        let ok = false;
        try {
            ok = document.execCommand("copy");
        } catch (_) {
            ok = false;
        }
        document.body.removeChild(textarea);
        return ok;
    }

    choiceButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const choice = btn.getAttribute("data-choice");
            const message = `Привет! Я выбрала на сайте вариант «${choice}» — давай сходим! 😊`;
            const copied = await copyText(message);

            if (notice) {
                notice.classList.remove("hidden");
                notice.textContent = copied
                    ? `Сообщение для «${choice}» скопировано — просто вставь его в Telegram (Ctrl+V).`
                    : `Открываю Telegram для варианта «${choice}».`;
            }
        });
    });
});