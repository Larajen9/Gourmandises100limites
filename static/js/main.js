
/* PERSONALIZA AQUI OS CONTACTOS */
const WHATSAPP_NUMBER = "351914317172"; // Indicativo + número, sem +
const INSTAGRAM_URL = "https://www.instagram.com/gourmandises100limites/";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100078369167435&locale=pt_PT"; // Adiciona o link do Facebook, se existir.


document.addEventListener("DOMContentLoaded", () => {

    // APARECER PROGRESSIVAMENTE AO FAZER SCROLL
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay =
                        `${Math.min(index % 4, 3) * 130}ms`;

                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.16 });

        revealItems.forEach(item => observer.observe(item));

    } else {
        revealItems.forEach(item => item.classList.add("is-visible"));
    }


    // PERGUNTAS FREQUENTES EM ACORDEÃO
    document.querySelectorAll(".faq-question").forEach(button => {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");

            if (!item) return;

            const isOpen = item.classList.toggle("open");

            button.setAttribute("aria-expanded", String(isOpen));

            const icon = button.querySelector("span");

            if (icon) {
                icon.textContent = isOpen ? "−" : "＋";
            }
        });
    });


    // CONTACTOS SOCIAIS
    const wa = document.getElementById("whatsapp-link");

    if (wa) {
        wa.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    }

    const ig = document.getElementById("instagram-link");

    if (ig) {
        ig.href = INSTAGRAM_URL;
    }

    const fb = document.getElementById("facebook-link");

    if (fb) {
        if (FACEBOOK_URL) {
            fb.href = FACEBOOK_URL;
        } else {
            fb.addEventListener("click", event => {
                event.preventDefault();
                alert("Adiciona o link do Facebook em static/js/main.js.");
            });
        }
    }


    // INICIALIZAR FUNCIONALIDADES
    initFeedbackCarousel();
    initCakeBuilder();

    if (window.CATALOGUE_PAGE) {
        initCatalogue();
    }

});


// --------------------------------------------------
// CARROSSEL DE TESTEMUNHOS
// --------------------------------------------------

function initFeedbackCarousel() {

    const track = document.querySelector(".feedback-track");

    if (!track) return;

    const slides = [...track.children];

    const dotsWrap = document.querySelector(".carousel-dots");
    const prev = document.querySelector(".carousel-arrow.prev");
    const next = document.querySelector(".carousel-arrow.next");

    if (!slides.length || !dotsWrap) return;

    let current = 0;
    let perPage = getPerPage();
    let autoTimer;

    const AUTO_DELAY = 5000;


    function getPerPage() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }


    function getPageCount() {
        return Math.max(
            1,
            Math.ceil((slides.length - perPage) / perPage) + 1
        );
    }


    function createDots() {

        dotsWrap.innerHTML = "";

        for (let i = 0; i < getPageCount(); i++) {

            const dot = document.createElement("button");

            dot.className = "carousel-dot";
            dot.setAttribute("aria-label", `Ver grupo ${i + 1}`);

            dot.addEventListener("click", () => {
                go(i);
                restartAuto();
            });

            dotsWrap.appendChild(dot);
        }
    }


    function update() {

        const maxStart = Math.max(0, slides.length - perPage);

        const startIndex = Math.min(current * perPage, maxStart);

        const offset =
            slides[startIndex].getBoundingClientRect().left -
            track.getBoundingClientRect().left;

        track.style.transform = `translateX(-${offset}px)`;

        [...dotsWrap.children].forEach((dot, i) => {
            dot.classList.toggle("active", i === current);
        });
    }


    function go(page) {

        const total = getPageCount();

        current = (page + total) % total;

        update();
    }


    function stopAuto() {
        clearInterval(autoTimer);
    }


    function startAuto() {

        stopAuto();

        if (getPageCount() <= 1 || document.hidden) return;

        autoTimer = setInterval(() => {
            go(current + 1);
        }, AUTO_DELAY);
    }


    function restartAuto() {
        startAuto();
    }


    // SETAS DE NAVEGAÇÃO
    prev?.addEventListener("click", () => {
        go(current - 1);
        restartAuto();
    });

    next?.addEventListener("click", () => {
        go(current + 1);
        restartAuto();
    });


    // PAUSAR QUANDO O RATO ESTÁ SOBRE O CARROSSEL
    const carousel = document.querySelector(".feedback-carousel");

    carousel?.addEventListener("mouseenter", stopAuto);
    carousel?.addEventListener("mouseleave", startAuto);


    // PAUSAR QUANDO A PÁGINA FICA EM SEGUNDO PLANO
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopAuto();
        } else {
            startAuto();
        }
    });


    // AJUSTAR AO REDIMENSIONAR O ECRÃ
    window.addEventListener("resize", () => {

        const newPerPage = getPerPage();

        if (newPerPage !== perPage) {
            perPage = newPerPage;
            current = 0;
            createDots();
        }

        update();
        restartAuto();
    });


    createDots();
    go(0);
    startAuto();

}


// --------------------------------------------------
// OPÇÕES DO FORMULÁRIO DE ENCOMENDA
// --------------------------------------------------

const CAKE_SECTIONS = [

    {
        key: "forma",
        title: "Forma",
        subtitle: "Que formato imaginas?",
        options: [
            "Redonda",
            "Quadrada",
            "Retangular",
            "Número",
            "Letra",
            "Outros"
        ]
    },

    {
        key: "massa",
        title: "Massa",
        subtitle: "Escolhe a base do teu bolo.",
        options: [
            "Génoise / pão de ló (baunilha, chocolate, com frutos secos…)",
            "Versátil (baunilha, chocolate, café…)",
            "Red velvet, Blue velvet ou Green velvet",
            "Molly cake",
            "Dacquoise",
            "Biscuit joconde",
            "Chiffon"
        ]
    },

    {
        key: "creme",
        title: "Creme",
        subtitle: "Podes indicar sabores ou combinações nas notas.",
        options: [
            "Creme pasteleiro (baunilha, chocolate, limão, café…)",
            "Creme bavarois (laranja, ananás…)",
            "Chantilly",
            "Creme diplomate",
            "Creme chiboust",
            "Ganache (vários sabores)",
            "Buttercream",
            "Creamcheese",
            "Glaçage espelho",
            "Chocolate Rocher"
        ]
    },

    {
        key: "cobertura",
        title: "Cobertura",
        subtitle: "Podes indicar sabores ou combinações nas notas.",
        options: [
            "Creme pasteleiro (baunilha, chocolate, limão, café…)",
            "Creme bavarois (laranja, ananás…)",
            "Chantilly",
            "Creme diplomate",
            "Creme chiboust",
            "Ganache (vários sabores)",
            "Buttercream",
            "Creamcheese",
            "Glaçage espelho",
            "Chocolate Rocher"
        ]
    },

    {
        key: "decoracao",
        title: "Decoração",
        subtitle: "Como gostarias de decorar o teu bolo?",
        options: [
            "Pasta de açúcar",
            "Chocolate",
            "Frutas",
            "Foto impressa",
            "Outras"
        ]
    },

    {
        key: "outros",
        title: "Outros",
        subtitle: "Recheios, apontamentos e extras.",
        options: [
            "Curd (morango, framboesa, limão…)",
            "Coulis (vários sabores)",
            "Praliné",
            "Caramelo salgado",
            "Frutas"
        ]
    }

];


function initCakeBuilder() {

    const container = document.getElementById("builder-sections");
    const form = document.getElementById("cake-form");

    if (!container || !form) return;


    // CRIAR AS SECÇÕES DO BOLO
    CAKE_SECTIONS.forEach((section, index) => {

        const article = document.createElement("section");

        article.className = "builder-card";

        article.innerHTML = `
            <div class="builder-card-heading">
                <span class="step-number">0${index + 1}</span>

                <div>
                    <h2>${section.title}</h2>
                    <p>${section.subtitle}</p>
                </div>
            </div>

            <div class="option-grid">

                ${section.options.map(option => `
                    <label class="option-card">
                        <input
                            type="radio"
                            name="${section.key}"
                            value="${escapeHTML(option)}"
                        >
                        <span>${escapeHTML(option)}</span>
                    </label>
                `).join("")}

                <label class="option-card no-idea">
                    <input
                        type="radio"
                        name="${section.key}"
                        value="Não tenho ideia"
                    >
                    <span>Não tenho ideia</span>
                </label>

            </div>

            <label
                class="field-label"
                for="detail-${section.key}"
            >
                Queres acrescentar algum detalhe? (opcional)
            </label>

            <textarea
                id="detail-${section.key}"
                name="detail-${section.key}"
                rows="2"
                placeholder="Detalhes, ideias ou pedidos especiais..."
            ></textarea>
        `;

        container.appendChild(article);

    });

    // AVISO AUTOMÁTICO AO ESCOLHER FOTO IMPRESSA
        const photoReminder = document.getElementById("photo-reminder");

        form.querySelectorAll('input[name="decoracao"]').forEach(input => {
            input.addEventListener("change", () => {

                const selected = form.querySelector(
                    'input[name="decoracao"]:checked'
                )?.value;

                if (photoReminder) {
                    photoReminder.hidden = selected !== "Foto impressa";
                }

            });
        });

    // CALENDÁRIO: MÍNIMO DE 3 DIAS DE ANTECEDÊNCIA
    const deliveryDateInput = document.getElementById("delivery-date");

    if (deliveryDateInput) {
        const minDate = new Date();
        minDate.setDate(minDate.getDate() + 3);

        const year = minDate.getFullYear();
        const month = String(minDate.getMonth() + 1).padStart(2, "0");
        const day = String(minDate.getDate()).padStart(2, "0");

        deliveryDateInput.min = `${year}-${month}-${day}`;
    }

    // ENVIAR ENCOMENDA PARA O WHATSAPP
    form.addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(form);

    const nameInput = document.getElementById("customer-name");
    const extraInput = document.getElementById("extra-notes");
    const deliveryDateInput = document.getElementById("delivery-date");

    const deliveryDate = deliveryDateInput ? deliveryDateInput.value : "";

    const name = nameInput ? nameInput.value.trim() : "";
    const extra = extraInput ? extraInput.value.trim() : "";

        const diets = data.getAll("diet");


        let message =
            "Olá! Gostaria de pedir um orçamento para um bolo/tarte personalizado!\n\n";


        if (name) {
            message += `Nome: ${name}\n`;
        }

        if (deliveryDate) {
        const [year, month, day] = deliveryDate.split("-");
            message += `Data pretendida: ${day}/${month}/${year}\n`;
        }

        message += `Intolerâncias: ${
            diets.length ? diets.join(", ") : "Não indicadas"
        }\n\n`;


        CAKE_SECTIONS.forEach(section => {

            const choice = data.get(section.key) || "Não selecionado";

            const detail = data.get(`detail-${section.key}`)?.trim();

            message += `${section.title}: ${choice}\n`;

            if (detail) {
                message += `Detalhes: ${detail}\n`;
            }

            message += "\n";

        });


        if (extra) {
            message += `Informações adicionais: ${extra}\n\n`;
        }


        message +=
            "Poderia confirmar a disponibilidade? Obrigado/a!";


        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener");

        

    });

}


// --------------------------------------------------
// FUNÇÃO PARA PROTEGER TEXTO HTML
// --------------------------------------------------

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[char]);

}


// --------------------------------------------------
// CATÁLOGO VISUAL
// --------------------------------------------------

const CATALOGUE = [

    {
        name: "Formas",
        items: [
            ["Redonda", "Bolos clássicos, desde os mais simples aos mais decorados.", "forma-redonda.jpg"],
            ["Quadrada", "Uma forma elegante e versátil para diferentes ocasiões.", "forma-quadrada.jpg"],
            ["Retangular", "Ideal para partilhar em festas e eventos.", "forma-retangular.jpg"],
            ["Número", "Bolos em forma de número, perfeitos para aniversários.", "forma-numero.jpg"],
            ["Letra", "Um bolo personalizado com a inicial ou letra que escolheres.", "forma-letra.jpg"],
            ["Outros", "Tens outra ideia? Conversamos para encontrar a melhor solução.", "forma-outros.jpg"]
        ]
    },

    {
        name: "Massas",
        items: [
            ["Génoise / pão de ló", "Baunilha, chocolate ou com frutos secos.", "massa-genoise.jpg"],
            ["Versátil", "Opções como baunilha, chocolate ou café.", "massa-versatil.jpg"],
            ["Red velvet / Blue velvet / Green velvet", "Massas coloridas e cheias de personalidade.", "massa-velvet.jpg"],
            ["Molly cake", "Uma massa fofa para bolos de celebração.", "massa-molly.jpg"],
            ["Dacquoise", "Uma opção de inspiração francesa.", "massa-dacquoise.jpg"],
            ["Biscuit joconde", "Uma base delicada e versátil.", "massa-joconde.jpg"],
            ["Chiffon", "Uma massa leve e arejada.", "massa-chiffon.jpg"]
        ]
    },

    {
        name: "Cremes e coberturas",
        items: [
            ["Creme pasteleiro", "Pode ser de baunilha, chocolate, limão, café e outros sabores.", "creme-pasteleiro.jpg"],
            ["Creme bavarois", "Exemplos: laranja ou ananás.", "creme-bavarois.jpg"],
            ["Chantilly", "Uma cobertura leve e delicada.", "chantilly.jpg"],
            ["Creme diplomate", "Uma opção cremosa para rechear.", "creme-diplomate.jpg"],
            ["Creme chiboust", "Creme de inspiração clássica.", "creme-chiboust.jpg"],
            ["Ganache", "Disponível em vários sabores.", "ganache.jpg"],
            ["Buttercream", "Cobertura versátil para acabamento e decoração.", "buttercream.jpg"],
            ["Creamcheese", "Creme com queijo creme.", "creamcheese.jpg"],
            ["Glaçage espelho", "Acabamento brilhante e espelhado.", "glacage.jpg"],
            ["Chocolate Rocher", "Cobertura com apontamento crocante de chocolate.", "rocher.jpg"]
        ]
    },

    {
        name: "Decorações",
        items: [
            ["Pasta de açúcar", "Permite criar formas, cores e temas personalizados.", "decor-pasta-acucar.jpg"],
            ["Chocolate", "Decorações e apontamentos em chocolate.", "decor-chocolate.jpg"],
            ["Frutas", "Um toque fresco e colorido.", "decor-frutas.jpg"],
            ["Foto impressa", "Uma imagem especial no teu bolo.", "decor-foto.jpg"],
            ["Outras", "Partilha a tua inspiração e vemos o que é possível.", "decor-outras.jpg"]
        ]
    },

    {
        name: "Outros",
        items: [
            ["Curd", "Morango, framboesa, limão e outros sabores.", "outro-curd.jpg"],
            ["Coulis", "Molhos de fruta em vários sabores.", "outro-coulis.jpg"],
            ["Praliné", "Um apontamento rico e crocante.", "outro-praline.jpg"],
            ["Caramelo salgado", "Combinação doce com um toque salgado.", "outro-caramelo.jpg"],
            ["Frutas", "Fruta como recheio ou complemento.", "outro-frutas.jpg"]
        ]
    }

];


// --------------------------------------------------
// INICIALIZAR CATÁLOGO
// --------------------------------------------------

function initCatalogue() {

    const list = document.getElementById("category-list");
    const view = document.getElementById("catalogue-view");
    const back = document.getElementById("back-category");

    if (!list || !view || !back) return;


    // EVITAR BOTÕES DUPLICADOS
    list.innerHTML = "";


    // MOSTRAR CATEGORIAS
    function showCategories() {

        back.hidden = true;

        view.innerHTML = `
            <div class="catalogue-intro">
                <h2>O que queres explorar?</h2>
                <p>Escolhe uma categoria para veres as opções e inspirações.</p>
            </div>

            <div class="catalogue-cards">

                ${CATALOGUE.map((cat, i) => `
                    <button class="catalogue-category" data-cat="${i}">
                        <span>0${i + 1}</span>
                        <b>${cat.name}</b>
                        <small>Ver opções →</small>
                    </button>
                `).join("")}

            </div>
        `;


        view.querySelectorAll("[data-cat]").forEach(button => {

            button.addEventListener("click", () => {
                showItems(Number(button.dataset.cat));
            });

        });


        list.querySelectorAll("button").forEach(button => {
            button.classList.remove("active");
        });

    }


    // MOSTRAR OPÇÕES DE UMA CATEGORIA
    function showItems(index) {

        const cat = CATALOGUE[index];

        if (!cat) return;

        back.hidden = false;


        list.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });


        view.innerHTML = `

            <div class="catalogue-intro">

                <p class="eyebrow">
                    EXPLORAR / ${cat.name.toUpperCase()}
                </p>

                <h2>${cat.name}</h2>

                <p>Carrega numa opção para veres a descrição.</p>

            </div>


            <div class="catalogue-items">

                ${cat.items.map((item, i) => `

                    <button class="catalogue-item" data-item="${i}">

                        <div class="catalogue-image">

                            <img
                                src="/static/images/galeria/${item[2]}"
                                alt="${item[0]}"
                                onerror="this.parentElement.classList.add('image-missing'); this.style.display='none'"
                            >

                            <span class="image-caption">
                                ${item[0]}
                            </span>

                        </div>


                        <div class="catalogue-item-copy">

                            <h3>${item[0]}</h3>

                            <p>${item[1]}</p>

                            <span>Ver detalhe →</span>

                        </div>

                    </button>

                `).join("")}

            </div>

        `;


        view.querySelectorAll("[data-item]").forEach(button => {

            button.addEventListener("click", () => {

                showDetail(
                    index,
                    Number(button.dataset.item)
                );

            });

        });

    }


    // MOSTRAR DETALHES DE UMA OPÇÃO
    function showDetail(index, itemIndex) {

        const cat = CATALOGUE[index];

        if (!cat || !cat.items[itemIndex]) return;

        const item = cat.items[itemIndex];


        view.innerHTML = `

            <div class="detail-view">

                <button class="back-link inline-back" id="back-items">
                    ← Voltar a ${cat.name}
                </button>


                <div class="detail-image">

                    <img
                        src="/static/images/galeria/${item[2]}"
                        alt="${item[0]}"
                        onerror="this.parentElement.classList.add('image-missing'); this.style.display='none'"
                    >

                    <span>${item[0]}</span>

                </div>


                <div class="detail-copy">

                    <p class="eyebrow">
                        ${cat.name.toUpperCase()}
                    </p>

                    <h2>${item[0]}</h2>

                    <p>${item[1]}</p>

                    <a class="outline-button coral-button" href="/montar-bolo">
                        Quero esta opção
                    </a>

                </div>

            </div>

        `;


        document.getElementById("back-items").addEventListener("click", () => {
            showItems(index);
        });

    }


    // CRIAR BOTÕES LATERAIS DAS CATEGORIAS
    CATALOGUE.forEach((cat, i) => {

        const button = document.createElement("button");

        button.textContent = cat.name;

        button.addEventListener("click", () => {
            showItems(i);
        });

        list.appendChild(button);

    });


    // BOTÃO PARA VOLTAR ÀS CATEGORIAS
    back.addEventListener("click", showCategories);


    showCategories();

}
