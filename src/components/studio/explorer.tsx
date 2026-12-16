import { useState } from "react";
import {
  Search,
  PanelLeftClose,
  LayoutTemplate,
  Heading1,
  AlignLeft,
  MousePointer2,
  Rows3,
  ShieldCheck,
  Mail,
  Columns2,
  Minus,
  Stamp,
  Star,
  Clock,
  Layers,
  BookOpen,
  GripVertical,
  ChevronDown,
  Plus,
  ArrowUp,
  ArrowDown,
  X,
} from "lucide-react";
import { library, type BlockKind, createBlock, moveBlock } from "@/lib/studio-model";
import { useStudio } from "./store";
import { Tool, OfficialLogo } from "./primitives";
export const blockIcons: Partial<Record<BlockKind, typeof Heading1>> = {
  header: LayoutTemplate,
  footer: Rows3,
  title: Heading1,
  text: AlignLeft,
  editorial: AlignLeft,
  button: MousePointer2,
  secondary: MousePointer2,
  security: ShieldCheck,
  invite: Mail,
  columns: Columns2,
  divider: Minus,
  signature: Stamp,
  info: LayoutTemplate,
  emblem: Stamp,
  graphic: Minus,
  status: ShieldCheck,
  support: Mail,
};
export function Explorer({
  selected,
  onSelect,
  onClose,
  insertAt,
  search,
  setSearch,
  tab,
  setTab,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
  insertAt: number | null;
  search: string;
  setSearch: (s: string) => void;
  tab: string;
  setTab: (s: string) => void;
}) {
  const { state, dispatch, document, edit } = useStudio();
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const filtered = library.filter(
    (i) =>
      (i.name + " " + i.category)
        .toLocaleLowerCase("pt-BR")
        .includes(search.toLocaleLowerCase("pt-BR")) &&
      (tab !== "favoritos" || state.favorites.includes(i.kind)) &&
      (tab !== "recentes" || state.recent.includes(i.kind)),
  );
  const insert = (kind: BlockKind) => {
    const b = createBlock(kind, crypto.randomUUID());
    const blocks = [...document.blocks];
    blocks.splice(insertAt ?? blocks.length, 0, b);
    edit({ ...document, blocks });
    onSelect(b.id);
    dispatch({ type: "recent", kind });
  };
  return (
    <aside className="explorer panel" aria-label="Biblioteca e estrutura">
      <div className="panel-title">
        <span>Ferramentas do estúdio</span>
        <Tool label="Recolher painel esquerdo" onClick={onClose}>
          <PanelLeftClose size={16} />
        </Tool>
      </div>
      <div className="explorer-tabs" role="tablist" aria-label="Ferramentas">
        {[
          { id: "biblioteca", icon: BookOpen, label: "Biblioteca" },
          { id: "estrutura", icon: Layers, label: "Estrutura" },
          { id: "favoritos", icon: Star, label: "Favoritos" },
          { id: "recentes", icon: Clock, label: "Recentes" },
        ].map(({ id, icon: Icon, label }) => (
          <Tool
            key={id}
            label={label}
            role="tab"
            aria-selected={tab === id}
            active={tab === id}
            onClick={() => setTab(id)}
          >
            <Icon size={17} />
            {(id === "biblioteca" || id === "estrutura") && <span>{label}</span>}
          </Tool>
        ))}
      </div>
      {tab === "estrutura" ? (
        <div className="structure">
          <div className="structure-heading">
            {document.name.toUpperCase()}
            <span>{document.blocks.length} blocos</span>
          </div>
          {document.blocks.map((b, i) => {
            const Icon = blockIcons[b.kind] ?? LayoutTemplate;
            return (
              <div
                className={`structure-row ${selected === b.id ? "selected" : ""}`}
                key={b.id}
                draggable
                onDragStart={(e) => e.dataTransfer.setData("text/plain", b.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  edit({
                    ...document,
                    blocks: moveBlock(document.blocks, e.dataTransfer.getData("text/plain"), i),
                  });
                }}
              >
                <button className="structure-select" onClick={() => onSelect(b.id)}>
                  <GripVertical size={12} />
                  <Icon size={14} />
                  <span>{b.name}</span>
                </button>
                <div className="structure-actions">
                  <Tool
                    label={`Subir ${b.name}`}
                    disabled={i === 0}
                    onClick={() =>
                      edit({ ...document, blocks: moveBlock(document.blocks, b.id, i - 1) })
                    }
                  >
                    <ArrowUp size={12} />
                  </Tool>
                  <Tool
                    label={`Descer ${b.name}`}
                    disabled={i === document.blocks.length - 1}
                    onClick={() =>
                      edit({ ...document, blocks: moveBlock(document.blocks, b.id, i + 1) })
                    }
                  >
                    <ArrowDown size={12} />
                  </Tool>
                </div>
                {b.kind === "editorial" && (
                  <details className="tree-children">
                    <summary>
                      <ChevronDown size={11} />
                      Conteúdo do bloco
                    </summary>
                    <button onClick={() => onSelect(b.id)}>
                      <Heading1 size={12} />
                      Título
                    </button>
                    <button onClick={() => onSelect(b.id)}>
                      <AlignLeft size={12} />
                      Texto
                    </button>
                  </details>
                )}
              </div>
            );
          })}
          <p className="panel-hint">
            Arraste os blocos para mudar a ordem. A composição permanece estruturada.
          </p>
        </div>
      ) : (
        <>
          <div className="library-heading">
            <h3>
              {tab === "favoritos"
                ? "Seus favoritos"
                : tab === "recentes"
                  ? "Usados recentemente"
                  : "Biblioteca de componentes"}
            </h3>
            <p>
              {insertAt !== null
                ? "Escolha um componente para inserir aqui."
                : "Tudo o que uma boa mensagem precisa."}
            </p>
          </div>
          <div className="search-control">
            <Search size={15} />
            <input
              aria-label="Buscar componentes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar componentes..."
            />
            {search && (
              <Tool label="Limpar busca" onClick={() => setSearch("")}>
                <X size={12} />
              </Tool>
            )}
            <kbd>⌘ K</kbd>
          </div>
          <div className="library-scroll">
            {Array.from(new Set(filtered.map((i) => i.category))).map((category) => (
              <section className="library-category" key={category}>
                <button
                  className="category-heading"
                  onClick={() =>
                    setCollapsed(
                      collapsed.includes(category)
                        ? collapsed.filter((c) => c !== category)
                        : [...collapsed, category],
                    )
                  }
                  aria-expanded={!collapsed.includes(category)}
                >
                  {category}
                  <ChevronDown
                    size={13}
                    className={collapsed.includes(category) ? "rotated" : ""}
                  />
                </button>
                {!collapsed.includes(category) && (
                  <div className="component-grid">
                    {filtered
                      .filter((i) => i.category === category)
                      .map((i) => {
                        const Icon = blockIcons[i.kind] ?? LayoutTemplate;
                        return (
                          <div className="library-item" key={i.kind}>
                            <button
                              className="component-insert"
                              onClick={() => insert(i.kind)}
                              aria-label={`Inserir ${i.name}`}
                              title={i.description}
                            >
                              <div className={`component-visual visual-${i.kind}`}>
                                {i.kind === "emblem" ? (
                                  <OfficialLogo className="library-official-logo" />
                                ) : (
                                  <Icon size={22} strokeWidth={1.4} />
                                )}
                                <span className="visual-lines">
                                  <i />
                                  <i />
                                </span>
                              </div>
                              <span>{i.name}</span>
                              <Plus className="insert-plus" size={12} />
                            </button>
                            <Tool
                              className="favorite-tool"
                              label={`${state.favorites.includes(i.kind) ? "Desfavoritar" : "Favoritar"} ${i.name}`}
                              onClick={() => dispatch({ type: "favorite", kind: i.kind })}
                            >
                              <Star
                                size={10}
                                fill={state.favorites.includes(i.kind) ? "currentColor" : "none"}
                              />
                            </Tool>
                          </div>
                        );
                      })}
                  </div>
                )}
              </section>
            ))}
            {filtered.length === 0 && (
              <div className="empty-state">
                <Search size={22} />
                <strong>
                  {tab === "recentes"
                    ? "Sua criação começa aqui."
                    : "Nenhum componente encontrado."}
                </strong>
                <p>
                  {tab === "recentes"
                    ? "Os componentes inseridos aparecerão aqui."
                    : "Tente outro nome ou categoria."}
                </p>
              </div>
            )}
          </div>
          <div className="explorer-footer">
            <span className="compat-dot" />
            Pensado para e-mails. Feito para criar.
          </div>
        </>
      )}
    </aside>
  );
}
