## 2024-05-12 - Concurrent KV Operations
**Learning:** Found sequential `await kv.list(...)` calls in `src/triggers/api.ts` representing multiple independent I/O operations (fetching memories, actions, semantic, procedural, etc.) which were blocking the main thread sequentially.
**Action:** Always batch independent I/O-bound database or key-value store calls using `Promise.all()` to speed up data retrieval instead of waiting for each one sequentially.
