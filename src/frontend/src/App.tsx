import { Toaster } from "@/components/ui/sonner";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import CanvasPage from "./components/CanvasPage";
import ChatbotWidget from "./components/ChatbotWidget";
import GeneratorPage from "./components/GeneratorPage";
import GitPublishModal from "./components/GitPublishModal";
import NavBar from "./components/NavBar";

type Page = "generator" | "canvas";

interface ThemeContextValue {
  isDark: boolean;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  isDark: true,
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

interface GeneratedCode {
  html: string;
  css: string;
  js: string;
}

interface GitPublishData {
  html: string;
  css: string;
  js: string;
  projectName: string;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const stored = localStorage.getItem("cg-theme");
    return stored !== null ? stored === "dark" : true;
  });
  const [activePage, setActivePage] = useState<Page>("generator");
  const [gitPublishOpen, setGitPublishOpen] = useState(false);
  const [gitPublishData, setGitPublishData] = useState<GitPublishData>({
    html: "",
    css: "",
    js: "",
    projectName: "my-project",
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    localStorage.setItem("cg-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);

  const openGitPublish = useCallback((data?: Partial<GitPublishData>) => {
    if (data) setGitPublishData((prev) => ({ ...prev, ...data }));
    setGitPublishOpen(true);
  }, []);

  const handleGeneratedCode = useCallback(
    (code: GeneratedCode, name: string) => {
      setGitPublishData({
        html: code.html,
        css: code.css,
        js: code.js,
        projectName: name,
      });
    },
    [],
  );

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <div
        className={`min-h-screen flex flex-col ${
          isDark
            ? "bg-gradient-to-br from-[#0B0F14] to-[#0F172A] text-[#E5E7EB]"
            : "bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900"
        }`}
      >
        <NavBar
          activePage={activePage}
          onPageChange={setActivePage}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenGitPublish={() => openGitPublish()}
        />
        <main className="flex-1 flex flex-col overflow-hidden">
          {activePage === "generator" ? (
            <GeneratorPage
              onCodeGenerated={handleGeneratedCode}
              onOpenGitPublish={openGitPublish}
            />
          ) : (
            <CanvasPage onOpenGitPublish={openGitPublish} />
          )}
        </main>
        <ChatbotWidget />
        <GitPublishModal
          open={gitPublishOpen}
          onClose={() => setGitPublishOpen(false)}
          html={gitPublishData.html}
          css={gitPublishData.css}
          js={gitPublishData.js}
          projectName={gitPublishData.projectName}
        />
        <Toaster position="bottom-left" richColors />
      </div>
    </ThemeContext.Provider>
  );
}
