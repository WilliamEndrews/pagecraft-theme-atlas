<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Studio architecture
- Keep prototype data in the shared StudioProvider session, without remote services or browser persistence, because this is an explicitly frontend-only reference.
- Keep ordered block operations and immutable publication snapshots in studio-model.ts, because all editing paths must enforce the same governance rules.
- Separate email rendering from editor controls through EmailDocument's preview mode, because previews must never include selection or editing affordances.
- Keep interface brand tokens in styles.css and email themes in studio-model.ts; keep email-safe typography independent of interface fonts.
- Keep URL filters and navigation in TanStack file routes and reusable studio views in components/studio, because the prototype must preserve navigable and shareable sections.
- Use official emblem assets only when supplied, because the institutional proportions cannot be reconstructed from the color spectrum.

- Render the supplied full official logo through OfficialLogo with intrinsic proportions and a light support surface on Blueprint; never recolor or crop the mark, because its integrated signature must remain intact.
