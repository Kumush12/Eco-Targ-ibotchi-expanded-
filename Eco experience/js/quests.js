(() => {
    const quests = [
        { id: 1, title: "Suvni tejang", description: "Tish yuvayotganda kranni ochiq qoldirmang.", category: "Suv", xp: 20 },
        { id: 2, title: "Chiroqlarni o‘chiring", description: "Ishlatilmayotgan xonadagi chiroqlarni o‘chiring.", category: "Energiya", xp: 15 },
        { id: 3, title: "Qayta foydalaning", description: "Bir martalik paket o‘rniga qayta ishlatiladigan sumka tanlang.", category: "Chiqindi", xp: 20 },
        { id: 4, title: "Daraxt eking", description: "Ko‘chat ekish yoki mavjud o‘simlikni parvarishlashga vaqt ajrating.", category: "Tabiat", xp: 30 },
        { id: 5, title: "Plastikdan kamroq foydalaning", description: "Bugun bir martalik plastik mahsulotdan foydalanmaslikka harakat qiling.", category: "Chiqindi", xp: 20 },
        { id: 6, title: "Atrofni tozalang", description: "Yaqin atrofdagi chiqindilarni xavfsiz tarzda yig‘ishtiring.", category: "Tozalik", xp: 25 },
        { id: 7, title: "Qog‘ozni tejang", description: "Keraksiz qog‘oz sarfini kamaytiring.", category: "Resurslar", xp: 15 },
        { id: 8, title: "Ekologik maqola o‘qing", description: "Atrof-muhit muammolari haqida bitta maqola o‘qing.", category: "Bilim", xp: 20 },
        { id: 9, title: "Chiqindilarni ajrating", description: "Qog‘oz, plastik va boshqa chiqindilarni alohida saralang.", category: "Chiqindi", xp: 25 },
        { id: 10, title: "Suv oqishini tekshiring", description: "Uyda suv kranlaridan suv sizmayotganini tekshiring.", category: "Suv", xp: 15 },
        { id: 11, title: "O‘simlikni parvarishlang", description: "Uy yoki maktabdagi biror o‘simlikka g‘amxo‘rlik qiling.", category: "Tabiat", xp: 15 },
        { id: 12, title: "Ekologik odatni ulashing", description: "Do‘stingizga tabiatni asrashga oid foydali maslahat bering.", category: "Bilim", xp: 20 },
        { id: 13, title: "Elektrni tejang", description: "Keraksiz elektr jihozlarini o‘chirib qo‘ying.", category: "Energiya", xp: 20 },
        { id: 14, title: "Mahalliy mahsulot tanlang", description: "Imkon bo‘lsa, mahalliy ishlab chiqarilgan mahsulotni tanlang.", category: "Iste’mol", xp: 20 },
        { id: 15, title: "Tabiatni kuzating", description: "Atrofingizdagi qushlar, daraxtlar yoki o‘simliklarni kuzating.", category: "Tabiat", xp: 15 },
        { id: 16, title: "Batareyalarni to‘g‘ri topshiring", description: "Ishlatilgan batareyalarni oddiy chiqindiga tashlamang. Maxsus yig‘ish joyini aniqlang.", category: "Chiqindi", xp: 25 },
        { id: 17, title: "Transportni o‘ylab tanlang", description: "Imkon bo‘lsa, yaqin masofaga piyoda boring.", category: "Transport", xp: 20 },
        { id: 18, title: "Oziq-ovqatni isrof qilmang", description: "Ovqatni ehtiyojingizga qarab oling va ortiqcha isrofdan saqlaning.", category: "Iste’mol", xp: 20 },
        { id: 19, title: "Aral dengizi haqida o‘rganing", description: "Orol dengizining qisqarish sabablari haqida ma’lumot oling.", category: "Bilim", xp: 25 },
        { id: 20, title: "Qayta ishlashni o‘rganing", description: "Plastik yoki qog‘ozni qayta ishlash jarayoni bilan tanishing.", category: "Bilim", xp: 20 },
        { id: 21, title: "Maktabni ozoda saqlang", description: "Sinf yoki maktab hududining tozaligiga hissa qo‘shing.", category: "Tozalik", xp: 20 },
        { id: 22, title: "Tabiat haqida video ko‘ring", description: "Ekologiya yoki biologiyaga oid ta’limiy video tomosha qiling.", category: "Bilim", xp: 15 },
        { id: 23, title: "Qayta foydalanish g‘oyasi", description: "Eski buyumdan yana qanday foydalanish mumkinligini o‘ylab toping.", category: "Ijod", xp: 25 },
        { id: 24, title: "Hayvonlarni asrang", description: "Yovvoyi hayvonlar va ularning yashash muhitini asrash haqida o‘rganing.", category: "Tabiat", xp: 20 },
        { id: 25, title: "Havoni asrang", description: "Havo ifloslanishining ikkita asosiy sababini o‘rganing.", category: "Bilim", xp: 20 },
        { id: 26, title: "Ekologik plakat yarating", description: "Tabiatni asrash mavzusida kichik plakat yoki rasm tayyorlang.", category: "Ijod", xp: 30 },
        { id: 27, title: "Suv haqida fakt toping", description: "Chuchuk suv resurslari haqida yangi ma’lumot toping.", category: "Bilim", xp: 20 },
        { id: 28, title: "Keraksiz xaridni kamaytiring", description: "Biror mahsulotni sotib olishdan oldin unga haqiqatan ehtiyoj borligini o‘ylang.", category: "Iste’mol", xp: 15 },
        { id: 29, title: "Ekologik muammoni aniqlang", description: "Hududingizdagi bitta ekologik muammoni aniqlang va yechim o‘ylang.", category: "Tadqiqot", xp: 30 },
        { id: 30, title: "O‘z ekologik rejangizni tuzing", description: "Keyingi hafta bajarishingiz mumkin bo‘lgan uchta ekologik odatni yozing.", category: "Reja", xp: 30 }
    ];

    let expanded = false;

    function getCompleted() {
        if (!window.EcoApp || !EcoApp.data) return [];

        if (!Array.isArray(EcoApp.data.completedQuests)) {
            EcoApp.data.completedQuests = [];
        }

        return EcoApp.data.completedQuests;
    }

    function renderQuests() {
        const list = document.getElementById("quest-list");
        if (!list) return;

        const completed = getCompleted();
        const visibleQuests = expanded ? quests : quests.slice(0, 6);

        list.innerHTML = visibleQuests.map((quest, index) => {
            const isDone = completed.includes(quest.id);

            return `
                <article class="quest-card ${isDone ? "completed" : ""}" style="--quest-index:${index}">
                    <div class="quest-card-top">
                        <span class="quest-category">${quest.category}</span>
                        <span class="quest-xp">
                            <span class="quest-xp-icon">✦</span>
                            +${quest.xp} XP
                        </span>
                    </div>

                    <h3>${quest.title}</h3>
                    <p>${quest.description}</p>

                    <button
                        class="quest-complete-btn ${isDone ? "is-completed" : ""}"
                        data-quest-id="${quest.id}"
                        ${isDone ? "disabled" : ""}
                        aria-label="${isDone ? "Vazifa bajarilgan" : quest.title + " vazifasini bajarish"}"
                    >
                        <span class="quest-btn-shine"></span>
                        <span class="quest-btn-icon">${isDone ? "✓" : "✦"}</span>
                        <span class="quest-btn-text">${isDone ? "Bajarildi" : "Vazifani bajarish"}</span>
                        <span class="quest-btn-xp">+${quest.xp} XP</span>
                    </button>
                </article>
            `;
        }).join("");

        updateProgress();
        updateShowButton();
    }

    function updateProgress() {
        const completed = getCompleted();
        const total = quests.length;
        const done = quests.filter(quest => completed.includes(quest.id)).length;
        const percentage = Math.round((done / total) * 100);

        const text = document.getElementById("quest-progress-text");
        const bar = document.getElementById("quest-progress-bar");
        const message = document.getElementById("quest-progress-message");
        const streak = document.getElementById("quest-streak");

        if (text) text.textContent = `${done} / ${total}`;

        if (bar) {
            bar.style.width = `${percentage}%`;
            bar.setAttribute("aria-valuenow", percentage);
        }

        if (message) {
            if (done === total) {
                message.textContent = "Barcha vazifalar bajarildi. Ajoyib natija!";
            } else if (done === 0) {
                message.textContent = "Birinchi vazifani tanlang va boshlang.";
            } else {
                message.textContent = `Yana ${total - done} ta vazifa qoldi. Davom eting!`;
            }
        }

        if (streak) {
            streak.textContent = window.EcoApp?.data?.streak || 0;
        }
    }

    function updateShowButton() {
        const button = document.getElementById("show-all-quests");
        if (!button) return;

        button.textContent = expanded ? "Kamroq ko‘rsatish" : "Barcha vazifalar";
        button.setAttribute("aria-expanded", String(expanded));
    }

    function completeQuest(id, button) {
        const quest = quests.find(item => item.id === id);
        if (!quest) return;

        const completed = getCompleted();
        if (completed.includes(id)) return;

        if (button) {
            button.classList.add("is-completing");
            button.disabled = true;
        }

        completed.push(id);

        if (typeof EcoApp.addXP === "function") {
            EcoApp.addXP(quest.xp);
        }

        if (typeof EcoApp.saveData === "function") {
            EcoApp.saveData();
        }

        if (typeof EcoApp.updateStats === "function") {
            EcoApp.updateStats();
        }

        if (typeof EcoApp.toast === "function") {
            EcoApp.toast(`Vazifa bajarildi! +${quest.xp} XP`);
        }

        if (button) {
            const card = button.closest(".quest-card");
            if (card) card.classList.add("quest-success");

            const icon = button.querySelector(".quest-btn-icon");
            const label = button.querySelector(".quest-btn-text");

            if (icon) icon.textContent = "✓";
            if (label) label.textContent = "Bajarildi";

            button.classList.remove("is-completing");
            button.classList.add("is-completed");
        }

        window.setTimeout(renderQuests, 650);
    }

    function init() {
        const list = document.getElementById("quest-list");
        if (!list) return;

        list.addEventListener("click", event => {
            const button = event.target.closest("[data-quest-id]");
            if (!button || button.disabled) return;

            completeQuest(Number(button.dataset.questId), button);
        });

        const showButton = document.getElementById("show-all-quests");

        if (showButton) {
            showButton.addEventListener("click", () => {
                expanded = !expanded;
                renderQuests();
            });
        }

        renderQuests();
    }

    window.EcoQuests = {
        quests,
        render: renderQuests,
        updateProgress
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();