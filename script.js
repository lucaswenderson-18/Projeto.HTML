window.addEventListener('DOMContentLoaded', () => {
    const savedPageId = sessionStorage.getItem('paginaAtual') || '1';
    showPage(savedPageId);

    document.querySelectorAll('.menu a').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            const pageId = link.getAttribute('data-page');
            sessionStorage.setItem('paginaAtual', pageId);
            showPage(pageId);
        });
    });

    if (savedPageId === '5') {
        configurarFormularioRelato();
    }
});

const posicoesScroll = {};

function showPage(pageId) {
    document.querySelectorAll('.page-section').forEach(section => {
        if (section.classList.contains('active')) {
            posicoesScroll[section.id] = window.scrollY;
        }
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(`page-${pageId}`);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo(0, posicoesScroll[targetSection.id] || 0);
        if (pageId === '5') {
            configurarFormularioRelato();
        }
    } else {
        console.error(`Erro: Página com ID 'page-${pageId}' não encontrada.`);
    }
}

let relatosUsuario = JSON.parse(localStorage.getItem('relatosUsuario')) || [];

function atualizarRelatos() {
    const container = document.getElementById('relatos-enviados');
    if (!container) return;

    container.innerHTML = '';

    relatosUsuario.forEach(relato => {
        const div = document.createElement('div');
        div.classList.add('relato-usuario');

        const idadeFormatada = relato.idade ? ` (${relato.idade} anos): ` : '';

        div.innerHTML = `
            <p class="user-details">
                <span>${relato.nome}</span>
                <span>${idadeFormatada}</span>
            </p>
            <p class="relato-text">${relato.texto}</p>
        `;

        container.appendChild(div);
    });
}

function configurarFormularioRelato() {
    const form = document.getElementById('form-relato');
    const nomeInput = document.getElementById('nome');
    const idadeInput = document.getElementById('idade');
    const relatoInput = document.getElementById('relato');

    if (!form || !nomeInput || !idadeInput || !relatoInput) return;

    form.onsubmit = function(event) {
        event.preventDefault();

        const nome = nomeInput.value.trim();
        const idade = idadeInput.value.trim();
        const texto = relatoInput.value.trim();

        if (!nome || !idade || !texto) {
            alert('Por favor, preencha todos os campos do formulário.');
            return;
        }

        const nomeFormatado = nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();

        relatosUsuario.push({ nome: nomeFormatado, idade, texto });
        localStorage.setItem('relatosUsuario', JSON.stringify(relatosUsuario));
        atualizarRelatos();
        form.reset();
        relatoInput.style.height = "auto";
    };

    relatoInput.oninput = () => {
        relatoInput.style.height = "auto";
        relatoInput.style.height = relatoInput.scrollHeight + "px";
    };

    atualizarRelatos();
}

const footer = document.createElement('footer');
footer.className = 'rodape';

const logoDiv = document.createElement('div');
logoDiv.className = 'logo-footer';

const logoText = document.createElement('span');
logoText.className = 'logo-img-footer';
logoText.textContent = 'Memória em Vinil';

const logoImg = document.createElement('img');
logoImg.src = 'imagens/logo2.jpg';
logoImg.alt = 'logo-img-footer';

logoDiv.appendChild(logoText);
logoDiv.appendChild(logoImg);

const pCopyright = document.createElement('p');
pCopyright.textContent = '© 2025 Memória em Vinil.';

const pIdea = document.createElement('p');
pIdea.textContent = 'Idealizado por Leandro Ferreira, Marcela Dantas e Renato Lima.';

const pDesenvolper = document.createElement('p');
pDesenvolper.textContent = 'Desenvolvido por SparkUp.';

const pImages = document.createElement('p');
pImages.textContent = 'Algumas imagens são de fontes públicas e foram utilizadas com fins educacionais e não-comerciais, pertencendo aos seus respectivos autores.';

footer.appendChild(logoDiv);
footer.appendChild(pCopyright);
footer.appendChild(pIdea);
footer.appendChild(pDesenvolper);
footer.appendChild(pImages);

document.body.appendChild(footer);

const botaoTopo = document.createElement('button');
botaoTopo.id = 'btn-topo';
botaoTopo.title = 'Voltar ao Topo';
botaoTopo.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white" viewBox="0 0 24 24">
        <path d="M12 4l-8 8h6v8h4v-8h6z"/>
    </svg>
`;
document.body.appendChild(botaoTopo);

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        botaoTopo.style.display = 'flex';
    } else {
        botaoTopo.style.display = 'none';
    }
});

botaoTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});