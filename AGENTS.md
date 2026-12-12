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

- Keep owner-supplied case studies in `src/content/case-studies.ts` and adapt them through `src/content/portfolio.ts`; this preserves existing project URLs and separates source facts from presentation.
- Project architecture diagrams render the case-study node/edge data with selectable nodes and reduced-motion-aware flow; this keeps diagrams consistent with each written system design.

- Use lazy-loaded React Three Fiber enhancements for the network story and architecture flows, with browser-safe 2D canvas or selectable SVG fallbacks on mobile, reduced motion and WebGL failure; this keeps the immersive desktop experience without sacrificing navigation or accessibility.
- Render only evidence-backed case-study sections through the portfolio adapter; omit screenshots, personal learning claims and project links when no owner source exists.
