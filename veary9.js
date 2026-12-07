document.addEventListener("DOMContentLoaded", () => {
    const TELEGRAM_URL = "https://t.me/zerokk166";

    const MENUS = {
        sushi: {
            heading: "Суши 🍣",
            label: "суши",
            items: [
                { id: "nigiri-salmon", name: "Нигири с лососем", desc: "рис и ломтик лосося" },
                { id: "nigiri-tuna", name: "Нигири с тунцом", desc: "рис и ломтик тунца" },
                { id: "nigiri-eel", name: "Нигири с угрём", desc: "рис, угорь, соус унаги" },
                { id: "nigiri-shrimp", name: "Нигири с креветкой", desc: "рис и креветка" },
                { id: "gunkan-spicy-salmon", name: "Гункан с лососем спайси", desc: "лосось в остром соусе на рисе, обёрнут в нори" },
                { id: "gunkan-eel", name: "Гункан с угрём", desc: "угорь, соус унаги, кунжут" },
                { id: "gunkan-roe", name: "Гункан с икрой", desc: "икра масаго или тобико" },
                { id: "gunkan-crab", name: "Гункан со снежным крабом", desc: "краб с майонезом в нори" },
                { id: "sashimi-salmon", name: "Сашими из лосося", desc: "ломтики лосося без риса" },
                { id: "sashimi-tuna", name: "Сашими из тунца", desc: "ломтики тунца без риса" }
            ]
        },
        rolls: {
            heading: "Роллы  rolled",
            label: "роллы",
            items: [
                { id: "philadelphia", name: "Филадельфия с лососем", desc: "лосось, сливочный сыр, огурец, рис, нори" },
                { id: "california", name: "Калифорния со снежным крабом", desc: "снежный краб, авокадо, огурец, икра тобико"},
                { id: "baked-salmon", name: "Запечённый ролл с лососем", desc: "лосось, сыр, спайси-шапочка, соус унаги" },
                { id: "dragon", name: "Дракон с угрём", desc: "угорь, сливочный сыр, огурец, кунжут, унаги" },
                { id: "tempura-shrimp", name: "Темпура с креветкой", desc: "хрустящая креветка в кляре, сыр, зелень" },
                { id: "canada", name: "Канада", desc: "угорь, лосось, сливочный сыр, огурец" }
            ]
        }
    };
    MENUS.rolls.heading = "Роллы  rolled".replace(" rolled", " 🍣");

    const categoryScreen = document.getElementById("categoryScreen");
    const menuScreen = document.getElementById("menuScreen");
    const openSushiBtn = document.getElementById("openSushiBtn");
    const openRollsBtn = document.getElementById("openRollsBtn");
    const backToCategoryBtn = document.getElementById("backToCategoryBtn");
    const menuHeading = document.getElementById("menuHeading");
    const itemsList = document.getElementById("itemsList");
    const selectionStatus = document.getElementById("selectionStatus");
    const shareTgBtn = document.getElementById("shareTgBtn");
    const copyNotice = document.getElementById("copyNotice");let currentCategory = "sushi";
    const selectedIds = new Set();

    function renderMenu(categoryKey) {
        currentCategory = categoryKey;
        const data = MENUS[categoryKey];
        menuHeading.textContent = data.heading;
        itemsList.innerHTML = "";
        copyNotice.classList.add("hidden");

        data.items.forEach((item) => {
            const isSelected = selectedIds.has(item.id);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `menu-item${isSelected ? " is-selected" : ""}`;
            btn.setAttribute("aria-pressed", String(isSelected));

            btn.innerHTML = `
                <span class="item-check">${isSelected ? "✓" : "○"}</span>
                <span class="item-content">
                    <span class="item-name">${item.name}</span>
                    <span class="item-desc">${item.desc}</span>
                </span>
            `;

            btn.addEventListener("click", () => {
                if (selectedIds.has(item.id)) {
                   selectedIds.delete(item.id);
                } else {
                    selectedIds.add(item.id);
                }
                renderMenu(currentCategory);
            });

            itemsList.appendChild(btn);
        });

        updateSelectionUI();
    }

    function getSelectedItems() {
        const allItems = [...MENUS.sushi.items, ...MENUS.rolls.items];
        return allItems.filter((item) => selectedIds.has(item.id));
    }

    function updateSelectionUI() {
        const count = selectedIds.size;
        if (count === 0) {
            selectionStatus.textContent = "Нажми на то, что хочешь 👇";
            shareTgBtn.classList.add("hidden");
        }else {
            selectionStatus.textContent = `Выбрано: ${count}`;
            shareTgBtn.classList.remove("hidden");
        }
    }

    function buildTelegramMessage() {
        const chosen = getSelectedItems().map((item) => `• ${item.name}`).join("\n");
        return `Привет! Я выбрала на сайте:\n${chosen}\n\nХочу именно это! 😊 `;
   }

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

    openSushiBtn.addEventListener("click", () => {
        categoryScreen.classList.add("hidden");
        menuScreen.classList.remove("hidden");
        renderMenu("sushi");
    });

    openRollsBtn.addEventListener("click", () => {
        categoryScreen.classList.add("hidden");menuScreen.classList.remove("hidden");
        renderMenu("rolls");
    });

    backToCategoryBtn.addEventListener("click", () => {
        menuScreen.classList.add("hidden");
        categoryScreen.classList.remove("hidden");
        copyNotice.classList.add("hidden");
    });

    shareTgBtn.addEventListener("click", async () => {
        if (selectedIds.size === 0) return;
        const message = buildTelegramMessage();
        const copied = await copyText(message);

        copyNotice.classList.remove("hidden");
        copyNotice.textContent = copied
            ? "Текст скопирован! Открываю Telegram — просто вставь его в чат (Ctrl+V)."
            : "Открываю Telegram — скопируй выбранные позиции и отправь в чат.";

        window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");
    });
});