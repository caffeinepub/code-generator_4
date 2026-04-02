import type { CanvasElement } from "../components/CanvasPage";

interface GeneratedCode {
  html: string;
  css: string;
  js: string;
}

function serializeStyle(styleObj: Record<string, string>): string {
  return Object.entries(styleObj)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
}

function elToHtml(el: CanvasElement): string {
  const heightPart = el.height > 5 ? `height:${el.height}px;` : "";
  const pos = `position:absolute;left:${el.x}px;top:${el.y}px;width:${el.width}px;${heightPart}`;
  const extraStyle = serializeStyle(el.style);
  const baseStyle = `${pos}${extraStyle ? `${extraStyle};` : ""}`;

  const href = el.href ?? "";

  // Helper to optionally wrap content in an anchor tag
  const wrapWithLink = (inner: string): string => {
    if (!href) return inner;
    return `<a href="${href}" target="_blank" style="text-decoration:none;color:inherit;display:contents;">${inner}</a>`;
  };

  switch (el.type) {
    case "heading":
      return wrapWithLink(
        `  <h1 style="${baseStyle}font-size:2rem;font-weight:700;margin:0;">${el.content}</h1>`,
      );
    case "subheading":
      return wrapWithLink(
        `  <h2 style="${baseStyle}font-size:1.25rem;font-weight:600;margin:0;">${el.content}</h2>`,
      );
    case "paragraph":
      return wrapWithLink(
        `  <p style="${baseStyle}font-size:0.95rem;margin:0;line-height:1.6;">${el.content}</p>`,
      );
    case "button": {
      // For buttons: if href is set, use it as onclick navigation
      // Also support action system
      let onclickAttr = buildButtonOnclick(el);
      if (!onclickAttr && href) {
        onclickAttr = ` onclick="window.open('${escapeAttr(href)}','_blank')"`;
      }
      // Merge default button style with el.style overrides
      const btnDefaultStyle =
        "background:#3B82F6;color:#fff;border:none;border-radius:6px;font-size:0.9rem;font-weight:600;cursor:pointer;";
      const btnStyle = `${pos}${btnDefaultStyle}${extraStyle ? `${extraStyle};` : ""}`;
      return `  <button style="${btnStyle}"${onclickAttr}>${el.content}</button>`;
    }
    case "input":
      return wrapWithLink(
        `  <input type="text" placeholder="${el.content}" style="${baseStyle}border:1px solid #D1D5DB;border-radius:6px;padding:0 12px;font-size:0.9rem;" />`,
      );
    case "divider":
      return `  <hr style="${pos}border:none;border-top:1px solid #D1D5DB;" />`;
    case "image":
      return wrapWithLink(
        `  <img src="${el.content}" alt="image" style="${baseStyle}object-fit:cover;border-radius:4px;" />`,
      );
    case "link-image":
      return `  <a href="${el.href ?? "#"}" target="_blank" style="${baseStyle}display:block;"><img src="${el.imageUrl ?? el.content}" alt="link" style="width:100%;height:100%;object-fit:cover;border-radius:4px;display:block;" /></a>`;
    case "container": {
      const containerBg = el.style.backgroundColor
        ? ""
        : "border:2px dashed #9CA3AF;";
      return wrapWithLink(
        `  <div style="${baseStyle}${containerBg}border-radius:8px;"></div>`,
      );
    }
    case "card": {
      const cardBg = el.style.backgroundColor ? "" : "background:#fff;";
      return wrapWithLink(
        `  <div style="${baseStyle}${cardBg}border:1px solid #E5E7EB;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.08);padding:16px;">
    <div style="height:64px;background:linear-gradient(135deg,#60A5FA,#818CF8);border-radius:4px;margin-bottom:12px;"></div>
    <h3 style="margin:0 0 6px;font-size:1rem;">${el.content}</h3>
    <p style="margin:0;font-size:.875rem;color:#6B7280;">Card description</p>
  </div>`,
      );
    }
    default:
      return "";
  }
}

function buildButtonOnclick(el: CanvasElement): string {
  const action = el.action;
  if (!action || action.type === "none") return "";

  const val = action.value ?? "";

  switch (action.type) {
    case "open-url":
      if (!val) return "";
      return ` onclick="window.open('${escapeAttr(val)}','_blank')"`;
    case "show-alert":
      if (!val) return "";
      return ` onclick="alert('${escapeAttr(val)}')"`;
    case "scroll-to":
      if (!val) return "";
      return ` onclick="document.querySelector('${escapeAttr(val)}')?.scrollIntoView({behavior:'smooth'})"`;
    default:
      return "";
  }
}

/** Escape single-quotes and backslashes for safe inline attribute usage */
function escapeAttr(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

export function generateCanvasCode(elements: CanvasElement[]): GeneratedCode {
  const htmlLines = elements.map(elToHtml).filter(Boolean);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Canvas Page</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
<div class="canvas-root">
${htmlLines.join("\n")}
</div>
  <script src="script.js"><\/script>
</body>
</html>`;

  const css = `.canvas-root {
  position: relative;
  width: 100%;
  min-height: 100vh;
  font-family: system-ui, sans-serif;
  background: #ffffff;
}

body {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: inherit;
}

button {
  cursor: pointer;
  font-family: inherit;
}

img {
  max-width: 100%;
  display: block;
}

a {
  text-decoration: none;
}`;

  const js =
    "// Button actions are handled inline via onclick attributes\n// Add your custom JavaScript here\n";

  return { html, css, js };
}
