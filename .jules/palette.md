## 2024-05-24 - Custom focus-visible styles
**Learning:** The custom button and anchor styling strips the default browser focus ring, making keyboard navigation inaccessible. Adding a global `:focus-visible` to these elements provides a highly visible focus indicator only when navigating with a keyboard.
**Action:** Always verify keyboard accessibility when using `background: none` and `border: none` for interactive elements.
