import { listaDeCategorias } from "./MenuDeCategorias.js";
import { listaDeProdutos } from "./Produtos.js";

export async function conectarWebAPI() {
    try {
        const resposta = await fetch("https://diss.commercesuite.com.br/web_api/products");
        const dados = await resposta.json();
        return dados.Products;
    } catch (erro) {
        console.error("Erro ao conectar com a API de produtos:", erro);
    }
}

export const conectaAPI = { conectarWebAPI };

listaDeProdutos();
listaDeCategorias();
