## 2025-02-18 - [Focus Indicator Regression]
**Learning:** The global focus indicator rule (`*:focus-visible`) was unexpectedly missing from `globals.css` despite previous knowledge indicating its presence. It's crucial to explicitly define these global accessibility styles.
**Action:** Re-added the `:focus-visible` outline styles directly to `website/app/globals.css`. In the future, verify the physical existence of global styles instead of trusting assumptions.
