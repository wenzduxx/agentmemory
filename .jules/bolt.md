## 2025-02-23 - [Optimize pattern detection by avoiding N+1 async waterfalls]
**Learning:** Using `for...of` to sequentially fetch lists of items from KV storage (like `kv.list<CompressedObservation>`) for multiple entities can cause an async N+1 waterfall bottleneck, negatively impacting the performance of pattern detection operations.
**Action:** Always batch KV operations such as `.get` or `.list` for multiple independent entities using `Promise.all` before or during iteration to execute them concurrently instead of sequentially.
