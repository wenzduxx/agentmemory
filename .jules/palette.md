## 2025-05-25 - [Focus Visible Styles]
**Learning:** Found that the app was lacking consistent keyboard focus states. Establishing a global `:focus-visible` style is a crucial pattern for accessibility to ensure interactive elements are visibly highlighted for keyboard users.
**Action:** Always ensure that global focus states like `:focus-visible` are respected. When adding new custom-styled interactive elements, be careful not to suppress this indicator.

## 2025-05-25 - [Contextual ARIA Labels & Tooltips]
**Learning:** Stylized interactive elements (like the complex "copy to clipboard" buttons and link chips) often lack necessary context for screen readers and sighted users. A visible label like "CLAUDE CODE" isn't enough context for an action button.
**Action:** Always provide descriptive `aria-label`s for screen reader users and `title` attributes for sighted users (as native tooltips) on copy buttons, deeplinks, and other complex interactive components to clearly communicate their function.
