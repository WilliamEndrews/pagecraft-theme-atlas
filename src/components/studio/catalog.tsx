import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  ArrowUpRight,
  Plus,
  LayoutTemplate,
  Palette,
  Check,
  ArrowLeft,
  Layers,
  History,
  Archive,
  Eye,
  ChevronRight,
  Users,
  ShieldCheck,
  Building2,
  Briefcase,
  Star,
  Info,
} from "lucide-react";
import {
  library,
  themeColors,
  purposes,
  createBlock,
  type StudioDocument,
  type ThemeName,
  type Version,
} from "@/lib/studio-model";
import { useStudio } from "./store";
import { Modal, Spectrum, OfficialLogo } from "./primitives";
import { EmailDocument } from "./email-canvas";
import { blockIcons } from "./explorer";
export type CatalogSection = "models" | "identities" | "components" | "purposes" | "history";
const titles: Record<CatalogSection, { title: string; subtitle: string; eyebrow: string }> = {
  models: {
    title: "Uma boa conversa começa aqui.",
    subtitle:
      "Modelos pensados para cada momento. Escolha um ponto de partida e dê a ele a sua voz.",
    eyebrow: "BIBLIOTECA DE MODELOS",
  },
  identities: {
    title: "Uma identidade. Muitas conversas.",
    subtitle:
      "O mesmo cuidado, em três expressões oficiais. Sua marca é o fio que conecta cada mensagem.",
    eyebrow: "IDENTIDADES E TEMAS",
  },
  components: {
    title: "As peças da sua próxima criação.",
    subtitle:
      "Uma biblioteca estruturada, pronta para compor comunicações com clareza e personalidade.",
    eyebrow: "BIBLIOTECA DE COMPONENTES",
  },
  purposes: {
    title: "Cada mensagem tem um propósito.",
    subtitle: "Encontre a composição certa para convidar, informar, proteger e construir relações.",
    eyebrow: "FINALIDADES",
  },
  history: {
    title: "Toda construção tem uma história.",
    subtitle:
      "Versões preservadas, decisões visíveis. Evolua sua comunicação sem perder o que veio antes.",
    eyebrow: "VERSÕES E GOVERNANÇA",
  },
};
export function CatalogPage({
  section,
  q,
  setQ,
  filter,
  setFilter,
}: {
  section: CatalogSection;
  q: string;
  setQ: (s: string) => void;
  filter: string;
  setFilter: (s: string) => void;
}) {
  const { state, dispatch, document, edit } = useStudio();
  const navigate = useNavigate();
  const [version, setVersion] = useState<Version | null>(null);
  const [compare, setCompare] = useState(false);
  const [notice, setNotice] = useState("");
  const [archiveId, setArchiveId] = useState<string | null>(null);
  const docs = Object.values(state.documents).map((h) => h.present);
  const matches = (s: string) =>
    s.toLocaleLowerCase("pt-BR").includes(q.toLocaleLowerCase("pt-BR"));
  const open = (id: string) => {
    dispatch({ type: "open", id });
    void navigate({ to: "/" });
  };
  const filtered = docs.filter(
    (d) =>
      matches(d.name + " " + d.purpose) &&
      (filter === "Todos" || filter === "" || d.status === filter || d.purpose === filter),
  );
  const title = titles[section];
  return (
    <main className="catalog-page">
      <div className="catalog-heading">
        <div>
          <div className="page-eyebrow">
            <span />
            {title.eyebrow}
          </div>
          <h1>{title.title}</h1>
          <p>{title.subtitle}</p>
        </div>
        <Link className="button primary" to="/">
          <ArrowLeft size={14} />
          Voltar ao estúdio
        </Link>
      </div>
      {section === "models" && (
        <>
          <div className="catalog-controls">
            <div className="catalog-filter" role="tablist" aria-label="Estado dos modelos">
              {["Todos", "Publicado", "Rascunho", "Em revisão", "Arquivado"].map((s) => (
                <button
                  role="tab"
                  aria-selected={(filter || "Todos") === s}
                  key={s}
                  className={(filter || "Todos") === s ? "selected" : ""}
                  onClick={() => setFilter(s)}
                >
                  {s === "Publicado"
                    ? "Publicados"
                    : s === "Rascunho"
                      ? "Rascunhos"
                      : s === "Arquivado"
                        ? "Arquivados"
                        : s}
                  {s === "Todos" && <span>{docs.length}</span>}
                </button>
              ))}
            </div>
            <div className="search-control">
              <Search size={15} />
              <input
                aria-label="Buscar modelos"
                placeholder="Buscar um modelo..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>
          <div className="catalog-results">
            <span>
              {filtered.length} modelos<span className="caption-dot">·</span>Composições
              demonstrativas
            </span>
            <select
              aria-label="Filtrar por finalidade"
              value={Object.keys(purposes).includes(filter) ? filter : "Todos"}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>Todos</option>
              {Object.keys(purposes).map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="model-grid">
            {filtered.map((d) => (
              <article className="model-card" key={d.id}>
                <button
                  className="model-preview"
                  aria-label={`Abrir modelo ${d.name}`}
                  onClick={() => open(d.id)}
                >
                  <div className="mini-email">
                    <EmailDocument doc={d} preview />
                  </div>
                  <span className="model-open">
                    Abrir no estúdio
                    <ArrowUpRight size={14} />
                  </span>
                </button>
                <div className="model-card-content">
                  <span className="model-category">
                    {d.purpose}
                    <span>v{d.version}</span>
                  </span>
                  <button className="model-title" onClick={() => open(d.id)}>
                    {d.name}
                    <ArrowUpRight size={15} />
                  </button>
                  <div className="model-meta">
                    <span
                      className={`status-badge status-${d.status === "Publicado" ? "published" : d.status === "Em revisão" ? "review" : "draft"}`}
                    >
                      {d.status}
                    </span>
                    <button
                      aria-label={`Arquivar ${d.name}`}
                      disabled={d.status === "Arquivado"}
                      onClick={() => setArchiveId(d.id)}
                    >
                      <Archive size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <LayoutTemplate size={32} />
              <h3>Nenhum modelo por aqui.</h3>
              <p>Escolha outra finalidade ou limpe a busca.</p>
              <button
                className="button secondary"
                onClick={() => {
                  setQ("");
                  setFilter("Todos");
                }}
              >
                Limpar filtros
              </button>
            </div>
          )}
        </>
      )}
      {section === "identities" && (
        <>
          <div className="identity-intro">
            <OfficialLogo className="identity-official-logo" />
            <div>
              <strong>Mesa Criativa</strong>
              <p>Identidade institucional · Espectro de sete cores, sempre na mesma ordem.</p>
            </div>
            <span className="identity-note">Assinatura oficial · PNG transparente</span>
          </div>
          <div className="theme-grid">
            {(["azul", "creme", "blueprint"] as ThemeName[]).map((theme) => {
              const c = themeColors[theme];
              return (
                <article className="theme-card" key={theme}>
                  <div
                    className="theme-preview"
                    style={{ background: c.background, color: c.text, borderColor: c.border }}
                  >
                    <Spectrum />
                    <div className="theme-editorial">
                      A mesa
                      <br />
                      te escuta<span style={{ color: c.detail }}>.</span>
                    </div>
                    <div
                      style={{ background: c.surface, color: c.muted }}
                      className="theme-message"
                    >
                      Toda boa construção
                      <br />
                      começa à mesa.
                    </div>
                    <span
                      className="theme-mini-button"
                      style={{ background: c.primary, color: c.onPrimary }}
                    >
                      Vamos construir juntos <ArrowUpRight size={12} />
                    </span>
                  </div>
                  <div className="theme-card-body">
                    <div>
                      <h3>
                        {theme === "azul" ? "Azul" : theme === "creme" ? "Creme" : "Blueprint"}
                      </h3>
                      {document.theme === theme && (
                        <span className="status-badge">
                          <Check size={11} />
                          Em uso
                        </span>
                      )}
                    </div>
                    <p>
                      {theme === "azul"
                        ? "Clareza, confiança e espaço para criar."
                        : theme === "creme"
                          ? "Calor editorial e proximidade em cada detalhe."
                          : "Precisão tecnológica com identidade própria."}
                    </p>
                    <div className="theme-token-row">
                      {[c.background, c.surface, c.text, c.primary, c.detail].map((color, i) => (
                        <span key={i} style={{ background: color }} title={color} />
                      ))}
                    </div>
                    <button
                      className="button secondary"
                      onClick={() => {
                        edit({
                          ...document,
                          theme,
                          palette: {
                            ...document.palette,
                            primary: c.primary,
                            secondary: c.background,
                            detail: c.detail,
                          },
                        });
                        setNotice(`Tema ${theme} aplicado ao rascunho de ${document.name}.`);
                      }}
                    >
                      Usar no rascunho
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="identity-details">
            <div>
              <span className="page-eyebrow">IDENTIDADE INSTITUCIONAL</span>
              <h2>Mesa Criativa</h2>
              <p>Toda boa construção começa à mesa.</p>
              <div className="institutional-swatches">
                {["Coral", "Laranja", "Amarelo", "Verde", "Azul", "Índigo", "Violeta"].map(
                  (name, i) => (
                    <div key={name}>
                      <span className={`spectrum-color spectrum-${i}`} />
                      <small>{name}</small>
                    </div>
                  ),
                )}
              </div>
            </div>
            <div>
              <span className="page-eyebrow">ASSINATURA DE PRODUTO</span>
              <h2>The Table Listen</h2>
              <p>A mesa te escuta.</p>
              <div className="identity-guideline">
                <Info size={16} />
                <span>
                  A assinatura do produto é independente da identidade institucional. Experimentar
                  um tema não publica uma nova identidade.
                </span>
              </div>
            </div>
          </div>
        </>
      )}
      {section === "components" && (
        <>
          <div className="catalog-controls">
            <div className="catalog-filter">
              <button
                className={filter !== "Favoritos" ? "selected" : ""}
                onClick={() => setFilter("Todos")}
              >
                Todos os componentes
              </button>
              <button
                className={filter === "Favoritos" ? "selected" : ""}
                onClick={() => setFilter("Favoritos")}
              >
                <Star size={13} />
                Favoritos
              </button>
            </div>
            <div className="search-control">
              <Search size={15} />
              <input
                aria-label="Buscar na biblioteca"
                placeholder="Nome ou categoria..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>
          <div className="full-component-grid">
            {library
              .filter(
                (i) =>
                  matches(i.name + " " + i.category) &&
                  (filter !== "Favoritos" || state.favorites.includes(i.kind)),
              )
              .map((item) => {
                const Icon = blockIcons[item.kind] ?? LayoutTemplate;
                return (
                  <article key={item.kind} className="full-component-card">
                    <div className={`full-component-visual visual-${item.kind}`}>
                      {item.kind === "emblem" ? (
                        <OfficialLogo className="catalog-official-logo" />
                      ) : (
                        <Icon size={34} strokeWidth={1.3} />
                      )}
                    </div>
                    <span className="model-category">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="component-card-actions">
                      <button
                        className="button secondary"
                        onClick={() => {
                          const block = createBlock(item.kind, crypto.randomUUID());
                          edit({ ...document, blocks: [...document.blocks, block] });
                          dispatch({ type: "recent", kind: item.kind });
                          setNotice(`${item.name} inserido em ${document.name}.`);
                        }}
                      >
                        <Plus size={13} />
                        Inserir no modelo
                      </button>
                      <button
                        className="tool"
                        aria-label={`${state.favorites.includes(item.kind) ? "Desfavoritar" : "Favoritar"} ${item.name}`}
                        onClick={() => dispatch({ type: "favorite", kind: item.kind })}
                      >
                        <Star
                          size={15}
                          fill={state.favorites.includes(item.kind) ? "currentColor" : "none"}
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
          </div>
        </>
      )}
      {section === "purposes" && (
        <div className="purpose-grid">
          {Object.entries(purposes).map(([purpose, names]) => {
            const Icon =
              purpose === "Equipe"
                ? Users
                : purpose === "Clientes"
                  ? Briefcase
                  : purpose === "Segurança"
                    ? ShieldCheck
                    : Building2;
            return (
              <article className="purpose-card" key={purpose}>
                <div className="purpose-header">
                  <span>
                    <Icon size={22} />
                  </span>
                  <div>
                    <h2>{purpose}</h2>
                    <p>{names.length} finalidades de comunicação</p>
                  </div>
                </div>
                <div className="purpose-list">
                  {names.map((name) => (
                    <button
                      key={name}
                      onClick={() => {
                        const d = docs.find((d) => d.name === name);
                        if (d) open(d.id);
                      }}
                    >
                      <span>{name}</span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
                <Link to="/catalogo" search={{ filter: purpose }} className="purpose-link">
                  Explorar modelos
                  <ArrowUpRight size={14} />
                </Link>
              </article>
            );
          })}
        </div>
      )}
      {section === "history" && (
        <>
          <div className="history-document">
            <span className="selected-icon">
              <History size={20} />
            </span>
            <div>
              <strong>{document.name}</strong>
              <span>Modelo atual · {document.purpose}</span>
            </div>
            <Link to="/" className="button secondary">
              Editar rascunho
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="history-table">
            <div className="history-table-heading">
              <span>VERSÃO E MODELO</span>
              <span>ESTADO</span>
              <span>DATA / AUTOR DEMONSTRATIVO</span>
              <span>AÇÕES</span>
            </div>
            {[
              {
                document,
                date: "16 dez 2026 · sessão atual",
                author: "Você (demo)",
                changes: "Versão de trabalho atual.",
              },
              ...state.versions,
            ]
              .filter((v) => matches(v.document.name))
              .map((v, i) => (
                <div
                  className="history-table-row"
                  key={`${v.document.id}-${v.document.version}-${i}`}
                >
                  <div className="version-name">
                    <span className="version-circle">v{v.document.version}</span>
                    <div>
                      <strong>{v.document.name}</strong>
                      <small>{v.changes}</small>
                    </div>
                  </div>
                  <span
                    className={`status-badge status-${v.document.status === "Publicado" ? "published" : v.document.status === "Em revisão" ? "review" : "draft"}`}
                  >
                    {v.document.status}
                  </span>
                  <div className="version-date">
                    <span>{v.date}</span>
                    <small>{v.author}</small>
                  </div>
                  <div className="version-actions">
                    <button
                      className="button"
                      onClick={() => {
                        setVersion(v);
                        setCompare(false);
                      }}
                    >
                      <Eye size={13} />
                      Visualizar
                    </button>
                    <button
                      className="button secondary"
                      onClick={() => {
                        setVersion(v);
                        setCompare(true);
                      }}
                    >
                      <Layers size={13} />
                      Comparar
                    </button>
                  </div>
                </div>
              ))}
          </div>
          <div className="governance-note">
            <ShieldCheck size={19} />
            <div>
              <strong>Criar é evoluir. Preservar também.</strong>
              <p>
                Versões publicadas são imutáveis. Ao editar, uma nova versão de trabalho é criada.
                Datas e autores são demonstrativos.
              </p>
            </div>
          </div>
        </>
      )}
      {notice && (
        <div className="inline-notice" role="status">
          <Check size={16} />
          {notice}
          <Link to="/">
            Ver no estúdio
            <ArrowUpRight size={12} />
          </Link>
          <button aria-label="Fechar aviso" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}
      <footer className="catalog-footer">
        <span>Mesa Criativa · The Table Listen</span>
        <span>Uma construção feita em conjunto.</span>
        <Spectrum />
      </footer>
      <Modal
        open={version !== null}
        onOpenChange={(v) => !v && setVersion(null)}
        title={compare ? "Comparação visual de versões" : "Versão preservada"}
        description="Conteúdo demonstrativo. A versão publicada não é alterada ao visualizar."
        wide
      >
        {version && (
          <div className={`version-previews ${compare ? "comparison" : ""}`}>
            <div>
              <h3>
                v{version.document.version} · {version.document.status}
              </h3>
              <p>
                {version.date} · {version.author}
              </p>
              <div className="version-preview-scale">
                <EmailDocument doc={version.document} preview />
              </div>
            </div>
            {compare && (
              <div>
                <h3>
                  v{document.version} · {document.status}
                </h3>
                <p>Versão de trabalho atual</p>
                <div className="version-preview-scale">
                  <EmailDocument doc={document} preview />
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
      <Modal
        open={archiveId !== null}
        onOpenChange={(v) => !v && setArchiveId(null)}
        title="Arquivar este modelo?"
        description="O modelo continuará disponível no filtro Arquivados. As versões publicadas serão preservadas."
      >
        <div className="modal-actions">
          <button className="button secondary" onClick={() => setArchiveId(null)}>
            Cancelar
          </button>
          <button
            className="button primary"
            onClick={() => {
              if (archiveId) {
                dispatch({ type: "open", id: archiveId });
                dispatch({ type: "archive" });
              }
              setArchiveId(null);
            }}
          >
            Confirmar arquivamento
          </button>
        </div>
      </Modal>
    </main>
  );
}
