// ═══════════════════════════════════════════════════════════
// MAIN.JS - INTERATIVIDADE DA LANDING PAGE DE EVENTO
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    console.log('Landing Page - Omar\'s Birthday Celebration carregada com sucesso!');

    // Adicionar evento ao botão do hero
    const heroButton = document.querySelector('.hero__button');
    if (heroButton) {
        heroButton.addEventListener('click', function() {
            document.querySelector('#inscricao').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Adicionar efeito de scroll suave aos links de navegação
    const navLinks = document.querySelectorAll('.header__nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Adicionar animação aos cards de programação
    const programacaoCards = document.querySelectorAll('.programacao__card');
    programacaoCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease-out forwards';
    });

    // Validação do formulário de inscrição
    const form = document.querySelector('.inscricao__form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = form.querySelector('input[placeholder="Seu Nome"]').value;
            const email = form.querySelector('input[placeholder="Seu E-mail"]').value;
            const telefone = form.querySelector('input[placeholder="Seu Telefone"]').value;
            const quantidade = form.querySelector('select').value;
            
            if (nome && email && telefone && quantidade) {
                alert(`Obrigado, ${nome}! Sua inscrição foi confirmada. Você receberá um e-mail em ${email} com os detalhes do evento.`);
                form.reset();
            } else {
                alert('Por favor, preencha todos os campos.');
            }
        });
    }

    // Adicionar efeito hover aos cards de programação
    programacaoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    console.log('Scripts inicializados com sucesso!');
});
