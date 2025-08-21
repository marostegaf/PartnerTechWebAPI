import { conectaAPI } from "./ConectaAPI.js";
import { listaDeProdutos } from "./Produtos.js";

const adicionarCategorias = document.querySelector("#menu");

const categoriasMap = {
    95: "Moletom",
    97: "Camisa",
    103: "Brinquedos"
};

function criarBotaoCategoria(nome) {
    const botao = document.createElement("button");
    botao.textContent = nome;

    botao.addEventListener("click", () => listaDeProdutos(nome));
    return botao;
}

export async function listaDeCategorias() {
    try {
        const listaAPI = await conectaAPI.conectarWebAPI();

        const categoriasPresentes = new Set(
            listaAPI
                .filter(produto => ["95", "97", "103"].includes(produto.Product.category_id))
                .map(produto => categoriasMap[produto.Product.category_id])
        );

        adicionarCategorias.innerHTML = "";

        adicionarCategorias.appendChild(criarBotaoCategoria("Todos"));

        categoriasPresentes.forEach(categoria => {
            adicionarCategorias.appendChild(criarBotaoCategoria(categoria));
        });

        listaDeProdutos("Todos");

    } catch (erro) {
        console.error("Erro ao carregar as categorias:", erro);
        adicionarCategorias.innerHTML = `<h1>Erro ao carregar as categorias</h1>`;
    }
}
