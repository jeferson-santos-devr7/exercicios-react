// === EXERCÍCIO: Map e Objetos ===
const numeros = [1, 2, 3, 4, 5];

const arrayDeObjetos = numeros.map(n => ({
  valor: n,
  par: n % 2 === 0
}));

console.log("3. Map e Objetos:", arrayDeObjetos);