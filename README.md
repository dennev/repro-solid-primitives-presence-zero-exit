# Minimal reproduction: `@solid-primitives/presence` zero-duration exit deferral

Pinned to `@solid-primitives/presence@1.1.0` and `solid-js@2.0.4`.

## Run

```bash
npm install
npm run repro
```

Expected: `{ aMounted: false, bMounted: true }` immediately after `flush()`.
Actual: `{ aMounted: true, bMounted: true }` until `setTimeout(finishExit, 0)` fires.
