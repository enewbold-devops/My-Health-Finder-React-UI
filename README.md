# MyHealthfinder React card kit

A design exploration and reusable React components for presenting MyHealthfinder topic information in an MCP Apps-compatible host. The standalone preview uses illustrative titles and local interactions; it is **not connected to the MCP server**, does not generate personalized recommendations, and is not an official ODPHP product.

## Run the preview

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` checks and builds the preview. Import `src/components.jsx` and `src/kit.css` to reuse the card components. The surrounding showcase styles in `src/preview.css` are for review only and are not intended to be embedded in ChatGPT.

## Components

- `TopicListCard`: a short list of `{ topicId, title }` objects, with `onSelect(topic)` and optional `onMore`, `loading`, `error`, and `onRetry` callbacks. Provide the next page only when the server returns a non-null `nextOffset`.
- `TopicDetailCard`: accepts `{ title, sourceUrl?, lastUpdated? }`, with optional `onAsk(topic)` and `onBack` callbacks. The source link appears only when a URL is supplied. Only supply a verified official URL returned by the server.
- `UnavailableCard`: a localized unavailable state that does not switch languages automatically.
- `StateCard`: loading and retryable error states for the English preview. `TopicListCard`, `TopicDetailCard`, and `UnavailableCard` accept `language="en"` or `"es"`; full production localization, including states, dates, screen-reader text, and error messages, remains to be completed.

The components are deliberately host-independent: handlers are supplied by the application. The preview's back, next, and ask actions demonstrate UI state only. In a real inline experience, select a topic to call or render a **new card**; avoid using one inline card as a multi-screen browser. Use fullscreen only if a more involved workflow needs it.

## Connect to the MCP tools

The connected server's discoverable tools are `list_health_topics` and `get_health_topic`. They support English and Spanish. At the time of this review the catalog tool returned an internal error, so successful live responses and IDs could not be verified. No recommendation tool was discoverable. Do not send the demo IDs to the server.

1. Start the catalog with `list_health_topics({ language: 'en', limit: ..., offset: 0 })`. Map each returned `topics` entry to the list, and use the returned `nextOffset` for pagination. Do not infer a search feature from the catalog tool.
2. On selection, call `get_health_topic({ topicId, language })` using the exact official ID returned by the catalog. `status: 'found'` may supply `title`, `sourceUrl`, and `lastUpdated`; handle `not_found` explicitly. Use the publisher view or official link for the article text, attribution, and update information. Do not invent summaries from metadata.
3. If a translation is unavailable, ask before changing language. Keep language explicit across calls.
4. Use the MCP Apps bridge to receive tool results, invoke tools, and send user-initiated follow-up messages. Register an HTML UI resource and associate it with an appropriate render tool via `_meta.ui.resourceUri`; keep data tools usable without UI. Supply callbacks to these components from a host adapter. The bridge, server registration, resource packaging, state persistence, and deployment are **not implemented in this kit**. Follow the current [MCP UI integration guide](https://developers.openai.com/plugins/build/chatgpt-ui) for exact APIs and [UI guidelines](https://developers.openai.com/plugins/concepts/ui-guidelines) for display modes.

Do not add a questionnaire or claim an age/sex-specific result until an authoritative recommendation source and its eligibility rules have been integrated and validated. Avoid persisting or echoing sensitive health inputs unnecessarily; make any future collection purposeful and clear to the user.

## Tokens and visual direction

`src/kit.css` defines a fixed light card surface, dark text, and `color-scheme: light` independently of the host's dark mode and color variables. The supplied ODPHP stylesheet uses deep purple `#21175d`, blue `#2f6ae1`, and white; the kit uses those colors and a darker blue `#2b388f` for readable interactive text. The preview's dark-chat switch simulates a dark surrounding conversation; it does not change ChatGPT's settings. Host styles or forced-color accessibility settings can still affect rendering, so validate the integrated widget in both host themes. The original site uses Montserrat and Open Sans; the kit retains system typography for the embedded host.

Each card header requests the specified [MyHealthfinder logo](https://odphp.health.gov/themes/custom/healthfinder/images/MyHF.svg) and shows a text fallback if it cannot load. The deployed MCP UI resource must allow `https://odphp.health.gov` in its `resourceDomains` CSP, or bundle an appropriately licensed copy of the logo and update the path. Confirm branding and logo-use requirements before release; the kit is not an official ODPHP product. The user-supplied asset inventory also lists a white arrow, blue chevron, magnifier, globe, and assessment logo. These are recorded for future controls; none is required for the present card flows. See the [UI integration guide](https://developers.openai.com/plugins/build/chatgpt-ui#content-security-policy-csp).

See [UX review and integration notes](docs/ux-review.md) for source observations, design tradeoffs, and remaining validation.
