// Aqui usamos o Spread para manter as propriedades originais e apenas alterar o preco

const produtosComDesconto = produtos.map(p => ({ ...p, preco: p.preco * 0.9 }));

console.log("18. Produtos com 10% off:", produtosComDesconto);