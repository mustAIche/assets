# Blogger Assets

Shared CSS and JavaScript assets for the Mustaiche Blogger site.

## Features

- Article typography and inline code styles
- Dark code and terminal blocks
- Responsive horizontal scrolling
- Code language labels
- Copy-to-clipboard button
- Manual prompt, command, warning, and error colors

## Repository structure

```text
assetss/
├── css/
│   ├── article.css
│   └── code-block.css
├── js/
│   └── code-block.js
├── examples/
│   └── code-block.html
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## Blogger installation

Add the following immediately before `</head>` in the Blogger theme:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/mustaiche/assetss@v1.0.0/css/article.css"
/>

<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/mustaiche/assetss@v1.0.0/css/code-block.css"
/>
```

Add the following immediately before `</body>`:

```html
<script
  defer="defer"
  src="https://cdn.jsdelivr.net/gh/mustaiche/assetss@v1.0.0/js/code-block.js">
</script>
```

## Code block usage

Use Blogger's HTML editor:

```html
<pre class="blog-code" tabindex="0"><code class="language-bash">python --version</code></pre>
```

Terminal prompt example:

```html
<pre class="blog-code" tabindex="0"><code class="language-terminal"><span class="blog-code-prompt">&gt;&gt;&gt; 질문을 입력하세요</span>
응답 내용입니다.</code></pre>
```

## HTML escaping

Escape special HTML characters inside code blocks:

| Character | HTML entity |
|---|---|
| `<` | `&lt;` |
| `>` | `&gt;` |
| `&` | `&amp;` |

## Release process

Commit the changes:

```bash
git add .
git commit -m "fix: improve code block styles"
git push origin main
```

Create and push a version tag:

```bash
git tag -a v1.0.1 -m "Release v1.0.1"
git push origin v1.0.1
```

Update the CDN version in the Blogger theme after testing.

## Development CDN

During development only:

```text
https://cdn.jsdelivr.net/gh/mustaiche/assetss@main/
```

Use version tags such as `v1.0.0` in production.

## License

MIT