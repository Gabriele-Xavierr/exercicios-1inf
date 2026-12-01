const prompt = require("prompt-sync")()


const limiteEstoqueBaixo = Number(prompt("Limite de estoque baixo: "))
const quantidadeProdutos = Number(prompt("Quantidade de produtos: "))

const catalogo = []

for (let i = 0; i < quantidadeProdutos; i++) {
    const nome = prompt(`Produto ${i + 1} - nome: `)
    const preco = Number(prompt(`Produto ${i + 1} - preço: `))
    const estoque = Number(prompt(`Produto ${i + 1} - estoque: `))

    catalogo.push({
        nome: nome,
        preco: preco,
        estoque: estoque
    })
}

const nomeReajuste = prompt("Reajuste - nome do produto: ")
const aumento = Number(prompt("Reajuste - aumento: "))

for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].nome === nomeReajuste) {
        catalogo[i].preco += aumento
    }
}
let produtoMaisCaroObj = catalogo[0];
for (let i = 1; i < catalogo.length; i++) {
    if (catalogo[i].preco > produtoMaisCaroObj.preco) {
        produtoMaisCaroObj = catalogo[i]
    }
}
const produtoMaisCaro = produtoMaisCaroObj ? produtoMaisCaroObj.nome : ""


let estoqueTotal = 0
for (let i = 0; i < catalogo.length; i++) {
    estoqueTotal += catalogo[i].estoque
}

let produtosComEstoqueBaixo = 0
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].estoque <= limiteEstoqueBaixo) {
        produtosComEstoqueBaixo++
    }
}

const resumo = `O produto mais caro é ${produtoMaisCaro}, o estoque total é ${estoqueTotal} e há ${produtosComEstoqueBaixo} produto(s) com estoque baixo.`;

module.exports = {
    catalogo,
    limiteEstoqueBaixo,
    produtoMaisCaro,
    estoqueTotal,
    produtosComEstoqueBaixo,
    resumo
}