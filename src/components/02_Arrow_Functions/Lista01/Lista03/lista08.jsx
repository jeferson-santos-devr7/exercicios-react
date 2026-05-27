import React from 'react';

// === 1. A LÓGICA ORIGINAL DO SEU EXERCÍCIO ===
const boletim = [
  { nome: "João", notas: [7, 8, 9] },
  { nome: "Bia", notas: [10, 9, 10] }
];

const mediasFinal = boletim.map(aluno => ({
  nome: aluno.nome,
  media: (aluno.notas.reduce((acc, nota) => acc + nota, 0) / aluno.notas.length).toFixed(1)
}));

// === 2. O COMPONENTE REACT ===
export default function Lista03Ex09() {
  return (
    <div style={{ padding: '15px', border: '1px solid #666', marginTop: '10px', borderRadius: '5px' }}>
      <h3>Lista 03 - Exercício 09: Boletim Escolar (.map + .reduce)</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '1px solid #444' }}>
            <th style={{ padding: '8px' }}>Aluno</th>
            <th style={{ padding: '8px' }}>Média Final</th>
          </tr>
        </thead>
        <tbody>
          {mediasFinal.map((aluno, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #333' }}>
              <td style={{ padding: '8px' }}>{aluno.nome}</td>
              <td style={{ padding: '8px', color: Number(aluno.media) >= 7 ? '#4caf50' : '#f44336' }}>
                <strong>{aluno.media}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}