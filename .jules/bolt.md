## 2024-05-18 - [Optimize state KV operations]
**Learning:** Sequential KV store operations inside loops cause async waterfalls and latency bottlenecks when dealing with many items.
**Action:** Use `Promise.all` to fetch or set items in parallel instead of sequentially iterating when working with the KV store.
