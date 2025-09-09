const form = document.getElementById('form-contato');
const nomeInput = document.getElementById('nome-contato');
const telefoneInput = document.getElementById('telefone-contato');
const tbody = document.querySelector('tbody');
const totalContatosSpan = document.getElementById('total-contatos');

let contatos = [];

form.addEventListener('submit', function (e) {
    e.preventDefault();

        const nome = nomeInput.value.trim();
    const telefone = telefoneInput.value.trim();

    if (!nome || !telefone) {
        alert('Preencha todos os campos!');
        return;
    }

    // Evita duplicidade de nome
    if (contatos.some(contato => contato.nome === nome)) {
        alert('Este contato já foi adicionado!');
        return;
    }

    contatos.push({ nome, telefone });
    atualizaTabela();
    atualizaTotal();

    nomeInput.value = '';
    telefoneInput.value = '';
    nomeInput.focus();
});

function atualizaTabela() {
    tbody.innerHTML = '';
    contatos.forEach(contato => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${contato.nome}</td><td>${contato.telefone}</td>`;
        tbody.appendChild(tr);
    });
}

function atualizaTotal() {
    totalContatosSpan.textContent = contatos.length;
}