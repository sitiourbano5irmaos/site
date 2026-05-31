document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Mobile (Hambúrguer)
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Fecha o menu mobile ao clicar em qualquer link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Efeito de Scroll no Header e Ativação de Links
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        let currentSectionId = '';
        sections.forEach(section => {
            if (window.scrollY >= (section.offsetTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Formulário com Web3Forms
    const form = document.getElementById('form-contato');
    const submitBtn = form.querySelector('button[type="submit"]');
    const feedback = document.getElementById('form-feedback');

    function showFeedback(type, message) {
        feedback.className = `form-feedback ${type}`;
        feedback.textContent = message;
        feedback.style.display = 'block';
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nome     = document.getElementById('nome').value.trim();
        const whatsapp = document.getElementById('whatsapp').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        if (!nome || !whatsapp || !mensagem) {
            showFeedback('error', 'Por favor, preencha todos os campos corretamente.');
            return;
        }

        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando…';
        submitBtn.disabled = true;
        feedback.style.display = 'none';

        const formData = new FormData(form);
        formData.append('access_key', '49f53944-e1e8-45b0-8380-94fe5b631e81');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                showFeedback('success', `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Responderemos em breve.`);
                form.reset();
            } else {
                showFeedback('error', 'Erro: ' + data.message);
            }

        } catch (error) {
            showFeedback('error', 'Sem conexão. Verifique sua internet e tente novamente.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });

    // 4. Reveal ao scroll
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));

});