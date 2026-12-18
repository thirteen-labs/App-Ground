# my-expo-app

## Purpose

This app is a test ground for the `@thirteen-labs/react-native-mediastore` native module. Keep app code minimal and focused on exercising that package on Android and iOS.

## Stack

- **Language / Runtime**: TypeScript strict, Node via npm, Expo SDK 56, React Native 0.85.3, React 19.2.3
- **Framework**: Expo managed workflow with Metro and Babel, entry point `App.tsx`
- **Key dependencies**: NativeWind with Tailwind CSS 3, Reanimated 4 and Worklets, React Native Safe Area Context, `@thirteen-labs/react-native-mediastore`
- **Package manager**: npm

## Build approach

<TBD, set by /scope>

## Commands

```bash
npm install            # install
npm start              # dev server
npm run prebuild       # generate native projects
npm run lint           # lint and format check
npm run format         # format
```

Tests are not configured yet. The runner is set up by `/test`.

## Specs

Stored in `docs/specs/`. Format: `docs/specs/NNNN-title.md`.

## Tooling

- ESLint with `eslint-config-expo` and Prettier, including the Tailwind class sorter.
- Before each commit: lint, format and typecheck.
- Testing gate: unit and integration tests with a runner set up by `/test`.
- CI: lint, typecheck and tests on push.

## Git

- integration: on
- branch prefix: feat/
- commit: per-milestone

## Rules

- Functions and hooks are the default unit. Prefer composition over classes and inheritance.
- Keep functions pure where practical. Push side effects such as storage, network and media access to the edges, and make them explicit.
- Treat data as immutable. Use `const` and `readonly`, and never mutate a value in place.
- Avoid shared mutable state. Module level values stay constant.
- Prefer `map`, `filter` and `reduce` over imperative loops when they read more clearly.
- Handle expected failures with explicit result or union types and one shared error pattern, not scattered exceptions.
- Document exported APIs that other features depend on.
- Use one naming scheme for files, components, hooks and variables. Export by name only, without default exports.
- Meet WCAG AA basics on UI: labels, contrast and touch targets.
- Validate required environment values at startup and fail clearly when one is missing. Use conventional commit messages.

## Agent skills

Project skills live in [`.agents/skills/`](.agents/skills/), listed by source so a later task can load only what it needs.

- [Expo skills](.agents/skills/expo-overview/): `expo/skills`, official Expo and EAS guidance, including NativeWind, animations, project structure and upgrades.
- [React Native practices](.agents/skills/react-native-best-practices/): `callstackincubator/agent-skills`, performance, navigation and upgrade guidance.
- [Argent tools](.agents/skills/argent-metro-debugger/): `software-mansion/argent`, Metro debugger, Hermes profiler and UI testing.
- [React 19 patterns](.agents/skills/vercel-react-best-practices/): `vercel-labs/agent-skills`, React 19 performance and composition patterns.
- [Testing guidance](.agents/skills/react-native-testing/): `callstack/react-native-testing-library`, React Native Testing Library, Jest and the Expo preset.

MCP servers: Expo MCP (recommended), Context7 (recommended).

## Context files

<!-- Nested AGENTS.md files are listed here as they are created -->

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
