import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ChevronDown,
  ChevronUp,
  FolderOpen,
  Github,
  Loader2,
  Save,
  Trash2,
  Wand2,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { useTheme } from "../App";
import { useActor } from "../hooks/useActor";
import { generateCodeFromPrompt } from "../lib/codeGenerator";
import CodePanel from "./CodePanel";

interface GeneratedCode {
  html: string;
  css: string;
  js: string;
}

interface GeneratorPageProps {
  onCodeGenerated: (code: GeneratedCode, name: string) => void;
  onOpenGitPublish: (data?: {
    html: string;
    css: string;
    js: string;
    projectName: string;
  }) => void;
}

export default function GeneratorPage({
  onCodeGenerated,
  onOpenGitPublish,
}: GeneratorPageProps) {
  const { isDark } = useTheme();
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<GeneratedCode | null>(
    null,
  );
  const [projectName, setProjectName] = useState("my-project");
  const [showProjects, setShowProjects] = useState(false);
  const promptRef = useRef<HTMLTextAreaElement>(null);

  const panel = isDark
    ? "bg-[#111827] border border-[#1F2937]"
    : "bg-white border border-slate-200";
  const muted = isDark ? "text-[#94A3B8]" : "text-slate-500";
  const inputCls = isDark
    ? "bg-[#0B1220] border-[#1F2937] text-[#E5E7EB] placeholder-[#64748B] focus-glow resize-none font-mono text-sm"
    : "bg-white border-slate-200 placeholder-slate-400 resize-none font-mono text-sm";

  // ── Backend queries ──────────────────────────────────────────────────────
  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyProjects();
    },
    enabled: !!actor && showProjects,
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (!generatedCode) throw new Error("No code to save");
      return actor.saveProject(
        projectName,
        generatedCode.html,
        generatedCode.css,
        generatedCode.js,
      );
    },
    onSuccess: () => {
      toast.success("Project saved!");
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
    onError: (e: Error) => toast.error(`Save failed: ${e.message}`),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteProject(id);
    },
    onSuccess: () => {
      toast.success("Project deleted");
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
    onError: (e: Error) => toast.error(`Delete failed: ${e.message}`),
  });

  const loadProjectMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.getProject(id);
    },
    onSuccess: (proj) => {
      const code = { html: proj.html, css: proj.css, js: proj.javascript };
      setGeneratedCode(code);
      setProjectName(proj.name);
      onCodeGenerated(code, proj.name);
      toast.success(`Loaded: ${proj.name}`);
    },
    onError: (e: Error) => toast.error(`Load failed: ${e.message}`),
  });

  // ── Code generation ──────────────────────────────────────────────────────
  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt first");
      promptRef.current?.focus();
      return;
    }
    setIsGenerating(true);
    await new Promise((r) => setTimeout(r, 1500));
    const code = generateCodeFromPrompt(prompt);
    setGeneratedCode(code);
    const name = prompt
      .split(" ")
      .slice(0, 4)
      .join("-")
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "");
    setProjectName(name || "my-project");
    onCodeGenerated(code, name || "my-project");
    setIsGenerating(false);
    toast.success("Code generated!");
  }, [prompt, onCodeGenerated]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleGenerate();
    },
    [handleGenerate],
  );

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col gap-6">
        {/* Header */}
        <div className="text-center">
          <h1
            className={`text-2xl font-bold mb-1 ${isDark ? "text-[#E5E7EB]" : "text-slate-900"}`}
          >
            AI Website Generator
          </h1>
          <p className={`text-sm ${muted}`}>
            Describe your website and get instant HTML, CSS &amp; JavaScript
          </p>
        </div>

        {/* Prompt area */}
        <div className={`rounded-xl p-4 ${panel}`}>
          <p className={`block text-xs font-medium mb-2 ${muted}`}>
            YOUR PROMPT
          </p>
          <Textarea
            data-ocid="generator.prompt.textarea"
            ref={promptRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe the website you want to build... (e.g. 'A modern portfolio for a UX designer with dark theme, hero section, and contact form')"
            rows={5}
            className={inputCls}
          />
          <div className="flex items-center justify-between mt-3 gap-3 flex-wrap">
            <p className={`text-xs ${muted}`}>
              <kbd
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                  isDark
                    ? "border-[#1F2937] bg-[#0B1220]"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                Ctrl+Enter
              </kbd>{" "}
              to generate
            </p>
            <Button
              data-ocid="generator.generate.button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white font-medium px-6"
            >
              {isGenerating ? (
                <>
                  <Loader2 size={15} className="mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 size={15} className="mr-2" />
                  Generate Code
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Code output */}
        {generatedCode && (
          <div className="animate-slide-up">
            <CodePanel
              html={generatedCode.html}
              css={generatedCode.css}
              js={generatedCode.js}
              onHtmlChange={(v) =>
                setGeneratedCode((c) => (c ? { ...c, html: v } : c))
              }
              onCssChange={(v) =>
                setGeneratedCode((c) => (c ? { ...c, css: v } : c))
              }
              onJsChange={(v) =>
                setGeneratedCode((c) => (c ? { ...c, js: v } : c))
              }
            />

            {/* Save section */}
            <div
              className={`mt-4 rounded-xl p-4 ${panel} flex flex-col sm:flex-row gap-3 items-start sm:items-center`}
            >
              <Save size={16} className={muted} />
              <Input
                data-ocid="generator.project_name.input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Project name"
                className={`flex-1 text-sm h-9 ${
                  isDark ? "bg-[#0B1220] border-[#1F2937] text-[#E5E7EB]" : ""
                }`}
              />
              <div className="flex gap-2">
                <Button
                  data-ocid="generator.save.button"
                  onClick={() => saveMutation.mutate()}
                  disabled={saveMutation.isPending}
                  size="sm"
                  className="bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                >
                  {saveMutation.isPending ? (
                    <Loader2 size={13} className="mr-1 animate-spin" />
                  ) : (
                    <Save size={13} className="mr-1" />
                  )}
                  Save Project
                </Button>
                <Button
                  data-ocid="generator.publish.button"
                  onClick={() =>
                    onOpenGitPublish({
                      html: generatedCode.html,
                      css: generatedCode.css,
                      js: generatedCode.js,
                      projectName,
                    })
                  }
                  size="sm"
                  variant="outline"
                  className={
                    isDark
                      ? "border-[#1F2937] text-[#94A3B8] hover:text-[#E5E7EB]"
                      : ""
                  }
                >
                  <Github size={13} className="mr-1" />
                  Publish
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Saved projects */}
        <div className={`rounded-xl ${panel} overflow-hidden`}>
          <button
            type="button"
            data-ocid="generator.projects.toggle"
            onClick={() => setShowProjects((s) => !s)}
            className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium ${
              isDark
                ? "text-[#E5E7EB] hover:bg-[#1F2937]"
                : "text-slate-700 hover:bg-slate-50"
            } transition-colors`}
          >
            <span className="flex items-center gap-2">
              <FolderOpen size={15} />
              Saved Projects
            </span>
            {showProjects ? (
              <ChevronUp size={14} className={muted} />
            ) : (
              <ChevronDown size={14} className={muted} />
            )}
          </button>

          {showProjects && (
            <div
              className={`border-t ${isDark ? "border-[#1F2937]" : "border-slate-100"}`}
            >
              {projectsLoading ? (
                <div
                  data-ocid="generator.projects.loading_state"
                  className={`px-4 py-6 text-sm text-center ${muted}`}
                >
                  <Loader2 size={16} className="animate-spin mx-auto mb-2" />
                  Loading projects...
                </div>
              ) : projects.length === 0 ? (
                <div
                  data-ocid="generator.projects.empty_state"
                  className={`px-4 py-6 text-sm text-center ${muted}`}
                >
                  No saved projects yet. Generate some code and save it!
                </div>
              ) : (
                <div data-ocid="generator.projects.list" className="divide-y">
                  {projects.map((p, i) => (
                    <div
                      data-ocid={`generator.projects.item.${i + 1}`}
                      key={p.id.toString()}
                      className={`flex items-center justify-between px-4 py-3 ${
                        isDark
                          ? "divide-[#1F2937] hover:bg-[#0B1220]"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <div>
                        <p
                          className={`text-sm font-medium ${
                            isDark ? "text-[#E5E7EB]" : "text-slate-800"
                          }`}
                        >
                          {p.name}
                        </p>
                        <p className={`text-xs ${muted}`}>
                          {new Date(
                            Number(p.createdAt) / 1_000_000,
                          ).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          data-ocid={`generator.projects.load_button.${i + 1}`}
                          size="sm"
                          variant="ghost"
                          onClick={() => loadProjectMutation.mutate(p.id)}
                          disabled={loadProjectMutation.isPending}
                          className={`text-xs h-7 px-2 ${
                            isDark
                              ? "text-[#38BDF8] hover:bg-[#1F2937]"
                              : "text-blue-600"
                          }`}
                        >
                          Load
                        </Button>
                        <Button
                          data-ocid={`generator.projects.delete_button.${i + 1}`}
                          size="sm"
                          variant="ghost"
                          onClick={() => deleteMutation.mutate(p.id)}
                          disabled={deleteMutation.isPending}
                          className="text-xs h-7 px-2 text-red-400 hover:text-red-500 hover:bg-red-500/10"
                        >
                          <Trash2 size={12} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Example prompts */}
        {!generatedCode && (
          <div className={`rounded-xl p-4 ${panel}`}>
            <p className={`text-xs font-medium mb-3 ${muted}`}>
              EXAMPLE PROMPTS
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "A minimalist portfolio for a UX designer",
                "E-commerce shop for handmade jewelry",
                "Restaurant landing page with menu",
                "Tech startup SaaS landing page",
                "Personal blog with dark theme",
                "Analytics dashboard with charts",
              ].map((ex) => (
                <button
                  key={ex}
                  type="button"
                  data-ocid="generator.example.button"
                  onClick={() => setPrompt(ex)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    isDark
                      ? "border-[#1F2937] text-[#94A3B8] hover:border-[#38BDF8] hover:text-[#38BDF8]"
                      : "border-slate-200 text-slate-500 hover:border-blue-400 hover:text-blue-600"
                  }`}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className={`text-center text-xs ${muted} py-4`}>
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#38BDF8] hover:underline"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
