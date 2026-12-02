document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ATUALIZAR ANO NO FOOTER ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- 2. MENU MOBILE (HAMBÚRGUER) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });

        // Fecha o menu ao clicar em um link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // --- 3. ESTRUTURA DE DADOS DO CARDÁPIO ---
    const menuData = {
        entradas: [
            { name: "Bolinho de carne de sol (8 unid com molho rosé)", description: "", price: "R$ 27,00", image: null, alt: "" },
            { name: "Isca de frango (250g)", description: "", price: "R$ 27,00", image: null, alt: "" },
            { name: "Filé c/ fritas (300g)", description: "", price: "R$ 70,00", image: null, alt: "" },
            { name: "Macaxeira frita (300g)", description: "", price: "R$ 22,00", image: null, alt: "" },
            { name: "Batata frita (300g)", description: "", price: "R$ 22,00", image: null, alt: "" },
            { name: "Torresmo", description: "", price: "R$ 24,00", image: null, alt: "" },
            { name: "Queijo assado (100g)", description: "", price: "R$ 9,00", image: null, alt: "" },
            { name: "Paçoca", description: "", price: "R$ 40,00", image: null, alt: "" },
            { name: "Caldo de feijão", description: "", price: "R$ 8,00", image: null, alt: "" },
            { name: "Caldo de carne", description: "", price: "R$ 8,00", image: null, alt: "" },
            { name: "Caldo de carne c/ ovo", description: "", price: "R$ 10,00", image: null, alt: "" }
        ],
        porcoes: [
            { name: "Feijão Tropeiro", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Mª Isabel", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Baião de Dois", description: "", price: "R$ 12,00", image: null, alt: "" },
            { name: "Arroz Branco", description: "", price: "R$ 10,00", image: null, alt: "" },
            { name: "Macaxera Cozida", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Salada (Cozida ou Crua)", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Troca (Macaxera Cozida por Fritas)", description: "", price: "R$ 5,00", image: null, alt: "" },
            { name: "Embalagem", description: "", price: "R$ 1,50", image: null, alt: "" }
        ],
        refeicoes: [
            { name: "Picanha", description: "", price500g: "R$ 140,00", price750g: "R$ 210,00", image: null, alt: "" },
            { name: "Picanha Suína", description: "", price500g: "R$ 80,00", price750g: "R$ 120,00", image: null, alt: "" },
            { name: "Carneiro Dessocado", description: "", price500g: "R$ 130,00", price750g: "R$ 195,00", image: null, alt: "" },
            { name: "Filé Na Chapa (Queijo, Abacaxi, Repolho Acebolado)", description: "", price500g: "R$ 120,00", price750g: "R$ 180,00", image: null, alt: "" },
            { name: "Contra Filé", description: "", price500g: "R$ 90,00", price750g: "R$ 135,00", image: null, alt: "" },
            { name: "Carne de Sol", description: "", price500g: "R$ 100,00", price750g: "R$ 150,00", image: null, alt: "" },
            { name: "Frango Dessocado Na Chapa (Queijo, Abacaxi, Repolho Acebolado)", description: "", price500g: "-", price750g: "R$ 110,00", image: null, alt: "" },
            { name: "Meio Frango Dessocado Na Chapa", description: "", price500g: "R$ 80,00", price750g: "-", image: null, alt: "" },
            { name: "Linguiça Toscana", description: "", price500g: "R$ 70,00", price750g: "R$ 105,00", image: null, alt: "" }
        ],
        executivos: [
            { name: "Frango", description: "", price: "R$ 25,00", image: null, alt: "" },
            { name: "Linguiça", description: "", price: "R$ 25,00", image: null, alt: "" },
            { name: "Picanha Suína", description: "", price: "R$ 25,00", image: null, alt: "" },
            { name: "Contra Filé", description: "", price: "R$ 30,00", image: null, alt: "" },
            { name: "Carne de Sol", description: "", price: "R$ 30,00", image: null, alt: "" },
            { name: "Filé", description: "", price: "R$ 35,00", image: null, alt: "" },
            { name: "Carneiro", description: "", price: "R$ 35,00", image: null, alt: "" },
            { name: "Picanha Bovina", description: "", price: "R$ 45,00", image: null, alt: "" }
        ],
        espetos: [
            { name: "Porco", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Contra Filé", description: "", price: "R$ 18,00", image: null, alt: "" },
            { name: "Carne de Sol", description: "", price: "R$ 18,00", image: null, alt: "" },
            { name: "Frango", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Linguiça", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Filé", description: "", price: "R$ 28,00", image: null, alt: "" },
            { name: "Carneiro", description: "", price: "R$ 28,00", image: null, alt: "" },
            { name: "Picanha", description: "", price: "R$ 35,00", image: null, alt: "" },
            { name: "Misto: Frango, carne, porco", description: "", price: "R$ 18,00", image: null, alt: "" }
        ],
        hamburgueres: [
            { name: "Morro Branco", description: "Pão, Queijo, Presunto", price: "R$ 12,00", image: null, alt: "" },
            { name: "Dunas do Delta", description: "Pão, Carne, Queijo, Presunto, Alface e Tomate", price: "R$ 20,00", image: null, alt: "" },
            { name: "Revoada dos Guarás", description: "Pão, Carne 100g, Queijo, Presunto, Molho de tomate Aioli, Geleia de Bacon, Alface e Tomate", price: "R$ 30,00", image: null, alt: "" },
            { name: "Ilhas das Canárias", description: "Pão, Carne 100g, Queijo, Presunto, Ovo, Bacon, Alface e Tomate", price: "R$ 28,00", image: null, alt: "" },
            { name: "Porto dos Tatus", description: "Pão, Filé Fatiado 100g, Geleia de Bacon, Molho de Tomate Aioli, Alface e Tomate", price: "R$ 35,00", image: null, alt: "" },
            { name: "Brásas do Delta", description: "Pão, Picanha Fatiada 100g, Geleia de Bacon, Molho de Tomate Aioli, Queijo, Presunto, Ovo, Alface e Tomate", price: "R$ 40,00", image: null, alt: "" }
        ],
        adicionais: [
            { name: "Carne 100g", description: "", price: "R$ 9,00", image: null, alt: "" },
            { name: "Bacon", description: "", price: "R$ 5,00", image: null, alt: "" },
            { name: "Queijo", description: "", price: "R$ 4,00", image: null, alt: "" },
            { name: "Presunto", description: "", price: "R$ 4,00", image: null, alt: "" },
            { name: "Ovo", description: "", price: "R$ 4,00", image: null, alt: "" },
            { name: "Geleia de Bacon", description: "", price: "R$ 8,00", image: null, alt: "" },
            { name: "Molho de Tomate Aioli", description: "", price: "R$ 7,00", image: null, alt: "" }
        ],
        bebidas: [
            { name: "Brahma Duplo malte / Skol Pilsen", description: "", price: "R$ 12,00", image: null, alt: "" },
            { name: "Spaten", description: "", price: "R$ 14,00", image: null, alt: "" },
            { name: "Stela", description: "", price: "R$ 16,00", image: null, alt: "" },
            { name: "Stella Gold", description: "", price: "R$ 18,00", image: null, alt: "" },
            { name: "Stella Gold Long Neck", description: "", price: "R$ 11,00", image: null, alt: "" },
            { name: "Heineken", description: "", price: "R$ 18,00", image: null, alt: "" },
            { name: "Heineken Long Neck", description: "", price: "R$ 11,00", image: null, alt: "" },
            { name: "Águas s/ gás", description: "", price: "R$ 4,00", image: null, alt: "" },
            { name: "Água c/ gás", description: "", price: "R$ 5,00", image: null, alt: "" },
            { name: "H2O", description: "", price: "R$ 7,00", image: null, alt: "" },
            { name: "Cajuína", description: "", price: "R$ 10,00", image: null, alt: "" },
            { name: "Refrigerante lata", description: "", price: "R$ 7,00", image: null, alt: "" },
            { name: "Refrigerante de 1L", description: "", price: "R$ 12,00", image: null, alt: "" },
            { name: "Redbull", description: "", price: "R$ 15,00", image: null, alt: "" },
            { name: "Coco natural", description: "", price: "R$ 10,00", image: null, alt: "" }
        ],
        sucos: [
            { name: "Maracujá", description: "", priceSemLeite: "R$ 10,00", priceComLeite: "R$ 12,00", image: null, alt: "" },
            { name: "Cajá e Goiaba", description: "", priceSemLeite: "R$ 10,00", priceComLeite: "R$ 12,00", image: null, alt: "" }
        ]
    };

    // --- 4. FUNÇÕES DE RENDERIZAÇÃO ---
    function renderList(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = data.map(item => {
            const imageHTML = item.image ? `<img src="${item.image}" alt="${item.alt}" class="menu-item-image" loading="lazy">` : '';
            
            return `
                <div class="menu-item">
                    ${imageHTML}
                    <div class="menu-item-info">
                        <span class="menu-item-name">${item.name}</span>
                        ${item.description ? `<span class="menu-item-desc">${item.description}</span>` : ''}
                    </div>
                    <div class="menu-item-dots"></div>
                    <span class="menu-item-price">${item.price}</span>
                </div>
            `;
        }).join('');
    }

    function renderRefeicoes() {
        const tbody = document.getElementById('table-refeicoes');
        if (!tbody) return;
        tbody.innerHTML = menuData.refeicoes.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.price500g}</td>
                <td>${item.price750g}</td>
            </tr>
        `).join('');
    }

    function renderSucos() {
        const tbody = document.getElementById('table-sucos');
        if (!tbody) return;
        tbody.innerHTML = menuData.sucos.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.priceSemLeite}</td>
                <td>${item.priceComLeite}</td>
            </tr>
        `).join('');
    }

    // --- 5. INICIALIZAÇÃO DO CARDÁPIO ---
    renderList('list-entradas', menuData.entradas);
    renderList('list-porcoes', menuData.porcoes);
    renderRefeicoes();
    renderList('list-executivos', menuData.executivos);
    renderList('list-espetos', menuData.espetos);
    renderList('list-hamburgueres', menuData.hamburgueres);
    renderList('list-adicionais', menuData.adicionais);
    renderList('list-bebidas', menuData.bebidas);
    renderSucos();

    // --- 6. NAVEGAÇÃO STICKY (Destaque da categoria ativa) ---
    const sections = document.querySelectorAll('.menu-section, .menu-avisos');
    const navLinksMenu = document.querySelectorAll('.menu-nav a');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinksMenu.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // --- 7. SCROLL SUAVE PARA LINKS DO MENU STICKY ---
    navLinksMenu.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 8. ANIMAÇÃO DE REVEAL (Scroll) ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });
});