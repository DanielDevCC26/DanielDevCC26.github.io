
"use strict";

/* ==========================================
   DANIEL GONÇALVES SANTANA
   PORTFÓLIO PROFISSIONAL 2.0
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       ELEMENTOS PRINCIPAIS
       ========================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const menuLinks = document.querySelector("#menu-links");
    const navLinks = document.querySelectorAll(".nav-link");
    const header = document.querySelector("#site-header");

    const progressBar = document.querySelector("#scroll-progress-bar");
    const backToTop = document.querySelector("#back-to-top");

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".projeto-card");
    const projectCount = document.querySelector("#project-count");

    const projectModal = document.querySelector("#project-modal");
    const imageLightbox = document.querySelector("#image-lightbox");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const supportsDialog =
        typeof HTMLDialogElement !== "undefined" &&
        typeof HTMLDialogElement.prototype.showModal === "function";

    let activeFilter = "all";
    let projectTrigger = null;
    let imageTrigger = null;
    let copyTimeout = null;
    let scrollScheduled = false;

    /* ==========================================
       DADOS DOS PROJETOS
       ========================================== */

    const projects = {

        "ai-customer-intelligence": {

            title: "AI Customer Intelligence",

            category: "IA Generativa · Análise de Dados",

            description:
                "Plataforma de inteligência operacional para delivery, desenvolvida para transformar dados de pedidos e restaurantes em indicadores de desempenho e recomendações operacionais com inteligência artificial generativa.",

            image: "assets/images/ai-customer-intelligence.png",

            imageAlt:
                "Dashboard do AI Customer Intelligence com indicadores operacionais de restaurantes e pedidos de delivery.",

            github:
                "https://github.com/DanielDevCC26/ai-customer-intelligence",

            metrics: [
                {
                    value: "368.999",
                    label: "Pedidos analisados"
                },
                {
                    value: "951",
                    label: "Restaurantes"
                },
                {
                    value: "4,60%",
                    label: "Taxa de cancelamento"
                },
                {
                    value: "11",
                    label: "Testes automatizados"
                }
            ],

            context:
                "Operações de delivery geram grandes volumes de dados. Identificar restaurantes com desempenho abaixo do esperado, investigar cancelamentos e transformar indicadores em recomendações são desafios importantes para a gestão operacional.",

            objective:
                "Desenvolver uma aplicação capaz de analisar o desempenho dos restaurantes, identificar estabelecimentos prioritários e utilizar inteligência artificial generativa para apoiar a interpretação dos indicadores.",

            methodology: [
                "Exploração e preparação da base de pedidos utilizando Python e Pandas.",
                "Estruturação dos dados em um banco SQLite.",
                "Desenvolvimento de consultas SQL para análise operacional.",
                "Construção de indicadores de desempenho e cancelamento.",
                "Classificação dos restaurantes e identificação de estabelecimentos prioritários.",
                "Desenvolvimento de uma aplicação interativa utilizando Streamlit.",
                "Integração com a Google Gemini API para geração de análises e recomendações.",
                "Validação das funcionalidades por meio de testes automatizados com pytest."
            ],

            results: [
                "Análise de 368.999 pedidos distribuídos entre 951 restaurantes.",
                "Identificação de uma taxa geral de cancelamento de aproximadamente 4,60%.",
                "Classificação de estabelecimentos com base em indicadores operacionais.",
                "Comparação de taxas de cancelamento e identificação de restaurantes prioritários.",
                "Integração de inteligência artificial generativa para apoiar análises operacionais.",
                "Aplicação validada com 11 testes automatizados."
            ],

            technologies: [
                "Python",
                "Pandas",
                "SQL",
                "SQLite",
                "Streamlit",
                "Google Gemini API",
                "IA Generativa",
                "pytest",
                "Git",
                "GitHub"
            ]

        },

        "perfect-store-analysis": {

            title: "Perfect Store Analysis",

            category: "Business Intelligence",

            description:
                "Projeto de Business Intelligence voltado à avaliação do desempenho operacional de uma rede de restaurantes, utilizando indicadores ponderados e visualizações gerenciais para identificar oportunidades de melhoria.",

            image: "assets/images/pss.site.png",

            imageAlt:
                "Dashboard gerencial do Perfect Store Analysis desenvolvido no Power BI.",

            github:
                "https://github.com/DanielDevCC26/perfect-store-analysis",

            metrics: [
                {
                    value: "50",
                    label: "Filiais analisadas"
                },
                {
                    value: "600",
                    label: "Registros"
                },
                {
                    value: "18,5%",
                    label: "Registros classificados como perfeitos"
                },
                {
                    value: "78,3%",
                    label: "Registros em atenção"
                }
            ],

            context:
                "Redes de restaurantes precisam acompanhar diferentes indicadores operacionais para garantir consistência, identificar desvios de desempenho e direcionar ações de melhoria entre suas unidades.",

            objective:
                "Construir uma metodologia de avaliação operacional baseada em indicadores ponderados, permitindo comparar o desempenho das filiais e identificar situações que exigem atenção gerencial.",

            methodology: [
                "Preparação e organização dos dados operacionais com Python e Pandas.",
                "Análise exploratória dos registros das filiais.",
                "Definição dos indicadores de desempenho.",
                "Construção do Perfect Store Score utilizando critérios ponderados.",
                "Classificação dos registros de acordo com o desempenho operacional.",
                "Desenvolvimento de um dashboard gerencial interativo no Power BI."
            ],

            results: [
                "Análise de 600 registros relacionados a 50 filiais.",
                "Classificação de 18,5% dos registros na categoria Perfeita.",
                "Identificação de 78,3% dos registros na categoria Atenção.",
                "Identificação de aproximadamente 3,2% dos registros na categoria Crítico.",
                "Construção de indicadores para comparação de desempenho operacional.",
                "Desenvolvimento de um dashboard para apoiar a identificação de oportunidades de melhoria."
            ],

            technologies: [
                "Python",
                "Pandas",
                "Power BI",
                "Business Intelligence",
                "KPIs",
                "Data Visualization"
            ]

        },

        "saas-churn-analysis": {

            title: "SaaS Churn Analysis",

            category: "Machine Learning",

            description:
                "Projeto de análise preditiva voltado à identificação de clientes com potencial risco de cancelamento em empresas SaaS, utilizando técnicas de análise exploratória e comparação de modelos de Machine Learning.",

            image: "assets/images/saas.site.png",

            imageAlt:
                "Visualizações e resultados da análise preditiva de churn de clientes SaaS.",

            github:
                "https://github.com/DanielDevCC26/saas-churn-analysis",

            metrics: [
                {
                    value: "93,33%",
                    label: "Acurácia da Regressão Logística no teste"
                },
                {
                    value: "3",
                    label: "Modelos comparados"
                },
                {
                    value: "100",
                    label: "Registros analisados"
                },
                {
                    value: "42%",
                    label: "Churn na base analisada"
                }
            ],

            context:
                "Empresas que operam com modelos de assinatura precisam compreender os fatores associados ao cancelamento de clientes. A análise de churn pode auxiliar na identificação de padrões de comportamento e no planejamento de estratégias de retenção.",

            objective:
                "Desenvolver e comparar modelos de classificação capazes de identificar padrões associados ao cancelamento de clientes, avaliando o desempenho dos algoritmos no conjunto de teste.",

            methodology: [
                "Preparação e tratamento da base de clientes.",
                "Análise exploratória das variáveis disponíveis.",
                "Investigação da distribuição da variável de churn.",
                "Separação dos dados em conjuntos de treinamento e teste.",
                "Desenvolvimento de um modelo de Regressão Logística.",
                "Treinamento de modelos Random Forest e XGBoost.",
                "Comparação de métricas de classificação.",
                "Investigação da importância das variáveis para o modelo."
            ],

            results: [
                "A Regressão Logística apresentou 93,33% de acurácia no conjunto de teste.",
                "Comparação de três algoritmos de Machine Learning.",
                "Identificação de variáveis relacionadas ao comportamento e à utilização do serviço.",
                "Análise da importância das variáveis para a previsão de churn.",
                "Os resultados são exploratórios e estão limitados ao tamanho e às características da base utilizada."
            ],

            technologies: [
                "Python",
                "Pandas",
                "NumPy",
                "Scikit-learn",
                "XGBoost",
                "Matplotlib",
                "Machine Learning",
                "Jupyter Notebook"
            ]

        },

        "eda-tech-store": {

            title: "EDA Tech Store",

            category: "Análise Exploratória",

            description:
                "Projeto de análise exploratória de dados de vendas de uma loja de tecnologia, desenvolvido para investigar o desempenho comercial, identificar padrões e transformar registros de vendas em informações relevantes.",

            image: "assets/images/eda.site.png",

            imageAlt:
                "Gráfico de análise exploratória de vendas do projeto EDA Tech Store.",

            github:
                "https://github.com/DanielDevCC26/eda-tech-store",

            metrics: [
                {
                    value: "R$ 845.852",
                    label: "Faturamento total analisado"
                },
                {
                    value: "EDA",
                    label: "Análise exploratória de dados"
                }
            ],

            context:
                "Operações comerciais produzem dados que podem revelar padrões de vendas e oportunidades de melhoria. A análise exploratória permite compreender esses registros antes da construção de modelos ou soluções mais complexas.",

            objective:
                "Investigar o desempenho comercial de uma loja de tecnologia utilizando técnicas de análise exploratória, agregação de dados e visualização de indicadores.",

            methodology: [
                "Importação da base de vendas utilizando Python e Pandas.",
                "Inspeção da estrutura e dos tipos de dados.",
                "Preparação dos registros para análise.",
                "Construção de agregações e indicadores comerciais.",
                "Investigação de padrões de faturamento e desempenho.",
                "Desenvolvimento de gráficos para apresentação dos resultados."
            ],

            results: [
                "Identificação de um faturamento total de R$ 845.852 na base analisada.",
                "Construção de indicadores comerciais a partir dos registros de vendas.",
                "Investigação de padrões de desempenho.",
                "Desenvolvimento de visualizações para facilitar a interpretação dos dados."
            ],

            technologies: [
                "Python",
                "Pandas",
                "Matplotlib",
                "Jupyter Notebook",
                "Análise Exploratória",
                "Data Visualization"
            ]

        },

        "delivery-data-analysis": {

            title: "Delivery Data Analysis",

            category: "Análise de Dados",

            description:
                "Projeto de análise exploratória de pedidos de delivery, com foco na investigação do faturamento, comportamento das vendas e construção de indicadores de desempenho comercial.",

            image: "assets/images/delivery.site.png",

            imageAlt:
                "Gráfico de análise de pedidos e faturamento do projeto Delivery Data Analysis.",

            github:
                "https://github.com/DanielDevCC26/delivery-data-analysis",

            metrics: [
                {
                    value: "450",
                    label: "Pedidos analisados"
                },
                {
                    value: "R$ 6.646,03",
                    label: "Faturamento em fevereiro de 2023"
                }
            ],

            context:
                "Negócios de delivery precisam acompanhar o comportamento das vendas e compreender a evolução do faturamento. A organização dos dados permite transformar registros individuais de pedidos em indicadores comerciais.",

            objective:
                "Analisar uma base de pedidos de delivery utilizando Python, identificando informações relevantes sobre vendas, faturamento e desempenho ao longo do período analisado.",

            methodology: [
                "Importação e inspeção da base de pedidos.",
                "Preparação e organização dos dados com Pandas.",
                "Tratamento das informações necessárias para análise.",
                "Agrupamento dos registros para construção de indicadores.",
                "Investigação do faturamento e do comportamento das vendas.",
                "Construção de visualizações para apresentação dos resultados."
            ],

            results: [
                "Análise exploratória de uma base contendo 450 pedidos.",
                "Identificação de faturamento de R$ 6.646,03 em fevereiro de 2023.",
                "Construção de indicadores de desempenho comercial.",
                "Organização dos resultados em visualizações de dados."
            ],

            technologies: [
                "Python",
                "Pandas",
                "Matplotlib",
                "Análise Exploratória",
                "Visualização de Dados"
            ]

        },

        "customer-data-cleaning": {

            title: "Customer Data Cleaning",

            category: "Qualidade de Dados",

            description:
                "Projeto de tratamento e preparação de dados de clientes, desenvolvido para identificar inconsistências, padronizar informações e melhorar a qualidade de uma base destinada a análises posteriores.",

            image: "assets/images/customer.site.png",

            imageAlt:
                "Visualização do processo de tratamento de dados do projeto Customer Data Cleaning.",

            github:
                "https://github.com/DanielDevCC26/customer-data-cleaning",

            metrics: [
                {
                    value: "Data Cleaning",
                    label: "Tratamento de dados"
                },
                {
                    value: "Data Quality",
                    label: "Qualidade das informações"
                }
            ],

            context:
                "Bases de clientes podem apresentar inconsistências, informações despadronizadas e problemas de qualidade. Essas situações comprometem a confiabilidade de análises, indicadores e processos que dependem dos dados.",

            objective:
                "Aplicar técnicas de tratamento e preparação de dados para melhorar a consistência das informações e disponibilizar uma base mais adequada para análises posteriores.",

            methodology: [
                "Importação e inspeção da estrutura da base de clientes.",
                "Investigação de inconsistências nos registros.",
                "Avaliação dos formatos e tipos de dados.",
                "Padronização das informações utilizando Python e Pandas.",
                "Tratamento dos problemas de qualidade identificados.",
                "Organização da base para utilização em análises posteriores."
            ],

            results: [
                "Identificação de inconsistências na base de clientes.",
                "Padronização das informações analisadas.",
                "Melhoria da organização e da consistência dos dados.",
                "Preparação de uma base adequada para etapas posteriores de análise."
            ],

            technologies: [
                "Python",
                "Pandas",
                "Data Cleaning",
                "Data Quality",
                "Data Preparation"
            ]

        }

    };

    /* ==========================================
       MENU RESPONSIVO
       ========================================== */

    function closeMenu(returnFocus = false) {

        if (!menuToggle || !menuLinks) {
            return;
        }

        const wasOpen = menuLinks.classList.contains("menu-aberto");

        menuLinks.classList.remove("menu-aberto");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menu de navegação"
        );

        if (returnFocus && wasOpen) {
            menuToggle.focus();
        }

    }

    function toggleMenu() {

        if (!menuToggle || !menuLinks) {
            return;
        }

        const isOpen = menuLinks.classList.toggle("menu-aberto");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
        );

    }

    if (menuToggle && menuLinks) {

        menuToggle.addEventListener("click", toggleMenu);

        menuLinks.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });

        document.addEventListener("click", (event) => {

            if (
                menuLinks.classList.contains("menu-aberto") &&
                !event.target.closest(".navbar")
            ) {
                closeMenu();
            }

        });

        const desktopMedia = window.matchMedia("(min-width: 901px)");

        function handleDesktopChange(event) {

            if (event.matches) {
                closeMenu();
            }

        }

        if (desktopMedia.addEventListener) {

            desktopMedia.addEventListener(
                "change",
                handleDesktopChange
            );

        } else if (desktopMedia.addListener) {

            desktopMedia.addListener(handleDesktopChange);

        }

    }

    /* ==========================================
       NAVEGAÇÃO ATIVA
       ========================================== */

    const sections = Array.from(navLinks)
        .map((link) => {

            const target = link.getAttribute("href");

            if (!target || !target.startsWith("#")) {
                return null;
            }

            return document.getElementById(target.slice(1));

        })
        .filter(Boolean);

    function updateActiveNavigation() {

        if (!sections.length) {
            return;
        }

        const headerHeight = header
            ? header.getBoundingClientRect().height
            : 76;

        const activationPoint =
            headerHeight + window.innerHeight * 0.25;

        let activeSection = sections[0].id;

        sections.forEach((section) => {

            if (
                section.getBoundingClientRect().top <=
                activationPoint
            ) {
                activeSection = section.id;
            }

        });

        const documentHeight =
            document.documentElement.scrollHeight;

        const nearBottom =
            window.scrollY > 0 &&
            window.scrollY + window.innerHeight >=
            documentHeight - 20;

        if (nearBottom) {
            activeSection = sections[sections.length - 1].id;
        }

        navLinks.forEach((link) => {

            const isActive =
                link.getAttribute("href") === `#${activeSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    /* ==========================================
       PROGRESSO DE ROLAGEM
       ========================================== */

    function updateScrollProgress() {

        const scrollTop =
            window.scrollY ||
            document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0
            ? Math.min(
                100,
                Math.max(0, (scrollTop / scrollHeight) * 100)
            )
            : 0;

        if (progressBar) {

            progressBar.style.width = `${progress}%`;

        }

        if (header) {

            header.classList.toggle(
                "scrolled",
                scrollTop > 20
            );

        }

        if (backToTop) {

            backToTop.hidden = scrollTop < 500;

        }

    }

    function updateScrollState() {

        updateScrollProgress();

        updateActiveNavigation();

    }

    function scheduleScrollUpdate() {

        if (scrollScheduled) {
            return;
        }

        scrollScheduled = true;

        window.requestAnimationFrame(() => {

            updateScrollState();

            scrollScheduled = false;

        });

    }

    window.addEventListener(
        "scroll",
        scheduleScrollUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        scheduleScrollUpdate
    );

    window.addEventListener(
        "load",
        scheduleScrollUpdate
    );

    /* ==========================================
       VOLTAR AO TOPO
       ========================================== */

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth"

            });

            const logo = document.querySelector(".navbar .logo");

            if (logo) {
                logo.focus({ preventScroll: true });
            }

        });

    }

    /* ==========================================
       FILTROS DE PROJETOS
       ========================================== */

    function filterProjects(category) {

        activeFilter = category;

        let visibleProjects = 0;

        filterButtons.forEach((button) => {

            const isActive =
                button.dataset.filter === category;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        projectCards.forEach((card) => {

            const categories = (
                card.dataset.category || ""
            ).split(/\s+/);

            const shouldShow =
                category === "all" ||
                categories.includes(category);

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleProjects++;
            }

        });

        if (projectCount) {

            projectCount.textContent =
                visibleProjects === 1
                    ? "1 projeto encontrado"
                    : `${visibleProjects} projetos encontrados`;

        }

        scheduleScrollUpdate();

    }

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const category =
                button.dataset.filter || "all";

            if (category !== activeFilter) {

                filterProjects(category);

            }

        });

    });

    /* ==========================================
       ANIMAÇÕES DE ENTRADA
       ========================================== */

    function initializeRevealAnimations() {

        const revealElements =
            document.querySelectorAll(".reveal");

        if (
            reducedMotion.matches ||
            !("IntersectionObserver" in window)
        ) {

            revealElements.forEach((element) => {

                element.classList.add("visible");

            });

            return;

        }

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        revealElements.forEach((element) => {

            element.classList.add("reveal-pending");

            observer.observe(element);

        });

        document.addEventListener("focusin", (event) => {

            const section = event.target.closest(".reveal");

            if (section) {

                section.classList.add("visible");

                observer.unobserve(section);

            }

        });

        window.addEventListener("hashchange", () => {

            const id = window.location.hash.slice(1);

            const section = document.getElementById(id);

            if (section && section.classList.contains("reveal")) {

                section.classList.add("visible");

                observer.unobserve(section);

            }

        });

    }

    /* ==========================================
       FUNÇÕES AUXILIARES
       ========================================== */

    function setText(selector, value) {

        const element = document.querySelector(selector);

        if (element) {

            element.textContent = value || "";

        }

    }

    function renderList(selector, items) {

        const container = document.querySelector(selector);

        if (!container) {
            return;
        }

        const fragment = document.createDocumentFragment();

        items.forEach((item) => {

            const listItem = document.createElement("li");

            listItem.textContent = item;

            fragment.appendChild(listItem);

        });

        container.replaceChildren(fragment);

    }

    function renderTechnologies(technologies) {

        const container = document.querySelector(
            "#modal-technologies"
        );

        if (!container) {
            return;
        }

        const fragment = document.createDocumentFragment();

        technologies.forEach((technology) => {

            const tag = document.createElement("span");

            tag.textContent = technology;

            fragment.appendChild(tag);

        });

        container.replaceChildren(fragment);

    }

    function renderMetrics(metrics) {

        const container = document.querySelector(
            "#modal-metrics"
        );

        if (!container) {
            return;
        }

        const fragment = document.createDocumentFragment();

        metrics.forEach((metric) => {

            const metricElement = document.createElement("div");

            const value = document.createElement("strong");

            const label = document.createElement("span");

            value.textContent = metric.value;

            label.textContent = metric.label;

            metricElement.append(value, label);

            fragment.appendChild(metricElement);

        });

        container.replaceChildren(fragment);

    }

    function updateBodyScrollLock() {

        const hasOpenDialog =
            Boolean(projectModal && projectModal.open) ||
            Boolean(imageLightbox && imageLightbox.open);

        document.body.classList.toggle(
            "modal-open",
            hasOpenDialog
        );

    }

    function restoreFocus(element) {

        if (
            element &&
            element.isConnected &&
            !element.closest("[hidden]")
        ) {

            element.focus({ preventScroll: true });

        }

    }

    /* ==========================================
       MODAL DE PROJETOS
       ========================================== */

    function openProject(projectId, trigger) {

        const project = projects[projectId];

        if (!project) {
            return;
        }

        if (!supportsDialog || !projectModal) {

            window.open(
                project.github,
                "_blank",
                "noopener,noreferrer"
            );

            return;

        }

        projectTrigger = trigger || document.activeElement;

        setText("#modal-title", project.title);

        setText("#modal-category", project.category);

        setText("#modal-description", project.description);

        setText("#modal-context", project.context);

        setText("#modal-objective", project.objective);

        renderList(
            "#modal-methodology",
            project.methodology
        );

        renderList(
            "#modal-results",
            project.results
        );

        renderMetrics(project.metrics);

        renderTechnologies(project.technologies);

        const modalImage = document.querySelector("#modal-image");

        if (modalImage) {

            modalImage.src = project.image;

            modalImage.alt = project.imageAlt;

        }

        const githubLink = document.querySelector("#modal-github");

        if (githubLink) {

            githubLink.href = project.github;

        }

        if (!projectModal.open) {

            projectModal.showModal();

        }

        projectModal.scrollTop = 0;

        updateBodyScrollLock();

    }

    function closeProject() {

        if (!projectModal || !projectModal.open) {
            return;
        }

        if (imageLightbox && imageLightbox.open) {

            imageLightbox.close();

        }

        projectModal.close();

        updateBodyScrollLock();

    }

    document.querySelectorAll(".project-open").forEach((button) => {

        button.addEventListener("click", () => {

            openProject(
                button.dataset.project,
                button
            );

        });

    });

    const closeProjectButton = document.querySelector(
        "#close-project-modal"
    );

    const modalBackButton = document.querySelector(
        "#modal-back"
    );

    if (closeProjectButton) {

        closeProjectButton.addEventListener(
            "click",
            closeProject
        );

    }

    if (modalBackButton) {

        modalBackButton.addEventListener(
            "click",
            closeProject
        );

    }

    if (projectModal && supportsDialog) {

        projectModal.addEventListener("close", () => {

            updateBodyScrollLock();

            restoreFocus(projectTrigger);

            projectTrigger = null;

        });

        projectModal.addEventListener("click", (event) => {

            if (event.target !== projectModal) {
                return;
            }

            const rect = projectModal.getBoundingClientRect();

            const outside =
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom;

            if (outside) {

                closeProject();

            }

        });

    }

    /* ==========================================
       VISUALIZADOR DE IMAGENS
       ========================================== */

    function openLightbox(imageSource, imageAlt, trigger) {

        if (!imageSource) {
            return;
        }

        if (!supportsDialog || !imageLightbox) {

            window.open(
                imageSource,
                "_blank",
                "noopener,noreferrer"
            );

            return;

        }

        imageTrigger = trigger || document.activeElement;

        const lightboxImage = document.querySelector(
            "#lightbox-image"
        );

        const lightboxCaption = document.querySelector(
            "#lightbox-caption"
        );

        if (lightboxImage) {

            lightboxImage.src = imageSource;

            lightboxImage.alt = imageAlt || "Imagem do projeto";

        }

        if (lightboxCaption) {

            lightboxCaption.textContent = imageAlt || "";

        }

        if (!imageLightbox.open) {

            imageLightbox.showModal();

        }

        imageLightbox.scrollTop = 0;

        updateBodyScrollLock();

    }

    function closeLightbox() {

        if (!imageLightbox || !imageLightbox.open) {
            return;
        }

        imageLightbox.close();

        updateBodyScrollLock();

    }

    document.querySelectorAll(
        ".projeto-imagem .image-zoom"
    ).forEach((button) => {

        button.addEventListener("click", () => {

            const imageContainer = button.closest(
                ".projeto-imagem"
            );

            const image = imageContainer
                ? imageContainer.querySelector("img")
                : null;

            if (!image) {
                return;
            }

            openLightbox(
                image.currentSrc || image.src,
                image.alt,
                button
            );

        });

    });

    const modalImageZoom = document.querySelector(
        "#modal-image-zoom"
    );

    if (modalImageZoom) {

        modalImageZoom.addEventListener("click", () => {

            const image = document.querySelector("#modal-image");

            if (!image) {
                return;
            }

            openLightbox(
                image.currentSrc || image.src,
                image.alt,
                modalImageZoom
            );

        });

    }

    const closeLightboxButton = document.querySelector(
        "#close-lightbox"
    );

    if (closeLightboxButton) {

        closeLightboxButton.addEventListener(
            "click",
            closeLightbox
        );

    }

    if (imageLightbox && supportsDialog) {

        imageLightbox.addEventListener("close", () => {

            updateBodyScrollLock();

            restoreFocus(imageTrigger);

            imageTrigger = null;

        });

        imageLightbox.addEventListener("click", (event) => {

            if (
                event.target === imageLightbox ||
                event.target.classList.contains("lightbox-container")
            ) {

                closeLightbox();

            }

        });

    }

    /* ==========================================
       NAVEGAÇÃO POR TECLADO
       ========================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key !== "Escape") {
            return;
        }

        if (imageLightbox && imageLightbox.open) {

            event.preventDefault();

            closeLightbox();

            return;

        }

        if (projectModal && projectModal.open) {

            event.preventDefault();

            closeProject();

            return;

        }

        closeMenu(true);

    });

    /* ==========================================
       COPIAR E-MAIL
       ========================================== */

    const copyEmailButton = document.querySelector(
        "#copy-email"
    );

    const copyFeedback = document.querySelector(
        "#copy-feedback"
    );

    function fallbackCopy(text) {

        const textarea = document.createElement("textarea");

        const previousFocus = document.activeElement;

        textarea.value = text;

        textarea.setAttribute("readonly", "");

        textarea.style.position = "fixed";

        textarea.style.left = "-9999px";

        textarea.style.top = "0";

        document.body.appendChild(textarea);

        textarea.select();

        textarea.setSelectionRange(
            0,
            textarea.value.length
        );

        try {

            return document.execCommand("copy");

        } catch (error) {

            return false;

        } finally {

            textarea.remove();

            restoreFocus(previousFocus);

        }

    }

    async function copyEmail() {

        if (!copyEmailButton) {
            return;
        }

        const email = copyEmailButton.dataset.email;

        if (!email) {
            return;
        }

        let copied = false;

        try {

            if (
                navigator.clipboard &&
                window.isSecureContext
            ) {

                await navigator.clipboard.writeText(email);

                copied = true;

            } else {

                copied = fallbackCopy(email);

            }

        } catch (error) {

            copied = fallbackCopy(email);

        }

        if (copyTimeout) {

            window.clearTimeout(copyTimeout);

        }

        if (copied) {

            copyEmailButton.textContent = "E-mail copiado!";

            if (copyFeedback) {

                copyFeedback.textContent =
                    "Endereço copiado para a área de transferência.";

            }

        } else {

            if (copyFeedback) {

                copyFeedback.textContent =
                    `Não foi possível copiar automaticamente. E-mail: ${email}`;

            }

        }

        copyTimeout = window.setTimeout(() => {

            copyEmailButton.textContent =
                "Copiar endereço de e-mail";

            if (copyFeedback && copied) {

                copyFeedback.textContent = "";

            }

        }, 3000);

    }

    if (copyEmailButton) {

        copyEmailButton.addEventListener(
            "click",
            copyEmail
        );

    }

    /* ==========================================
       ANO AUTOMÁTICO DO RODAPÉ
       ========================================== */

    const currentYear = document.querySelector(
        "#current-year"
    );

    if (currentYear) {

        currentYear.textContent =
            String(new Date().getFullYear());

    }

    /* ==========================================
       INICIALIZAÇÃO
       ========================================== */

    document.body.classList.add("js-enabled");

    filterProjects("all");

    initializeRevealAnimations();

    updateScrollState();

    updateBodyScrollLock();

});
