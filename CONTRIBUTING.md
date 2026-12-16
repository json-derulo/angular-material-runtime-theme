# Angular Material Runtime Theme

Monorepo for **angular-material-runtime-theme** — runtime Material Design 3 theming for Angular Material apps.

Change the primary brand color at runtime (user settings, white-labeling, accessibility themes) without recompiling Sass. The library derives M3 system tokens from one hex value using [Material Color Utilities](https://github.com/material-foundation/material-color-utilities).

## Projects

| Project                          | Description                                         |
| -------------------------------- | --------------------------------------------------- |
| [`projects/lib`](projects/lib)   | Publishable library (`AngularMaterialRuntimeTheme`) |
| [`projects/demo`](projects/demo) | Interactive showcase application                    |

## Quick start

```bash
pnpm install
pnpm start
```

Visit [http://localhost:4200](http://localhost:4200) to explore the demo: color picker, preset palettes, light/dark mode, and a broad set of Angular Material components.

## Build

```bash
pnpm run build:lib   # library → dist/
pnpm run build:demo  # demo app
pnpm run build       # both
```

## Documentation

Full installation, setup, API reference, and theming notes:

**[README.md](README.md)**

## Development

```bash
pnpm test        # Run all tests
pnpm test:compat # Run Angular version compatibility tests
pnpm lint
pnpm format
```

## Stack

- Angular
- Angular Material (M3)
- Material Color Utilities

## Release

Configure npm Trusted Publishing for `json-derulo/angular-material-runtime-theme` and
`release.yml` on GitHub Actions. Run **Actions → Release → Run workflow** on
`main` with `patch`, `minor`, `major`, or a higher stable version such as `1.0.0`.

The workflow derives the version from the latest stable Git tag. It runs lint,
format checks, tests (including the library build), and the demo build. It sets
the version only in `dist/lib`, publishes the packed artifact with provenance,
and creates a GitHub release with generated notes. If npm succeeds and GitHub
fails before tagging, rerun on the same commit with the same version. The
workflow verifies the published tarball's integrity before continuing.
