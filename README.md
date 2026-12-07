# world

公開向けの個人ブログ＋プロフィールサイト。記事は Markdown で管理する。

## 構成

- フレームワーク：Astro
- 記事：`src/content/articles/` の Markdown（frontmatter: `title`, `date`, `tags`, `description`）
- 固定ページ：`src/content/pages/` の Markdown（frontmatter なし。`about.md` が About 本文、`profile.md` がトップのプロフィール欄）。記事・固定ページとも Code スペースの world 表示から編集でき、反映（world の main へ push）で公開される
- ページ：トップ `/`、記事一覧 `/articles`、記事 `/articles/[slug]`、タグ `/tags`・`/tags/[tag]`、About `/about`

## 開発

前提：Node.js 20 以上

```bash
npm install
npm run dev      # 開発サーバー
npm run build    # dist/ へビルド
npm run preview  # ビルド結果のプレビュー
```

## Cloudflare Workers デプロイ設定

静的アセットとして Workers へデプロイする（`wrangler.toml` の `[assets] directory = "./dist"`）。

| 項目 | 値 |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Node.js | 20 以上 |

GitHub リポジトリと Cloudflare Workers を連携し、push で自動デプロイする想定。
