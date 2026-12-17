document.addEventListener("DOMContentLoaded", () => {
    const image = document.getElementById("aral-main-image");
    const yearLabel = document.getElementById("aral-year");
    const title = document.getElementById("aral-image-title");
    const description = document.getElementById("aral-image-description");
    const source = document.getElementById("aral-image-source");
    const selector = document.getElementById("aral-year-selector");
    const factsContainer = document.getElementById("aral-facts");

    if (!image || !selector) return;

    const images = {
        1964: {
            url: "https://assets.science.nasa.gov/content/dam/science/cds/svs/a010000/a010800/a010862/aral_sea_argon_1964233_1024x576.jpg",
            title: "Orol dengizi — 1964",
            description: "Orol dengizi hali katta suv havzasi bo‘lgan davr. Tasvir ARGON sun’iy yo‘ldoshi orqali olingan.",
            satellite: "ARGON KH-5",
            source: "https://science.nasa.gov/svs/shrinking-aral-sea-101/"
        },
        1973: {
            url: "https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a002100/a002117/aral-date-1973.jpg",
            title: "Orol dengizi — 1973",
            description: "Landsat-1 tasvirida dengizning katta qismi hali saqlanib qolgan, ammo qisqarish jarayoni boshlangan edi.",
            satellite: "LANDSAT-1",
            source: "https://science.nasa.gov/svs/dramatic-evaporation-of-the-aral-sea-with-dates/"
        },
        1987: {
            url: "https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a002100/a002117/aral-date-1987.jpg",
            title: "Orol dengizi — 1987",
            description: "Dengizning shimoliy va janubiy qismlari orasidagi bog‘lanish ancha zaiflashgan. Suv maydoni sezilarli qisqargan.",
            satellite: "LANDSAT-4",
            source: "https://science.nasa.gov/svs/dramatic-evaporation-of-the-aral-sea-with-dates/"
        },
        2000: {
            url: "https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a002100/a002117/aral-date-2000.jpg",
            title: "Orol dengizi — 2000",
            description: "Suv maydoni yanada qisqargan. Janubiy qism bir nechta alohida suv havzalariga ajrala boshlagan.",
            satellite: "LANDSAT-7",
            source: "https://science.nasa.gov/svs/dramatic-evaporation-of-the-aral-sea-with-dates/"
        },
        2011: {
            url: "https://assets.science.nasa.gov/content/dam/science/cds/svs/a010000/a010800/a010862/aral_sea_30fps_2011_1024x576.jpg",
            title: "Orol dengizi — 2011",
            description: "Dengiz bir nechta alohida suv havzalariga bo‘lingan. Shimoliy Orolning holati esa janubiy qismdan farq qiladi.",
            satellite: "NASA MODIS / TERRA",
            source: "https://science.nasa.gov/svs/shrinking-aral-sea-101/"
        },
        2025: {
            url: "https://assets.science.nasa.gov/content/dam/science/cds/svs/a010000/a010800/a010862/aral_sea_30fps_2025_1024x576.jpg",
            title: "Orol dengizi — 2025",
            description: "Dengizning qisqarishi davom etmoqda. Shimoliy va janubiy qismlar orasidagi bog‘lanish ancha zaiflashgan.",
            satellite: "NASA MODIS / TERRA",
            source: "https://science.nasa.gov/svs/shrinking-aral-sea-101/"
        }
    };

    const facts = [
        {
            year: "1964",
            heading: "Katta suv havzasi",
            text: "Orol dengizi o‘zining tarixiy hajmiga yaqin holatda edi."
        },
        {
            year: "1973",
            heading: "O‘zgarishlar davri",
            text: "Daryolar suvining sug‘orishga yo‘naltirilishi dengizga keladigan suv miqdorini kamaytirdi."
        },
        {
            year: "1987",
            heading: "Dengiz ikkiga ajralmoqda",
            text: "Suv sathi pasayishi natijasida shimoliy va janubiy qismlar orasidagi aloqa uzila boshladi."
        },
        {
            year: "2000",
            heading: "Qisqarish davom etmoqda",
            text: "Janubiy qismning ayrim hududlarida suv maydoni keskin kamaydi."
        },
        {
            year: "2011",
            heading: "Alohida suv havzalari",
            text: "NASA tasvirlarida Orol dengizining bir nechta alohida suv havzalariga bo‘lingani ko‘rinadi."
        }
    ];

    function showFacts() {
        if (!factsContainer) return;

        factsContainer.innerHTML = facts.map(fact => `
            <article class="aral-fact-card">
                <span>${fact.year}</span>
                <h3>${fact.heading}</h3>
                <p>${fact.text}</p>
            </article>
        `).join("");
    }

    function changeYear(year) {
        const data = images[year];

        if (!data) return;

        const preload = new Image();

        preload.onload = () => {
            image.src = data.url;
            image.alt = `${year}-yildagi Orol dengizi — NASA ${data.satellite} tasviri`;

            if (yearLabel) yearLabel.textContent = year;
            if (title) title.textContent = data.title;
            if (description) description.textContent = data.description;
            if (source) source.textContent = `NASA / ${data.satellite}`;

            const sourceLink = document.querySelector(".aral-information .text-link");

            if (sourceLink) {
                sourceLink.href = data.source;
                sourceLink.textContent = "NASA tasvirining manbasi ↗";
            }

            selector.querySelectorAll("button").forEach(button => {
                button.classList.toggle("active", button.dataset.year === String(year));
            });
        };

        preload.onerror = () => {
            if (source) {
                source.textContent = "Rasm yuklanmadi. NASA manbasini oching.";
            }
        };

        preload.src = data.url;
    }

    selector.addEventListener("click", event => {
        const button = event.target.closest("button[data-year]");

        if (!button) return;

        changeYear(button.dataset.year);
    });

    showFacts();
    changeYear("2000");
});
