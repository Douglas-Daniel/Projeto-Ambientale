document.addEventListener('DOMContentLoaded', function() {
    // Lógica para o menu mobile
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
            // Impede rolagem do corpo quando o menu móvel está aberto
            document.body.classList.toggle('no-scroll');
        });

        // Fechar o menu ao clicar em um item (para navegação suave)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    mobileMenuToggle.querySelector('i').classList.remove('fa-times');
                    mobileMenuToggle.querySelector('i').classList.add('fa-bars');
                    document.body.classList.remove('no-scroll');
                }
            });
        });
    }

    // Lógica para animações de scroll (Intersection Observer)
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.aosDelay) || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                // Opcional: Parar de observar depois de animado para otimização
                // observer.unobserve(entry.target); 
            } else {
                // Opcional: Remover 'animated' ao sair da tela para reanimar ao scrollar para cima/baixo
                // entry.target.classList.remove('animated');
            }
        });
    }, {
        threshold: 0.2, // A animação será acionada quando 20% do elemento estiver visível
        rootMargin: "0px 0px -50px 0px" // Reduz o trigger para evitar animações muito cedo
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Lógica para o botão "Voltar ao Topo"
    const backToTopButton = document.getElementById('back-to-top');

    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Mostra o botão após rolar 300px
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Rolagem suave
            });
        });
    }

    // Rolagem suave para âncoras (já coberto pelo scroll-behavior: smooth no CSS, mas mantido para compatibilidade)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});