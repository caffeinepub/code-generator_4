import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Copy, Edit3, Eye, Maximize2, Monitor, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { useTheme } from "../App";

interface CodePanelProps {
  html: string;
  css: string;
  js: string;
  onHtmlChange?: (v: string) => void;
  onCssChange?: (v: string) => void;
  onJsChange?: (v: string) => void;
  compact?: boolean;
}

type TabKey = "html" | "css" | "js";
type ActiveTab = TabKey | "preview";

// ─────────────────────────────────────────────────────────────────────────────
// Segment-based tokenizer — scans left-to-right, never double-encodes
// ─────────────────────────────────────────────────────────────────────────────
interface TokenPattern {
  cls: string;
  re: RegExp;
}

function buildSegments(raw: string, patterns: TokenPattern[]): string {
  // First escape the whole string once
  let text = raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  let result = "";
  while (text.length > 0) {
    let earliest: { index: number; match: string; cls: string } | null = null;
    for (const { cls, re } of patterns) {
      re.lastIndex = 0;
      const m = re.exec(text);
      if (m !== null) {
        if (earliest === null || m.index < earliest.index) {
          earliest = { index: m.index, match: m[0], cls };
        }
      }
    }
    if (earliest === null) {
      result += text;
      break;
    }
    // Emit prefix as plain text
    if (earliest.index > 0) {
      result += text.slice(0, earliest.index);
    }
    // Emit matched token
    result += `<span class="${earliest.cls}">${earliest.match}</span>`;
    text = text.slice(earliest.index + earliest.match.length);
  }
  return result;
}

const HTML_PATTERNS: TokenPattern[] = [
  // Comments first
  { cls: "token-comment", re: /&lt;!--[\s\S]*?--&gt;/g },
  // Closing tag brackets with tag name: </div>
  { cls: "token-tag", re: /&lt;\/[a-zA-Z][a-zA-Z0-9-]*/g },
  // Opening tag with name: <div  <button etc
  { cls: "token-tag", re: /&lt;[a-zA-Z][a-zA-Z0-9-]*/g },
  // Self-close and close brackets
  { cls: "token-punctuation", re: /\/?&gt;/g },
  // Attribute values (quoted strings)
  { cls: "token-string", re: /"[^"]*"|'[^']*'/g },
  // Attribute names (word= )
  { cls: "token-attr", re: /\b[a-zA-Z][a-zA-Z0-9-]*(?==)/g },
];

const CSS_PATTERNS: TokenPattern[] = [
  // Comments
  { cls: "token-comment", re: /\/\*[\s\S]*?\*\//g },
  // @rules
  { cls: "token-at-rule", re: /@[a-zA-Z-]+/g },
  // Selectors — text before {
  { cls: "token-selector", re: /[^{}\n;,][^{}\n,]*(?=\s*\{)/g },
  // String values
  { cls: "token-string", re: /"[^"]*"|'[^']*'/g },
  // Hex colors
  { cls: "token-number", re: /#[0-9a-fA-F]{3,8}\b/g },
  // Numbers with units
  { cls: "token-number", re: /\b\d+\.?\d*(px|rem|em|vh|vw|%|s|ms|deg|fr)?\b/g },
  // Property names (word before colon NOT inside selector)
  { cls: "token-keyword", re: /\b[a-zA-Z-]+(?=\s*:)/g },
];

const JS_PATTERNS: TokenPattern[] = [
  // Line comments
  { cls: "token-comment", re: /\/\/[^\n]*/g },
  // Block comments
  { cls: "token-comment", re: /\/\*[\s\S]*?\*\//g },
  // Template literals
  { cls: "token-string", re: /`[^`]*`/g },
  // String literals
  { cls: "token-string", re: /"[^"\n]*"|'[^'\n]*'/g },
  // Numbers
  { cls: "token-number", re: /\b\d+\.?\d*\b/g },
  // Keywords
  {
    cls: "token-keyword",
    re: /\b(const|let|var|function|return|if|else|for|while|class|import|export|default|new|this|async|await|typeof|of|in|switch|case|break|continue|try|catch|finally|throw|delete|instanceof|void|yield|static|extends|super|null|undefined|true|false)\b/g,
  },
  // Function calls (word before open-paren)
  { cls: "token-function", re: /\b[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\()/g },
  // Operators
  {
    cls: "token-operator",
    re: /(===|!==|=>|\+\+|--|&&|\|\||\?\?|[+\-*/%=!<>?:&|^~])/g,
  },
];

function SyntaxHighlight({ code, lang }: { code: string; lang: TabKey }) {
  const highlight = (raw: string): string => {
    switch (lang) {
      case "html":
        return buildSegments(raw, HTML_PATTERNS);
      case "css":
        return buildSegments(raw, CSS_PATTERNS);
      default:
        return buildSegments(raw, JS_PATTERNS);
    }
  };

  const lines = code.split("\n");
  return (
    <div className="flex overflow-auto h-full text-[12px] leading-relaxed">
      {/* Line numbers */}
      <div
        className="select-none text-right pr-3 pt-4 pb-4 pl-3 shrink-0"
        style={{ color: "oklch(var(--code-comment))" }}
      >
        {lines.map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: line numbers are stable positional
          <div key={i} className="leading-relaxed">
            {i + 1}
          </div>
        ))}
      </div>
      {/* Code */}
      <pre
        className="flex-1 overflow-auto pt-4 pb-4 pr-4 font-mono"
        style={{ color: "oklch(var(--code-default))" }}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: intentional syntax highlighting
        dangerouslySetInnerHTML={{ __html: highlight(code) }}
      />
    </div>
  );
}

function CodeTab({
  code,
  lang,
  onCodeChange,
  compact,
}: {
  code: string;
  lang: TabKey;
  onCodeChange?: (v: string) => void;
  compact?: boolean;
}) {
  const { isDark } = useTheme();
  const [editMode, setEditMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const codeBg = isDark ? "bg-[#0B1220]" : "bg-slate-50";
  const borderCls = isDark ? "border-[#1F2937]" : "border-slate-200";
  const height = compact ? "h-48" : "h-80";

  return (
    <div
      className={`rounded-lg border ${borderCls} overflow-hidden flex flex-col`}
    >
      {/* Toolbar */}
      <div
        className={`flex items-center justify-between px-3 py-2 border-b ${borderCls} ${
          isDark ? "bg-[#111827]" : "bg-slate-100"
        }`}
      >
        <span
          className="text-xs font-mono uppercase tracking-wider"
          style={{ color: "oklch(var(--code-comment))" }}
        >
          {lang === "js" ? "javascript" : lang}
        </span>
        <div className="flex gap-1">
          {onCodeChange && (
            <Button
              data-ocid={`code_panel.${lang}.edit_toggle`}
              size="sm"
              variant="ghost"
              onClick={() => setEditMode((m) => !m)}
              className={`h-6 px-2 text-[11px] gap-1 ${
                isDark
                  ? "text-[#94A3B8] hover:text-[#E5E7EB]"
                  : "text-slate-500"
              }`}
            >
              {editMode ? <Eye size={11} /> : <Edit3 size={11} />}
              {editMode ? "View" : "Edit"}
            </Button>
          )}
          <Button
            data-ocid={`code_panel.${lang}.copy_button`}
            size="sm"
            variant="ghost"
            onClick={handleCopy}
            className={`h-6 px-2 text-[11px] gap-1 ${
              copied
                ? "text-green-400"
                : isDark
                  ? "text-[#94A3B8] hover:text-[#E5E7EB]"
                  : "text-slate-500"
            }`}
          >
            {copied ? <Check size={11} /> : <Copy size={11} />}
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className={`${codeBg} ${height} overflow-hidden`}>
        {editMode && onCodeChange ? (
          <textarea
            data-ocid={`code_panel.${lang}.textarea`}
            value={code}
            onChange={(e) => onCodeChange(e.target.value)}
            className={`w-full h-full resize-none outline-none p-4 font-mono text-[12px] leading-relaxed ${
              isDark
                ? "bg-[#0B1220] text-[#CBD5E1]"
                : "bg-slate-50 text-slate-800"
            }`}
            spellCheck={false}
          />
        ) : (
          <SyntaxHighlight code={code} lang={lang} />
        )}
      </div>
    </div>
  );
}

function PreviewTab({
  html,
  css,
  js,
  compact,
}: {
  html: string;
  css: string;
  js: string;
  compact?: boolean;
}) {
  const { isDark } = useTheme();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const borderCls = isDark ? "border-[#1F2937]" : "border-slate-200";
  const height = compact ? "h-48" : "h-[480px]";

  // Extract body content if the HTML is a full document, otherwise use as-is
  const bodyContent = useMemo(() => {
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    return bodyMatch ? bodyMatch[1] : html;
  }, [html]);

  const srcDoc = useMemo(
    () =>
      `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
${css}
</style>
</head>
<body>
${bodyContent}
<script>
${js}
<\/script>
</body>
</html>`,
    [bodyContent, css, js],
  );

  return (
    <>
      <div
        className={`rounded-lg border ${borderCls} overflow-hidden flex flex-col`}
      >
        {/* Toolbar */}
        <div
          className={`flex items-center justify-between px-3 py-2 border-b ${borderCls} ${
            isDark ? "bg-[#111827]" : "bg-slate-100"
          }`}
        >
          <span
            className="text-xs font-mono uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: "oklch(var(--code-comment))" }}
          >
            <Monitor size={11} />
            Live Preview
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                isDark
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-emerald-50 text-emerald-600"
              }`}
            >
              Rendered Output
            </span>
            <Button
              data-ocid="code_panel.preview.fullscreen_button"
              size="sm"
              variant="ghost"
              onClick={() => setIsFullscreen(true)}
              title="Full Preview"
              className={`h-6 px-2 text-[11px] gap-1 ${
                isDark
                  ? "text-[#94A3B8] hover:text-[#E5E7EB]"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Maximize2 size={11} />
              Full Preview
            </Button>
          </div>
        </div>

        {/* iframe */}
        <div className={`${height} bg-white relative`}>
          <iframe
            data-ocid="code_panel.preview.iframe"
            srcDoc={srcDoc}
            sandbox="allow-scripts"
            title="Live Preview"
            className="w-full h-full border-0"
            style={{ background: "white" }}
          />
        </div>
      </div>

      {/* Full-screen overlay */}
      {isFullscreen && (
        <div
          data-ocid="code_panel.preview.modal"
          className="fixed inset-0 z-50 flex flex-col"
          style={{ background: "rgba(0,0,0,0.92)" }}
        >
          {/* Overlay toolbar */}
          <div
            className={`flex items-center justify-between px-4 py-2 shrink-0 ${
              isDark ? "bg-[#0F1623]" : "bg-slate-900"
            }`}
          >
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Monitor size={12} className="text-emerald-400" />
              Full Preview
            </span>
            <Button
              data-ocid="code_panel.preview.close_button"
              size="sm"
              variant="ghost"
              onClick={() => setIsFullscreen(false)}
              className="h-7 w-7 p-0 text-slate-400 hover:text-white hover:bg-white/10 rounded-md"
              title="Close full preview"
            >
              <X size={16} />
            </Button>
          </div>

          {/* Full-size iframe */}
          <div className="flex-1 bg-white">
            <iframe
              data-ocid="code_panel.preview.fullscreen_iframe"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              title="Full Preview"
              className="w-full h-full border-0"
              style={{ background: "white" }}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default function CodePanel({
  html,
  css,
  js,
  onHtmlChange,
  onCssChange,
  onJsChange,
  compact = false,
}: CodePanelProps) {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<ActiveTab>("html");

  const panelCls = isDark
    ? "bg-[#111827] border border-[#1F2937] rounded-xl overflow-hidden"
    : "bg-white border border-slate-200 rounded-xl overflow-hidden";

  const tabTriggerCls = `text-[13px] font-mono px-4 py-2 rounded-none border-b-2 border-transparent data-[state=active]:border-[#38BDF8] data-[state=active]:text-[#38BDF8] ${
    isDark ? "text-[#94A3B8]" : "text-slate-500"
  } bg-transparent`;

  return (
    <div data-ocid="code_panel.panel" className={panelCls}>
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as ActiveTab)}
      >
        <div
          className={`border-b px-3 pt-2 flex items-center justify-between ${
            isDark
              ? "bg-[#111827] border-[#1F2937]"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          <TabsList className="bg-transparent gap-0 h-auto p-0">
            {(["html", "css", "js"] as TabKey[]).map((tab) => (
              <TabsTrigger
                data-ocid={`code_panel.${tab}.tab`}
                key={tab}
                value={tab}
                className={tabTriggerCls}
              >
                {tab.toUpperCase()}
              </TabsTrigger>
            ))}

            {/* Separator */}
            <div
              className={`mx-2 w-px h-4 self-center ${
                isDark ? "bg-[#1F2937]" : "bg-slate-200"
              }`}
            />

            {/* Preview tab */}
            <TabsTrigger
              data-ocid="code_panel.preview.tab"
              value="preview"
              className={`text-[13px] px-4 py-2 rounded-none border-b-2 border-transparent data-[state=active]:border-[#38BDF8] data-[state=active]:text-[#38BDF8] flex items-center gap-1.5 font-medium ${
                isDark ? "text-[#94A3B8]" : "text-slate-500"
              } bg-transparent`}
            >
              <Eye size={13} />
              Preview
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="p-3 flex flex-col gap-2">
          <TabsContent value="html" className="mt-0">
            <CodeTab
              code={html}
              lang="html"
              onCodeChange={onHtmlChange}
              compact={compact}
            />
          </TabsContent>
          <TabsContent value="css" className="mt-0">
            <CodeTab
              code={css}
              lang="css"
              onCodeChange={onCssChange}
              compact={compact}
            />
          </TabsContent>
          <TabsContent value="js" className="mt-0">
            <CodeTab
              code={js}
              lang="js"
              onCodeChange={onJsChange}
              compact={compact}
            />
          </TabsContent>
          <TabsContent value="preview" className="mt-0">
            <PreviewTab html={html} css={css} js={js} compact={compact} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
