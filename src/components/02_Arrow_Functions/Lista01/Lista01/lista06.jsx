// === EXERCÍCIO: Filtrar Intervalo (Maior que 10 e Menor que 50) ===
// Lista: Lista de Exercícios de Revisão ES6 2015 ReactJS com Arrow Functions

const numeros = [5, 12, 10, 35, 50, 42, 60];

const filtrados = numeros.filter(num => num > 10 && num < 50);

console.log("4. Números entre 10 e 50:", filtrados);
// Resultado esperado no console: [12, 35, 42]