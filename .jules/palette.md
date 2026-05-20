## 2024-05-20 - Focus-Visible Missing on Interactive Elements
**Learning:** Many interactive elements in this Next.js app (`<button>`, `<a>`) strip default focus indicators due to `border: none` or custom resets without defining `:focus-visible` styles. This makes keyboard navigation inaccessible.
**Action:** Always append global `:focus-visible` rules for `a` and `button` in `app/globals.css` using the app's standard `var(--gold)` for focus outlines.
