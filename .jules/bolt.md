## 2024-06-03 - StateKV Sequential Async Waterfall Bottleneck
**Learning:** `StateKV` calls like `kv.get`, `kv.set`, and `kv.list` wrap actual asynchronous SDK triggers (`this.sdk.trigger`). Executing them sequentially in a `for` loop causes severe asynchronous waterfalls, making operations O(N) in network latency.
**Action:** When performing multiple independent operations (like migrating, exporting, or restoring data), always batch the `StateKV` calls concurrently using `Promise.all` with `.map()` instead of standard sequentially awaited `for` loops.
