// === EXERCÍCIO 1: Conversão de String ===
const numeros = [10, 20, 30, 40, 50];

// O .map() percorre o array e o construtor String() converte cada número em texto
const strings = numeros.map(num => String(num));

console.log("1. Conversão de String:", strings); 
// Resultado no console: ["10", "20", "30", "40", "50"]