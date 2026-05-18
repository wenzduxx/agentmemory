## 2024-03-21 - Explicit Focus Styles for Interactive Elements
**Learning:** Many custom-styled interactive elements (like tabs and transparent buttons) in the dark theme strip default browser focus indicators, making keyboard navigation difficult or impossible for accessibility users.
**Action:** Always include explicit `:focus-visible` styles (e.g., using the theme's primary highlight color `var(--gold)`) when building UI elements to ensure clear, high-contrast focus rings for keyboard navigation.
