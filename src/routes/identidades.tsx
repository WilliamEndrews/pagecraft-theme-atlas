import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogPage } from "@/components/studio/catalog";
export const Route = createFileRoute("/identidades")({
  validateSearch: z.object({ q: z.string().optional(), filter: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Identidades · Mesa Criativa" },
      {
        name: "description",
        content:
          "Identidades do Estúdio Visual de Comunicação. Protótipo interativo da Mesa Criativa.",
      },
      { property: "og:title", content: "Identidades · Mesa Criativa" },
      { property: "og:description", content: "Um espaço de criação, identidade e comunicação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  const { q = "", filter = "Todos" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CatalogPage
      section="identities"
      q={q}
      setQ={(q) => void navigate({ search: (prev) => ({ ...prev, q }), replace: true })}
      filter={filter}
      setFilter={(filter) =>
        void navigate({ search: (prev) => ({ ...prev, filter }), replace: true })
      }
    />
  );
}
