## 2024-11-20 — XSS via unescaped quotes in DOM manipulation
**Class:** CWE-79 Cross-Site Scripting
**Finding:** The `esc(s)` function used to prevent XSS failed to escape single and double quotes, allowing attribute injection.
**Why it existed:** The previous implementation used `textContent` to escape strings and then extracted the resulting `innerHTML`. `textContent` successfully escapes `<`, `>`, and `&`, but it deliberately does *not* escape `"` or `'` since those characters don't need escaping in raw text nodes. This leads to XSS vulnerabilities when the escaped output is used inside HTML attributes (e.g. `<div class="replay-event replay-event-' + esc(ev.kind) + active + '">`).
**Action:** fixed
**Lesson:** Never rely on intermediate `textContent` to `innerHTML` manipulation for sanitizing data intended for attribute inclusion. Always explicitly escape all special characters, including quotes (`"` and `'`), preferably with string replacement regexes when no framework is available to do this.
