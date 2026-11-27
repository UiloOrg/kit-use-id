# @uilo/kit-use-id

[English](https://github.com/UiloOrg/kit-use-id/blob/main/README.md) | 简体中文

为组件生成稳定、可读、可用于 `label` / `aria-*` 关联的 id。

- 文档：[uilo.dev/zh-CN/components/kit-use-id](https://uilo.dev/zh-CN/components/kit-use-id)

## 安装

```bash
pnpm add @uilo/kit-use-id
```

## 使用

```ts
import { useId } from '@uilo/kit-use-id';

const id = useId(); // uilo-1
const fieldId = useId('field'); // field-2
```

- 同一组件实例内保持稳定，不会因重渲染变化。
- 默认前缀 `uilo`，可传入自定义前缀。
- 依赖 Vue 3.5+，不引入额外运行时。
