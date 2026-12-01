// Copyright 2026 G&G Technologies S.r.l. — SPDX-License-Identifier: PolyForm-Shield-1.0.0

// L'avvio con il guardiano, `biz/boot.js`, provato senza browser.
//
// Il 1° dicembre 2026 le tre gestionali restarono ferme su una cornice vuota perché Chrome 158 non
// rispondeva più a una domanda sulla cartella di backup. Qui si prova quello che lo impedisce: un
// passo facoltativo che non risponde lascia passare l'avvio, un passo che fallisce non lo fa
// cadere, e un avvio che non arriva alla prima schermata lo dice — una volta sola, e mai dopo
// `done()`.
//
//     node --import ./app/invoice-scope/test/loader.mjs app/invoice-scope/test/boot.mjs

import assert from "node:assert/strict";
import { bounded, bootGuard } from "biz/boot.js";

let passed = 0;
async function prova(nome, fn) {
  try {
    await fn();
    passed += 1;
  } catch (error) {
    console.error(`✗ ${nome}\n  ${error.message}`);
    process.exitCode = 1;
  }
}

const never = () => new Promise(() => {});
const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

// -----------------------------------------------------------------------------------------------------------------
//  u n   p a s s o   c o n   i l   t e m p o   c o n t a t o
// -----------------------------------------------------------------------------------------------------------------

await prova("un passo che risponde dà il suo valore", async () => {
  assert.equal(await bounded(async () => 42, 200), 42);
});

await prova("un passo che non risponde lascia passare l'avvio entro il suo tempo", async () => {
  const started = Date.now();
  assert.equal(await bounded(never, 100), undefined);
  assert.ok(Date.now() - started < 1000);
});

await prova("un passo che fallisce non fa cadere l'avvio", async () => {
  const warn = console.warn;
  console.warn = () => {};
  try {
    assert.equal(await bounded(async () => { throw new Error("NotAllowedError"); }, 200), undefined);
    assert.equal(await bounded(() => { throw new Error("sincrono"); }, 200), undefined);
  } finally {
    console.warn = warn;
  }
});

// -----------------------------------------------------------------------------------------------------------------
//  i l   g u a r d i a n o
// -----------------------------------------------------------------------------------------------------------------

await prova("il guardiano ricorda i passi facoltativi rimasti indietro", async () => {
  const guard = bootGuard({ slowAfter: 1000 });
  await guard.optional("backup", never, 50);
  await guard.optional("folders", async () => "ok", 50);
  guard.done();
  assert.deepEqual(guard.left, ["backup"]);
});

await prova("un avvio che non arriva alla prima schermata lo dice, con il passo su cui è fermo", async () => {
  const slow = [];
  const guard = bootGuard({ slowAfter: 60, onSlow: (step) => slow.push(step) });
  guard.step("data");
  await wait(120);
  assert.deepEqual(slow, ["data"]);
  guard.done();
});

await prova("dopo done() il guardiano tace, e settled si risolve", async () => {
  const slow = [];
  const guard = bootGuard({ slowAfter: 60, onSlow: (step) => slow.push(step) });
  let settled = false;
  guard.settled.then(() => { settled = true; });
  guard.done();
  await wait(120);
  assert.deepEqual(slow, []);
  assert.equal(settled, true);
});

await prova("done() chiamato due volte non fa danni", async () => {
  const guard = bootGuard({ slowAfter: 60 });
  guard.done();
  guard.done();
  await guard.settled;
});

console.log(`boot: ${passed} prove passate`);
