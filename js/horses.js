const horseGrid = document.querySelector("#horse-grid");
const horseCount = document.querySelector("#horse-count");
const filterButtons = document.querySelectorAll(".filter-btn");

const levelNames = {
    "beginner": "Beginner",
    "intermediate": "Intermediate",
    "advanced": "Advanced",
    "not-ridden": "Not ridden"
};

const sortedHorses = typeof horses === "undefined"
    ? []
    : [...horses].sort(function (a, b) {
        return a.name.localeCompare(b.name);
    });

function renderHorses(level) {
    const list = level === "all"
        ? sortedHorses
        : sortedHorses.filter(function (horse) {
            return horse.level === level;
        });

    horseCount.textContent = list.length + " horses";

    horseGrid.innerHTML = list.map(function (horse) {
        const photo = horse.photo
            ? `<img src="${horse.photo}" alt="${horse.name}" loading="lazy">`
            : `<span>${horse.name[0]}</span>`;

        return `
            <article class="horse-card">
                <div class="horse-photo">${photo}</div>
                <div class="horse-info">
                    <span class="horse-level">${levelNames[horse.level]}</span>
                    <h3>${horse.name}</h3>
                    <p>${horse.breed} · ${horse.sex}</p>
                </div>
            </article>`;
    }).join("");
}

if (horseGrid) {
    if (typeof horses === "undefined") {
        console.error("Нет данных о лошадях: в horses.html файл data/horses.js должен быть подключён ПЕРЕД js/horses.js");
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            filterButtons.forEach(function (b) {
                b.classList.remove("is-active");
                b.setAttribute("aria-pressed", "false");
            });
            button.classList.add("is-active");
            button.setAttribute("aria-pressed", "true");
            renderHorses(button.dataset.level);
        });
    });

    renderHorses("all");
}