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
assets/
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
  href="https://cdn.jsdelivr.net/gh/mustaiche/assets@v1.0.1/css/article.css"
/>

<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/mustaiche/assets@v1.0.1/css/code-block.css"
/>
```

Add the following immediately before `</body>`:

```html
<script
  defer="defer"
  src="https://cdn.jsdelivr.net/gh/mustaiche/assets@v1.0.1/js/code-block.js">
</script>
```

> **주의 (Compose 모드):** HTML을 붙여넣은 뒤 Blogger 에디터를 "작성"(Compose) 모드로 전환해서 저장하지 마세요. Blogger의 WYSIWYG 에디터가 `class`/`tabindex` 속성을 지우거나 줄바꿈을 `<br>`로 바꿔서 코드 블록 레이아웃이 깨질 수 있습니다. 항상 "HTML 보기"에서만 편집하세요.
>
> **주의 (AMP):** 블로그가 blogspot AMP 뷰를 제공하는 경우, AMP는 외부 `<script>`와 일반 `<link rel="stylesheet">`를 허용하지 않으므로 복사 버튼 기능이 AMP 페이지에서는 동작하지 않습니다.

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
https://cdn.jsdelivr.net/gh/mustaiche/assets@main/
```

Use version tags such as `v1.0.1` in production. If an update doesn't show up after pushing a tag, jsdelivr may still be serving a cached response — force a refresh at https://www.jsdelivr.com/tools/purge.

## License

MIT