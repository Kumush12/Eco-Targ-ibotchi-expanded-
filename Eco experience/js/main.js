
const EcoApp = {
    storageKey: "ecoTargibotData",

    defaultData: {
        username: "Eco Explorer",
        xp: 0,
        completedQuests: [],
        completedLessons: [],
        badges: [],
        streak: 0,
        lastVisit: null,
        impactScore: null
    },

    data: {},

    init() {
        this.loadData();
        this.updateStats();
        this.setupNavigation();
        this.setupModals();
        this.setupReveal();
        this.setupSmoothLinks();
        this.updateVisit();
    },

    loadData() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            this.data = saved
                ? { ...this.defaultData, ...JSON.parse(saved) }
                : { ...this.defaultData };
        } catch (error) {
            this.data = { ...this.defaultData };
        }

        this.saveData();
    },

    saveData() {
        localStorage.setItem(
            this.storageKey,
            JSON.stringify(this.data)
        );
    },

    addXP(amount) {
        const value = Math.max(0, Number(amount) || 0);

        this.data.xp += value;
        this.saveData();
        this.updateStats();

        this.toast(`+${value} XP qo‘shildi`);
    },

    updateStats() {
        const completed = this.data.completedQuests.length;
        const lessons = this.data.completedLessons.length;

        this.setText("stat-quests", completed);
        this.setText("stat-lessons", lessons);
        this.setText("stat-xp", this.data.xp);

        const explorers = document.getElementById("stat-explorers");
        if (explorers) {
            explorers.textContent = "Siz";
        }

        this.setText("header-username", this.data.username);
        this.setText("rank-username", this.data.username);
        this.setText("rank-xp", this.data.xp);

        const level = Math.floor(this.data.xp / 100) + 1;
        this.setText("rank-level", level);
    },

    setText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    },

    toast(message, duration = 2800) {
        const container = document.getElementById("toast-container");

        if (!container) {
            return;
        }

        const toast = document.createElement("div");
        toast.className = "toast";
        toast.textContent = message;

        container.appendChild(toast);

        window.setTimeout(() => {
            toast.classList.add("toast-hide");

            window.setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);
    },

    setupNavigation() {
        const menuButton = document.getElementById("mobile-menu-button");
        const nav = document.getElementById("main-nav");

        if (!menuButton || !nav) {
            return;
        }

        menuButton.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("active");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                !nav.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                nav.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            }
        });
    },

    setupModals() {
        document.querySelectorAll("[data-close-modal]").forEach(button => {
            button.addEventListener("click", () => {
                const modal = button.closest(".modal");

                if (modal) {
                    modal.classList.remove("active");
                }
            });
        });

        document.querySelectorAll(".modal").forEach(modal => {
            modal.addEventListener("click", event => {
                if (event.target === modal) {
                    modal.classList.remove("active");
                }
            });
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                document.querySelectorAll(".modal.active").forEach(modal => {
                    modal.classList.remove("active");
                });
            }
        });
    },

    openModal(id) {
        const modal = document.getElementById(id);

        if (modal) {
            modal.classList.add("active");
        }
    },

    closeModal(id) {
        const modal = document.getElementById(id);

        if (modal) {
            modal.classList.remove("active");
        }
    },

    setupReveal() {
        const elements = document.querySelectorAll(
            ".section-heading, .stat-card, .quest-card, .aral-fact-card, .learn-question, .achievement-item, .arena-mission, .donation-card"
        );

        elements.forEach(element => {
            element.classList.add("reveal");
        });

        if (!("IntersectionObserver" in window)) {
            elements.forEach(element => {
                element.classList.add("visible");
            });
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        elements.forEach(element => observer.observe(element));
    },

    setupSmoothLinks() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener("click", event => {
                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") {
                    return;
                }

                const target = document.querySelector(targetId);

                if (!target) {
                    return;
                }

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        });
    },

    updateVisit() {
        const today = new Date().toISOString().slice(0, 10);
        const previous = this.data.lastVisit;

        if (previous !== today) {
            if (previous) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);

                const yesterdayString = yesterday
                    .toISOString()
                    .slice(0, 10);

                this.data.streak = previous === yesterdayString
                    ? this.data.streak + 1
                    : 1;
            } else {
                this.data.streak = 1;
            }

            this.data.lastVisit = today;
            this.saveData();
        }

        this.setText("quest-streak", this.data.streak);
    },

    resetProgress() {
        const confirmed = window.confirm(
            "Barcha saqlangan natijalarni qayta boshlashni xohlaysizmi?"
        );

        if (!confirmed) {
            return;
        }

        this.data = {
            ...this.defaultData,
            username: this.data.username
        };

        this.saveData();
        this.updateStats();

        this.toast("Natijalar qayta boshlandi.");
        window.location.reload();
    }
};

window.EcoApp = EcoApp;

document.addEventListener("DOMContentLoaded", () => {
    EcoApp.init();
});
