import { useEffect, useRef, type CSSProperties } from "react";
import {
  GripVertical,
  Plus,
  Copy,
  Trash2,
  ArrowUp,
  ArrowDown,
  ShieldCheck,
  ArrowRight,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { type StudioDocument, type Block, themeColors, moveBlock } from "@/lib/studio-model";
import { Spectrum, Tool } from "./primitives";
export function BlockContent({ block: b, doc }: { block: Block; doc: StudioDocument }) {
  const colors = themeColors[doc.theme];
  switch (b.kind) {
    case "header":
      return (
        <div className="email-header">
          <Spectrum />
          <div className="email-brand">{b.text}</div>
          <div className="email-tagline">{b.subtext}</div>
        </div>
      );
    case "signature":
      return (
        <>
          <div className="product-eyebrow">UM NOVO COMEÇO, EM CONJUNTO</div>
          <div className="email-product">{b.text}</div>
          <div className="email-subtext">{b.subtext}</div>
        </>
      );
    case "editorial":
      return (
        <>
          <div className="editorial-title">{b.text}</div>
          {b.subtext && <p className="editorial-subtext">{b.subtext}</p>}
        </>
      );
    case "invite":
      return (
        <>
          <div className="invite-eyebrow">
            <span className="invite-icon">
              <Mail size={17} />
            </span>{" "}
            CONVITE DE EQUIPE<span className="invite-pill">Você foi convidado</span>
          </div>
          <div className="invite-team">{b.fields.team}</div>
          <div className="invite-grid">
            <span>Convidado por</span>
            <strong>{b.fields.inviter}</strong>
            <span>Seu acesso</span>
            <strong>{b.fields.access}</strong>
            <span>Válido até</span>
            <strong>{b.fields.expires}</strong>
          </div>
        </>
      );
    case "button":
    case "secondary":
      return (
        <>
          <span
            className={`email-cta ${b.kind === "secondary" ? "secondary-cta" : ""}`}
            style={{
              background:
                b.background || (b.kind === "button" ? doc.palette.primary : colors.surface),
              color: b.color || (b.kind === "button" ? colors.onPrimary : doc.palette.primary),
              borderRadius: b.radius,
            }}
          >
            {b.text}
            <ArrowRight size={17} />
          </span>
          {b.kind === "button" && (
            <div className="cta-note">Um novo espaço para construir juntos.</div>
          )}
        </>
      );
    case "security":
      return (
        <div className="security-content">
          <ShieldCheck size={20} />
          <div>
            {b.text}
            {b.subtext && <span>{b.subtext}</span>}
          </div>
        </div>
      );
    case "footer":
      return (
        <>
          <Spectrum />
          <div className="footer-title">{b.text}</div>
          <div className="footer-subtitle">{b.subtext}</div>
        </>
      );
    case "divider":
      return <hr style={{ borderColor: b.borderColor || colors.border }} />;
    case "columns":
      return (
        <div className="email-columns" style={{ gridTemplateColumns: `repeat(${b.columns},1fr)` }}>
          {Array.from({ length: b.columns }, (_, i) => (
            <div key={i}>
              <strong>{i === 0 ? b.text : b.subtext}</strong>
              <p>Ideias que se encontram para construir o próximo passo.</p>
            </div>
          ))}
        </div>
      );
    case "info":
      return (
        <>
          <strong>{b.text}</strong>
          <p className="email-subtext">{b.subtext}</p>
        </>
      );
    case "emblem":
      return (
        <div className="emblem-pending">
          {b.text}
          <small>{b.subtext}</small>
        </div>
      );
    case "graphic":
      return <Spectrum />;
    case "status":
      return (
        <div className="status-content">
          <CheckCircle2 size={18} />
          {b.text}
        </div>
      );
    case "support":
      return (
        <>
          <strong>{b.text}</strong>
          <p className="email-subtext">{b.subtext}</p>
        </>
      );
    default:
      return <div>{b.text}</div>;
  }
}
export function EmailDocument({
  doc,
  selected,
  onSelect,
  onEdit,
  onInsert,
  preview = false,
}: {
  doc: StudioDocument;
  selected?: string | null;
  onSelect?: (id: string) => void;
  onEdit?: (d: StudioDocument) => void;
  onInsert?: (index: number) => void;
  preview?: boolean;
}) {
  const c = themeColors[doc.theme];
  const styles = {
    "--email-bg": c.surface,
    "--email-text": c.text,
    "--email-muted": c.muted,
    "--email-border": c.border,
    "--email-soft": c.soft,
    "--email-primary": doc.palette.primary,
    "--email-detail": doc.palette.detail,
    "--email-secondary": doc.palette.secondary,
    "--presence-secondary": `${doc.palette.ratios[1]}%`,
    "--presence-primary": `${doc.palette.ratios[0]}%`,
    "--presence-detail": `${doc.palette.ratios[2] * 2}%`,
  } as CSSProperties;
  return (
    <div
      className={`email-document ${preview ? "email-preview" : ""}`}
      style={{ ...styles, background: c.surface, color: c.text }}
      data-testid="email-document"
    >
      {doc.blocks.map((b, index) => {
        if (!b.visible && preview) return null;
        const selectedHere = !preview && b.id === selected;
        const isEdge = b.kind === "header" || b.kind === "footer";
        const blockStyle: CSSProperties = {
          fontFamily: `${b.font}, ${b.font === "Georgia" ? "serif" : "sans-serif"}`,
          fontSize: b.size,
          fontWeight: b.weight,
          fontStyle: b.italic ? "italic" : "normal",
          color: b.color || c.text,
          background:
            b.kind === "button" || b.kind === "secondary"
              ? "transparent"
              : b.background ||
                (["invite", "info"].includes(b.kind)
                  ? `color-mix(in srgb, ${doc.palette.secondary} ${Math.min(100, doc.palette.ratios[1] * 2)}%, ${c.surface})`
                  : ["header", "footer"].includes(b.kind)
                    ? c.soft
                    : "transparent"),
          borderColor: b.borderColor || c.border,
          borderWidth: b.border,
          borderStyle: "solid",
          borderRadius: b.kind === "button" || b.kind === "secondary" ? 0 : b.radius,
          opacity: b.visible ? b.opacity / 100 : 0.3,
          textAlign: b.align,
          lineHeight: b.lineHeight,
          letterSpacing: b.letterSpacing,
          padding: b.padding,
          margin: `${b.margin}px ${isEdge ? b.margin : 36 + b.margin}px ${b.gap + b.margin}px`,
          width: `calc(${b.width}% - ${isEdge ? b.margin * 2 : 72 + b.margin * 2}px)`,
          maxWidth: b.maxWidth,
          alignSelf:
            b.align === "center" ? "center" : b.align === "right" ? "flex-end" : "flex-start",
        };
        return (
          <div className="block-wrap" key={b.id}>
            {!preview && (
              <button
                className="insert-between"
                aria-label={`Inserir antes de ${b.name}`}
                onClick={() => onInsert?.(index)}
              >
                <span />
                <Plus size={12} />
                <span />
              </button>
            )}
            <div
              role={preview ? undefined : "button"}
              tabIndex={preview ? undefined : 0}
              aria-label={preview ? undefined : `Selecionar ${b.name}`}
              aria-pressed={preview ? undefined : selectedHere}
              className={`email-block kind-${b.kind} ${selectedHere ? "block-selected" : ""}`}
              style={blockStyle}
              onClick={() => !preview && onSelect?.(b.id)}
              onKeyDown={(e) => {
                if (!preview && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onSelect?.(b.id);
                }
              }}
              draggable={!preview}
              onDragStart={(e) => e.dataTransfer.setData("text/plain", b.id)}
              onDragOver={(e) => !preview && e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain");
                onEdit?.({ ...doc, blocks: moveBlock(doc.blocks, id, index) });
              }}
              data-testid={`block-${b.id}`}
            >
              <BlockContent block={b} doc={doc} />
              {selectedHere && (
                <div className="block-tools" onClick={(e) => e.stopPropagation()}>
                  <span>
                    <GripVertical size={12} />
                    {b.name}
                  </span>
                  <Tool
                    label="Mover bloco para cima"
                    disabled={index === 0}
                    onClick={() =>
                      onEdit?.({ ...doc, blocks: moveBlock(doc.blocks, b.id, index - 1) })
                    }
                  >
                    <ArrowUp size={13} />
                  </Tool>
                  <Tool
                    label="Mover bloco para baixo"
                    disabled={index === doc.blocks.length - 1}
                    onClick={() =>
                      onEdit?.({ ...doc, blocks: moveBlock(doc.blocks, b.id, index + 1) })
                    }
                  >
                    <ArrowDown size={13} />
                  </Tool>
                  <Tool
                    label="Duplicar bloco"
                    onClick={() => {
                      const clone = { ...b, id: crypto.randomUUID() };
                      const blocks = [...doc.blocks];
                      blocks.splice(index + 1, 0, clone);
                      onEdit?.({ ...doc, blocks });
                      onSelect?.(clone.id);
                    }}
                  >
                    <Copy size={13} />
                  </Tool>
                  <Tool
                    label="Remover bloco"
                    onClick={() =>
                      onEdit?.({ ...doc, blocks: doc.blocks.filter((x) => x.id !== b.id) })
                    }
                  >
                    <Trash2 size={13} />
                  </Tool>
                </div>
              )}
              {selectedHere && (
                <>
                  <span className="selection-node node-tl" />
                  <button
                    className="selection-node node-br resize-handle"
                    aria-label="Ajustar largura do bloco"
                    title="Arraste para ajustar a largura"
                    onClick={(e) => e.stopPropagation()}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const start = e.clientX;
                      const width = b.width;
                      const scale =
                        e.currentTarget.closest(".scaled-document")?.getBoundingClientRect()
                          .width ?? 600;
                      const move = (event: PointerEvent) => {
                        const next = Math.round(
                          Math.max(
                            30,
                            Math.min(100, width + ((event.clientX - start) / scale) * 100),
                          ),
                        );
                        onEdit?.({
                          ...doc,
                          blocks: doc.blocks.map((x) =>
                            x.id === b.id ? { ...x, width: next } : x,
                          ),
                        });
                      };
                      const up = () => {
                        window.removeEventListener("pointermove", move);
                        window.removeEventListener("pointerup", up);
                      };
                      window.addEventListener("pointermove", move);
                      window.addEventListener("pointerup", up);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.preventDefault();
                        e.stopPropagation();
                        onEdit?.({
                          ...doc,
                          blocks: doc.blocks.map((x) =>
                            x.id === b.id
                              ? {
                                  ...x,
                                  width: Math.max(
                                    30,
                                    Math.min(100, b.width + (e.key === "ArrowRight" ? 1 : -1)),
                                  ),
                                }
                              : x,
                          ),
                        });
                      }
                    }}
                  />
                </>
              )}
            </div>
          </div>
        );
      })}
      {!preview && (
        <button className="add-block-bottom" onClick={() => onInsert?.(doc.blocks.length)}>
          <Plus size={13} />
          Inserir componente
        </button>
      )}
    </div>
  );
}
export function Canvas({
  doc,
  selected,
  onSelect,
  onEdit,
  onInsert,
  zoom,
  setZoom,
  device,
  preview,
  clean,
}: {
  doc: StudioDocument;
  selected: string | null;
  onSelect: (id: string) => void;
  onEdit: (d: StudioDocument) => void;
  onInsert: (i: number) => void;
  zoom: number;
  setZoom: (n: number) => void;
  device: string;
  preview: boolean;
  clean: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      const next = Math.max(35, Math.min(150, zoomRef.current * Math.exp(-dy * 0.0015)));
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left + el.scrollLeft;
      const py = e.clientY - rect.top + el.scrollTop;
      const k = next / zoomRef.current;
      setZoom(next);
      el.scrollLeft = px * k - (e.clientX - rect.left);
      el.scrollTop = py * k - (e.clientY - rect.top);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [setZoom]);
  const width = device === "mobile" ? 375 : device === "tablet" ? 520 : 600;
  return (
    <div
      ref={ref}
      className={`canvas-workspace ${clean ? "canvas-clean" : ""}`}
      aria-label="Área de composição"
    >
      <div className="canvas-caption">
        <span>{preview ? "PRÉ-VISUALIZAÇÃO" : "ÁREA DE COMPOSIÇÃO"}</span>
        <span>
          {width} px <span className="caption-dot">·</span>{" "}
          {device === "mobile" ? "Celular" : device === "tablet" ? "Tablet" : "Desktop"}
        </span>
      </div>
      <div className="document-position" style={{ width: (width * zoom) / 100 }}>
        <div className="scaled-document" style={{ width, zoom: zoom / 100 }}>
          <EmailDocument
            doc={doc}
            selected={selected}
            onSelect={onSelect}
            onEdit={onEdit}
            onInsert={onInsert}
            preview={preview}
          />
        </div>
      </div>
      <div className="canvas-note">
        <ShieldCheck size={12} />
        Composição estruturada e compatível com e-mail<span>Conteúdo demonstrativo</span>
      </div>
    </div>
  );
}
