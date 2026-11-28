let itens = [];

let titulo = document.getElementById("titulo");
let conteudo = document.getElementById("conteudo");
let mensagem = document.getElementById("mensagem");
let lista = document.getElementById("lista");

function mostrarItens() {
    lista.innerHTML = "";

    if (itens.length == 0) {
        lista.innerHTML = "Nenhum item cadastrado.";
    } else {
        for (let i = 0; i < itens.length; i++) {
            let p = document.createElement("p");
            p.textContent = (i + 1) + " - " + itens[i];
            lista.appendChild(p);
        }
    }
}

function prepararOperacao(nome) {
    titulo.innerHTML = nome;
    conteudo.innerHTML = "";
    mensagem.innerHTML = "";
}

function posicaoValida(posicao) {
    return posicao >= 1 && posicao <= itens.length && posicao % 1 == 0;
}

document.getElementById("adicionar").addEventListener("click", function () {
    prepararOperacao("Adicionar item");

    conteudo.innerHTML =
        '<label>Nome do item:</label>' +
        '<input type="text" id="nome">' +
        '<input type="button" id="confirmar" value="Adicionar">';

    document.getElementById("confirmar").addEventListener("click", function () {
        let item = document.getElementById("nome").value;

        if (item != "") {
            itens.push(item);
            mensagem.innerHTML = "Item adicionado com sucesso!";
            document.getElementById("nome").value = "";
            mostrarItens();
        } else {
            mensagem.innerHTML = "Digite o nome do item!";
        }
    });
});

document.getElementById("mostrar").addEventListener("click", function () {
    prepararOperacao("Mostrar itens");

    conteudo.innerHTML =
        '<input type="button" id="todos" value="Mostrar todos">' +
        '<label>Posição:</label>' +
        '<input type="number" id="posicao">' +
        '<input type="button" id="consultar" value="Consultar">';

    document.getElementById("todos").addEventListener("click", function () {
        mensagem.innerHTML = "";
        mostrarItens();
    });

    document.getElementById("consultar").addEventListener("click", function () {
        let posicao = Number(document.getElementById("posicao").value);

        if (posicaoValida(posicao)) {
            mensagem.textContent = "Item: " + itens[posicao - 1];
        } else {
            mensagem.innerHTML = "Posição inválida!";
        }
    });
});

document.getElementById("atualizar").addEventListener("click", function () {
    prepararOperacao("Atualizar item");

    conteudo.innerHTML =
        '<label>Posição:</label>' +
        '<input type="number" id="posicao">' +
        '<label>Novo nome:</label>' +
        '<input type="text" id="nome">' +
        '<input type="button" id="confirmar" value="Atualizar">';

    document.getElementById("confirmar").addEventListener("click", function () {
        let posicao = Number(document.getElementById("posicao").value);
        let novoItem = document.getElementById("nome").value;

        if (posicaoValida(posicao)) {
            if (novoItem != "") {
                itens[posicao - 1] = novoItem;
                mensagem.innerHTML = "Item atualizado com sucesso!";
                mostrarItens();
            } else {
                mensagem.innerHTML = "Digite o novo nome!";
            }
        } else {
            mensagem.innerHTML = "Posição inválida!";
        }
    });
});

document.getElementById("remover").addEventListener("click", function () {
    prepararOperacao("Remover item");

    conteudo.innerHTML =
        '<input type="button" id="primeiro" value="Remover primeiro">' +
        '<input type="button" id="ultimo" value="Remover último">' +
        '<label>Posição:</label>' +
        '<input type="number" id="posicao">' +
        '<input type="button" id="especifico" value="Remover">';

    document.getElementById("primeiro").addEventListener("click", function () {
        if (itens.length > 0) {
            itens.shift();
            mensagem.innerHTML = "Primeiro item removido!";
            mostrarItens();
        } else {
            mensagem.innerHTML = "Não há itens para remover!";
        }
    });

    document.getElementById("ultimo").addEventListener("click", function () {
        if (itens.length > 0) {
            itens.pop();
            mensagem.innerHTML = "Último item removido!";
            mostrarItens();
        } else {
            mensagem.innerHTML = "Não há itens para remover!";
        }
    });

    document.getElementById("especifico").addEventListener("click", function () {
        let posicao = Number(document.getElementById("posicao").value);

        if (posicaoValida(posicao)) {
            for (let i = posicao - 1; i < itens.length - 1; i++) {
                itens[i] = itens[i + 1];
            }

            itens.pop();
            mensagem.innerHTML = "Item removido com sucesso!";
            mostrarItens();
        } else {
            mensagem.innerHTML = "Posição inválida!";
        }
    });
});

document.getElementById("sair").addEventListener("click", function () {
    prepararOperacao("Programa encerrado");
    document.getElementById("menu").hidden = true;
    document.getElementById("itens").hidden = true;
});

mostrarItens();