## 2023-10-24 - Optimizing asynchronous DB reads inside loops
**Learning:** This codebase uses a key-value store (StateKV) which is accessed asynchronously via an SDK. A major anti-pattern observed is calling `await kv.list` or `await kv.get` inside `for` loops, which forces sequential execution of what could be parallel operations.
**Action:** Replace `await kv.get/list` inside loops with `await Promise.all` outside the loop using `map`, then iterate over the results synchronously.
