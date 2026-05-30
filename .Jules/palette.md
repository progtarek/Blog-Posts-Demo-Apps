## 2024-03-24 - Screen Reader Compatibility for Emoji Buttons
**Learning:** For interactive elements like icon-only theme togglers, it's better to place the `aria-label` directly on the `<button>` element rather than a child `<span role="img">`. Screen readers may otherwise not announce the button correctly or might read the emoji's raw unicode name if not hidden.
**Action:** Place `aria-label` and `title` on the `<button>` and use `aria-hidden="true"` on the inner emoji or SVG to ensure a clean accessible name announcement.
