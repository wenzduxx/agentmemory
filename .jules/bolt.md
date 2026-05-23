## 2023-10-25 - [Export Import Async Waterfall]
**Learning:** The `importData.memories` array in `mem::import` can be extremely large. Iterating it with `for...of` and sequential `await` introduces a massive async waterfall that results in O(N) network latency to the store.
**Action:** Always batch these iterations into smaller concurrent chunks (e.g. `10`) mapped over `Promise.all` to accelerate execution without overwhelming the store with unbounded concurrency.
