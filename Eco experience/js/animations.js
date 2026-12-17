
const EcoAnimations = {
    init() {
        this.setupScrollReveal();
        this.setupCounters();
        this.setupActiveNavigation();
        this.setupButtonEffects();
        this.setupCardDelays();
    },

    setupScrollReveal() {
        const elements = document.querySelectorAll(
            ".section, .impact-result, .quest-card, .aral-fact-card, .learn-question, .achievement-item, .arena-mission"
        );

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
            threshold: 0.08,
            rootMargin: "0px 0px -35px 0px"
        });

        elements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });
    },

    setupCounters() {
        const counters = document.querySelectorAll("[data-count]");

        if (!("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const element = entry.target;
                const target = Number(element.dataset.count);

                if (!Number.isFinite(target)) {
                    observer.unobserve(element);
                    return;
                }

                this.animateCounter(element, target);
                observer.unobserve(element);
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(counter => observer.observe(counter));
    },

    animateCounter(element, target) {
        const duration = 1300;
        const startTime = performance.now();

        const update = currentTime => {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(target * eased);

            element.textContent = value.toLocaleString("uz-UZ");

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    },

    setupActiveNavigation() {
        const sections = document.querySelectorAll(
            "main section[id]"
        );

        const links = document.querySelectorAll(
            "#main-nav a[href^='#']"
        );

        if (!sections.length || !("IntersectionObserver" in window)) {
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const id = entry.target.id;

                links.forEach(link => {
                    const active = link.getAttribute("href") === `#${id}`;

                    link.classList.toggle("active", active);

                    if (active) {
                        link.setAttribute("aria-current", "page");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        }, {
            rootMargin: "-30% 0px -60% 0px"
        });

        sections.forEach(section => observer.observe(section));
    },

    setupButtonEffects() {
        document.querySelectorAll(
            ".primary-button, .secondary-button"
        ).forEach(button => {
            button.addEventListener("pointerdown", event => {
                const rect = button.getBoundingClientRect();

                button.style.setProperty(
                    "--pointer-x",
                    `${event.clientX - rect.left}px`
                );

                button.style.setProperty(
                    "--pointer-y",
                    `${event.clientY - rect.top}px`
                );
            });
        });
    },

    setupCardDelays() {
        const groups = document.querySelectorAll(
            ".stats-grid, .quest-grid, .learn-grid, .achievement-list, .arena-missions"
        );

        groups.forEach(group => {
            Array.from(group.children).forEach((card, index) => {
                card.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
            });
        });
    }
};

window.EcoAnimations = EcoAnimations;

document.addEventListener("DOMContentLoaded", () => {
    EcoAnimations.init();
});
