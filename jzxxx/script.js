const form = document.getElementById("checkForm");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const nameError = document.getElementById("nameError");
const ageError = document.getElementById("ageError");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = nameInput.value.trim();
    const ageValue = ageInput.value.trim();

    nameError.textContent = "";
    ageError.textContent = "";

    let hasError = false;

    if (nameValue !== "Акнура") {
        nameError.textContent = "нет ты не Акнура";
        hasError = true;
    }

    if (ageValue !== "14") {
        ageError.textContent = "нет тебе не столько лет";
        hasError = true;
    }

    if (!hasError) {
        window.location.href = "page3.html";
    }
});