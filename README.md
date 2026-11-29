# MyHealthfinder React card kit

A design exploration and reusable React components for presenting MyHealthfinder topic information in an MCP Apps-compatible host. The standalone preview uses illustrative titles and local interactions; it is **not connected to the MCP server**, does not generate personalized recommendations, and is not an official ODPHP product.

## Run the preview

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` checks and builds the preview. To reuse the card components, import `src/kit.css` before rendering `src/components.jsx` and use the Tailwind 4 Vite plugin to compile the Apps SDK UI styles. `src/preview.css` styles the standalone showcase.

## Components

- `TopicListCard`: a short list of `{ topicId, title }` objects, with `onSelect(topic)`, optional `onMore` and `onRetry` callbacks, and `loading` and `error` states. Existing topics stay visible during pagination and retry. Supply `onMore` when the server returns a non-null `nextOffset`.
- `TopicDetailCard`: accepts `{ title, sourceUrl?, lastUpdated? }`, with optional `onAsk(topic)` and `onBack` callbacks. The source link appears only when a URL is supplied. Only supply a verified official URL returned by the server.
- `UnavailableCard`: a localized unavailable state that does not switch languages automatically.
- `StateCard`: loading and retryable error states. All topic cards accept `language="en"` or `"es"` and set the card's language for assistive technology. Pass localized topics, date strings, and error text when supplying them from the application.

The components receive event handlers from the application. The preview demonstrates topic selection, returning focus to the selected row, pagination, and retry with local sample data. The follow-up button previews the message that the host could send.

## Connect to the MCP tools

The connected server's discoverable tools are `list_health_topics` and `get_health_topic`. They support English and Spanish. At the time of this review the catalog tool returned an internal error, so successful live responses and IDs could not be verified. No recommendation tool was discoverable. Do not send the demo IDs to the server.

1. Start the catalog with `list_health_topics({ language: 'en', limit: ..., offset: 0 })`. Map each returned `topics` entry to the list, and use the returned `nextOffset` for pagination. Do not infer a search feature from the catalog tool.
2. On selection, call `get_health_topic({ topicId, language })` using the exact official ID returned by the catalog. `status: 'found'` may supply `title`, `sourceUrl`, and `lastUpdated`; handle `not_found` explicitly. Use the publisher view or official link for the article text, attribution, and update information. Do not invent summaries from metadata.
3. If a translation is unavailable, ask before changing language. Keep language explicit across calls.
4. Use the MCP Apps bridge to receive tool results, invoke tools, and send user-initiated follow-up messages. Register an HTML UI resource and associate it with an appropriate render tool via `_meta.ui.resourceUri`; keep data tools usable without UI. Supply callbacks to these components from a host adapter. The bridge, server registration, resource packaging, state persistence, and deployment are **not implemented in this kit**. Follow the current [MCP UI integration guide](https://developers.openai.com/plugins/build/chatgpt-ui) for exact APIs and [UI guidelines](https://developers.openai.com/plugins/concepts/ui-guidelines) for display modes.

Do not add a questionnaire or claim an age/sex-specific result until an authoritative recommendation source and its eligibility rules have been integrated and validated. Avoid persisting or echoing sensitive health inputs unnecessarily; make any future collection purposeful and clear to the user.

## Tokens and visual direction

The kit uses Apps SDK UI controls and its surface, text, border, typography, and motion tokens, with MyHealthfinder-inspired purple accents. Set `data-theme="light"` or `data-theme="dark"` on the widget root or an ancestor. The standalone preview follows the system theme until its switch is used. Card actions stack when the card itself is narrow, and the preview skips motion when reduced motion is requested. See the [Apps SDK UI design system](https://openai.github.io/apps-sdk-ui/).

Each card header requests the specified [MyHealthfinder logo](https://odphp.health.gov/themes/custom/healthfinder/images/MyHF.svg) and shows a text fallback if it cannot load. The deployed MCP UI resource must allow `https://odphp.health.gov` in its `resourceDomains` CSP, or bundle an appropriately licensed copy of the logo and update the path. Confirm branding and logo-use requirements before release; the kit is not an official ODPHP product. The user-supplied asset inventory also lists a white arrow, blue chevron, magnifier, globe, and assessment logo. These are recorded for future controls; none is required for the present card flows. See the [UI integration guide](https://developers.openai.com/plugins/build/chatgpt-ui#content-security-policy-csp).

See [UX review and integration notes](docs/ux-review.md) for source observations, design tradeoffs, and remaining validation.
