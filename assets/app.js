(() => {
    const TRANSLATIONS = {
        pt: {
            "meta.home.title": "Diogo Sousa",
            "meta.home.desc": "Diogo Sousa — projetos, Fortnite e redes sociais.",
            "meta.projects.title": "Projetos — Diogo Sousa",
            "meta.projects.desc": "Lista de projetos e repositórios públicos no GitHub de Diogo Sousa.",
            "theme.toggle": "Alternar tema claro/escuro",
            "nav.home": "Início",
            "home.bio": "Código, design e ideias em construção.",
            "home.fortnite.title": "Fortnite",
            "home.projects.title": "Projetos",
            "home.projects.subtitle": "Repositórios públicos no GitHub",
            "projects.title": "Projetos",
            "projects.lead": "Feitos com café, curiosidade e muito vibe coding.",
            "projects.empty": "Sem projetos públicos de momento.",
            "lang.switchAria": "Mudar idioma para inglês",
            "lang.switchLabel": "PT"
        },
        en: {
            "meta.home.title": "Diogo Sousa",
            "meta.home.desc": "Diogo Sousa — projects, Fortnite and social links.",
            "meta.projects.title": "Projects — Diogo Sousa",
            "meta.projects.desc": "List of public GitHub projects and repositories by Diogo Sousa.",
            "theme.toggle": "Toggle light/dark theme",
            "nav.home": "Home",
            "home.bio": "Code, design, and ideas in progress.",
            "home.fortnite.title": "Fortnite",
            "home.projects.title": "Projects",
            "home.projects.subtitle": "Public repositories on GitHub",
            "projects.title": "Projects",
            "projects.lead": "Built with coffee, curiosity, and plenty of vibe coding.",
            "projects.empty": "No public projects at the moment.",
            "lang.switchAria": "Switch language to Portuguese",
            "lang.switchLabel": "EN"
        }
    };

    const root = document.documentElement;
    const page = document.body.dataset.page || "home";

    // Theme
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
        root.setAttribute("data-theme", savedTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const current = root.getAttribute("data-theme");
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            const isDark = current ? current === "dark" : prefersDark;
            const next = isDark ? "light" : "dark";
            root.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
        });
    }

    // Language detection & toggle
    function detectLanguage() {
        const saved = localStorage.getItem("lang");
        if (saved === "pt" || saved === "en") return saved;
        const langs = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || "pt"];
        return langs[0].toLowerCase().startsWith("pt") ? "pt" : "en";
    }

    const langToggle = document.getElementById("langToggle");

    function applyLanguage(lang) {
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.pt;
        root.setAttribute("lang", lang);

        const titleKey = page === "projects" ? "meta.projects.title" : "meta.home.title";
        const descKey = page === "projects" ? "meta.projects.desc" : "meta.home.desc";
        document.title = dict[titleKey];
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", dict[descKey]);

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
            const key = el.getAttribute("data-i18n-aria");
            if (dict[key]) {
                el.setAttribute("aria-label", dict[key]);
                el.setAttribute("title", dict[key]);
            }
        });

        if (langToggle) {
            langToggle.textContent = dict["lang.switchLabel"];
            langToggle.setAttribute("aria-label", dict["lang.switchAria"]);
            langToggle.setAttribute("title", dict["lang.switchAria"]);
        }
    }

    let currentLang = detectLanguage();
    applyLanguage(currentLang);

    if (langToggle) {
        langToggle.addEventListener("click", () => {
            currentLang = currentLang === "pt" ? "en" : "pt";
            localStorage.setItem("lang", currentLang);
            applyLanguage(currentLang);
        });
    }

    // Dynamic year
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
