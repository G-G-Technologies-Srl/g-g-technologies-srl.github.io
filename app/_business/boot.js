// Copyright 2026 G&G Technologies S.r.l. — SPDX-License-Identifier: PolyForm-Shield-1.0.0

// The start of a business app, with a time limit on everything that is not the data.
//
// **Why this exists.** On 1 December 2026 Plan Scope, Invoice Scope and Survey Scope stopped
// opening, all three on the same morning, and nothing in their code had changed. Chrome 158 had
// stopped answering `queryPermission()` on a folder handle saved in IndexedDB: no error, a promise
// that never settles. The apps asked it while they started — for the backup folder, an extra — and
// waited before drawing the first screen. The data was there and readable; what people saw was an
// empty frame, and the reason was nowhere on screen.
//
// Three rules came out of it, and this file carries the two that can be written as code:
//
//  1. **An extra never holds up the data.** The backup folder, the shared folders, the reminders:
//     each one is woken through `optional()`, which gives it a few seconds and then lets the start
//     go on without it. The extra that did not answer says so in its own line, as a status; it does
//     not decide whether the app opens.
//  2. **A start that does not finish says so.** `bootGuard()` starts a timer with the first line of
//     the boot. If the first screen has not been drawn when it fires, the panel the app declared
//     shows what happened in the person's words, the version, the step it stopped on, and two
//     buttons: «Esporta tutto», which reads IndexedDB directly and works whatever the screens are
//     doing, and «Ricarica». An empty frame becomes a message, and the data stays reachable.
//
// The third rule — the update check goes first in the boot, so that a stuck app still receives the
// fix — is a matter of order inside each `app.js`, and `check_apps.py` verifies it.
//
// **The component has no language**, like everything shared: the app passes the texts. It declares
// the markup it needs — one empty element, `hidden`, that it fills itself — and the app styles it
// with the recipe of the minor box.
//
// The timing part runs under Node without a DOM: `node app/invoice-scope/test/boot.mjs`.

// -----------------------------------------------------------------------------------------------------------------
//  c o n s t a n t s
// -----------------------------------------------------------------------------------------------------------------

export const OPTIONAL_WAIT_MS = 5000;   // an extra that has not answered by now is left behind
export const SLOW_AFTER_MS = 10000;     // a first screen that has not come by now is announced

// -----------------------------------------------------------------------------------------------------------------
//  p u b l i c
// -----------------------------------------------------------------------------------------------------------------

/**
 * Run `run()` and wait for it at most `ms`; resolve to its value, or to `undefined` when it threw
 * or was too slow. Never rejects: the caller is a boot, and a boot that throws stops.
 *
 * What was left behind is not cancelled — a promise cannot be — and may still finish later; the
 * extras are written so that a late answer only repaints their own line.
 */
export function bounded(run, ms = OPTIONAL_WAIT_MS, onLate = () => {}) {
  let timer = null;
  const late = new Promise((resolve) => {
    timer = setTimeout(() => {
      onLate();
      resolve(undefined);
    }, ms);
  });
  const ran = Promise.resolve()
    .then(run)
    .catch((error) => {
      console.warn("boot:", error);
      return undefined;
    });
  return Promise.race([ran, late]).finally(() => clearTimeout(timer));
}

/**
 * The guard of one start.
 *
 * `panel` is the element the app declared for the message, `texts` its words — `title`,
 * `body({ step, version })`, `exportLabel`, `exportDone`, `exportFailed`, `reloadLabel` —, `step`
 * turns a step key into words, `version()` reads the running version, `rescue()` exports
 * everything. All optional except `texts` when there is a panel: without a panel the guard only
 * keeps time, which is what the tests use.
 *
 * Returns `{ step(key), optional(key, run, ms), done(), settled, left }`:
 *  - `step(key)` records where the start is, for the message;
 *  - `optional(key, run, ms)` wakes an extra through `bounded()` and remembers the ones left behind;
 *  - `done()` says the first screen is on: the timer stops, the panel goes, `settled` resolves;
 *  - `settled` is what the work that must wait for the first screen chains on (the news, the
 *    reminders on opening);
 *  - `left` lists the extras that did not answer in time.
 */
export function bootGuard({
  panel = null,
  texts = null,
  step: describe = (key) => key,
  version = () => "",
  rescue = null,
  slowAfter = SLOW_AFTER_MS,
  onSlow = null,
} = {}) {
  let current = "start";
  let finished = false;
  let release = () => {};
  const left = [];
  const settled = new Promise((resolve) => { release = resolve; });

  const timer = setTimeout(() => {
    if (finished) return;
    if (onSlow) onSlow(current);
    if (panel && texts) _paint(panel, { texts, step: describe(current), version: version(), rescue });
  }, slowAfter);

  return {
    left,
    settled,
    step(key) {
      current = key;
    },
    optional(key, run, ms = OPTIONAL_WAIT_MS) {
      current = key;
      return bounded(run, ms, () => left.push(key));
    },
    done() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (panel) panel.hidden = true;
      release();
    },
  };
}

// -----------------------------------------------------------------------------------------------------------------
//  p r i v a t e
// -----------------------------------------------------------------------------------------------------------------

/** The message, built inside the declared element: a title, a sentence, two buttons, a status line. */
function _paint(panel, { texts, step, version, rescue }) {
  const doc = panel.ownerDocument;
  const title = doc.createElement("p");
  title.className = "boot-stuck-title";
  title.textContent = texts.title;
  const body = doc.createElement("p");
  body.textContent = texts.body({ step, version });
  const actions = doc.createElement("div");
  actions.className = "boot-stuck-actions";
  const said = doc.createElement("p");
  said.className = "boot-stuck-said";
  said.setAttribute("role", "status");
  if (rescue) {
    const save = _button(doc, texts.exportLabel, "primary");
    save.addEventListener("click", async () => {
      save.disabled = true;
      try {
        await rescue();
        said.textContent = texts.exportDone;
      } catch (error) {
        said.textContent = texts.exportFailed;
        console.warn("boot rescue:", error);
      }
      save.disabled = false;
    });
    actions.append(save);
  }
  const again = _button(doc, texts.reloadLabel, "");
  again.addEventListener("click", () => doc.defaultView.location.reload());
  actions.append(again);
  panel.replaceChildren(title, body, actions, said);
  panel.hidden = false;
}

function _button(doc, label, className) {
  const one = doc.createElement("button");
  one.type = "button";
  if (className) one.className = className;
  one.textContent = label;
  return one;
}
