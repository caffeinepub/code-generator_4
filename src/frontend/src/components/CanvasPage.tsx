import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Github,
  Heading1,
  Heading2,
  Image,
  LayoutGrid,
  Link,
  Minus,
  MousePointer,
  Palette,
  Plus,
  SlidersHorizontal,
  Square,
  Trash2,
  Type,
} from "lucide-react";
import {
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useTheme } from "../App";
import { generateCanvasCode } from "../lib/canvasCodeGenerator";
import CodePanel from "./CodePanel";

// ────────────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────────────
export type ElementType =
  | "heading"
  | "subheading"
  | "paragraph"
  | "button"
  | "input"
  | "divider"
  | "image"
  | "link-image"
  | "container"
  | "card";

export interface CanvasElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  style: Record<string, string>;
  href?: string;
  imageUrl?: string;
  action?: {
    type: "none" | "open-url" | "show-alert" | "scroll-to";
    value?: string;
  };
}

// ────────────────────────────────────────────────────────────────────
// Palette definition
// ────────────────────────────────────────────────────────────────────
const PALETTE_ITEMS: {
  type: ElementType;
  label: string;
  icon: React.ReactNode;
  defaultW: number;
  defaultH: number;
  defaultContent: string;
}[] = [
  {
    type: "heading",
    label: "Heading",
    icon: <Heading1 size={14} />,
    defaultW: 280,
    defaultH: 52,
    defaultContent: "Page Heading",
  },
  {
    type: "subheading",
    label: "Subheading",
    icon: <Heading2 size={14} />,
    defaultW: 220,
    defaultH: 40,
    defaultContent: "Section Title",
  },
  {
    type: "paragraph",
    label: "Paragraph",
    icon: <Type size={14} />,
    defaultW: 280,
    defaultH: 80,
    defaultContent: "Your text content goes here.",
  },
  {
    type: "button",
    label: "Button",
    icon: <Square size={14} />,
    defaultW: 120,
    defaultH: 40,
    defaultContent: "Click Me",
  },
  {
    type: "input",
    label: "Input Field",
    icon: <SlidersHorizontal size={14} />,
    defaultW: 220,
    defaultH: 40,
    defaultContent: "Placeholder text",
  },
  {
    type: "divider",
    label: "Divider",
    icon: <Minus size={14} />,
    defaultW: 300,
    defaultH: 2,
    defaultContent: "",
  },
  {
    type: "image",
    label: "Image",
    icon: <Image size={14} />,
    defaultW: 200,
    defaultH: 150,
    defaultContent: "https://picsum.photos/200/150",
  },
  {
    type: "link-image",
    label: "Link+Image",
    icon: <Link size={14} />,
    defaultW: 160,
    defaultH: 120,
    defaultContent: "https://picsum.photos/160/120",
  },
  {
    type: "container",
    label: "Container",
    icon: <LayoutGrid size={14} />,
    defaultW: 300,
    defaultH: 200,
    defaultContent: "",
  },
  {
    type: "card",
    label: "Card",
    icon: <CreditCard size={14} />,
    defaultW: 220,
    defaultH: 160,
    defaultContent: "Card Title",
  },
];

function defaultElement(
  type: ElementType,
  x: number,
  y: number,
): CanvasElement {
  const def = PALETTE_ITEMS.find((p) => p.type === type)!;
  return {
    id: `el-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    x,
    y,
    width: def.defaultW,
    height: def.defaultH,
    content: def.defaultContent,
    style: {},
    href: "",
    imageUrl: type === "link-image" ? def.defaultContent : undefined,
    action: type === "button" ? { type: "none" } : undefined,
  };
}

// ────────────────────────────────────────────────────────────────────
// Canvas element renderer
// ────────────────────────────────────────────────────────────────────
function ElementRenderer({
  el,
  isEditing,
  onDoubleClick,
  onContentChange,
  onFinishEdit,
}: {
  el: CanvasElement;
  isEditing: boolean;
  onDoubleClick: () => void;
  onContentChange: (v: string) => void;
  onFinishEdit: () => void;
}) {
  const editInputRef = useRef<HTMLInputElement>(null);
  const editTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
      editTextareaRef.current?.focus();
    }
  }, [isEditing]);

  const inner = () => {
    switch (el.type) {
      case "heading":
        return isEditing ? (
          <input
            ref={editInputRef}
            value={el.content}
            onChange={(e) => onContentChange(e.target.value)}
            onBlur={onFinishEdit}
            onKeyDown={(e) => e.key === "Enter" && onFinishEdit()}
            className="outline-none w-full bg-transparent font-bold text-2xl"
            style={el.style}
          />
        ) : (
          <h1
            className="font-bold text-2xl leading-tight select-none"
            style={el.style}
          >
            {el.content}
          </h1>
        );
      case "subheading":
        return isEditing ? (
          <input
            ref={editInputRef}
            value={el.content}
            onChange={(e) => onContentChange(e.target.value)}
            onBlur={onFinishEdit}
            onKeyDown={(e) => e.key === "Enter" && onFinishEdit()}
            className="outline-none w-full bg-transparent font-semibold text-lg"
            style={el.style}
          />
        ) : (
          <h2
            className="font-semibold text-lg leading-tight select-none"
            style={el.style}
          >
            {el.content}
          </h2>
        );
      case "paragraph":
        return isEditing ? (
          <textarea
            ref={editTextareaRef}
            value={el.content}
            onChange={(e) => onContentChange(e.target.value)}
            onBlur={onFinishEdit}
            className="outline-none w-full h-full resize-none bg-transparent text-sm"
            style={el.style}
          />
        ) : (
          <p className="text-sm leading-relaxed select-none" style={el.style}>
            {el.content}
          </p>
        );
      case "button": {
        const actionLabel =
          el.action?.type === "open-url"
            ? " 🔗"
            : el.action?.type === "show-alert"
              ? " 💬"
              : el.action?.type === "scroll-to"
                ? " ⬇"
                : el.href
                  ? " 🔗"
                  : "";
        // Merge class defaults with el.style
        const btnBaseStyle: React.CSSProperties = {
          background: "#3B82F6",
          color: "#fff",
          ...el.style,
        };
        return (
          <button
            type="button"
            className="w-full h-full rounded-md font-medium text-sm select-none cursor-default"
            style={btnBaseStyle}
            onDoubleClick={onDoubleClick}
          >
            {isEditing ? (
              <input
                ref={editInputRef}
                value={el.content}
                onChange={(e) => onContentChange(e.target.value)}
                onBlur={onFinishEdit}
                onKeyDown={(e) => e.key === "Enter" && onFinishEdit()}
                className="outline-none bg-transparent text-center w-full"
              />
            ) : (
              <span>
                {el.content}
                <span className="opacity-70 text-xs">{actionLabel}</span>
              </span>
            )}
          </button>
        );
      }
      case "input":
        return (
          <input
            type="text"
            placeholder={el.content}
            readOnly={!isEditing}
            onChange={(e) => isEditing && onContentChange(e.target.value)}
            onBlur={onFinishEdit}
            className="w-full h-full px-3 text-sm border border-gray-300 rounded-md bg-white text-gray-700 select-none"
            style={el.style}
          />
        );
      case "divider":
        return (
          <hr
            className="w-full border-t border-gray-400 select-none"
            style={el.style}
          />
        );
      case "image":
        return (
          <img
            src={el.content}
            alt="canvas element"
            className="w-full h-full object-cover rounded select-none"
            style={el.style}
            draggable={false}
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='150'%3E%3Crect width='200' height='150' fill='%23374151'/%3E%3Ctext x='50%25' y='50%25' fill='%239CA3AF' text-anchor='middle' dy='.3em' font-size='13' font-family='system-ui'%3EImage%3C/text%3E%3C/svg%3E";
            }}
          />
        );
      case "link-image":
        return (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <img
              src={el.imageUrl || el.content}
              alt={el.href || "link"}
              className="max-w-full max-h-full object-cover rounded select-none"
              draggable={false}
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='120'%3E%3Crect width='160' height='120' fill='%23374151'/%3E%3Ctext x='50%25' y='45%25' fill='%239CA3AF' text-anchor='middle' dy='.3em' font-size='12' font-family='system-ui'%3EImage Link%3C/text%3E%3C/svg%3E";
              }}
            />
            {el.href && (
              <span className="text-[10px] text-blue-400 truncate w-full text-center mt-1 select-none">
                {el.href}
              </span>
            )}
          </div>
        );
      case "container":
        return (
          <div
            className="w-full h-full rounded-lg border-2 border-dashed border-gray-400 flex items-center justify-center"
            style={el.style}
          >
            <span className="text-xs text-gray-400 select-none">Container</span>
          </div>
        );
      case "card":
        return (
          <div
            className="w-full h-full rounded-lg border border-gray-200 shadow-sm flex flex-col p-3"
            style={{
              background: el.style.backgroundColor ?? "#ffffff",
              color: el.style.color ?? "inherit",
              ...el.style,
            }}
          >
            <div className="h-16 rounded bg-gradient-to-br from-blue-400 to-purple-600 mb-2" />
            <p className="text-sm font-semibold select-none">{el.content}</p>
            <p className="text-xs text-gray-400 select-none mt-1">
              Card description text
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="w-full h-full"
      onDoubleClick={onDoubleClick}
      onKeyDown={() => {}}
    >
      {inner()}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────
// Color picker helper — small swatch + hex label
// ────────────────────────────────────────────────────────────────────
function ColorPicker({
  label,
  value,
  onChange,
  isDark,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
  isDark: boolean;
}) {
  const muted = isDark ? "text-[#94A3B8]" : "text-slate-500";
  const displayVal = value || "#000000";
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <span className={`text-xs font-medium ${muted} whitespace-nowrap`}>
        {label}
      </span>
      <div className="relative flex items-center gap-1">
        <input
          type="color"
          value={displayVal}
          onChange={(e) => onChange(e.target.value)}
          className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0 overflow-hidden"
          style={{ padding: 0, border: "none", borderRadius: 4 }}
          title={label}
        />
        <span
          className={`text-[10px] font-mono ${muted}`}
          style={{ minWidth: "3.5rem" }}
        >
          {value || "default"}
        </span>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────
// Main CanvasPage
// ────────────────────────────────────────────────────────────────────
export default function CanvasPage({
  onOpenGitPublish,
}: {
  onOpenGitPublish: (p: {
    html: string;
    css: string;
    js: string;
    projectName: string;
  }) => void;
}) {
  const { isDark } = useTheme();
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showCodePanel, setShowCodePanel] = useState(false);

  const dragging = useRef<{
    elId: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizing = useRef<{
    elId: string;
    corner: string;
    startX: number;
    startY: number;
    origW: number;
    origH: number;
    origX: number;
    origY: number;
  } | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Live code generation
  const code = generateCanvasCode(elements);

  const selectedEl = elements.find((e) => e.id === selectedId) ?? null;

  // ── Element mutations ──────────────────────────────────────────────────────────────────
  const updateElement = useCallback(
    (id: string, patch: Partial<CanvasElement>) => {
      setElements((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...patch } : e)),
      );
    },
    [],
  );

  const updateStyle = useCallback(
    (id: string, styleKey: string, value: string) => {
      setElements((prev) =>
        prev.map((e) =>
          e.id === id ? { ...e, style: { ...e.style, [styleKey]: value } } : e,
        ),
      );
    },
    [],
  );

  const deleteSelected = useCallback(() => {
    if (!selectedId) return;
    setElements((prev) => prev.filter((e) => e.id !== selectedId));
    setSelectedId(null);
    setEditingId(null);
  }, [selectedId]);

  const addElement = useCallback(
    (type: ElementType, cx?: number, cy?: number) => {
      const canvas = canvasRef.current;
      const rect = canvas?.getBoundingClientRect();
      const def = PALETTE_ITEMS.find((p) => p.type === type)!;
      const x =
        cx !== undefined ? cx : rect ? rect.width / 2 - def.defaultW / 2 : 80;
      const y =
        cy !== undefined ? cy : rect ? rect.height / 2 - def.defaultH / 2 : 80;
      const el = defaultElement(
        type,
        Math.max(0, Math.round(x)),
        Math.max(0, Math.round(y)),
      );
      setElements((prev) => [...prev, el]);
      setSelectedId(el.id);
      return el;
    },
    [],
  );

  // ── Keyboard: delete selected ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (editingId) return;
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId)
        deleteSelected();
      if (e.key === "Escape") {
        setSelectedId(null);
        setEditingId(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedId, editingId, deleteSelected]);

  // ── Pointer events for DRAG / RESIZE ─────────────────────────────────────────────────
  const onElementPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>, el: CanvasElement) => {
      if (editingId === el.id) return;
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      setSelectedId(el.id);
      dragging.current = {
        elId: el.id,
        startX: e.clientX,
        startY: e.clientY,
        origX: el.x,
        origY: el.y,
      };
    },
    [editingId],
  );

  const onElementPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!dragging.current) return;
      const dx = e.clientX - dragging.current.startX;
      const dy = e.clientY - dragging.current.startY;
      updateElement(dragging.current.elId, {
        x: Math.max(0, dragging.current.origX + dx),
        y: Math.max(0, dragging.current.origY + dy),
      });
    },
    [updateElement],
  );

  const onElementPointerUp = useCallback(() => {
    dragging.current = null;
  }, []);

  const onResizePointerDown = useCallback(
    (
      e: ReactPointerEvent<HTMLDivElement>,
      el: CanvasElement,
      corner: string,
    ) => {
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      resizing.current = {
        elId: el.id,
        corner,
        startX: e.clientX,
        startY: e.clientY,
        origW: el.width,
        origH: el.height,
        origX: el.x,
        origY: el.y,
      };
    },
    [],
  );

  const _onResizePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!resizing.current) return;
      const { corner, startX, startY, origW, origH, origX, origY, elId } =
        resizing.current;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      let newW = origW;
      let newH = origH;
      let newX = origX;
      let newY = origY;
      if (corner.includes("e")) newW = Math.max(40, origW + dx);
      if (corner.includes("s")) newH = Math.max(20, origH + dy);
      if (corner.includes("w")) {
        newW = Math.max(40, origW - dx);
        newX = origX + (origW - newW);
      }
      if (corner.includes("n")) {
        newH = Math.max(20, origH - dy);
        newY = origY + (origH - newH);
      }
      updateElement(elId, { width: newW, height: newH, x: newX, y: newY });
    },
    [updateElement],
  );

  const _onResizePointerUp = useCallback(() => {
    resizing.current = null;
  }, []);

  // ── Palette drag-to-canvas ───────────────────────────────────────────────────────────
  const onCanvasDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const typeStr = e.dataTransfer.getData("element-type") as ElementType;
      if (!typeStr) return;
      const rect = canvasRef.current!.getBoundingClientRect();
      const def = PALETTE_ITEMS.find((p) => p.type === typeStr)!;
      addElement(
        typeStr,
        e.clientX - rect.left - def.defaultW / 2,
        e.clientY - rect.top - def.defaultH / 2,
      );
    },
    [addElement],
  );

  const onCanvasDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  }, []);

  // ── Canvas click to deselect ─────────────────────────────────────────────────────────
  const onCanvasPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.target === canvasRef.current) {
        setSelectedId(null);
        setEditingId(null);
      }
    },
    [],
  );

  // ── UI helpers ──────────────────────────────────────────────────────────────────────
  const sidebarCls = isDark
    ? "bg-[#0F1623] border-r border-[#1F2937]"
    : "bg-white border-r border-slate-200";
  const panelCls = isDark
    ? "bg-[#0F1623] border-l border-[#1F2937]"
    : "bg-white border-l border-slate-200";
  const muted = isDark ? "text-[#94A3B8]" : "text-slate-500";
  const inputCls = isDark ? "bg-[#0B1220] border-[#1F2937] text-[#E5E7EB]" : "";

  const RESIZE_HANDLE_SIZE = 8;
  const RESIZE_HANDLE_HALF = RESIZE_HANDLE_SIZE / 2;

  const CORNERS: { key: string; style: React.CSSProperties; cursor: string }[] =
    [
      {
        key: "nw",
        style: { top: -RESIZE_HANDLE_HALF, left: -RESIZE_HANDLE_HALF },
        cursor: "nw-resize",
      },
      {
        key: "ne",
        style: { top: -RESIZE_HANDLE_HALF, right: -RESIZE_HANDLE_HALF },
        cursor: "ne-resize",
      },
      {
        key: "se",
        style: { bottom: -RESIZE_HANDLE_HALF, right: -RESIZE_HANDLE_HALF },
        cursor: "se-resize",
      },
      {
        key: "sw",
        style: { bottom: -RESIZE_HANDLE_HALF, left: -RESIZE_HANDLE_HALF },
        cursor: "sw-resize",
      },
    ];

  return (
    <div className="flex flex-1 overflow-hidden" style={{ minHeight: 0 }}>
      {/* Left Palette Sidebar — desktop */}
      <aside
        className={`hidden md:flex flex-col w-[180px] shrink-0 overflow-y-auto ${sidebarCls}`}
        aria-label="Element palette"
      >
        <div
          className={`px-3 pt-3 pb-2 text-[10px] font-semibold tracking-widest uppercase ${muted}`}
        >
          Elements
        </div>
        <div className="px-2 flex flex-col gap-1 pb-3">
          {PALETTE_ITEMS.map((item) => (
            <button
              key={item.type}
              type="button"
              data-ocid={`canvas.palette.${item.type}.button`}
              draggable
              onDragStart={(e) =>
                e.dataTransfer.setData("element-type", item.type)
              }
              onClick={() => addElement(item.type)}
              className={`flex items-center gap-2 px-2.5 py-2 rounded-md cursor-pointer text-[13px] select-none w-full text-left ${
                isDark
                  ? "text-[#94A3B8] hover:bg-[#1F2937] hover:text-[#E5E7EB]"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Center Canvas */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Mobile palette strip */}
        <div
          className={`md:hidden flex items-center gap-1 px-2 py-2 overflow-x-auto border-b ${
            isDark
              ? "bg-[#0F1623] border-[#1F2937]"
              : "bg-white border-slate-200"
          }`}
        >
          {PALETTE_ITEMS.map((item) => (
            <button
              key={item.type}
              type="button"
              data-ocid={`canvas.palette.mobile.${item.type}.button`}
              onClick={() => addElement(item.type)}
              className={`flex items-center gap-1 px-2 py-1.5 rounded text-[11px] shrink-0 ${
                isDark
                  ? "bg-[#1F2937] text-[#94A3B8]"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {item.icon}
              <span className="hidden xs:block">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Canvas toolbar */}
        <div
          className={`flex items-center gap-2 px-3 py-1.5 border-b ${
            isDark
              ? "bg-[#111827] border-[#1F2937]"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          <MousePointer size={13} className={muted} />
          <span className={`text-xs ${muted} hidden sm:block`}>
            Click to select · Double-click to edit · Delete to remove
          </span>
          <div className="flex-1" />
          {selectedEl && (
            <Button
              data-ocid="canvas.delete_button"
              size="sm"
              variant="ghost"
              onClick={deleteSelected}
              className="h-7 px-2 text-red-400 hover:text-red-500 hover:bg-red-500/10 text-xs gap-1"
            >
              <Trash2 size={12} /> Delete
            </Button>
          )}
          <Button
            data-ocid="canvas.clear_button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setElements([]);
              setSelectedId(null);
            }}
            className={`h-7 px-2 text-xs ${isDark ? "text-[#94A3B8] hover:bg-[#1F2937]" : "text-slate-500"}`}
          >
            Clear
          </Button>
          <Button
            data-ocid="canvas.publish.button"
            size="sm"
            onClick={() =>
              onOpenGitPublish({
                html: code.html,
                css: code.css,
                js: code.js,
                projectName: "my-canvas",
              })
            }
            className="h-7 px-3 text-xs bg-[#3B82F6] hover:bg-[#2563EB] text-white gap-1"
          >
            <Github size={12} /> Publish
          </Button>
          <Button
            data-ocid="canvas.code_panel.toggle"
            size="sm"
            variant="ghost"
            onClick={() => setShowCodePanel((s) => !s)}
            className={`h-7 px-2 text-xs gap-1 md:hidden ${
              isDark ? "text-[#94A3B8] hover:bg-[#1F2937]" : "text-slate-500"
            }`}
          >
            {showCodePanel ? (
              <ChevronRight size={12} />
            ) : (
              <ChevronLeft size={12} />
            )}
            Code
          </Button>
        </div>

        {/* Canvas + inline right panel on mobile */}
        <div className="flex flex-1 overflow-hidden" style={{ minHeight: 0 }}>
          {/* Actual canvas */}
          <div
            ref={canvasRef}
            data-ocid="canvas.canvas_target"
            className={`flex-1 relative overflow-auto canvas-grid no-select ${
              isDark ? "bg-[#0B1220]" : "bg-white"
            }`}
            style={{ minHeight: 600, touchAction: "none" }}
            onPointerDown={onCanvasPointerDown}
            onDrop={onCanvasDrop}
            onDragOver={onCanvasDragOver}
          >
            {elements.length === 0 && (
              <div
                data-ocid="canvas.empty_state"
                className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-none ${
                  isDark ? "text-[#1F2937]" : "text-slate-200"
                }`}
              >
                <Plus size={48} strokeWidth={1} />
                <p className="text-sm mt-2">
                  Drag elements from the palette or click to add
                </p>
              </div>
            )}

            {elements.map((el, elIndex) => {
              const isSelected = selectedId === el.id;
              const isEditing = editingId === el.id;
              return (
                <div
                  key={el.id}
                  data-ocid={`canvas.element.item.${elIndex + 1}`}
                  style={{
                    position: "absolute",
                    left: el.x,
                    top: el.y,
                    width: el.width,
                    height: el.height,
                    outline: isSelected
                      ? "2px solid #38BDF8"
                      : isEditing
                        ? "2px solid #F472B6"
                        : "none",
                    outlineOffset: 1,
                    zIndex: isSelected ? 10 : 1,
                    userSelect: isEditing ? "text" : "none",
                    cursor: isEditing ? "text" : "move",
                  }}
                  onPointerDown={(e) => onElementPointerDown(e, el)}
                  onPointerMove={onElementPointerMove}
                  onPointerUp={onElementPointerUp}
                >
                  {/* Delete badge */}
                  {isSelected && !isEditing && (
                    <button
                      type="button"
                      data-ocid="canvas.element.delete_button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => deleteSelected()}
                      style={{
                        position: "absolute",
                        top: -12,
                        right: -12,
                        zIndex: 20,
                      }}
                      className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] hover:bg-red-600"
                    >
                      &times;
                    </button>
                  )}

                  {/* Resize handles */}
                  {isSelected &&
                    !isEditing &&
                    CORNERS.map((c) => (
                      <div
                        key={c.key}
                        style={{
                          position: "absolute",
                          width: RESIZE_HANDLE_SIZE,
                          height: RESIZE_HANDLE_SIZE,
                          background: "#38BDF8",
                          border: "1.5px solid white",
                          borderRadius: 2,
                          cursor: c.cursor,
                          zIndex: 20,
                          ...c.style,
                        }}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          onResizePointerDown(e, el, c.key);
                        }}
                      />
                    ))}

                  {/* Element content */}
                  <ElementRenderer
                    el={el}
                    isEditing={isEditing}
                    onDoubleClick={() => setEditingId(el.id)}
                    onContentChange={(v) =>
                      updateElement(el.id, { content: v })
                    }
                    onFinishEdit={() => setEditingId(null)}
                  />
                </div>
              );
            })}
          </div>

          {/* Right code panel — desktop always visible, mobile toggleable */}
          <div
            className={`${
              showCodePanel ? "flex" : "hidden"
            } md:flex flex-col w-[320px] shrink-0 overflow-hidden ${panelCls}`}
          >
            <div
              className={`px-3 py-2 border-b text-[11px] font-semibold tracking-widest uppercase ${
                isDark
                  ? "border-[#1F2937] text-[#94A3B8]"
                  : "border-slate-200 text-slate-400"
              }`}
            >
              Live Code
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              <CodePanel html={code.html} css={code.css} js={code.js} compact />
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────────
             Property Panel — shown for all selected elements
        ────────────────────────────────────────────────────────────── */}
        {selectedEl && (
          <div
            data-ocid="canvas.properties.panel"
            className={`shrink-0 border-t overflow-x-auto ${
              isDark
                ? "bg-[#0F1623] border-[#1F2937]"
                : "bg-white border-slate-200"
            }`}
          >
            {/* Header */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 border-b ${
                isDark
                  ? "border-[#1F2937] bg-[#111827]"
                  : "border-slate-100 bg-slate-50"
              }`}
            >
              <Palette size={12} className={muted} />
              <span
                className={`text-[10px] font-semibold uppercase tracking-widest ${muted}`}
              >
                Properties —{" "}
                <span className="capitalize">
                  {selectedEl.type.replace("-", " ")}
                </span>
              </span>
            </div>

            {/* Fields row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5">
              {/* ─── Color pickers — for all elements ─── */}
              <ColorPicker
                label="Background"
                value={selectedEl.style.backgroundColor ?? ""}
                onChange={(hex) =>
                  updateStyle(selectedEl.id, "backgroundColor", hex)
                }
                isDark={isDark}
              />

              {selectedEl.type !== "divider" &&
                selectedEl.type !== "image" &&
                selectedEl.type !== "link-image" && (
                  <ColorPicker
                    label="Text Color"
                    value={selectedEl.style.color ?? ""}
                    onChange={(hex) => updateStyle(selectedEl.id, "color", hex)}
                    isDark={isDark}
                  />
                )}

              {/* Separator */}
              <div
                className={`w-px h-5 shrink-0 ${
                  isDark ? "bg-[#1F2937]" : "bg-slate-200"
                }`}
              />

              {/* ─── Link URL — for all elements ─── */}
              {selectedEl.type !== "link-image" && (
                <>
                  <span
                    className={`text-xs font-medium ${muted} shrink-0 flex items-center gap-1`}
                  >
                    <Link size={11} /> Link URL:
                  </span>
                  <Input
                    data-ocid="canvas.element.href.input"
                    size={1}
                    value={selectedEl.href ?? ""}
                    onChange={(e) =>
                      updateElement(selectedEl.id, { href: e.target.value })
                    }
                    placeholder="https://example.com"
                    className={`w-44 h-7 text-xs ${inputCls}`}
                  />
                </>
              )}

              {/* ─── Button-specific: action dropdown + value ─── */}
              {selectedEl.type === "button" && (
                <>
                  <div
                    className={`w-px h-5 shrink-0 ${
                      isDark ? "bg-[#1F2937]" : "bg-slate-200"
                    }`}
                  />
                  <span className={`text-xs font-medium ${muted} shrink-0`}>
                    Action:
                  </span>
                  <select
                    data-ocid="canvas.button.action.select"
                    value={selectedEl.action?.type ?? "none"}
                    onChange={(e) =>
                      updateElement(selectedEl.id, {
                        action: {
                          type: e.target.value as
                            | "none"
                            | "open-url"
                            | "show-alert"
                            | "scroll-to",
                          value: "",
                        },
                      })
                    }
                    className={`h-7 text-xs rounded-md border px-2 pr-6 ${
                      isDark
                        ? "bg-[#0B1220] border-[#1F2937] text-[#E5E7EB]"
                        : "bg-white border-slate-300 text-slate-700"
                    }`}
                  >
                    <option value="none">None</option>
                    <option value="open-url">Open URL</option>
                    <option value="show-alert">Show Alert</option>
                    <option value="scroll-to">Scroll To</option>
                  </select>

                  {selectedEl.action?.type === "open-url" && (
                    <>
                      <span className={`text-xs font-medium ${muted} shrink-0`}>
                        Action URL:
                      </span>
                      <Input
                        data-ocid="canvas.button.action.input"
                        size={1}
                        value={selectedEl.action?.value ?? ""}
                        onChange={(e) =>
                          updateElement(selectedEl.id, {
                            action: { type: "open-url", value: e.target.value },
                          })
                        }
                        placeholder="https://example.com"
                        className={`w-40 h-7 text-xs ${inputCls}`}
                      />
                    </>
                  )}

                  {selectedEl.action?.type === "show-alert" && (
                    <>
                      <span className={`text-xs font-medium ${muted} shrink-0`}>
                        Message:
                      </span>
                      <Input
                        data-ocid="canvas.button.action.input"
                        size={1}
                        value={selectedEl.action?.value ?? ""}
                        onChange={(e) =>
                          updateElement(selectedEl.id, {
                            action: {
                              type: "show-alert",
                              value: e.target.value,
                            },
                          })
                        }
                        placeholder="Alert message text"
                        className={`w-40 h-7 text-xs ${inputCls}`}
                      />
                    </>
                  )}

                  {selectedEl.action?.type === "scroll-to" && (
                    <>
                      <span className={`text-xs font-medium ${muted} shrink-0`}>
                        Selector:
                      </span>
                      <Input
                        data-ocid="canvas.button.action.input"
                        size={1}
                        value={selectedEl.action?.value ?? ""}
                        onChange={(e) =>
                          updateElement(selectedEl.id, {
                            action: {
                              type: "scroll-to",
                              value: e.target.value,
                            },
                          })
                        }
                        placeholder="#section-id or .class-name"
                        className={`w-40 h-7 text-xs ${inputCls}`}
                      />
                    </>
                  )}
                </>
              )}

              {/* ─── Link-image specific fields ─── */}
              {selectedEl.type === "link-image" && (
                <>
                  <div
                    className={`w-px h-5 shrink-0 ${
                      isDark ? "bg-[#1F2937]" : "bg-slate-200"
                    }`}
                  />
                  <span className={`text-xs font-medium ${muted} shrink-0`}>
                    Image URL:
                  </span>
                  <Input
                    data-ocid="canvas.link_image.image_url.input"
                    size={1}
                    value={selectedEl.imageUrl ?? ""}
                    onChange={(e) =>
                      updateElement(selectedEl.id, {
                        imageUrl: e.target.value,
                        content: e.target.value,
                      })
                    }
                    placeholder="https://..."
                    className={`w-40 h-7 text-xs ${inputCls}`}
                  />
                  <span className={`text-xs font-medium ${muted} shrink-0`}>
                    Link URL:
                  </span>
                  <Input
                    data-ocid="canvas.link_image.href.input"
                    size={1}
                    value={selectedEl.href ?? ""}
                    onChange={(e) =>
                      updateElement(selectedEl.id, { href: e.target.value })
                    }
                    placeholder="https://..."
                    className={`w-40 h-7 text-xs ${inputCls}`}
                  />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
