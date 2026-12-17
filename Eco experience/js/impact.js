
(() => {
    const questions = [
        {
            question: "Tish yuvayotganda suv kranini qanday ishlatasiz?",
            options: [
                { text: "Doim ochiq qoldiraman", score: 0 },
                { text: "Ba’zan yopaman", score: 1 },
                { text: "Suv kerak bo‘lmaganda yopaman", score: 2 }
            ]
        },
        {
            question: "Chiqindilarni qanday tashlaysiz?",
            options: [
                { text: "Hammasini bir joyga tashlayman", score: 0 },
                { text: "Ba’zi chiqindilarni ajrataman", score: 1 },
                { text: "Imkon qadar turlariga qarab ajrataman", score: 2 }
            ]
        },
        {
            question: "Xonadan chiqayotganda chiroqlarni o‘chirasizmi?",
            options: [
                { text: "Ko‘pincha unutaman", score: 0 },
                { text: "Ba’zan o‘chiraman", score: 1 },
                { text: "Har doim o‘chiraman", score: 2 }
            ]
        },
        {
            question: "Bir martalik plastik mahsulotlardan foydalanishingiz qanday?",
            options: [
                { text: "Tez-tez foydalanaman", score: 0 },
                { text: "Ba’zan foydalanaman", score: 1 },
                { text: "Imkon qadar kamaytiraman", score: 2 }
            ]
        },
        {
            question: "Oziq-ovqat isrof bo‘lishining oldini olasizmi?",
            options: [
                { text: "Bu haqda ko‘p o‘ylamayman", score: 0 },
                { text: "Ba’zan e’tibor beraman", score: 1 },
                { text: "Keragicha olib, isrof qilmaslikka harakat qilaman", score: 2 }
            ]
        },
        {
            question: "Yaqin masofaga borishda qaysi transportni tanlaysiz?",
            options: [
                { text: "Har doim avtomobil", score: 0 },
                { text: "Vaziyatga qarab", score: 1 },
                { text: "Imkon bo‘lsa piyoda yoki velosipedda", score: 2 }
            ]
        },
        {
            question: "Tabiat va ekologiya haqida ma’lumot o‘rganasizmi?",
            options: [
                { text: "Deyarli hech qachon", score: 0 },
                { text: "Ba’zan", score: 1 },
                { text: "Muntazam ravishda", score: 2 }
            ]
        },
        {
            question: "Suv va elektr energiyasini tejashga e’tibor berasizmi?",
            options: [
                { text: "Kamdan-kam", score: 0 },
                { text: "Ba’zan", score: 1 },
                { text: "Kundalik odatimga aylantirganman", score: 2 }
            ]
        }
    ];

    const suggestions = [
        {
            min: 0,
            max: 39,
            title: "Yangi boshlanish",
            description: "Ekologik odatlarni shakllantirish uchun yaxshi imkoniyat bor.",
            tips: [
                "Suv va elektr energiyasini tejashdan boshlang.",
                "Chiqindilarni ajratish haqida ma’lumot oling.",
                "Har kuni bitta foydali ekologik odatni sinab ko‘ring."
            ]
        },
        {
            min: 40,
            max: 69,
            title: "Yaxshi yo‘nalish",
            description: "Siz ayrim ekologik odatlarga amal qilasiz. Endi ularni muntazam qilish vaqti keldi.",
            tips: [
                "Bir martalik plastikdan foydalanishni kamaytiring.",
                "Oziq-ovqat isrofini nazorat qiling.",
                "Ekologik bilimlaringizni kengaytiring."
            ]
        },
        {
            min: 70,
            max: 100,
            title: "Yaxshi odatlar",
            description: "Javoblaringiz ekologik odatlarga e’tibor berishingizni ko‘rsatadi.",
            tips: [
                "Foydali odatlaringizni davom ettiring.",
                "Yangi ekologik loyihalar haqida o‘rganing.",
                "Atrofingizdagilar bilan foydali bilimlarni ulashing."
            ]
        }
    ];

    let currentQuestion = 0;
    let answers = [];

    const maximumScore = questions.length * 2;

    function getElements() {
        return {
            modal: document.getElementById("impact-modal"),
            content: document.getElementById("impact-quiz"),
            result: document.getElementById("impact-result"),
            start: document.getElementById("start-impact")
        };
    }

    function openModal() {
        const modal = getElements().modal;
        if (!modal) return;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function closeModal() {
        const modal = getElements().modal;
        if (!modal) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    }

    function startQuiz() {
        currentQuestion = 0;
        answers = [];

        const result = getElements().result;
        if (result) result.innerHTML = "";

        openModal();
        renderQuestion();
    }

    function renderQuestion() {
        const content = getElements().content;
        if (!content) return;

        const question = questions[currentQuestion];
        const progress = Math.round(
            ((currentQuestion + 1) / questions.length) * 100
        );

        content.innerHTML = `
            <div class="impact-question">
                <div class="impact-quiz-progress">
                    <span>Savol ${currentQuestion + 1} / ${questions.length}</span>
                    <span>${progress}%</span>
                </div>

                <div class="impact-progress-track">
                    <div class="impact-progress-fill" style="width: ${progress}%"></div>
                </div>

                <h3>${question.question}</h3>

                <div class="impact-options">
                    ${question.options.map((option, index) => `
                        <button
                            class="impact-option"
                            type="button"
                            data-answer="${index}"
                        >
                            <span class="impact-option-number">${index + 1}</span>
                            <span>${option.text}</span>
                        </button>
                    `).join("")}
                </div>
            </div>
        `;

        content.querySelectorAll("[data-answer]").forEach(button => {
            button.addEventListener("click", () => {
                selectAnswer(Number(button.dataset.answer));
            });
        });
    }

    function selectAnswer(index) {
        const question = questions[currentQuestion];
        const selected = question.options[index];

        if (!selected) return;

        answers[currentQuestion] = selected.score;

        currentQuestion++;

        if (currentQuestion < questions.length) {
            renderQuestion();
        } else {
            showResult();
        }
    }

    function calculateScore() {
        const total = answers.reduce((sum, score) => sum + score, 0);
        return Math.round((total / maximumScore) * 100);
    }

    function getAssessment(score) {
        return suggestions.find(item => score >= item.min && score <= item.max)
            || suggestions[0];
    }

    function showResult() {
        const score = calculateScore();
        const assessment = getAssessment(score);
        const content = getElements().content;
        const result = getElements().result;

        if (content) {
            content.innerHTML = `
                <div class="impact-finished">
                    <div class="impact-score-circle">
                        <strong>${score}%</strong>
                        <span>natija</span>
                    </div>

                    <h3>${assessment.title}</h3>
                    <p>${assessment.description}</p>

                    <div class="impact-tips">
                        <h4>Siz uchun tavsiyalar</h4>
                        ${assessment.tips.map((tip, index) => `
                            <div class="impact-tip">
                                <span>${index + 1}</span>
                                <p>${tip}</p>
                            </div>
                        `).join("")}
                    </div>

                    <button class="primary-button" id="impact-retry" type="button">
                        Testni qayta ishlash
                    </button>

                    <button class="secondary-button" id="impact-close-result" type="button">
                        Yopish
                    </button>
                </div>
            `;
        }

        if (result) {
            result.innerHTML = `
                <div class="impact-result-card">
                    <span>Ekologik odatlar bahosi</span>
                    <strong>${score}%</strong>
                    <h3>${assessment.title}</h3>
                    <p>${assessment.description}</p>
                </div>
            `;
        }

        const retry = document.getElementById("impact-retry");
        const close = document.getElementById("impact-close-result");

        if (retry) retry.addEventListener("click", startQuiz);
        if (close) close.addEventListener("click", closeModal);

        const completedLessons = EcoApp?.data?.completedLessons;

        if (Array.isArray(completedLessons)) {
            if (!completedLessons.includes("impact-test")) {
                completedLessons.push("impact-test");

                if (typeof EcoApp.saveData === "function") {
                    EcoApp.saveData();
                }
            }
        }
    }

    function init() {
        const elements = getElements();

        if (elements.start) {
            elements.start.addEventListener("click", startQuiz);
        }

        const modal = elements.modal;

        if (modal) {
            modal.querySelectorAll("[data-close-modal]").forEach(button => {
                button.addEventListener("click", closeModal);
            });

            modal.addEventListener("click", event => {
                if (event.target === modal) closeModal();
            });
        }

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeModal();
        });
    }

    window.EcoImpact = {
        start: startQuiz,
        questions,
        calculateScore
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
