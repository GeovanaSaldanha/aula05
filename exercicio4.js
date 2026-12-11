// Exercício 4 — Médio (dever de casa — entregar com a Lista 04)
// Previsão (escrita ANTES de rodar):
//   loop terminou
//   i: 0
//   i: 1
//   i: 2
//
// Por quê? O console.log depois do loop é síncrono, então roda antes
// de qualquer callback do setTimeout (macrotasks).

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log("i:", i), 0);
}
console.log("loop terminou");

// EXPLICAÇÃO (let vs var):
// Com `let`, cada iteração do for cria uma variável `i` NOVA, com escopo
// de bloco. Cada callback do setTimeout "lembra" do `i` da sua própria
// iteração (0, 1 e 2).
// Com `var`, existe um único `i` para o loop inteiro (escopo de função).
// Quando os callbacks rodam, o loop já terminou e `i` vale 3, então a
// saída seria "i: 3" três vezes.

// Saída real: loop terminou, i: 0, i: 1, i: 2  ✅
