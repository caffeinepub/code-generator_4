# Code Generator

## Current State
- CanvasPage has 10 element types: heading, subheading, paragraph, button, input, divider, image, link-image, container, card
- Each CanvasElement has an empty `style: Record<string,string>` field but NO color picker UI
- Property panel only shows for `button` (action config) and `link-image` (image/link URLs)
- Buttons have action support (open-url / show-alert / scroll-to) but no simple direct `href` link field
- Only `link-image` has a link/URL property; no other elements can have links
- codeGenerator.ts has 7 templates (portfolio, ecommerce, blog, landing, restaurant, dashboard, generic) — registration forms, calculators, quizzes, todo apps, etc. all fall to "generic"
- CodePanel uses a custom regex syntax highlighter with 3 token classes (keyword, string, comment) — it works but colors may not be vibrant enough
- canvasCodeGenerator.ts uses hardcoded colors in HTML output; el.style is appended but never populated

## Requested Changes (Diff)

### Add
- **Per-element color picker** in the property panel for ALL element types: background color and text/foreground color fields using `<input type="color">` pickers. These write to `el.style.backgroundColor` and `el.style.color` respectively. The canvas preview and generated HTML code must both reflect these values.
- **Link field for ALL element types** in the property panel: a URL input that sets `el.href` on any element. In generated HTML, elements with an href are wrapped in `<a href="...">` tags (or directly as `<a>` for heading/paragraph/etc.). For buttons specifically, a direct "Button Link" field that sets href alongside or instead of the action system.
- **Button link option**: When a button element is selected, add a "Link URL" input field in the property panel that sets `el.href`. In generated code, the button becomes `<a href="...">` styled as a button or gains an `onclick="window.location.href='...'"` handler.
- **New code generator templates**: Add detection and full HTML/CSS/JS templates for: registration form, calculator, quiz/survey, todo app, login page, contact form, pricing page, FAQ page, countdown timer, and a catch-all "custom" that generates a more generic/flexible layout. Expand `detectTemplate` with new regex patterns.
- **Improved/more colorful syntax highlighting**: Enhance the SyntaxHighlight component to use a richer color palette. Add more token types: numbers (distinct color), HTML tag brackets (`<`, `>`), CSS selectors, CSS at-rules, JS function calls, JS numbers, operators. Use vivid OKLCH-based colors for each token class in index.css.

### Modify
- `CanvasElement` interface: add optional `href?: string` to support links on all element types (not just link-image)
- `CanvasPage.tsx` property panel: expand to show for ALL element types (not just button/link-image). Show: color pickers (bg + text), link URL input, and type-specific fields (button actions, link-image fields)
- `canvasCodeGenerator.ts`: when generating HTML, if `el.href` is set, wrap element in `<a href="...">`. Also pass `el.style` properties (backgroundColor, color) into the inline styles of the generated HTML tags.
- `codeGenerator.ts`: add at least 8 new template types with distinct, high-quality HTML/CSS/JS implementations
- `CodePanel.tsx` / `SyntaxHighlight`: add more token classes and improve regex patterns for richer highlighting
- `index.css`: add more `--code-*` CSS variables and token class styles for vivid, distinct colors per token type

### Remove
- Nothing removed

## Implementation Plan
1. Update `CanvasElement` interface in CanvasPage.tsx to add `href?: string` on all elements
2. Update `defaultElement()` to initialize `href: ""` for all types
3. Expand the property panel in CanvasPage.tsx to render for ALL element types with: bg color picker, text color picker, link URL input
4. Keep existing button action fields and link-image fields, add link field to buttons
5. Wire color pickers: `updateElement(id, { style: { ...el.style, backgroundColor: color } })`
6. Update `ElementRenderer` in CanvasPage to apply `el.style` (backgroundColor, color) inline on canvas preview
7. Update `canvasCodeGenerator.ts`: serialize `el.style` into inline CSS, wrap elements with `el.href` in `<a>` tags
8. Expand `codeGenerator.ts` with new regex patterns and full templates for: registration-form, calculator, quiz, todo, login, contact-form, pricing, faq, countdown, portfolio-v2 (or just expand generic fallback with better detection)
9. Enhance `SyntaxHighlight` in CodePanel.tsx: add regex for numbers, operators, function calls, tag brackets, CSS selectors/at-rules
10. Add new CSS token classes in index.css with vivid OKLCH colors (number=orange, operator=pink, function=cyan, tag=blue, selector=green, at-rule=purple)
