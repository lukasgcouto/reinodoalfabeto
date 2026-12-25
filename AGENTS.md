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

## Project rules
- Offer facts (price, activity count, guarantee, checkout link) live only in `src/lib/offer.ts`; landing components read from it so one edit updates every section and button.
- Landing page sections live in `src/components/landing/`, composed by `src/routes/index.tsx`; styling uses the toy-box tokens/utilities in `src/styles.css`.
- Testimonials render one original set in a native start-aligned horizontal snap scroller with mouse dragging, touch scrolling, a next-card peek and scroll-synced pagination dots; no autoplay or duplicate groups, so visitors control reading at every viewport size.
- Activity previews use the shared Embla carousel without autoplay plugins; scoped gallery styles preserve the rest of the page.
- Hero and Solution CTAs use the local #oferta anchor with smooth scrolling; the two Offer purchase buttons and Closing use the shared centralized checkout URL and forward the current visit's UTM parameters, while the dormant StickyCta retains its local #oferta link.

- The first screen (`Hero.tsx` + `HeroPromoBar`) faithfully reproduces the user's reference composition; its styles are scoped under `.ref-hero`/`.hero-promo` in `src/styles.css` so other sections stay unchanged.
- Keep the Hero description as one SSR-rendered paragraph; responsive `display: contents` and grid placement preserve its positions without duplicate accessible content or viewport-dependent rendering.
- Render the decorative garden as an aria-hidden vector inside the existing Hero ground bounds, using scoped token colors; this keeps landscape refinements independent of product and content layout.

- Keep testimonial quotes, names and roles as literal text in individual JSX cards so the visual editor can target each text independently; do not generate their copy from mapped records.
