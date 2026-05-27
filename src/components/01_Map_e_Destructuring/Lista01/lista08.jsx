// === EXERCÍCIO 2: Extrair Propriedade ===
const cidades = [
  { nome: "São Paulo", populacao: 12300000 },
  { nome: "Rio de Janeiro", populacao: 6700000 },
  { nome: "Belo Horizonte", populacao: 2500000 }
];

// O .map() entra em cada objeto e captura apenas o valor da propriedade '.nome'
const apenasNomes = cidades.map(cidade => cidade.nome);

console.log("2. Apenas Nomes das Cidades:", apenasNomes);
// Resultado no console: ["São Paulo", "Rio de Janeiro", "Belo Horizonte"]