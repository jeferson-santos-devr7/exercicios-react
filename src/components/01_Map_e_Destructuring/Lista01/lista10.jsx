const valores = [10, 20, 30, 40];

const [primeiro, ...outros] = valores;

console.log("10. Primeiro:", primeiro, "| Resto:", outros); // 10 | [20, 30, 40]