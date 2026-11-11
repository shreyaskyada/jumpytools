# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

AGENTS.md (imported above) holds the authoritative architecture, tool-structure, and AdSense/SEO rules. `architecture.md` and `seo_optimization_guide.md` are longer versions of the same rules. `tools-to-add.md` is the backlog of tools still to build. The notes below cover what those files leave out or where the code differs from them.

## Commands

pnpm workspace (pnpm 9) + Turborepo. Run from the repo root:

```sh
pnpm dev                              # all dev tasks (web: next dev on :3000)
pnpm build                            # turbo build
pnpm lint                             # turbo lint (web & engines use --max-warnings 0)
pnpm check-types                      # turbo check-types (web runs `next typegen` first)
pnpm format                           # prettier on ts/tsx/md

pnpm --filter web dev                 # web only
pnpm --filter @repo/engines lint      # one package
pnpm --filter @repo/engines check-types

pnpm start | pnpm ios | pnpm android  # mobile (Metro / native run)
pnpm --filter mobile test             # jest (mobile only)
pnpm --filter mobile test -- __tests__/App.test.tsx   # single test file
```

Only `apps/mobile` has tests (Jest, `__tests__/`). The web app and engines have no test runner.

## Where the code differs from the docs

- **Mobile uses bare React Native CLI 0.86, not Expo.** It is styled with NativeWind v4 (Tailwind 3). The web app uses Tailwind v4, so the two Tailwind configs are separate. `metro.config.js` watches the workspace root and forces `react`/`react-native` to resolve from `apps/mobile/node_modules`, so keep that override if you add shared packages.
- **`packages/services` and `packages/shared` do not exist yet.** The packages that do exist are `engines`, `ui` (a stub), `eslint-config`, and `typescript-config`. Create `services` and `shared` when you first need them (e.g. clipboard or download helpers).
- **`@repo/engines` has no build step.** `package.json` exports `"./*": "./*/index.ts"`, so apps import raw TS as `@repo/engines/<tool-name>`. Any npm dependency an engine needs (e.g. `diff`, `qrcode`, `marked`) must be added to `packages/engines/package.json`.
- **Canonical URLs use `SITE_URL` from `apps/web/config/site.ts`**, not a hardcoded domain. The domain in AGENTS.md's example is illustrative only. Copy the pattern from an existing `page.tsx` (e.g. `apps/web/app/tools/json-formatter/page.tsx`).

## Web app wiring (apps/web)

- Next.js 16 App Router. UI primitives are shadcn-style components in `components/ui/`, toasts use `sonner`, and icons use `lucide-react`.
- `components/layout/ToolLayout.tsx` (client component) renders the breadcrumbs, the single `<h1>`, the favorites toggle, related tools, the About/FAQ sections, and all JSON-LD. Each `<ToolName>Tool.tsx` wraps its UI in `<ToolLayout metadata={TOOL_METADATA} faqs={TOOL_FAQS} aboutParagraphs={TOOL_ABOUT}>`. All three values come from the engine's `constants.ts`.
- `config/tools.ts` is the tool registry (`slug`, `title`, `description`, `category`, `featured`, `fullWidth`). It drives the home page, category pages, related tools, the sitemap (`app/sitemap.ts`), and the fuzzy URL resolver. **A new tool must be added here or it won't appear anywhere.** `category` must be one of the ids in `config/categories.ts`: `developer-tools`, `text-content`, `image-tools`, `design-color`, `math-calc`, `security-tools`, `utility-tools`, `fun-games`.
- `app/tools/[slug]/page.tsx` catches unknown `/tools/*` URLs and redirects them to the best-matching registered tool, using word normalization, synonyms, and weighted scoring against `config/tools.ts`. Root-level short aliases (e.g. `/jwt`, `/qr`) are listed by hand in `next.config.js` `redirects()`. Add entries there for new tools.

## Mobile app wiring (apps/mobile)

- There is no router. `App.tsx` keeps an `activeTool` state, a hardcoded `sampleTools` list, and a conditional that renders each tool's `screen.tsx`. Only a few tools (json-formatter, hash-generator, unit-converter) are wired up there, even though `tools/` contains a folder for every tool. A tool only becomes reachable after you import its screen in `App.tsx` and add a branch for it.
- UI primitives live in `components/ui/` (button, card, badge, input), and icons use `lucide-react-native`. Dark mode comes from NativeWind's `useColorScheme`.
