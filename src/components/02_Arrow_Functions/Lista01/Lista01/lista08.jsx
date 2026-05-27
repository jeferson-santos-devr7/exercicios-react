// === EXERCÍCIO: Verificar Existência ===
// Lista: Lista de Exercícios de Revisão ES6 2015 ReactJS com Arrow Functions

const usuarios = ["User", "Guest", "Admin", "Moderator"];

const existeAdmin = usuarios.some(nome => nome === "Admin");

console.log("5. Existe Admin?", existeAdmin);
// Resultado esperado no console: true