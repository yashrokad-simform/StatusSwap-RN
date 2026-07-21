# StatusSwap AI — React Native implementation

Production React Native code for the locked 6-screen MVP, built on the shared
design system. This is an **overlay** for the existing Expo boilerplate you
provided — merge `app/` into your project's `app/`. 191 files (191 TS/TSX).

## Structure
```
app/
  App.tsx                       # wraps the tree in SafeAreaProvider (REPLACE)
  theme/                        # design tokens: Colors, Typography, Spacing,
                                #   Radius, Elevation, Borders, Opacity, Layout,
                                #   IconTokens, ComponentDefaults, index (MERGE)
  components/                   # 30 reusable components + index barrel (MERGE)
  navigation/AppNavigation.tsx  # 6 screens registered (REPLACE)
  constants/NavigationRoutes.ts # ROUTES enum extended (REPLACE)
  modules/
    index.ts                    # screen barrel (REPLACE)
    shared/                     # JobConfig, ACCENTS, APP_TABS, handleTabPress
    home/          # 1  Home / Dashboard
    new-project/   # 2  New Recording / Upload / Link
    accent/        # 3  Target Accent & Controls
    processing/    # 4  Processing / Job Progress
    preview/       # 5  Preview & Approval
    library/       # 6  Project Library
```

## How to integrate
1. **Merge** `app/theme` and `app/components` into your `app/` (these add the
   design system; keep your existing `theme/Metrics.tsx` and the existing
   `components/custom-button|custom-header|full-screen-loader|spinner`, which the
   barrel still re-exports).
2. **Add** the six module folders + `shared` under `app/modules`, and **replace**
   `app/modules/index.ts`.
3. **Replace** `app/navigation/AppNavigation.tsx`, `app/constants/NavigationRoutes.ts`,
   and `app/App.tsx`.
4. Run `yarn tsc --noEmit` and `yarn lint --fix` (the fixer normalizes import/JSX
   prop order; all non-auto-fixable rules are already satisfied).

## Dependencies
No new packages. Uses what the boilerplate already has: `react-native-safe-area-context`
(App.tsx now provides `SafeAreaProvider`), `@react-navigation/*`, your `useTheme`
hook, `navigateWithParam`/`navigationRef` utils, `ROUTES`/`AppEnvConst` constants,
and `theme/Metrics` (`scale`).

## Flow
Home → New Project → Accent & Controls → Processing → Preview & Approval → Library,
with a consistent 5-item bottom nav. Screen data comes from mock hooks with
`TODO(api)` seams; wire real thunks/selectors in the API phase. Profile/Settings
are nav destinations only (outside the locked MVP).

## QA fixes folded in
Real animated `Switch`; tick-mark `StepSlider`; `SegmentedControl` for toggles;
consistent tappable rows + one `EmptyState`; 4K locked (not selectable); delete
confirmation + success toast; loading skeletons (Library); parameterized progress
ring caption; `ErrorBoundary` around content.

## Notes
Code is hand-written to the repo's conventions but not compiled in this
environment (Yarn PnP). Inter fonts load via `expo-font`; `ProgressRing`,
`BottomSheet`, and `StepSlider` are in-house (no SVG/gesture deps) and can be
swapped for `react-native-svg` / `@gorhom/bottom-sheet` for extra polish.
