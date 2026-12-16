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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Portfolio architecture

- Keep shared navigation and footer in the root's SiteShell around Outlet so every content page shares the same layout.
- Define editorial styles and semantic color tokens in src/styles.css; use Button variants for interactive controls to keep the design consistent.
- Keep project navigation and reusable page metadata in src/lib/portfolio.ts so project links and social metadata stay consistent.
- Build absolute social-image URLs with the request origin from src/lib/origin.functions.ts so previews and published hosts share the correct metadata.
- Use shared page layouts and proof components with optional content so unpublished case studies remain empty without invented claims.
- Keep Home project summaries, metrics and tools in src/lib/home-content.ts, with concrete metric tests to prevent attribution drift.
- Keep AI Lab and Builder content in src/lib/ai-builder-content.ts so image order, project attribution and pending assets stay consistent across pages and tests.
