## 2024-12-25 - Explicit focus-visible states
**Learning:** In this project, basic UI elements like `button` and `a` explicitly strip default browser focus indicators due to patterns like `background: none` and `border: none` defined globally.
**Action:** When creating or modifying interactive elements (buttons, links, etc.) that have these custom styles, ensure an explicit `:focus-visible` outline is included (e.g. `outline: 2px solid var(--gold); outline-offset: 2px;`) to maintain keyboard accessibility.
