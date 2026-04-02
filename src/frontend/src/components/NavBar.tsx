import { Button } from "@/components/ui/button";
import { Code2, Github, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

type Page = "generator" | "canvas";

interface NavBarProps {
  activePage: Page;
  onPageChange: (page: Page) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenGitPublish: () => void;
}

export default function NavBar({
  activePage,
  onPageChange,
  isDark,
  onToggleTheme,
  onOpenGitPublish,
}: NavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // suppress unused import warning - Code2 used as fallback icon reference
  void Code2;

  const navBase = isDark
    ? "bg-gradient-to-r from-[#0F1623] to-[#111827] border-b border-[#1F2937]"
    : "bg-white border-b border-slate-200 shadow-sm";

  const tabActive = isDark
    ? "text-[#38BDF8] border-b-2 border-[#38BDF8]"
    : "text-blue-600 border-b-2 border-blue-600";
  const tabInactive = isDark
    ? "text-[#94A3B8] hover:text-[#E5E7EB] border-b-2 border-transparent"
    : "text-slate-500 hover:text-slate-800 border-b-2 border-transparent";

  return (
    <header className={`${navBase} sticky top-0 z-50`}>
      <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`w-8 h-8 rounded-md flex items-center justify-center text-sm font-bold font-mono ${
              isDark
                ? "bg-[#38BDF8]/20 text-[#38BDF8]"
                : "bg-blue-100 text-blue-600"
            }`}
          >
            &lt;/&gt;
          </div>
          <span
            className={`font-semibold text-[15px] tracking-tight hidden sm:block ${
              isDark ? "text-[#E5E7EB]" : "text-slate-900"
            }`}
          >
            Code Generator
          </span>
        </div>

        {/* Desktop nav tabs */}
        <nav
          className="hidden md:flex items-stretch h-14 gap-1"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            data-ocid="nav.generator.tab"
            onClick={() => onPageChange("generator")}
            className={`px-4 text-[14px] font-medium transition-colors ${
              activePage === "generator" ? tabActive : tabInactive
            }`}
          >
            Generator
          </button>
          <button
            type="button"
            data-ocid="nav.canvas.tab"
            onClick={() => onPageChange("canvas")}
            className={`px-4 text-[14px] font-medium transition-colors ${
              activePage === "canvas" ? tabActive : tabInactive
            }`}
          >
            My Canvas
          </button>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Theme toggle */}
          <button
            type="button"
            data-ocid="nav.theme.toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
              isDark
                ? "text-[#94A3B8] hover:text-[#38BDF8] hover:bg-[#1F2937]"
                : "text-slate-500 hover:text-blue-600 hover:bg-slate-100"
            }`}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Git Publish button */}
          <Button
            data-ocid="nav.git_publish.button"
            onClick={onOpenGitPublish}
            size="sm"
            className={`hidden sm:flex items-center gap-1.5 text-[13px] font-medium ${
              isDark
                ? "bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            <Github size={14} />
            <span>Publish to GitHub</span>
          </Button>

          {/* Mobile hamburger */}
          <button
            type="button"
            data-ocid="nav.mobile_menu.toggle"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            className={`md:hidden w-8 h-8 rounded-md flex items-center justify-center ${
              isDark
                ? "text-[#94A3B8] hover:bg-[#1F2937]"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t px-4 py-3 flex flex-col gap-1 ${
            isDark
              ? "bg-[#0F1623] border-[#1F2937]"
              : "bg-white border-slate-200"
          }`}
        >
          <button
            type="button"
            data-ocid="nav.mobile.generator.tab"
            onClick={() => {
              onPageChange("generator");
              setMobileMenuOpen(false);
            }}
            className={`text-left px-3 py-2 rounded-md text-[14px] font-medium transition-colors ${
              activePage === "generator"
                ? isDark
                  ? "bg-[#1F2937] text-[#38BDF8]"
                  : "bg-blue-50 text-blue-600"
                : isDark
                  ? "text-[#94A3B8] hover:bg-[#1F2937]"
                  : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            Generator
          </button>
          <button
            type="button"
            data-ocid="nav.mobile.canvas.tab"
            onClick={() => {
              onPageChange("canvas");
              setMobileMenuOpen(false);
            }}
            className={`text-left px-3 py-2 rounded-md text-[14px] font-medium transition-colors ${
              activePage === "canvas"
                ? isDark
                  ? "bg-[#1F2937] text-[#38BDF8]"
                  : "bg-blue-50 text-blue-600"
                : isDark
                  ? "text-[#94A3B8] hover:bg-[#1F2937]"
                  : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            My Canvas
          </button>
          <button
            type="button"
            data-ocid="nav.mobile.git_publish.button"
            onClick={() => {
              onOpenGitPublish();
              setMobileMenuOpen(false);
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-[14px] font-medium mt-1 ${
              isDark ? "bg-[#3B82F6] text-white" : "bg-blue-600 text-white"
            }`}
          >
            <Github size={14} />
            Publish to GitHub
          </button>
        </div>
      )}
    </header>
  );
}
