let produtos = ["Camisa", "Calça", "Tênis", "Boné", "Meias", "Jaqueta", "Mochila", "Óculos"];
let precos = [50, 120, 200, 40, 10, 150, 80, 70];

function mostrarEstoque() {
  console.log("=== Estoque da Loja ===");
  for (let i = 0; i < produtos.length; i++) {
    console.log(i + ": " + produtos[i] + " - R$ " + precos[i]);
  }
  console.log("");
}

function adicionarProduto(nome, preco) {
  produtos.push(nome);
  precos.push(preco);
  console.log("Produto adicionado: " + nome + " - R$ " + preco);
}

function removerProduto(indice) {
  if (indice >= 0 && indice < produtos.length) {
    console.log("Produto removido: " + produtos[indice]);
    produtos.splice(indice, 1);
    precos.splice(indice, 1);
  } else {
    console.log("Índice inválido!");
  }
}

mostrarEstoque();
adicionarProduto("Relógio", 250);
mostrarEstoque();
removerProduto(2);
mostrarEstoque();