import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Undo2,
  Redo2,
  Monitor,
  Smartphone,
  Tablet,
  ChevronDown,
  Check,
  Eye,
  MousePointer2,
  Maximize2,
  Minus,
  Plus,
  PanelLeftOpen,
  PanelRightOpen,
  Palette,
  ArrowUpRight,
  CheckCircle2,
  Save,
  Send,
  CloudCheck,
  Layers,
  ArrowLeft,
  Keyboard,
} from "lucide-react";
import { useStudio } from "./store";
import { Tool, Modal } from "./primitives";
import { Explorer } from "./explorer";
import { Inspector } from "./inspector";
import { Canvas } from "./email-canvas";
import { Laboratory } from "./laboratory";
import { validLink } from "@/lib/studio-model";
export function Workspace({
  search,
  setSearch,
  tab,
  setTab,
}: {
  search: string;
  setSearch: (s: string) => void;
  tab: string;
  setTab: (s: string) => void;
}) {
  const { state, dispatch, document, history, edit } = useStudio();
  const [selected, setSelected] = useState<string | null>("equipe-0-2");
  const [left, setLeft] = useState(true);
  const [right, setRight] = useState(true);
  const [device, setDevice] = useState("desktop");
  const [mode, setMode] = useState("edit");
  const [zoom, setZoom] = useState(85);
  const [lab, setLab] = useState(false);
  const [confirm, setConfirm] = useState<"publish" | "review" | null>(null);
  const [insertAt, setInsertAt] = useState<number | null>(null);
  const [notification, setNotification] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    if (window.matchMedia("(max-width: 960px)").matches) {
      setLeft(false);
      setRight(false);
    }
    if (window.matchMedia("(max-width: 640px)").matches) {
      setDevice("mobile");
      setZoom(Math.max(35, Math.min(100, ((window.innerWidth - 40) / 375) * 100)));
    }
  }, []);
  const changeZoom = useCallback((n: number) => setZoom(Math.max(35, Math.min(150, n))), []);
  const select = (id: string) => {
    setSelected(id);
    setRight(true);
    setInsertAt(null);
    if (window.matchMedia("(max-width: 960px)").matches) setLeft(false);
  };
  const insertion = (i: number) => {
    setInsertAt(i);
    setLeft(true);
    if (window.matchMedia("(max-width: 960px)").matches) setRight(false);
    setTab("biblioteca");
    setNotification(`Insira um componente na posição ${i + 1}.`);
  };
  const fit = () => {
    const el = window.document.querySelector(".canvas-workspace");
    const width = device === "mobile" ? 375 : device === "tablet" ? 520 : 600;
    setZoom(Math.min(100, Math.max(35, (((el?.clientWidth ?? 700) - 88) / width) * 100)));
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLeft(true);
        setTab("biblioteca");
        requestAnimationFrame(() =>
          window.document
            .querySelector<HTMLInputElement>('[aria-label="Buscar componentes"]')
            ?.focus(),
        );
        return;
      }
      if (typing) return;
      if (e.metaKey || e.ctrlKey) {
        if (e.key.toLowerCase() === "z") {
          e.preventDefault();
          dispatch({ type: e.shiftKey ? "redo" : "undo" });
        }
        if (e.key.toLowerCase() === "y") {
          e.preventDefault();
          dispatch({ type: "redo" });
        }
        if (e.key.toLowerCase() === "s") {
          e.preventDefault();
          dispatch({ type: "save" });
          setNotification("Rascunho salvo nesta sessão.");
        }
      }
      if (e.key === "Escape") {
        setSelected(null);
        setMode("edit");
        setLab(false);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [dispatch, setTab]);
  const preview = mode !== "edit";
  const clean = mode === "clean";
  const selectedBlock = document.blocks.find((b) => b.id === selected);
  const invalid = document.blocks.filter(
    (b) => (b.kind === "button" || b.kind === "secondary") && b.visible && !validLink(b.link),
  );
  return (
    <main
      className={`studio ${clean ? "studio-clean" : ""}`}
      data-testid={ready ? "studio-ready" : "studio-loading"}
    >
      <div className="document-toolbar">
        <div className="document-info">
          <div className="document-breadcrumb">
            <Link to="/catalogo">Modelos</Link>
            <span>/</span>
            <span>{document.purpose}</span>
          </div>
          <div className="document-name">
            <h1>{document.name}</h1>
            <span
              className={`status-badge status-${document.status === "Publicado" ? "published" : document.status === "Em revisão" ? "review" : "draft"}`}
            >
              {document.status}
            </span>
            <span className="version-label">v{document.version}</span>
          </div>
        </div>
        <div className="document-actions">
          <span className="save-state">
            <CloudCheck size={14} />
            {state.saved ? "Salvo nesta sessão" : "Alterações no rascunho"}
          </span>
          <button
            className="button save-button"
            onClick={() => {
              dispatch({ type: "save" });
              setNotification(
                "Rascunho salvo nesta sessão. Ao recarregar, os dados demonstrativos são restaurados.",
              );
            }}
          >
            <Save size={14} />
            <span>Salvar rascunho</span>
          </button>
          <button
            className="button secondary review-button"
            disabled={
              document.status === "Publicado" ||
              document.status === "Arquivado" ||
              document.status === "Em revisão"
            }
            onClick={() => setConfirm("review")}
          >
            <Send size={13} />
            <span>Enviar para revisão</span>
          </button>
          <button
            className="button primary"
            disabled={document.status === "Publicado" || document.status === "Arquivado"}
            onClick={() => setConfirm("publish")}
          >
            Publicar modelo
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
      <div className="editing-toolbar">
        <div className="toolbar-left">
          <div className="history-tools">
            <Tool
              label="Desfazer · Ctrl/Cmd + Z"
              disabled={history.past.length === 0}
              onClick={() => dispatch({ type: "undo" })}
            >
              <Undo2 size={16} />
            </Tool>
            <Tool
              label="Refazer · Ctrl/Cmd + Shift + Z"
              disabled={history.future.length === 0}
              onClick={() => dispatch({ type: "redo" })}
            >
              <Redo2 size={16} />
            </Tool>
          </div>
          <span className="toolbar-divider" />
          <div className="mode-tools">
            <button className={mode === "edit" ? "selected" : ""} onClick={() => setMode("edit")}>
              <MousePointer2 size={13} />
              Edição
            </button>
            <button
              className={mode === "preview" ? "selected" : ""}
              onClick={() => setMode("preview")}
            >
              <Eye size={14} />
              Prévia
            </button>
          </div>
          <Tool
            label="Visualização limpa"
            active={clean}
            onClick={() => setMode(clean ? "edit" : "clean")}
          >
            <Maximize2 size={15} />
          </Tool>
        </div>
        <div className="toolbar-center">
          <div className="device-tools">
            <Tool
              label="Visualizar desktop"
              active={device === "desktop"}
              onClick={() => setDevice("desktop")}
            >
              <Monitor size={16} />
            </Tool>
            <Tool
              label="Visualizar tablet"
              active={device === "tablet"}
              onClick={() => setDevice("tablet")}
            >
              <Tablet size={15} />
            </Tool>
            <Tool
              label="Visualizar celular"
              active={device === "mobile"}
              onClick={() => setDevice("mobile")}
            >
              <Smartphone size={15} />
            </Tool>
          </div>
          <span className="toolbar-divider" />
          <div className="zoom-tools">
            <Tool label="Diminuir zoom" onClick={() => changeZoom(zoom - 10)}>
              <Minus size={13} />
            </Tool>
            <select
              aria-label="Zoom do canvas"
              value={Math.round(zoom)}
              onChange={(e) => changeZoom(Number(e.target.value))}
            >
              {Array.from(new Set([50, 65, 75, 85, 100, 125, 150, Math.round(zoom)]))
                .sort((a, b) => a - b)
                .map((n) => (
                  <option key={n} value={n}>
                    {n}%
                  </option>
                ))}
            </select>
            <Tool label="Aumentar zoom" onClick={() => changeZoom(zoom + 10)}>
              <Plus size={13} />
            </Tool>
            <Tool label="Ajustar à área" onClick={fit}>
              <Maximize2 size={14} />
            </Tool>
          </div>
        </div>
        <div className="toolbar-right">
          <button className="lab-trigger" onClick={() => setLab(true)}>
            <Palette size={15} />
            <span>Laboratório de cores</span>
            <span className="lab-colors">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
      <div
        className={`workspace-grid ${!left ? "left-collapsed" : ""} ${!right ? "right-collapsed" : ""} ${preview ? "preview-mode" : ""}`}
      >
        {!preview && left && (
          <Explorer
            selected={selected}
            onSelect={select}
            onClose={() => setLeft(false)}
            insertAt={insertAt}
            search={search}
            setSearch={setSearch}
            tab={tab}
            setTab={setTab}
          />
        )}
        <div className="canvas-column">
          <div className="canvas-topline">
            <div>
              {(!left || preview) && (
                <Tool
                  label="Abrir biblioteca"
                  onClick={() => {
                    setLeft(true);
                    if (window.matchMedia("(max-width: 960px)").matches) setRight(false);
                    setMode("edit");
                  }}
                >
                  <PanelLeftOpen size={16} />
                </Tool>
              )}
              <span className="canvas-name">
                <span className="document-dot" />
                {document.name}
              </span>
            </div>
            <div>
              <span>{preview ? "Sem controles de edição" : "E-mail estruturado"}</span>
              {(!right || preview) && (
                <Tool
                  label="Abrir propriedades"
                  onClick={() => {
                    setRight(true);
                    if (window.matchMedia("(max-width: 960px)").matches) setLeft(false);
                    setMode("edit");
                  }}
                >
                  <PanelRightOpen size={16} />
                </Tool>
              )}
            </div>
          </div>
          <Canvas
            doc={document}
            selected={selectedBlock ? selected : null}
            onSelect={select}
            onEdit={edit}
            onInsert={insertion}
            zoom={zoom}
            setZoom={changeZoom}
            device={device}
            preview={preview}
            clean={clean}
          />
          {preview && (
            <div className="preview-floating">
              <Eye size={14} />
              {clean ? "Visualização limpa" : "Pré-visualização"}
              <button onClick={() => setMode("edit")}>
                <ArrowLeft size={13} />
                Voltar à edição
              </button>
            </div>
          )}
        </div>
        {!preview && right && (
          <Inspector
            selected={selectedBlock ? selected : null}
            onClose={() => setRight(false)}
            onSelect={select}
          />
        )}
      </div>
      <footer className="studio-statusbar">
        <span>
          <span className="compat-dot" />
          Estúdio pronto para criar<span className="footer-separator">/</span>
          {document.blocks.length} componentes
        </span>
        <span>
          {selectedBlock && mode === "edit"
            ? `${selectedBlock.name} selecionado`
            : "Uma construção feita em conjunto."}
        </span>
        <span>
          <Keyboard size={12} />⌘ / Ctrl Z para desfazer<span className="footer-separator">·</span>
          Protótipo interativo
        </span>
      </footer>
      {notification && (
        <div className="notification" role="status">
          <CheckCircle2 size={17} />
          <span>{notification}</span>
          <button aria-label="Fechar aviso" onClick={() => setNotification("")}>
            ×
          </button>
        </div>
      )}
      <Laboratory open={lab} onOpenChange={setLab} />
      <Modal
        open={confirm !== null}
        onOpenChange={(v) => !v && setConfirm(null)}
        title={confirm === "publish" ? "Publicar esta versão?" : "Enviar para revisão?"}
        description={
          confirm === "publish"
            ? "Uma versão identificável será preservada. Alterações futuras criarão um novo rascunho."
            : "O modelo passará ao estado Em revisão. Esta ação é demonstrativa e não notifica pessoas."
        }
      >
        <div className="publish-summary">
          <Layers size={22} />
          <div>
            <strong>{document.name}</strong>
            <span>
              Versão {document.version} · {document.purpose} ·{" "}
              {document.blocks.filter((b) => b.visible).length} componentes visíveis
            </span>
          </div>
        </div>
        {invalid.length > 0 && (
          <p className="field-error">
            Corrija os links de {invalid.map((b) => b.name).join(", ")} antes de publicar.
          </p>
        )}
        <p className="publication-note">
          Publicação local do protótipo. Nenhuma mensagem será enviada e nenhuma integração externa
          será alterada.
        </p>
        <div className="modal-actions">
          <button className="button secondary" onClick={() => setConfirm(null)}>
            Continuar editando
          </button>
          <button
            className="button primary"
            disabled={invalid.length > 0}
            onClick={() => {
              dispatch({ type: confirm === "publish" ? "publish" : "review" });
              setNotification(
                confirm === "publish"
                  ? `Versão ${document.version} publicada neste protótipo.`
                  : "Modelo em revisão neste protótipo.",
              );
              setConfirm(null);
            }}
          >
            <Check size={14} />
            {confirm === "publish" ? "Confirmar publicação" : "Confirmar revisão"}
          </button>
        </div>
      </Modal>
    </main>
  );
}
