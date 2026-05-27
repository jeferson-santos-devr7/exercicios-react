import React from 'react';

// === 1. A LÓGICA ORIGINAL DO SEU EXERCÍCIO ===
const itens = ['maçã', 'banana', 'maçã', 'laranja', 'banana', 'maçã'];

const estoqueContado = itens.reduce((contador, fruta) => {
  contador[fruta] = (contador[fruta] || 0) + 1;
  return contador;
}, {});

// === 2. O COMPONENTE REACT ===
export default function Lista03Ex07() {
  // Como o resultado é um objeto { maçã: 3, banana: 2... },
  // transformamos em array para conseguir listar na tela do React usando .map()
  const chavesDoEstoque = Object.keys(estoqueContado);

  return (
    <div style={{ padding: '15px', border: '1px solid #666', marginTop: '10px', borderRadius: '5px' }}>
      <h3>Lista 03 - Exercício 07: Frequência de Itens (.reduce)</h3>
      <ul>
        {chavesDoEstoque.map((fruta, index) => (
          <li key={index}>
            <strong>{fruta}</strong>: {estoqueContado[fruta]} unidades
          </li>
        ))}
      </ul>
    </div>
  );
}