import { conectaAPI } from "./ConectaAPI.js";

const adicionarProduto = document.querySelector(".produtos");

export function mostrarProdutoCard(produto) {
    const card = document.createElement("li");
    card.className = "produto-card";

    const nome = document.createElement("h2");
    nome.className = "nome";
    nome.textContent = produto.Product.name;

    const preco = document.createElement("span");
    preco.className = "preco";
    preco.textContent = `R$ ${produto.Product.price}`;

    const imagem = document.createElement("img");
    imagem.className = "imagem-produto";

    const primeiraImagem = produto.Product.ProductImage?.[0];
    imagem.src = primeiraImagem ? primeiraImagem.https : "";
    imagem.alt = produto.Product.name;


    card.appendChild(imagem);
    card.appendChild(nome);
    card.appendChild(preco);

    return card;
}

export async function listaDeProdutos(categoriaSelecionada) {
    try {
        const listaAPI = await conectaAPI.conectarWebAPI();
        adicionarProduto.innerHTML = "";

        const categoriasMap = {
            95: "Moletom",
            97: "Camisa",
            103: "Brinquedos"
        };

        let produtosFiltrados = listaAPI.filter(produto =>
            ["95", "97", "103"].includes(produto.Product.category_id)
        );

        if (categoriaSelecionada && categoriaSelecionada !== "Todos") {
            produtosFiltrados = produtosFiltrados.filter(
                produto => categoriasMap[produto.Product.category_id] === categoriaSelecionada
            );
        }

        produtosFiltrados.forEach(produto =>
            adicionarProduto.appendChild(mostrarProdutoCard(produto))
        );

    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
        adicionarProduto.innerHTML = `<h1>Erro ao carregar os produtos</h1>`;
    }
}
