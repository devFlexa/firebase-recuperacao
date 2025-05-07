import { cadastrarInfo, listarInfos } from "./cadastro.js";
import { logout } from "./auth.js";

const cadastrarBtn = document.getElementById('cadastrar-info-btn');
const logoutBtn = document.getElementById('logout-btn');
const listaInfos = document.getElementById('lista-infos');

cadastrarBtn.addEventListener('click', async () => {
    const nome = document.getElementById('nome');
    const email = document.getElementById('email');

    if (nome.trim() && email.trim()) {
        await cadastrarInfo(nome, email);
        document.getElementById('nome').value = '';
        document.getElementById('email').value = '';
        carregarLista();
    }
});

logoutBtn.addEventListener('click', async () => {
    await logout();
    window.location.href = "index.html";
});

function carregarLista() {
    const infos = await listarInfos();
    listaInfos.innerHTML = '';
    infos.forEach(info => {
        const li = document.createElement('div');
        li.textContent = `${nome} - ${email}`;
        listaInfos.appendChild(li);
    });
}

// Carregar lista ao abrir a página
carregarLista();
