I used AI as explained here:

- I had code completion active most of the time to increase typing speed
- Creating the search components UI
- Writing tests
- Adding loading and error state to the LeagueList and LeagueItem component
- chunk the commits into smaller, more manageable pieces

Things implemented after 90 minutes:

Tests and Some error states, i focused too much on laying down the structure correctly that maybe I got a little extra verbose than needed and it took me longer than expected.

## Design decisions

- **Layered structure (`core` / `stores` / `components`).** Domain entities and
  API clients live under `src/core`, isolated from Vue. Stores depend on core,
  components depend on stores. This keeps the API/data layer framework-agnostic
  and easy to test in isolation.

- **API clients as plain modules, not classes.** Each endpoint is a small
  function exposed through a single object (e.g. `leaguesClient`). They map the
  raw API DTOs (`name_en`, `flag_url_32`) into clean domain types (`name`,
  `flagUrl`) so the rest of the app never deals with the API's naming.

- **Pinia setup stores.** Each store (leagues, sports, countries) exposes
  `data`, `loading`, and `errorMessage` refs plus a fetch action. This gives a
  consistent shape across stores and lets the UI render loading/error/empty
  states uniformly.

- **Client-side filtering.** Sport and country drive the API request, while the
  text search filters the already-fetched leagues client-side (computed). Avoids
  a network round-trip per keystroke.

- **Caching to work around the free API.** The leagues client caches responses
  by `country-sport`, and the leagues store skips refetching when the
  sport/country pair hasn't changed (`lastQuery`). This minimizes calls to the
  rate-limited free TheSportsDB key.

- **`search_all_leagues` over `all_leagues`.** The free API's `all_leagues`
  endpoint only returns Soccer, so the search endpoint is used to get usable
  results per country/sport (noted inline in the client).

- **Reusable composables.** `onClickOutside` (dropdown dismissal) and
  `useSeasons` (per-league season fetching) are extracted as composables rather
  than baked into components, so they can be reused and unit-tested.

- **Consistent error handling.** Clients throw typed `Error`s; stores/composables
  catch and narrow with `instanceof Error` before surfacing a message, keeping
  error state predictable for the UI.
