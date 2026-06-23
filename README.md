# Bookmarker

A small Vue 3 app for browsing sports leagues. It loads leagues from
[TheSportsDB](https://www.thesportsdb.com/) and lets you filter them by name,
sport, and country.

## Features

- Search leagues by name
- Filter by sport and country (with country flags)
- Loading and error states while fetching data
- Clean architecture: domain entities, API clients, Pinia stores, and UI components

## Tech Stack

- [Vue 3](https://vuejs.org/) + `<script setup>` and TypeScript
- [Vite](https://vite.dev/) build tooling
- [Pinia](https://pinia.vuejs.org/) for state management
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vitest](https://vitest.dev/) for unit tests
- ESLint, oxlint, and Prettier for linting and formatting

## Project Structure

```
src/
├── core/
│   ├── api/         # HTTP clients for TheSportsDB endpoints
│   └── entities/    # Domain types (league, sport, country, season)
├── stores/          # Pinia stores (leagues, sports, countries)
├── composables/     # Reusable composition functions
├── components/      # UI components (filters, list, inputs)
└── views/           # Page-level components
```

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

### Lint and Format

```sh
pnpm lint
pnpm format
```

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).
