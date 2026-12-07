# world

公開向けの個人ブログ＋プロフィールサイト。記事は Markdown で管理する。

## 構成

- フレームワーク：Astro
- 記事：`src/content/articles/` の Markdown（frontmatter: `title`, `date`, `tags`, `description`）
- ページ：トップ `/`、記事一覧 `/articles`、記事 `/articles/[slug]`、タグ `/tags`・`/tags/[tag]`、About `/about`

## 開発

前提：Node.js 20 以上

```bash
npm install
npm run dev      # 開発サーバー
npm run build    # dist/ へビルド
npm run preview  # ビルド結果のプレビュー
```

## Cloudflare Pages デプロイ設定

| 項目 | 値 |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | 20 以上（環境変数 `NODE_VERSION=20` 等で指定） |

GitHub リポジトリと Cloudflare Pages を連携し、push で自動デプロイする想定。
