document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Mobile (Hambúrguer)
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Alterna o ícone entre barras e 'X'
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
        // Altera o tamanho/fundo do header ao rolar
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Identifica qual seção está visível na tela e atualiza a classe 'active' no menu
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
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

    // 3. Validação e Envio do Formulário de Contato
    const formContato = document.getElementById('form-contato');

    formContato.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nome     = document.getElementById('nome').value.trim();
        const email    = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        if (!nome || !email || !mensagem) {
            alert('Por favor, preencha todos os campos corretamente.');
            return;
        }

        // Monta os dados para envio
        const formData = new FormData();
        formData.append('access_key', '49f53944-e1e8-45b0-8380-94fe5b631e81'); // ← cole sua chave do Web3Forms
        formData.append('name', nome);
        formData.append('email', email);
        formData.append('message', mensagem);
        formData.append('subject', 'Novo contato — Sítio Urbano 5 Irmãos');

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const data = await res.json();

            if (data.success) {
                alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Responderemos em breve.`);
                formContato.reset();
            } else {
                alert('Erro ao enviar. Tente novamente ou entre em contato diretamente.');
            }
        } catch (err) {
            alert('Erro de conexão. Verifique sua internet e tente novamente.');
        }
    });