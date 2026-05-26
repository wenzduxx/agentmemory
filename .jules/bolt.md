## 2024-05-26 - [Initialization]\n**Learning:** Started performance optimization session.\n**Action:** Will look for opportunities to replace sequential await kv.* calls with Promise.all in loops to avoid async waterfalls.

## 2024-05-26 - [Mitigate async waterfalls with chunked Promise.all]
**Learning:** In loops modifying the KV store (like in `mem::sentinel-expire`), sequential `await kv.get()` or `kv.set()` calls create severe async waterfalls that drastically slow down performance. While `Promise.all()` solves the latency issue, doing so blindly on potentially unbounded sets (like all active sentinels) can overwhelm the KV store.
**Action:** Use chunked `Promise.all()` (e.g. `CHUNK_SIZE = 10`) in array iteration when reading/writing multiple elements from/to the KV store concurrently. This avoids unbounded concurrency while eliminating the sequential O(N) latency bottleneck.
