// === EXERCÍCIO: Extração de API Simulada ===
const apiResponse = [
  { id: 101, nome: "Ana", idade: 28, email: "ana@email.com", ativo: true },
  { id: 102, nome: "Bruno", idade: 34, email: "bruno@email.com", ativo: false },
  { id: 103, nome: "Carlos", idade: 22, email: "carlos@email.com", ativo: true }
];

const dadosSimplificados = apiResponse.map(({ id, nome }) => ({ id, nome }));

console.log("8. Dados extraídos:", dadosSimplificados);