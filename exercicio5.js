// Exercício 5 — Difícil (dever de casa — entregar com a Lista 04)
// Previsão (escrita ANTES de rodar):
//   1 - síncrono antes
//   2 - dentro da função, antes do await
//   3 - síncrono depois da chamada
//   4 - dentro da função, depois do await
//
// Por quê? Uma função async roda de forma síncrona até o primeiro await.
// Por isso "2" aparece logo após "1". No `await null`, a função é
// pausada e o restante dela (a linha "4") vira uma microtask. Com isso o
// controle volta para quem chamou, e o console.log síncrono "3" roda
// ANTES do código que vem depois do await.

async function minhaFuncao() {
  console.log("2 - dentro da função, antes do await");
  await null;
  console.log("4 - dentro da função, depois do await");
}

console.log("1 - síncrono antes");
minhaFuncao();
console.log("3 - síncrono depois da chamada");

// EXPLICAÇÃO:
// O código síncrono depois da chamada da função async roda antes do
// que vem depois do await porque o await não bloqueia a call stack: ele
// suspende a função e agenda a continuação como microtask. Microtasks só
// rodam quando a call stack esvazia, ou seja, depois de todo o código
// síncrono terminar.

// Saída real: 1, 2, 3, 4  ✅
