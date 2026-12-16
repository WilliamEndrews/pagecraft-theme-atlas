import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Workspace } from "@/components/studio/workspace";
export const Route = createFileRoute("/")({
  validateSearch: z.object({ q: z.string().optional(), tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Estúdio Visual de Comunicação · Mesa Criativa" },
      {
        name: "description",
        content:
          "Um espaço para criar comunicações com identidade. Editor visual estruturado de e-mails da Mesa Criativa.",
      },
      { property: "og:title", content: "Estúdio Visual de Comunicação · Mesa Criativa" },
      {
        property: "og:description",
        content: "A mesa te escuta. Crie, revise e componha sua próxima comunicação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const { q = "", tab = "biblioteca" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const safeTab = ["biblioteca", "estrutura", "favoritos", "recentes"].includes(tab)
    ? tab
    : "biblioteca";
  return (
    <Workspace
      search={q}
      setSearch={(q) => void navigate({ search: (prev) => ({ ...prev, q }), replace: true })}
      tab={safeTab}
      setTab={(tab) => void navigate({ search: (prev) => ({ ...prev, tab }), replace: true })}
    />
  );
}
