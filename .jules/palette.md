## 2024-05-14 - Add focus visible styles for keyboard navigation
**Learning:** Custom-styled interactive elements (like the navigation tabs, chips, and buttons using `border: none` and `background: none`) lose default browser focus indicators, especially in dark themes.
**Action:** Always include explicit global `:focus-visible` CSS rules (`outline: 2px solid var(--primary-color); outline-offset: 2px;`) to ensure all interactive elements maintain keyboard accessibility and visual focus.
