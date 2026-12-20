(() => {
    const TRANSLATIONS = {
        pt: {
            "meta.home.title": "Diogo Sousa",
            "meta.home.desc": "Diogo Sousa — projetos, Fortnite e redes sociais.",
            "meta.projects.title": "Commits de sofá — Diogo Sousa",
            "meta.projects.desc": "Lista de projetos e repositórios públicos no GitHub de Diogo Sousa.",
            "meta.fortnite.title": "Fortnite — Diogo Sousa",
            "meta.fortnite.desc": "Ilhas Fortnite criadas por @ribatexanos.",
            "nav.home": "Início",
            "home.bio": "Código, design e ideias em construção.",
            "home.fortnite.title": "Fortnite",
            "home.fortnite.subtitle": "Experiências em UEFN",
            "home.projects.title": "Commits de sofá",
            "home.projects.subtitle": "Coisas que foram parar ao GitHub",
            "projects.title": "Commits de sofá",
            "projects.lead": "Feitos com café, curiosidade e muito vibe coding.",
            "projects.empty": "Sem projetos públicos de momento.",
            "fortnite.lead": "Experiências com UEFN, feitas na brincadeira.",
            "fortnite.snipe.desc": "Mapa Free-For-All apenas com snipers e picaretas.",
            "fortnite.barrel.desc": "Mapa de minijogos / party game."
        },
        en: {
            "meta.home.title": "Diogo Sousa",
            "meta.home.desc": "Diogo Sousa — projects, Fortnite and social links.",
            "meta.projects.title": "Couch commits — Diogo Sousa",
            "meta.projects.desc": "List of public GitHub projects and repositories by Diogo Sousa.",
            "meta.fortnite.title": "Fortnite — Diogo Sousa",
            "meta.fortnite.desc": "Fortnite islands created by @ribatexanos.",
            "nav.home": "Home",
            "home.bio": "Code, design, and ideas in progress.",
            "home.fortnite.title": "Fortnite",
            "home.fortnite.subtitle": "UEFN experiments",
            "home.projects.title": "Couch commits",
            "home.projects.subtitle": "Things that ended up on GitHub",
            "projects.title": "Couch commits",
            "projects.lead": "Built with coffee, curiosity, and plenty of vibe coding.",
            "projects.empty": "No public projects at the moment.",
            "fortnite.lead": "UEFN experiments, built just for fun.",
            "fortnite.snipe.desc": "Free-For-All map featuring snipers and pickaxes only.",
            "fortnite.barrel.desc": "Party / minigame map."
        }
    };

    const META_KEYS = {
        home: ["meta.home.title", "meta.home.desc"],
        projects: ["meta.projects.title", "meta.projects.desc"],
        fortnite: ["meta.fortnite.title", "meta.fortnite.desc"]
    };

    const langs = navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "pt"];
    const lang = langs[0].toLowerCase().startsWith("pt") ? "pt" : "en";
    const dict = TRANSLATIONS[lang];
    const page = document.body.dataset.page || "home";

    document.documentElement.setAttribute("lang", lang);

    const [titleKey, descKey] = META_KEYS[page] || META_KEYS.home;
    document.title = dict[titleKey];

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", dict[descKey]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });
})();
