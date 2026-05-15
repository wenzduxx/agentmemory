## 2024-05-16 - Custom Interactive Elements Require Explicit Focus

**Learning:** When styling interactive elements like tabs, buttons, or links by stripping default styles (`border: none`, `background: none`), the browser's default focus indicators are often removed or made invisible. This causes significant accessibility issues for keyboard users traversing the interface.
**Action:** Always include explicitly defined `:focus-visible` styles (`outline: 2px solid var(--gold); outline-offset: 2px;`) globally for `a` and `button` elements to ensure keyboard navigation visibility is maintained when custom styling strips defaults.
