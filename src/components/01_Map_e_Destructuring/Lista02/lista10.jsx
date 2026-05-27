// === EXERCÍCIO: Map com Array Original ===
const numeros = [10, 20, 30, 40];

const porcentagens = numeros.map((num, index, arr) => {
  const totalItens = arr.length;
  return `${(1 / totalItens) * 100}%`;
});

console.log("7. Porcentagem por item:", porcentagens);