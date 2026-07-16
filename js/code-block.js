/*
 * mustaiche/assets
 * Code block enhancements for Blogger
 */

(() => {
  "use strict";

  const BLOCK_SELECTOR =
    ".post-body pre.blog-code, .entry-content pre.blog-code";

  function getCodeElement(preElement) {
    const directCode = preElement.querySelector(":scope > code");

    return directCode || preElement;
  }

  function getLanguageLabel(codeElement) {
    const languageClass = Array.from(codeElement.classList).find(
      (className) => className.startsWith("language-")
    );

    if (!languageClass) {
      return "CODE";
    }

    const language = languageClass
      .slice("language-".length)
      .trim();

    return language ? language.toUpperCase() : "CODE";
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.setAttribute("readonly", "");

    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();

    const copied = document.execCommand("copy");

    textarea.remove();

    if (!copied) {
      throw new Error("The fallback copy command failed.");
    }
  }

  async function copyText(text) {
    if (
      window.isSecureContext &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      await navigator.clipboard.writeText(text);
      return;
    }

    fallbackCopy(text);
  }

  function createLanguageLabel(codeElement) {
    const label = document.createElement("span");

    label.className = "blog-code__language";
    label.textContent = getLanguageLabel(codeElement);
    label.setAttribute("aria-hidden", "true");

    return label;
  }

  function createCopyButton(codeElement) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "blog-code__copy";
    button.textContent = "복사";
    button.setAttribute("aria-label", "코드 블록 복사");

    button.addEventListener("click", async () => {
      const originalText = button.textContent;

      try {
        await copyText(codeElement.textContent || "");

        button.textContent = "복사됨";
        button.classList.add("is-copied");
      } catch (error) {
        console.error("코드 복사에 실패했습니다.", error);
        button.textContent = "복사 실패";
      }

      window.setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove("is-copied");
      }, 1600);
    });

    return button;
  }

  function syncToolbarHeight(preElement, toolbar) {
    const height = toolbar.getBoundingClientRect().height;

    if (height > 0) {
      preElement.style.setProperty(
        "--blog-code-toolbar-height",
        `${Math.ceil(height)}px`
      );
    }
  }

  function enhanceCodeBlock(preElement) {
    if (
      preElement.dataset.blogCodeEnhanced === "true" ||
      preElement.classList.contains("no-toolbar")
    ) {
      return;
    }

    const codeElement = getCodeElement(preElement);
    const toolbar = document.createElement("div");

    toolbar.className = "blog-code__toolbar";
    toolbar.append(
      createLanguageLabel(codeElement),
      createCopyButton(codeElement)
    );

    preElement.prepend(toolbar);
    preElement.classList.add("is-enhanced");
    preElement.dataset.blogCodeEnhanced = "true";

    syncToolbarHeight(preElement, toolbar);

    /*
     * Long language labels or browser text zoom can wrap the toolbar
     * onto two lines after the initial measurement, so keep watching it.
     */
    if (typeof ResizeObserver === "function") {
      const resizeObserver = new ResizeObserver(() =>
        syncToolbarHeight(preElement, toolbar)
      );

      resizeObserver.observe(toolbar);
    }
  }

  function initializeCodeBlocks(root = document) {
    root
      .querySelectorAll(BLOCK_SELECTOR)
      .forEach(enhanceCodeBlock);
  }

  function initializeRelatedReadingLinks() {
    document.addEventListener("click", (event) => {
      const link = event.target.closest(".related-reading > a");

      if (!link) {
        return;
      }

      const relatedBox = link.closest(".related-reading");

      if (!relatedBox || !relatedBox.id) {
        return;
      }

      const currentUrl = new URL(window.location.href);

      currentUrl.hash = relatedBox.id;

      window.history.replaceState(
        window.history.state,
        "",
        currentUrl.href
      );
    });
  }  

  function initialize() {
    initializeCodeBlocks();
    initializeRelatedReadingLinks();

    /*
     * Some Blogger widgets may inject content after DOMContentLoaded.
     * Observe additions without repeatedly processing existing blocks.
     */
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) {
            continue;
          }

          if (node.matches(BLOCK_SELECTOR)) {
            enhanceCodeBlock(node);
          }

          initializeCodeBlocks(node);
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialize,
      { once: true }
    );
  } else {
    initialize();
  }
})();