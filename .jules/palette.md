
## 2024-05-22 - Missing focus states across entire application
**Learning:** Next.js / React interactive elements utilizing standard link/button semantics frequently lack visible focus outlines globally due to generic resetting `background: none; border: none;` on buttons and `text-decoration: none;` on anchor links across the codebase, negatively impacting keyboard users.
**Action:** When adding new interactive components, either respect the global `:focus-visible` styles I've implemented in `globals.css`, or explicitly define `focus-visible` states.
