# Design system (frontend)

Public UI under `src/app/(frontend)/` uses the monorepo package **`@dappermountain/ui`**. App code should treat that package as the shared design system.

Implementation lives in **`packages/ui/`** at the repo root: Tamagui 2.x config, RSC-safe color palettes, and universal primitives.

## Imports

```tsx
import { ButtonFrame, ButtonText } from '@dappermountain/ui/universal/button'
import { Card, CardHeader, CardTitle } from '@dappermountain/ui/universal/card'
import { Separator } from '@dappermountain/ui/universal/separator'
import { Text } from '@dappermountain/ui/universal/text'
import { themeColors } from '@dappermountain/ui/universal/colors'
import tamaguiConfig from '@dappermountain/ui/universal/config'
```

Prefer themed primitives from `@dappermountain/ui`. Layout stacks (`XStack` / `YStack`) may be imported from `tamagui` in the app.

## Next.js wiring

- `next.config.ts` composes **`withPayload`**, transpiles **`@dappermountain/ui`**, **`tamagui`**, and **`react-native-web`**, and aliases `react-native` → `react-native-web` for Turbopack
- `src/components/tamagui/provider.tsx` — `TamaguiRootProvider` flushes SSR CSS via `useServerInsertedHTML`
- `(frontend)/layout.tsx` mounts the provider and sets the document background from **`universal/colors`** (not the Tamagui config module) so Server Components stay safe

## Adding UI

1. Prefer existing exports from `@dappermountain/ui`.
2. Need a new primitive? Add it once under `packages/ui/src/universal/components/`.
3. Need shared tokens? Extend `packages/ui/src/universal/config/colors.ts` and the Tamagui themes.
4. Keep app-specific composition in `src/app/(frontend)/_components/`.

## App Router layout (`src/app/(frontend)/`)

```text
(frontend)/
├── layout.tsx              # Server — html/body, i18n, Tamagui provider
├── page.tsx                # Server — data for the home route
├── globals.css
├── actions/
│   └── switch-language.ts  # Server Action (payload-lng cookie)
└── _components/            # Colocated UI (not routed)
    ├── providers.tsx       # FrontendProviders (client)
    ├── home-page.tsx       # HomePage (client)
    └── language-switcher.tsx
```

## Related docs

- Root [`AGENTS.md`](../../../AGENTS.md)
- [`CODE_CONVENTIONS.md`](CODE_CONVENTIONS.md)
