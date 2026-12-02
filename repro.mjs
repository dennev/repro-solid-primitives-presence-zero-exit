import { JSDOM } from "jsdom";
import { createRoot, createSignal, flush } from "solid-js";
import { createPresence } from "@solid-primitives/presence";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  pretendToBeVisual: true,
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);

createRoot((dispose) => {
  const [active, setActive] = createSignal("a");
  const a = createPresence(() => active() === "a", { transitionDuration: 0 });
  const b = createPresence(() => active() === "b", { transitionDuration: 0 });
  flush();

  setActive("b");
  flush();
  const state = {
    aMounted: a.isMounted(),
    aExiting: a.isExiting(),
    bMounted: b.isMounted(),
  };
  console.log("After flush():", state);
  dispose();
  if (state.aMounted !== false || state.bMounted !== true) {
    console.error("Expected { aMounted: false, aExiting: false, bMounted: true } after flush().");
    process.exitCode = 1;
  }
});
