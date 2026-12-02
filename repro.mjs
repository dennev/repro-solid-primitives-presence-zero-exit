import { createRoot, createSignal, flush } from "solid-js";
import { createPresence } from "@solid-primitives/presence";

createRoot((dispose) => {
  const [active, setActive] = createSignal("a");
  const a = createPresence(() => active() === "a", { transitionDuration: 0 });
  const b = createPresence(() => active() === "b", { transitionDuration: 0 });
  flush();

  setActive("b");
  flush();
  const state = { aMounted: a.isMounted(), bMounted: b.isMounted() };
  console.log("After flush():", state);
  dispose();
  if (state.aMounted !== false || state.bMounted !== true) {
    console.error("Expected { aMounted: false, bMounted: true } after flush().");
    process.exitCode = 1;
  }
});
