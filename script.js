document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    const scrollThreshold = 50;

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Previne scroll do body quando o menu está aberto
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar em um link e faz scroll suave
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            // Se for link interno
            if(link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                // Fecha o menu
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = 'auto';

                // Scroll suave
                const targetId = link.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    // Delay pequeno para o menu fechar antes de rolar
                    setTimeout(() => {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 300);
                }
            }
        });
    });

    // 3. Animação de Entrada (Intersection Observer)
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

    // 4. Smooth Scroll Global (Fallback para links antigos)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Ignora links que já têm tratamento no menu
        if(anchor.closest('.nav-links')) return;

        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


/* ==========================================
   BRASAS DO DELTA — PRELOADER CONTROLLER
========================================== */

(() => {
    const preloader = document.getElementById('preloader');

    if (!preloader) return;

    const MIN_LOADING_TIME = 2300;
    const MAX_LOADING_TIME = 12000;

    const startTime = Date.now();
    const previousOverflow = document.body.style.overflow;

    let finished = false;

    // Bloqueia o scroll durante o carregamento
    document.body.style.overflow = 'hidden';

    function hidePreloader() {
        if (finished) return;

        finished = true;

        const elapsed = Date.now() - startTime;
        const remainingTime = Math.max(
            0,
            MIN_LOADING_TIME - elapsed
        );

        setTimeout(() => {
            preloader.classList.add('hidden');

            document.body.style.overflow = previousOverflow;

            // Remove da tela após a transição
            setTimeout(() => {
                preloader.remove();
            }, 950);

        }, remainingTime);
    }

    // Quando todos os recursos da página carregarem
    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader, {
            once: true
        });
    }

    // Segurança: evita que o preloader fique preso
    setTimeout(hidePreloader, MAX_LOADING_TIME);

})();

});