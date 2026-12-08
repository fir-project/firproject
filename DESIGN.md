# Fir Web Design Language

**Version:** 0.2  
**Status:** Draft

## 1. Philosophy

The Fir website should resemble a minimalist technical knowledge base rather than a conventional promotional website.

Its visual language takes inspiration from Obsidian Publish, Markdown documents, technical wikis and plain-text interfaces.

The design should feel quiet, functional and deliberate. Content is the primary focus. Decoration should never compete with readability.

The website should feel like an extension of the documentation itself.

**Core principle: Content first. Structure second. Decoration last.**

## 2. Colour palette

The default appearance is a monochromatic light theme, with an optional dark theme.

### Light theme

- Background: pure white (`#FFFFFF`)
- Primary text: black (`#000000`)
- Secondary text: neutral grey
- Borders and dividers: light grey
- Code backgrounds: very light grey

### Dark theme

- Background: near-black
- Primary text: off-white
- Secondary text: neutral grey
- Borders and dividers: dark grey
- Code backgrounds: slightly lighter than the background

Both themes should preserve the same visual hierarchy and contrast relationships.

Avoid gradients, saturated colours, excessive shadows and decorative colour accents.

## 3. Typography

Typography is one of the defining characteristics of the Fir website.

The design uses a mixed typographic system:

- **Headings:** Monospace.
- **Navigation:** Monospace.
- **Body text:** Readable sans-serif.
- **Code:** Monospace.
- **Metadata:** Small monospace text.

Headings should retain a technical, structured appearance, while body text should prioritise comfortable long-form reading.

Use restrained font sizes and weights. Establish hierarchy through typography, spacing and alignment rather than elaborate styling.

## 4. Layout and spacing

The website should prioritise generous whitespace and restrained content widths.

- Medium-width reading column.
- Large horizontal padding on both sides.
- Consistent vertical spacing between sections.
- Clear separation between navigation and document content.
- Minimal visual clutter.

Long-form documentation should remain comfortable to read without requiring excessive horizontal eye movement.

The layout should adapt to available screen space without losing its proportions.

On smaller screens, horizontal padding should scale down while preserving comfortable reading space.

## 5. Navigation

Navigation should be understated, consistent and text-based.

Use a small horizontal navigation bar positioned at the top of the page.

Proposed navigation:

`FIR   DOCUMENTATION   PACKAGES   NEWS   DOWNLOAD`

Navigation should:

- Remain consistent across all pages.
- Use monospace typography.
- Avoid oversized buttons and graphical icons.
- Provide subtle hover and active states.
- Remain compact and unobtrusive.

Documentation pages may introduce secondary navigation for their own internal structure, but the primary navigation should remain at the top.

## 6. Images and media

Images should be treated as elements within a document rather than decorative website backgrounds.

Image placement should be configurable through CSS classes.

### Proposed image classes

- `.image-normal`: Standard image displayed within the document flow.
- `.image-right`: Image aligned to the right of the text.
- `.image-left`: Image aligned to the left of the text.
- `.image-vertical-right`: Portrait-oriented image aligned to the right, allowing text to flow alongside it.
- `.image-wide`: Image spanning the available document width.
- `.image-contained`: Image displayed without exceeding its natural aspect ratio or available content width.

Images should preserve their aspect ratios and never be stretched.

Captions should be small, understated and visually secondary.

Side-aligned images should return to normal document flow on narrow screens.

## 7. Markdown rendering

The website should behave like an enhanced Markdown renderer.

Standard Markdown elements should have consistent, predictable styling:

- Headings
- Paragraphs
- Ordered and unordered lists
- Blockquotes
- Tables
- Horizontal rules
- Inline code
- Fenced code blocks
- Links
- Images

Additional presentation features may be introduced without compromising the simplicity of standard Markdown.

Markdown should remain the primary authoring format for documentation.

The website should render Markdown into a consistent visual language rather than requiring individually designed pages.

## 8. Code presentation

Code blocks should be visually distinct without becoming decorative.

- Subtle background contrast.
- Monospace typography.
- Syntax highlighting where appropriate.
- Optional language labels.
- Copy-to-clipboard functionality.
- Horizontal scrolling when necessary.

Inline code should use subtle background contrast and slightly separated padding.

## 9. Interactive elements

Interactive elements should remain visually restrained.

Links, buttons, navigation elements and code-copy controls should use minimal styling.

Hover states should be subtle and functional.

Avoid unnecessary animations and transitions.

## 10. Responsive design

The website should remain readable and functional across desktop, tablet and mobile screens.

- Horizontal navigation should adapt to smaller screens.
- Side-aligned images should return to normal document flow when insufficient horizontal space is available.
- Content padding should decrease proportionally on smaller screens.
- Tables and code blocks may scroll horizontally when necessary.
- Typography should remain readable at every viewport size.

## 11. Accessibility

Both themes should maintain sufficient text contrast.

Interactive elements should be keyboard accessible and provide visible focus indicators.

Images should support descriptive alternative text.

Typography and spacing should remain usable when browser text scaling is increased.

## 12. Design principle

The Fir website should feel like a carefully maintained technical notebook.

It should not attempt to impress through visual complexity. Its identity should emerge from typography, whitespace, structure and consistency.

**Content first. Structure second. Decoration last.**
