// Exercício 1 — Fácil
// Previsão (escrita ANTES de rodar): A, C, B
//
// Por quê? "A" e "C" são código síncrono e rodam primeiro na call stack.
// O setTimeout(..., 0) agenda o callback; ele só entra na call stack
// depois que ela esvaziar. Então "B" fica por último.

console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");

// Saída real: A, C, B  ✅ (bate com a previsão)
