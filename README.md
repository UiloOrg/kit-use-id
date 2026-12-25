<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://uiloorg.github.io/kit/brand/uilo-kit-lockup-dark.svg" />
    <img src="https://uiloorg.github.io/kit/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# Unique ID @uilo/kit-use-id

English | [简体中文](https://github.com/UiloOrg/kit-use-id/blob/main/README.zh-CN.md)

Generates stable, readable ids for `label` / `aria-*` associations.

- Category: Hooks
- Repository: [UiloOrg/kit-use-id](https://github.com/UiloOrg/kit-use-id)
- Documentation: [uiloorg.github.io/kit/components/kit-use-id](https://uiloorg.github.io/kit/components/kit-use-id)

## Install

```bash
pnpm add @uilo/kit-use-id
```

## Usage

```ts
import { useId } from '@uilo/kit-use-id';

const id = useId(); // uilo-1
const fieldId = useId('field'); // field-2
```

- Stable within a component instance; does not change on re-render.
- Default prefix is `uilo`; a custom prefix can be passed.
- Requires Vue 3.5+; no extra runtime dependency.

## API

### Functions

#### `useId`

```ts
useId(prefix?: string): string
```

| Parameter | Type     | Default  | Description |
| --------- | -------- | -------- | ----------- |
| `prefix?` | `string` | `'uilo'` | —           |

**Returns**: `string`
