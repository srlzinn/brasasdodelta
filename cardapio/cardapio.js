document.addEventListener('DOMContentLoaded', () => {
    // =========================================
    // 1. ESTRUTURA DE DADOS DO CARDÁPIO
    // =========================================
    const menuData = {
        entradas: [
            { name: "Bolinho de carne de sol (8 unid. com molho rosé)", description: "", price: "R$ 27,00" },
            { name: "Isca de frango (250g)", description: "", price: "R$ 27,00" },
            { name: "Filé c/ fritas (300g)", description: "", price: "R$ 70,00" },
            { name: "Macaxeira frita (300g)", description: "", price: "R$ 22,00" },
            { name: "Batata frita (300g)", description: "", price: "R$ 22,00" },
            { name: "Torresmo", description: "", price: "R$ 24,00" },
            { name: "Queijo assado (100g)", description: "", price: "R$ 9,00" },
            { name: "Paçoca", description: "", price: "R$ 40,00" },
            { name: "Caldo de feijão", description: "", price: "R$ 8,00" },
            { name: "Caldo de carne", description: "", price: "R$ 8,00" },
            { name: "Caldo de carne c/ ovo", description: "", price: "R$ 10,00" }
        ],
        porcoes: [
            { name: "Feijão Tropeiro", description: "", price: "R$ 15,00" },
            { name: "Mª Isabel", description: "", price: "R$ 15,00" },
            { name: "Baião de Dois", description: "", price: "R$ 12,00" },
            { name: "Arroz Branco", description: "", price: "R$ 10,00" },
            { name: "Macaxeira Cozida", description: "", price: "R$ 15,00" },
            { name: "Salada (Cozida ou Crua)", description: "", price: "R$ 15,00" },
            { name: "Troca (Macaxeira Cozida por Fritas)", description: "", price: "R$ 5,00" },
            { name: "Embalagem", description: "", price: "R$ 1,50" }
        ],
        refeicoes: [
            { name: "Picanha", description: "Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 140,00", price750g: "R$ 210,00" },
            { name: "Picanha Suína", description: "Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 80,00", price750g: "R$ 120,00" },
            { name: "Carneiro Dessossado", description: "Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 130,00", price750g: "R$ 195,00" },
            { name: "Filé Na Chapa", description: "Queijo, Abacaxi, Repolho Acebolado, Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 120,00", price750g: "R$ 180,00" },
            { name: "Contra Filé", description: "Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 90,00", price750g: "R$ 135,00" },
            { name: "Carne de Sol", description: "Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 100,00", price750g: "R$ 150,00" },
            { name: "Frango Dessossado Na Chapa", description: "Queijo, Abacaxi, Repolho Acebolado, Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "-", price750g: "R$ 110,00" },
            { name: "Meio Frango Dessossado Na Chapa", description: "Queijo, Abacaxi, Repolho Acebolado, Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 80,00", price750g: "-" },
            { name: "Linguiça Toscana", description: "Maria Isabel, Macaxeira Cozida, Vinagrete e Farofa", price500g: "R$ 70,00", price750g: "R$ 105,00" }
        ],
        executivos: [
            { name: "Frango", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 25,00" },
            { name: "Linguiça", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 25,00" },
            { name: "Picanha Suína", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 25,00" },
            { name: "Contra Filé", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 30,00" },
            { name: "Carne de Sol", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 30,00" },
            { name: "Filé", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 35,00" },
            { name: "Carneiro", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 35,00" },
            { name: "Picanha Bovina", description: "Acompanha: 200g de carne (mistas), Mª Isabel, Baião de Dois ou Arroz Branco, Feijão Tropeiro e Farofa", price: "R$ 45,00" }
        ],
        espetos: [
            { name: "Porco (150g)", description: "Acompanhamento: Farofa", price: "R$ 15,00" },
            { name: "Contra Filé (150g)", description: "Acompanhamento: Farofa", price: "R$ 18,00" },
            { name: "Carne de Sol (150g)", description: "Acompanhamento: Farofa", price: "R$ 18,00" },
            { name: "Frango (150g)", description: "Acompanhamento: Farofa", price: "R$ 15,00" },
            { name: "Linguiça (150g)", description: "Acompanhamento: Farofa", price: "R$ 15,00" },
            { name: "Filé (150g)", description: "Acompanhamento: Farofa", price: "R$ 28,00" },
            { name: "Carneiro (150g)", description: "Acompanhamento: Farofa", price: "R$ 28,00" },
            { name: "Picanha (150g)", description: "Acompanhamento: Farofa", price: "R$ 35,00" },
            { name: "Misto (Frango, carne, porco - 150g)", description: "Acompanhamento: Farofa", price: "R$ 18,00" }
        ],
        hamburgueres: [
            { name: "Morro Branco", description: "Pão, Queijo, Presunto", price: "R$ 12,00" },
            { name: "Dunas do Delta", description: "Pão, Carne, Queijo, Presunto, Alface e Tomate", price: "R$ 20,00" },
            { name: "Revoada dos Guarás", description: "Pão, Carne 100g, Queijo, Presunto, Molho de tomate Aioli, Geleia de Bacon, Alface e Tomate", price: "R$ 30,00" },
            { name: "Ilhas das Canárias", description: "Pão, Carne 100g, Queijo, Presunto, Ovo, Bacon, Alface e Tomate", price: "R$ 28,00" },
            { name: "Porto dos Tatus", description: "Pão, Filé Fatiado 100g, Geleia de Bacon, Molho de Tomate Aioli, Alface e Tomate", price: "R$ 35,00" },
            { name: "Brásas do Delta", description: "Pão, Picanha Fatiada 100g, Geleia de Bacon, Molho de Tomate Aioli, Queijo, Presunto, Ovo, Alface e Tomate", price: "R$ 40,00" }
        ],
        adicionais: [
            { name: "Carne 100g", description: "", price: "R$ 9,00" },
            { name: "Bacon", description: "", price: "R$ 5,00" },
            { name: "Queijo", description: "", price: "R$ 4,00" },
            { name: "Presunto", description: "", price: "R$ 4,00" },
            { name: "Ovo", description: "", price: "R$ 4,00" },
            { name: "Geleia de Bacon", description: "", price: "R$ 8,00" },
            { name: "Molho de Tomate Aioli", description: "", price: "R$ 7,00" }
        ],
        bebidas: [
            { name: "Brahma Duplo Malte e Skol Pilsen", description: "", price: "R$ 12,00" },
            { name: "Spaten", description: "", price: "R$ 14,00" },
            { name: "Stela", description: "", price: "R$ 16,00" },
            { name: "Stella Gold", description: "", price: "R$ 18,00" },
            { name: "Stella Gold Long Neck", description: "", price: "R$ 11,00" },
            { name: "Heineken", description: "", price: "R$ 18,00" },
            { name: "Heineken Long Neck", description: "", price: "R$ 11,00" },
            { name: "Águas s/ gás", description: "", price: "R$ 4,00" },
            { name: "Água c/ gás", description: "", price: "R$ 5,00" },
            { name: "H2O", description: "", price: "R$ 7,00" },
            { name: "Cajuína", description: "", price: "R$ 10,00" },
            { name: "Refrigerante lata", description: "", price: "R$ 7,00" },
            { name: "Refrigerante de 1L", description: "", price: "R$ 12,00" },
            { name: "Redbull", description: "", price: "R$ 15,00" },
            { name: "Coco natural", description: "", price: "R$ 10,00" }
        ],
        sucos: [
            { name: "Maracujá", description: "300ml", priceSemLeite: "R$ 10,00", priceComLeite: "R$ 12,00" },
            { name: "Cajá e Goiaba", description: "300ml", priceSemLeite: "R$ 10,00", priceComLeite: "R$ 12,00" }
        ]
    };

    // =========================================
    // 2. FUNÇÕES DE RENDERIZAÇÃO
    // =========================================
    function renderList(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = data.map(item => {
            return `
                <div class="menu-item">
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
                <td>
                    <strong>${item.name}</strong>
                    ${item.description ? `<br><small>${item.description}</small>` : ''}
                </td>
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
                <td>${item.name} <small>(${item.description})</small></td>
                <td>${item.priceSemLeite}</td>
                <td>${item.priceComLeite}</td>
            </tr>
        `).join('');
    }

    // =========================================
    // 3. INICIALIZAÇÃO DO CARDÁPIO
    // =========================================
    renderList('list-entradas', menuData.entradas);
    renderList('list-porcoes', menuData.porcoes);
    renderRefeicoes();
    renderList('list-executivos', menuData.executivos);
    renderList('list-espetos', menuData.espetos);
    renderList('list-hamburgueres', menuData.hamburgueres);
    renderList('list-adicionais', menuData.adicionais);
    renderList('list-bebidas', menuData.bebidas);
    renderSucos();

    // =========================================
    // 4. NAVEGAÇÃO STICKY (Destaque da categoria ativa)
    // =========================================
    const sections = document.querySelectorAll('.menu-section, .menu-avisos');
    const navLinksMenu = document.querySelectorAll('.menu-nav a');

    if (sections.length > 0 && navLinksMenu.length > 0) {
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
    }

    // =========================================
    // 5. SCROLL SUAVE PARA LINKS DO MENU STICKY
    // =========================================
    navLinksMenu.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbar = document.querySelector('.navbar');
                const menuNav = document.querySelector('.menu-nav');
                const headerOffset = (navbar ? navbar.offsetHeight : 0) + (menuNav ? menuNav.offsetHeight : 0);
                
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset - 20; 
    
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});