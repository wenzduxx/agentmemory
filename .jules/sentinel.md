## 2024-05-26 - [XSS Fix] DOM textContent Does Not Escape Quotes
**Vulnerability:** The viewer app (`src/viewer/index.html`) used a custom HTML escaper that relied on setting `document.createElement('div').textContent` and then returning `innerHTML`. While this correctly escapes `<`, `>`, and `&`, it crucially leaves `"` and `'` unescaped, enabling XSS in HTML attribute contexts.
**Learning:** DOM-based encoding isn't safe for full-spectrum HTML sanitization. If the output of such a function is interpolated into an HTML attribute, an attacker can break out using unescaped quotes.
**Prevention:** Use standardized string replacement across all sensitive characters (`&`, `<`, `>`, `"`, `'`) when writing custom HTML escapers, especially in apps that heavily concatenate strings to `innerHTML`.
