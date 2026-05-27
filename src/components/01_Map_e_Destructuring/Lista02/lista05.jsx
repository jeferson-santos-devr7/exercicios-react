// === EXERCÍCIO: Aninhamento (Desestruturação) ===
const carro = { motor: { cavalos: 150 } };

const { motor: { cavalos } } = carro;

console.log("4. Cavalos:", cavalos);