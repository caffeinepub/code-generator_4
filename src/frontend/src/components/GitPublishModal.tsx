import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Copy, Download, Github, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useTheme } from "../App";

interface GitPublishModalProps {
  open: boolean;
  onClose: () => void;
  html: string;
  css: string;
  js: string;
  projectName: string;
}

function buildCombined(html: string, css: string, js: string): string {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : html;
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : "My Project";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
${css}
  </style>
</head>
<body>
${bodyContent}
  <script>
${js}
  </script>
</body>
</html>`;
}

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const { isDark } = useTheme();
  return (
    <pre
      className={`text-[12px] font-mono rounded-lg p-4 overflow-auto max-h-64 leading-relaxed ${
        isDark ? "bg-[#0B1220] text-[#CBD5E1]" : "bg-slate-50 text-slate-800"
      }`}
    >
      <code>{code || `/* No ${lang} code generated yet */`}</code>
    </pre>
  );
}

export default function GitPublishModal({
  open,
  onClose,
  html,
  css,
  js,
  projectName,
}: GitPublishModalProps) {
  const { isDark } = useTheme();
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const combined = buildCombined(html, css, js);

  const handleCopy = async (text: string, tab: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedTab(tab);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([combined], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectName || "project"}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded!");
  };

  const tabs: { key: string; label: string; content: string }[] = [
    { key: "html", label: "HTML", content: html },
    { key: "css", label: "CSS", content: css },
    { key: "js", label: "JavaScript", content: js },
    { key: "combined", label: "Combined", content: combined },
  ];

  const borderCls = isDark ? "border-[#1F2937]" : "border-slate-200";
  const muted = isDark ? "text-[#94A3B8]" : "text-slate-500";

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="git_publish.dialog"
        className={`max-w-2xl ${
          isDark ? "bg-[#111827] border-[#1F2937] text-[#E5E7EB]" : ""
        }`}
      >
        <DialogHeader className={`border-b pb-3 ${borderCls}`}>
          <DialogTitle className="flex items-center gap-2 text-base">
            <Github size={16} />
            Publish / Export — {projectName}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-wrap gap-2 py-3">
          <Button
            data-ocid="git_publish.download.button"
            onClick={handleDownload}
            size="sm"
            className="bg-[#3B82F6] hover:bg-[#2563EB] text-white gap-1.5 text-xs"
          >
            <Download size={13} /> Download HTML File
          </Button>
          <Button
            data-ocid="git_publish.copy_all.button"
            onClick={() => handleCopy(combined, "all")}
            size="sm"
            variant="outline"
            className={`gap-1.5 text-xs ${isDark ? "border-[#1F2937] text-[#94A3B8]" : ""}`}
          >
            {copiedTab === "all" ? <Check size={13} /> : <Copy size={13} />}
            Copy All
          </Button>
        </div>

        <Tabs defaultValue="html">
          <TabsList
            className={`border-b w-full justify-start rounded-none h-auto gap-0 bg-transparent border-0 border-b ${borderCls} px-0`}
          >
            {tabs.map((t) => (
              <TabsTrigger
                data-ocid={`git_publish.${t.key}.tab`}
                key={t.key}
                value={t.key}
                className={`text-[13px] font-mono px-4 py-2 rounded-none border-b-2 border-transparent data-[state=active]:border-[#38BDF8] data-[state=active]:text-[#38BDF8] ${
                  isDark ? "text-[#94A3B8]" : "text-slate-500"
                } bg-transparent`}
              >
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((t) => (
            <TabsContent key={t.key} value={t.key} className="mt-3">
              <div className="flex justify-end mb-2">
                <Button
                  data-ocid={`git_publish.${t.key}.copy_button`}
                  size="sm"
                  variant="ghost"
                  onClick={() => handleCopy(t.content, t.key)}
                  className={`h-6 px-2 text-[11px] gap-1 ${
                    copiedTab === t.key ? "text-green-400" : muted
                  }`}
                >
                  {copiedTab === t.key ? (
                    <Check size={11} />
                  ) : (
                    <Copy size={11} />
                  )}
                  {copiedTab === t.key ? "Copied!" : "Copy"}
                </Button>
              </div>
              <CodeBlock code={t.content} lang={t.label} />
            </TabsContent>
          ))}
        </Tabs>

        {/* GitHub instructions */}
        <div
          className={`mt-4 rounded-lg border p-4 ${borderCls} ${
            isDark ? "bg-[#0B1220]" : "bg-slate-50"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Github size={14} className={muted} />
            <span
              className={`text-xs font-semibold uppercase tracking-wide ${muted}`}
            >
              Deploy to GitHub Pages
            </span>
          </div>
          <ol className={`text-xs ${muted} flex flex-col gap-1.5 list-none`}>
            <li>
              <span className="font-mono text-[#38BDF8] mr-2">1.</span>Download
              the HTML file above
            </li>
            <li>
              <span className="font-mono text-[#38BDF8] mr-2">2.</span>Create a
              new GitHub repo at{" "}
              <span className="font-mono">github.com/new</span>
            </li>
            <li>
              <span className="font-mono text-[#38BDF8] mr-2">3.</span>Upload
              the file and rename it to{" "}
              <span className="font-mono">index.html</span>
            </li>
            <li>
              <span className="font-mono text-[#38BDF8] mr-2">4.</span>Go to{" "}
              <span className="font-mono">Settings → Pages</span> and enable
              GitHub Pages from the main branch
            </li>
            <li>
              <span className="font-mono text-[#38BDF8] mr-2">5.</span>Your site
              will be live at{" "}
              <span className="font-mono">
                https://username.github.io/repo-name
              </span>
            </li>
          </ol>
        </div>

        <button
          type="button"
          data-ocid="git_publish.close_button"
          onClick={onClose}
          className={`absolute top-3 right-3 w-7 h-7 rounded-md flex items-center justify-center ${
            isDark
              ? "text-[#94A3B8] hover:bg-[#1F2937]"
              : "text-slate-400 hover:bg-slate-100"
          }`}
        >
          <X size={14} />
        </button>
      </DialogContent>
    </Dialog>
  );
}
