export type ThemeName = "azul" | "creme" | "blueprint";
export type Status = "Rascunho" | "Em revisão" | "Publicado" | "Arquivado";
export type BlockKind =
  | "header"
  | "signature"
  | "editorial"
  | "title"
  | "text"
  | "invite"
  | "button"
  | "secondary"
  | "security"
  | "footer"
  | "divider"
  | "columns"
  | "info"
  | "emblem"
  | "graphic"
  | "status"
  | "support";
export interface Block {
  id: string;
  kind: BlockKind;
  name: string;
  text: string;
  subtext: string;
  link: string;
  alt: string;
  font: string;
  size: number;
  weight: number;
  italic: boolean;
  color: string;
  background: string;
  borderColor: string;
  border: number;
  radius: number;
  opacity: number;
  align: "left" | "center" | "right";
  lineHeight: number;
  letterSpacing: number;
  padding: number;
  margin: number;
  gap: number;
  width: number;
  maxWidth: number;
  visible: boolean;
  columns: number;
  fields: { team: string; inviter: string; access: string; expires: string };
}
export interface Palette {
  primary: string;
  secondary: string;
  detail: string;
  ratios: [number, number, number];
}
export interface StudioDocument {
  id: string;
  name: string;
  purpose: string;
  version: number;
  status: Status;
  theme: ThemeName;
  palette: Palette;
  blocks: Block[];
}
export interface History {
  past: StudioDocument[];
  present: StudioDocument;
  future: StudioDocument[];
}
export interface Version {
  document: StudioDocument;
  date: string;
  author: string;
  changes: string;
}
export interface StudioState {
  active: string;
  documents: Record<string, History>;
  versions: Version[];
  favorites: BlockKind[];
  recent: BlockKind[];
  saved: boolean;
}
export const themeColors: Record<
  ThemeName,
  {
    background: string;
    text: string;
    surface: string;
    soft: string;
    border: string;
    primary: string;
    onPrimary: string;
    muted: string;
    detail: string;
  }
> = {
  azul: {
    background: "#edf7ff",
    text: "#183450",
    surface: "#ffffff",
    soft: "#f7fbff",
    border: "#c5ddf0",
    primary: "#225f99",
    onPrimary: "#ffffff",
    muted: "#486786",
    detail: "#f58c47",
  },
  creme: {
    background: "#f7f3ea",
    text: "#2a241c",
    surface: "#fffcf7",
    soft: "#f3eee4",
    border: "#d9d0c0",
    primary: "#2a241c",
    onPrimary: "#f7f3ea",
    muted: "#6b6256",
    detail: "#c97b3a",
  },
  blueprint: {
    background: "#152238",
    text: "#d8eef8",
    surface: "#1c2d48",
    soft: "#213553",
    border: "#3a5678",
    primary: "#7ec8e8",
    onPrimary: "#122033",
    muted: "#9bb6cc",
    detail: "#7ec8e8",
  },
};
export const spectrum = [
  "#ed5362",
  "#f58c47",
  "#f0cc46",
  "#55ad77",
  "#4b9ee4",
  "#6268ce",
  "#9d61ce",
];
export const library: { kind: BlockKind; name: string; category: string; description: string }[] = [
  {
    kind: "header",
    name: "Cabeçalho institucional",
    category: "Estrutura",
    description: "A identidade da sua comunicação",
  },
  {
    kind: "footer",
    name: "Rodapé",
    category: "Estrutura",
    description: "Assinatura e encerramento",
  },
  {
    kind: "divider",
    name: "Divisor",
    category: "Estrutura",
    description: "Uma pausa entre conteúdos",
  },
  {
    kind: "columns",
    name: "Colunas compatíveis",
    category: "Estrutura",
    description: "Conteúdo lado a lado",
  },
  { kind: "title", name: "Título", category: "Conteúdo", description: "Uma mensagem em destaque" },
  { kind: "text", name: "Texto", category: "Conteúdo", description: "Espaço para suas palavras" },
  {
    kind: "editorial",
    name: "Bloco editorial",
    category: "Conteúdo",
    description: "Título e texto em harmonia",
  },
  {
    kind: "info",
    name: "Cartão de informações",
    category: "Conteúdo",
    description: "Detalhes bem organizados",
  },
  {
    kind: "button",
    name: "Botão principal",
    category: "Ações",
    description: "O próximo passo da conversa",
  },
  {
    kind: "secondary",
    name: "Botão secundário",
    category: "Ações",
    description: "Uma ação complementar",
  },
  {
    kind: "signature",
    name: "Assinatura de produto",
    category: "Identidade",
    description: "The Table Listen",
  },
  {
    kind: "emblem",
    name: "Emblema",
    category: "Identidade",
    description: "Reservado ao arquivo oficial",
  },
  {
    kind: "graphic",
    name: "Elemento gráfico complementar",
    category: "Identidade",
    description: "Um acento institucional",
  },
  {
    kind: "security",
    name: "Aviso de segurança",
    category: "Segurança",
    description: "Tranquilidade e clareza",
  },
  {
    kind: "status",
    name: "Indicador de status",
    category: "Segurança",
    description: "O estado de uma solicitação",
  },
  {
    kind: "support",
    name: "Bloco de suporte",
    category: "Segurança",
    description: "Ajuda sempre por perto",
  },
  {
    kind: "invite",
    name: "Cartão de convite",
    category: "Convites",
    description: "Pessoas, equipes e conexões",
  },
];
export const purposes: Record<string, string[]> = {
  Equipe: ["Convite de equipe", "Boas-vindas", "Atualização de acesso"],
  Clientes: [
    "Convite de cliente",
    "Proposta disponível",
    "Atualização de projeto",
    "Solicitação de revisão",
    "Entrega",
  ],
  Segurança: ["Confirmação de acesso", "Aviso de segurança", "Alteração de conta"],
  Institucional: ["Comunicados", "Atualizações", "Apresentações"],
};
export function createBlock(kind: BlockKind, id: string): Block {
  const item = library.find((i) => i.kind === kind);
  const texts: Partial<Record<BlockKind, [string, string]>> = {
    header: ["Mesa Criativa", "Toda boa construção começa à mesa."],
    signature: ["The Table Listen", "A mesa te escuta."],
    editorial: [
      "Você foi convidado para uma nova equipe.",
      "Boas ideias ganham forma quando construímos juntos. Uma nova mesa está esperando por você.",
    ],
    title: ["Toda boa ideia começa com uma conversa.", ""],
    text: ["Vamos construir algo significativo, juntos.", ""],
    invite: ["Seu lugar à mesa está reservado.", ""],
    button: ["Aceitar convite", ""],
    secondary: ["Saiba mais", ""],
    security: [
      "Se você não reconhece este convite, pode ignorar esta mensagem.",
      "Sua segurança também tem lugar à mesa.",
    ],
    footer: ["Mesa Criativa · The Table Listen", "Uma construção feita em conjunto."],
    info: ["Informações do projeto", "Tudo o que você precisa para dar o próximo passo."],
    columns: ["Uma boa conversa", "Uma construção em conjunto"],
    status: ["Acesso confirmado", ""],
    support: ["Precisa de ajuda?", "Nossa equipe está aqui para ouvir você."],
    emblem: ["Emblema oficial", "Envie o arquivo institucional para utilizar este bloco."],
    graphic: ["", ""],
  };
  const text = texts[kind] ?? ["", ""];
  return {
    id,
    kind,
    name: item?.name ?? kind,
    text: text[0],
    subtext: text[1],
    link: "{{invite_url}}",
    alt: "Emblema institucional Mesa Criativa",
    font:
      kind === "editorial" || kind === "title" || kind === "header" || kind === "signature"
        ? "Georgia"
        : "Arial",
    size:
      kind === "editorial" || kind === "title"
        ? 32
        : kind === "header"
          ? 25
          : kind === "signature"
            ? 23
            : 14,
    weight:
      kind === "title" || kind === "editorial"
        ? 400
        : kind === "button" || kind === "header"
          ? 600
          : 400,
    italic: false,
    color: "",
    background: "",
    borderColor: "",
    border: kind === "invite" || kind === "info" ? 1 : 0,
    radius:
      kind === "invite" || kind === "info" ? 8 : kind === "button" || kind === "secondary" ? 5 : 0,
    opacity: 100,
    align:
      kind === "header" || kind === "signature" || kind === "footer" || kind === "button"
        ? "center"
        : "left",
    lineHeight: 1.45,
    letterSpacing: kind === "editorial" || kind === "title" ? -0.8 : 0,
    padding:
      kind === "invite" || kind === "info"
        ? 24
        : kind === "header"
          ? 28
          : kind === "footer"
            ? 24
            : 0,
    margin: 0,
    gap:
      kind === "footer"
        ? 0
        : kind === "header"
          ? 29
          : kind === "signature" || kind === "editorial"
            ? 28
            : kind === "button"
              ? 26
              : kind === "security"
                ? 25
                : 22,
    width: 100,
    maxWidth: 600,
    visible: true,
    columns: 2,
    fields: {
      team: "Projeto Aurora",
      inviter: "Ana Martins",
      access: "Colaborador",
      expires: "22/12/2026",
    },
  };
}
export function makeDocument(
  id: string,
  name = "Convite de equipe",
  purpose = "Equipe",
): StudioDocument {
  return {
    id,
    name,
    purpose,
    version: 2,
    status: "Rascunho",
    theme: "azul",
    palette: { primary: "#225f99", secondary: "#edf7ff", detail: "#f58c47", ratios: [55, 30, 15] },
    blocks: ["header", "signature", "editorial", "invite", "button", "security", "footer"].map(
      (kind, i) => createBlock(kind as BlockKind, `${id}-${i}`),
    ),
  };
}
export function initialState(): StudioState {
  const docs = Object.entries(purposes).flatMap(([purpose, names]) =>
    names.map((name, i) => makeDocument(`${purpose.toLowerCase()}-${i}`, name, purpose)),
  );
  const documents: Record<string, History> = {};
  docs.forEach((d, i) => {
    if (i > 0) {
      d.version = 1;
      d.status = i % 4 === 0 ? "Publicado" : i % 3 === 0 ? "Em revisão" : "Rascunho";
      const editorial = d.blocks.find((b) => b.kind === "editorial");
      if (editorial) {
        editorial.text = d.name === "Boas-vindas" ? "Bem-vindo à sua nova mesa." : d.name + ".";
        editorial.subtext =
          "Uma nova conversa começa aqui. Confira os detalhes e construa o próximo passo com a gente.";
      }
    }
    documents[d.id] = { past: [], present: d, future: [] };
  });
  const first = docs[0]!;
  return {
    active: first.id,
    documents,
    versions: [
      {
        document: { ...first, version: 1, status: "Publicado" },
        date: "12 dez 2026 · 10:30",
        author: "Ana Martins (demo)",
        changes: "Primeira versão aprovada.",
      },
      ...docs
        .filter((d) => d.status === "Publicado")
        .map((d) => ({
          document: d,
          date: "14 dez 2026 · 14:00",
          author: "Equipe criativa (demo)",
          changes: "Modelo inicial publicado.",
        })),
    ],
    favorites: ["editorial", "button", "invite"],
    recent: [],
    saved: true,
  };
}
export type Action =
  | { type: "edit"; document: StudioDocument }
  | { type: "undo" | "redo" | "save" | "review" | "publish" | "archive" }
  | { type: "open"; id: string }
  | { type: "favorite" | "recent"; kind: BlockKind };
export function studioReducer(state: StudioState, action: Action): StudioState {
  const history = state.documents[state.active];
  if (!history) return state;
  const update = (h: History, saved = false) => ({
    ...state,
    documents: { ...state.documents, [state.active]: h },
    saved,
  });
  switch (action.type) {
    case "edit": {
      let next = action.document;
      if (history.present.status === "Publicado" || history.present.status === "Arquivado")
        next = { ...next, version: history.present.version + 1, status: "Rascunho" };
      else if (history.present.status === "Em revisão") next = { ...next, status: "Rascunho" };
      if (JSON.stringify(next) === JSON.stringify(history.present)) return state;
      return update({
        past: [...history.past, history.present].slice(-100),
        present: next,
        future: [],
      });
    }
    case "undo": {
      const previous = history.past.at(-1);
      if (!previous) return state;
      return update({
        past: history.past.slice(0, -1),
        present: previous,
        future: [history.present, ...history.future],
      });
    }
    case "redo": {
      const next = history.future[0];
      if (!next) return state;
      return update({
        past: [...history.past, history.present],
        present: next,
        future: history.future.slice(1),
      });
    }
    case "save":
      return { ...state, saved: true };
    case "review":
      return update({ ...history, present: { ...history.present, status: "Em revisão" } }, true);
    case "publish": {
      if (history.present.status === "Publicado") return state;
      const published = { ...history.present, status: "Publicado" as Status };
      return {
        ...update({ past: [], present: published, future: [] }, true),
        versions: [
          {
            document: structuredClone(published),
            date: "16 dez 2026 · agora (demo)",
            author: "Você (demo)",
            changes: "Conteúdo, composição e identidade publicados após confirmação.",
          },
          ...state.versions,
        ],
      };
    }
    case "archive":
      return update({ ...history, present: { ...history.present, status: "Arquivado" } }, true);
    case "open":
      return state.documents[action.id] ? { ...state, active: action.id, saved: true } : state;
    case "favorite":
      return {
        ...state,
        favorites: state.favorites.includes(action.kind)
          ? state.favorites.filter((k) => k !== action.kind)
          : [...state.favorites, action.kind],
      };
    case "recent":
      return {
        ...state,
        recent: [action.kind, ...state.recent.filter((k) => k !== action.kind)].slice(0, 8),
      };
  }
}
export function moveBlock(blocks: Block[], id: string, index: number): Block[] {
  const block = blocks.find((b) => b.id === id);
  if (!block) return blocks;
  const others = blocks.filter((b) => b.id !== id);
  others.splice(Math.max(0, Math.min(index, others.length)), 0, block);
  return others;
}
export function normalizeRatios(values: [number, number, number]): [number, number, number] {
  const clean = values.map((v) => Math.max(0, Math.min(100, v)));
  const total = clean.reduce((a, b) => a + b, 0);
  if (!total) return [55, 30, 15];
  const a = Math.round(((clean[0] ?? 0) * 100) / total);
  const b = Math.round(((clean[1] ?? 0) * 100) / total);
  return [a, b, 100 - a - b];
}
export function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const v = hex.replace("#", "");
    const rgb = [0, 2, 4]
      .map((i) => parseInt(v.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return (rgb[0] ?? 0) * 0.2126 + (rgb[1] ?? 0) * 0.7152 + (rgb[2] ?? 0) * 0.0722;
  };
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export function validLink(value: string): boolean {
  return /^(https?:\/\/|mailto:|\{\{[a-z_]+\}\})/i.test(value);
}
