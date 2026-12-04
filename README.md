<p align="center">
  <img src="docs/brand/banner.png" alt="PicLab Studio — offline layout bench for Xiaohongshu creators" width="100%" />
</p>

<p align="center">
  <strong>给小红书创作者的离线排版工作台</strong>——模板可拆、项目在本机。<br/>
  An offline layout bench for Xiaohongshu creators — editable templates, projects on your machine.
</p>

<p align="center">
  <a href="https://marsresearcher.github.io/piclab/"><img src="https://img.shields.io/badge/demo-live-34d3c0?style=flat-square&logo=github" alt="Live demo" /></a>
  <a href="https://github.com/MarsResearcher/piclab/releases/tag/v0.1.35"><img src="https://img.shields.io/badge/version-0.1.35-0b0e11?style=flat-square" alt="Version" /></a>
  <a href="https://github.com/MarsResearcher/piclab/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/MarsResearcher/piclab/ci.yml?branch=master&style=flat-square&label=CI" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1a2027?style=flat-square" alt="MIT" /></a>
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/storage-IndexedDB-6b7280?style=flat-square" alt="IndexedDB" />
</p>

<p align="center">
  打开 <a href="https://marsresearcher.github.io/piclab/">在线演示</a> 即可用 · 无需账号 · 数据留在浏览器本机
</p>

---

## Why PicLab

| 原则 | 你会得到 |
| --- | --- |
| **离线优先** | 项目与「我的模板」存在 IndexedDB — 关标签也能续上 |
| **模板是文档** | 可拆节点（字 / 图 / 形 / 组）— 不是锁死的 SKU |
| **中国场景原生** | 小红书 3:4 笔记 · 手账壳 · 成套内页 · 公众号封面 |
| **Studio → Lab** | Studio 排版导出；Lab 可选像素实验（同应用、无付费墙） |

Beachhead：**小红书创作者**（封面 / 多页笔记 / 手账风信息图）。侧翼（公众号、练习纸、Lab）保留，但不抢主叙事。产品共识见 [`docs/PRODUCT.md`](docs/PRODUCT.md)。

---

## Try it in 60 seconds

**→ [https://marsresearcher.github.io/piclab/](https://marsresearcher.github.io/piclab/)** · Chromium / Firefox / Safari · no signup

```bash
git clone https://github.com/MarsResearcher/piclab.git
cd piclab && npm install && npm run dev
```

| Check | Command |
| --- | --- |
| Offline critical path | `npm run smoke` |
| Typecheck + production | `npm run build` |

Walkthrough: [`docs/getting-started.md`](docs/getting-started.md).

---

## Product tour

**主路径：** 首页选模板 → **预览** → **使用此模板** → 改字换图 → **导出** PNG / ZIP / PDF。

<p align="center">
  <img src="docs/screenshots/studio-editor.jpg" alt="PicLab Studio editor" width="100%" />
</p>

**小红书编辑态** — 手账壳与主题仍在画布内容层，工具铬条保持石墨设计工具气质。

<p align="center">
  <img src="docs/screenshots/xhs-editor.jpg" alt="Xiaohongshu journal template in Studio editor" width="100%" />
</p>

| 首页找模板 | 预览后再用 |
| :---: | :---: |
| <img src="docs/screenshots/lite-home.jpg" alt="Lite Home template shelves" width="100%" /> | <img src="docs/screenshots/template-preview.jpg" alt="Template preview" width="100%" /> |

---

## Capabilities

- **L1 内置签名** — 摄影向封面、文字干货卡、手账壳、成套笔记（`src/studio/templates/`）
- **L2 场景** — 空白起点：`xhsNote` / `wechatCover` / poster / social / ad / card / 练习纸
- **L3 我的模板** — 「另存为模板」→ 本地 `templateStore`
- **导出** — 单页 PNG、多页 ZIP、PDF（可选出血）
- **练习纸** — A4 田字格 / 拼音格 / 书法格（几何独立、不入 L1 目录）
- **素材** — 打包 Unsplash 图库 + Lucide / Open Doodles 贴纸
- **Lab** — FFT、卷积、像素排序等实验；同一离线应用

非目标：账号体系、云同步刚需、模板商城锁 SKU、美图式修图、多人协作。

---

## Architecture

```mermaid
flowchart LR
  UI["UI · Lite Home / Editor"] --> Store["Store · Doc / Project / Template"]
  Store --> Model["Model · nodes + schema migrate"]
  Store --> Engine["Engine · paint / hit / transform"]
  Scenes["Scenes + Templates"] --> Store
  Engine --> Export["Export · PNG / ZIP / PDF"]
  Lab["Lab experiments"] --> Workers["Workers · heavy ops"]
```

UI 只经 **stores & plugins** — 文档编辑不直接碰像素。

```
model/ → store/ → engine/ → plugins/ → scenes/ + templates/ → export/
UI: src/ui/studio/
```

Details: [`src/studio/ARCHITECTURE.md`](src/studio/ARCHITECTURE.md) · [`docs/getting-started.md`](docs/getting-started.md).

---

## Lab

Optional free pixel playground behind Studio:

1. Copy `src/experiments/template.ts`
2. Implement `id / name / params / apply(imageData, params)`
3. Register in `src/core/experimentRegistry.ts`

---

## Tech stack

React 19 · TypeScript 5 · Vite 6 · Canvas 2D · IndexedDB · Web Workers

---

## Community & support

| Need | Go to |
| --- | --- |
| Questions & ideas | [Discussions](https://github.com/MarsResearcher/piclab/discussions) |
| Bugs / scoped features | [Issues](https://github.com/MarsResearcher/piclab/issues) |
| How we help | [`docs/SUPPORT.md`](docs/SUPPORT.md) |
| Contribute | [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) · [`docs/CODE_OF_CONDUCT.md`](docs/CODE_OF_CONDUCT.md) |
| Product direction | [`docs/PRODUCT.md`](docs/PRODUCT.md) |
| Security | [`docs/SECURITY.md`](docs/SECURITY.md) — **not** a public issue |
| Docs index | [`docs/README.md`](docs/README.md) |

- Prefer small, reviewable PRs
- UI changes: include a screenshot or short clip
- Keep offline-first — no required cloud backend for core Studio

---

## Roadmap

| Now | Next |
| --- | --- |
| Raise L1 builtin craft (shelf first impression → photo signatures → text cards) | Remaining “direction right but weak” cases |
| Graphite design-tool chrome | Learn from real Xiaohongshu creator usage |
| Smoke + architecture docs | Curated good-first-issues |

See [`CHANGELOG.md`](CHANGELOG.md) and [`docs/RELEASING.md`](docs/RELEASING.md).

---

## License

[MIT](LICENSE) © 2026 MarsResearcher / PicLab contributors.

Bundled fonts & photos keep their own licenses — `public/**/CREDITS.md`, `public/fonts/OFL-NOTICE.txt`.

---

<p align="center">
  <sub>English docs · Chinese UI · PRs welcome for bilingual improvements</sub>
</p>
