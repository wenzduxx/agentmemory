## 2024-05-27 — DOM textContent XSS Escaping
**Class:** CWE-79 / Cross-Site Scripting
**Finding:** The `esc(s)` utility function in `src/viewer/index.html` used a common but flawed pattern for HTML escaping: assigning to `.textContent` and reading `.innerHTML`. This successfully escapes `<` and `>`, but fails to escape single and double quotes (`'` and `"`). Since `esc(s)` is heavily used to construct HTML attributes like `title="...""`, this leaves the viewer application vulnerable to XSS if a user payload contains quotes.
**Why it existed:** The `textContent` approach is a concise one-liner for escaping body text, but the author overlooked that it does not provide safe escaping for attribute contexts.
**Action:** fixed
**Lesson:** Never rely on DOM `textContent` manipulation for generic string escaping, especially when the resulting string will be interpolated into HTML attributes. Always use explicit string replacements for the complete set of HTML entities (`&`, `<`, `>`, `"`, `'`).
