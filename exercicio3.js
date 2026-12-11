// Exercício 3 — Médio
// Previsão (escrita ANTES de rodar):
//   1 - síncrono
//   2 - síncrono
//   3 - microtask (then 1)
//   4 - microtask (then 2)
//   5 - macrotask (setTimeout)
//
// Por quê? Síncrono > Microtask > Macrotask.
// Mesmo com o setTimeout aparecendo primeiro no código, a fila de
// microtasks (Promise.then) é esvaziada por completo antes de o
// motor pegar o próximo item da fila de macrotasks.

console.log("1 - síncrono");

setTimeout(() => console.log("5 - macrotask (setTimeout)"), 0);

Promise.resolve()
  .then(() => console.log("3 - microtask (then 1)"))
  .then(() => console.log("4 - microtask (then 2)"));

console.log("2 - síncrono");

// Saída real: 1, 2, 3, 4, 5  ✅
