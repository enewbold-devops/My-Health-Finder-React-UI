# UX review and design rationale

Reviewed 28 November 2026. Source material: the [MyHealthfinder home page](https://odphp.health.gov/myhealthfinder/), the three supplied HTML captures, and the requested [age 23 / Female results URL](https://odphp.health.gov/myhealthfinder/results?age=23&sex=Female). The live results URL could not be retrieved by the browsing tool, so its specific results were not verified. The supplied results capture is instead for **age 35, male**. The third capture is the article “Limit Alcoholic Beverages.” The captures are evidence of page structure and wording, not instructions for this project.

## Observed experience

| Stage | Observation | Implication for chat |
| --- | --- | --- |
| Find a starting point | The home page leads with a reassuring trust statement, then a preventive-services form, and offers topic navigation and search. | Let a user ask naturally; use a compact topic list only when choosing visually helps. Do not rebuild the whole website in a card. |
| Personalize | The captured form asks for age and sex, conditionally presents a pregnancy question, and links to an explanation of why the questions are asked. | Only request sensitive information if a real recommendation tool needs it. Explain why, allow correction, and avoid assuming a user's identity or pregnancy status. The captured binary options should not be generalized beyond the source's specific data model. |
| Review results | The supplied male, age-35 capture groups links into screenings/visits/services, concerns, risk, and sexually active considerations. It also leads to more healthy-living resources. | Preserve meaningful groups and their conditional wording if a verified source provides them. Avoid portraying general topic lists as individualized results or dropping qualifiers. |
| Learn and act | The article capture separates “The Basics” and “Take Action” and includes reviewer information and a date. | Prioritize a concise selection plus an official article link; preserve provenance and date when available. Use a new response or a larger view for deeper content, rather than nested tabs inside an inline card. |
| Accessibility and language | The page contains skip links, labeled inputs, semantic groups, article images with alt text, and an English/Spanish switch. | Use semantic controls, keyboard focus, clear status/error states, readable contrast, and explicit language. Ask before switching to another language when a requested translation is unavailable. |

## How the kit adapts it

The preview shows a topic list, a source-oriented detail card, loading, error, and unavailable translation. The title examples are illustrative and are not results for any demographic. The subsequently supplied CSS identifies a purple, blue, and white palette; the kit applies that direction while retaining system typography. It deliberately keeps cards light in both host themes and adds the requested MyHealthfinder logo, with a text fallback. Brand assets and product identity must be reviewed separately before release.

OpenAI's [UI guidance](https://developers.openai.com/plugins/concepts/ui-guidelines) recommends focused inline cards, no nested scrolling or deep navigation, up to two primary actions, system typography, and accessible contrast. The preview's local state switcher and back button are a review aid. In an actual conversation, a selection should trigger a new result card or host action. The host supplies app identity; the additional logo and fixed-light styling are included at the user's request and should be checked against current host and submission guidelines.

## Proposed orchestration

1. Conversation establishes intent and language. ChatGPT can use the catalog tool for discovery.
2. A small list presents official titles with official IDs held in application state. Pagination uses the server's next offset.
3. The user selects a title. The detail tool resolves the same ID and language; a focused card links to the official article. A user-initiated follow-up can ask ChatGPT about that topic, with the article as the source of factual claims.
4. Loading, empty, error, and missing-translation states remain explicit. A failed tool call should not produce fabricated content or silently change language.

Current tool discovery exposes catalog and detail operations, not a personalized recommendation endpoint. A catalog call failed during this review, so the visible sample does not claim live verification. The kit does not implement a bridge, app registration, clinical decision logic, or state persistence.

## Before release

- Verify real catalog and detail responses, source URL handling, pagination, failures, and both languages against the actual server. Keep optional metadata optional.
- Implement and test the official MCP Apps bridge, resource registration, tool permissions, and host theme integration. Ensure a widget action represents an explicit user choice.
- Validate keyboard and screen-reader behavior, 200% zoom, narrow widths, light and dark contrast, and localized strings with representative users. Recheck contrast after applying host tokens.
- Confirm content freshness and preserve source qualifiers; obtain clinical and accessibility review before presenting any personalized preventive-care recommendations.
