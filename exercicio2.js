// Exercício 2 — Fácil
// Previsão (escrita ANTES de rodar):
//   início, fim, timeout 0ms, timeout 200ms
//
// Por quê? Todo código síncrono ("início" e "fim") roda primeiro.
// Entre os dois setTimeout (macrotasks), o de menor tempo (0ms)
// executa antes do de 200ms, mesmo aparecendo depois no código.

console.log("início");
setTimeout(() => console.log("timeout 200ms"), 200);
setTimeout(() => console.log("timeout 0ms"), 0);
console.log("fim");

// Saída real: início, fim, timeout 0ms, timeout 200ms  ✅
