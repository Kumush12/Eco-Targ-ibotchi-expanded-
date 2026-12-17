
const EcoTranslations = {
    currentLanguage: "uz",

    dictionaries: {
        uz: {
            home: "Bosh sahifa",
            impact: "Eko ta’sir",
            quests: "Vazifalar",
            aral: "Orol dengizi",
            learn: "O‘rganish",
            arena: "Eko arena",
            rank: "Reyting",
            profile: "Profil",
            start: "Boshlash",
            explore: "O‘rganish",
            completed: "Bajarildi",
            progress: "Jarayon",
            next: "Keyingi",
            back: "Orqaga",
            finish: "Yakunlash",
            retry: "Qayta urinish",
            close: "Yopish",
            save: "Saqlash",
            reset: "Qayta boshlash",
            correct: "To‘g‘ri javob!",
            incorrect: "Bu safar noto‘g‘ri.",
            noTasks: "Hozircha vazifalar yo‘q.",
            noLessons: "Hozircha darslar yo‘q.",
            comingSoon: "Tez orada"
        },

        ru: {
            home: "Главная",
            impact: "Эковлияние",
            quests: "Задания",
            aral: "Аральское море",
            learn: "Обучение",
            arena: "Экоарена",
            rank: "Рейтинг",
            profile: "Профиль",
            start: "Начать",
            explore: "Изучить",
            completed: "Выполнено",
            progress: "Прогресс",
            next: "Далее",
            back: "Назад",
            finish: "Завершить",
            retry: "Повторить",
            close: "Закрыть",
            save: "Сохранить",
            reset: "Начать заново",
            correct: "Правильный ответ!",
            incorrect: "В этот раз неверно.",
            noTasks: "Пока нет заданий.",
            noLessons: "Пока нет уроков.",
            comingSoon: "Скоро"
        },

        en: {
            home: "Home",
            impact: "Eco Impact",
            quests: "Quests",
            aral: "Aral Sea",
            learn: "Learn",
            arena: "Eco Arena",
            rank: "Ranking",
            profile: "Profile",
            start: "Start",
            explore: "Explore",
            completed: "Completed",
            progress: "Progress",
            next: "Next",
            back: "Back",
            finish: "Finish",
            retry: "Try again",
            close: "Close",
            save: "Save",
            reset: "Start over",
            correct: "Correct answer!",
            incorrect: "Not quite right this time.",
            noTasks: "No tasks available yet.",
            noLessons: "No lessons available yet.",
            comingSoon: "Coming soon"
        }
    },

    init() {
        const savedLanguage = localStorage.getItem("ecoLanguage");

        if (savedLanguage && this.dictionaries[savedLanguage]) {
            this.currentLanguage = savedLanguage;
        }

        this.apply();
        this.createSelector();
    },

    translate(key) {
        const dictionary = this.dictionaries[this.currentLanguage];

        return dictionary[key] || this.dictionaries.uz[key] || key;
    },

    apply() {
        document.documentElement.lang = this.currentLanguage;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            const translation = this.translate(key);

            if (translation) {
                element.textContent = translation;
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            element.placeholder = this.translate(key);
        });
    },

    setLanguage(language) {
        if (!this.dictionaries[language]) {
            return;
        }

        this.currentLanguage = language;
        localStorage.setItem("ecoLanguage", language);
        this.apply();

        if (window.EcoApp) {
            EcoApp.toast(
                language === "uz"
                    ? "Til o‘zgartirildi."
                    : language === "ru"
                        ? "Язык изменён."
                        : "Language changed."
            );
        }
    },

    createSelector() {
        const header = document.querySelector(".header-actions");

        if (!header || document.getElementById("language-selector")) {
            return;
        }

        const selector = document.createElement("select");

        selector.id = "language-selector";
        selector.className = "language-selector";
        selector.setAttribute("aria-label", "Tilni tanlash");

        const languages = [
            { value: "uz", label: "UZ" },
            { value: "ru", label: "RU" },
            { value: "en", label: "EN" }
        ];

        languages.forEach(language => {
            const option = document.createElement("option");

            option.value = language.value;
            option.textContent = language.label;

            selector.appendChild(option);
        });

        selector.value = this.currentLanguage;

        selector.addEventListener("change", event => {
            this.setLanguage(event.target.value);
        });

        header.insertBefore(selector, header.firstChild);
    }
};

window.EcoTranslations = EcoTranslations;

document.addEventListener("DOMContentLoaded", () => {
    EcoTranslations.init();
});
