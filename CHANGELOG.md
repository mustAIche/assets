# Changelog

All notable changes to this project will be documented in this file.

The project follows Semantic Versioning.

## [Unreleased]

### Planned

- Optional callout styles
- Optional image viewer
- Additional code block variants
- Dark-mode-aware colors for `article.css` (tables, inline code, blockquote) —
  intentionally not done yet; needs to match the Blogger theme's actual
  dark-mode mechanism (OS `prefers-color-scheme` vs. a manual toggle class)
  instead of guessing, or it can end up looking worse than doing nothing.

## [1.0.1] - 2026-07-15

### Fixed

- Corrected CDN links in README (`assetss` typo → `assets`); the repo name
  mismatch meant every jsdelivr URL in the install instructions 404'd.
- `pre.blog-code` toolbar padding is now derived from the toolbar's measured
  height (`code-block.js` sets `--blog-code-toolbar-height`) instead of a
  fixed 58px/54px, so a long language label or browser text zoom that wraps
  the toolbar no longer overlaps the code content.
- `pre.blog-code` keyboard focus outline now uses `:focus-visible` instead of
  `:focus`, matching `.blog-code__copy` so the outline doesn't flash on mouse
  interactions.
- Added `-moz-tab-size` alongside `tab-size` for older Firefox.

### Documentation

- Noted that editing in Blogger's Compose view after pasting HTML can strip
  attributes and break code block markup — HTML view only.
- Noted that custom `<script>`/`<link>` don't run on Blogger AMP pages.
- Added a pointer to jsdelivr's cache purge tool for stale CDN responses.

## [1.0.0] - 2026-07-15

### Added

- General Blogger article styles
- Inline code styles
- Responsive dark code blocks
- Terminal prompt and command colors
- Language labels
- Copy-to-clipboard button
- Blogger code block examples