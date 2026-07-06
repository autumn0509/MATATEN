# 貢献ガイド

このプロジェクトに参加する際の簡易ルール。

ブランチ戦略:
- `main`（または `master`）は常に安定版を保持
- 機能ごとに `feature/<名前>` ブランチを切り、作業は Pull Request でマージ

コミットメッセージ:
- 簡潔に変更点を示す（例: `Add player jump`）

コードスタイル:
- TypeScript を使用する場合は `eslint` / `prettier` を導入推奨

レビュー:
- PR は最低1人以上のレビューを受けてからマージ

Issue と PR のテンプレートは必要に応じて追加してください。

ローカルセットアップ（推奨）:
1. リポジトリをクローン
2. `npm install`
3. `npm run dev` で動作確認

連絡方法:
- GitHub Issues / Discussions を基本とし、緊急連絡はチームで合意した手段を使用
