# Aula 05 — Event Loop, Call Stack, Microtasks e Macrotasks

Exercícios propostos da Aula 05. Cada arquivo traz a **previsão escrita antes de rodar**, a explicação e a saída real.

| Arquivo | Tema |
|---|---|
| `exercicio1.js` | `console.log` + `setTimeout(0)` |
| `exercicio2.js` | Dois `setTimeout` (200ms e 0ms) |
| `exercicio3.js` | Síncrono + `setTimeout` + `Promise.then` encadeado |
| `exercicio4.js` | `for` com `let` e `setTimeout` (dever de casa) |
| `exercicio5.js` | Função `async` com `await null` (dever de casa) |

## Como rodar

```bash
node exercicio1.js
# ou
npm run ex1   # ... ex5
npm run all   # roda todos
```

Regra de ouro: **Síncrono > Microtask > Macrotask**.

Autora: GeovanaSaldanha
