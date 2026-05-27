// === EXERCÍCIO: Filtragem Manual no Map ===
const idades = [15, 18, 22, 12, 40];

const statusIdades = idades.map(idade => idade < 18 ? "Menor" : "Maior");

console.log("5. Status Idades:", statusIdades);