# 个人技能网站框架 · FDE 映射版

> 从复旦 MBA 分享《FDE：AI从Demo到商用的「最后一公里」——CTO视角》抽出理论 / 实操结构，映射为 **刘晔瑛（CodeCaptain）** 个人技能站点的信息架构与静态壳。  
> 本目录是**框架**（IA + 内容骨架 + 可预览 HTML），不是完整运营站。

## 与分享的关系

| 分享段落 | 本框架模块 |
|----------|------------|
| 开场 · Deployment Gap | `content/01` → `site/index.html#/` |
| 发展历程与沿革 | `content/09` → `#/history` |
| 由来定义 + 能力模型 | `content/02`+`03` → `#/theory` |
| 实操 | `content/04–06` → `#/practice` |
| 案例 | `content/07` → `#/cases` |
| 总结 | `content/08` → `#/checklist` |
| 技能总览 | `02-技能树.md` → `#/skills` |
| PPT 图示抽取总结 | `../03-PPT图示借鉴内容抽取与总结.md` → `#/diagrams` |
| 图示映射表 | `content/10-图示映射.md` |

正本课件目录：上一级（`00-分享规划.md` / `01-PPT大纲.md` / `03-PPT图示借鉴内容抽取与总结.md`）。  
人设只引用：`分享/0.个人介绍/刘晔瑛-个人信息.md` 已列事实。

## 目录说明

```text
个人技能网站框架/
├── README.md           # 本文件
├── 00-结构总览.md
├── 01-信息架构.md
├── 02-技能树.md
├── content/            # Markdown 内容正本（骨架）
└── site/               # 静态站点壳（深蓝科技风 · Hash SPA）
    ├── index.html      # 单一 SPA 壳（全部视图）
    ├── *.html          # 旧页 stub → index.html#/…
    ├── js/router.js    # hash 路由
    ├── js/banner.js    # 首页 Banner 轮播
    ├── css/theme.css
    └── diagrams/       # PNG（与上级「示意图-科技风格」同步）
```

## 技术形态

- **Vanilla Hash SPA**，无构建、无框架。
- 路由：`#/` `#/history` `#/theory` `#/practice` `#/skills` `#/cases` `#/diagrams` `#/checklist`
- 首页顶部 **Banner 轮播**（5 张行业代表图示，约 5s 自动切；悬停暂停；点击进图示馆）

## 视觉风格

站点壳对齐 [FDEHOME](https://fdehome.com/index.html) 气质：深蓝底、蓝图网格、钴蓝主按钮、天青高亮字、大数字指标带、圆角能力卡片。内容仍是本框架的主张 / 沿革 / 理论 / 实操结构，不照搬对方业务文案。

## 如何预览站点

```bash
cd site && python3 -m http.server 8765
# 浏览器打开 http://127.0.0.1:8765/
# 或带 hash：http://127.0.0.1:8765/#/theory
```

本地直接 `open site/index.html` 也可；旧 `theory.html` 等会 `location.replace` 到对应 hash。

## 下一步（未纳入本轮）

- 填满 `content/` 中「个人证据槽」
- 接入真实头像 / 微信二维码 / CSDN 链接页脚
- 若需正式域名：可迁到 Astro / 现有门户，导航保持 `01-信息架构.md`
