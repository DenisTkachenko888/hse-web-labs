const statsButton = document.getElementById("stats-war");
const inventoryButton = document.getElementById("inventory-war");

const stats = document.getElementById("stats");
const inventory = document.getElementById("inventory");

statsButton.onclick = () => {
    stats.classList.remove("hidden");
    inventory.classList.add("hidden");
};

inventoryButton.onclick = () => {
    stats.classList.add("hidden");
    inventory.classList.remove("hidden");
};

const completeButton = document.getElementById("complete");
const xpText = document.getElementById("xp");

let xp = 0;

completeButton.onclick = () => {
    xp += 10;
    xpText.textContent = xp;
};

const select = document.getElementById("quest-select");
const card = document.querySelector(".card");
const characterName = document.getElementById("character-name");

select.onchange = () => {
    if (select.value === "quest1") {
        card.style.backgroundColor = "rgb(216, 69, 59)";
        characterName.textContent = "Громила";
    } else if (select.value === "quest2") {
        card.style.backgroundColor = "rgb(70, 170, 200)";
        characterName.textContent = "Магистр";
    } else {
        card.style.backgroundColor = "rgb(60, 130, 60)";
        characterName.textContent = "Тень";
    }
};

const questButton = document.getElementById("quest");
const overlay = document.getElementById("overlay");
const closeButton = document.getElementById("close");

questButton.onclick = () => {
    overlay.classList.remove("hidden");
};

closeButton.onclick = () => {
    overlay.classList.add("hidden");
};