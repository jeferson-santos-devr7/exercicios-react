import React from 'react';

// 1. IMPORTANDO OS EXERCÍCIOS DA LISTA 03
import Lista07 from './components/02_Arrow_Functions/Lista01/Lista03/lista07';
import Lista08 from './components/02_Arrow_Functions/Lista01/Lista03/lista08';
import Lista09 from './components/02_Arrow_Functions/Lista01/Lista03/lista09';
function App() {
  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', backgroundColor: '#222', color: '#fff', minHeight: '100vh' }}>
      <h1>Revisão React + ES6</h1>
      <h2>Meus Exercícios - Lista 03</h2>
      
      <hr style={{ borderColor: '#444', margin: '20px 0' }} />

      {/* 2. EXIBINDO OS EXERCÍCIOS NA TELA */}
      <Lista07 />
      <Lista08 />
      <Lista09 />

    </div>
  );
}

export default App;