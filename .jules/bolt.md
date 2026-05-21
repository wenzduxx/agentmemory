## 2023-10-27 - [Sequential KV store loop anti-pattern]
**Learning:** Sequential `await kv.list()` or `kv.get()` inside loops introduces severe O(N) network latency.
**Action:** When finding `for` loops iterating over objects to fetch child properties from KV store, restructure logic to fetch all child properties in parallel batches using `Promise.all` up front, to reduce latency while preventing unbounded concurrency.
