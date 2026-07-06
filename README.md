# MATATEN

短期間で作る2D（神視点）サンドボックス風ゲームのプロトタイプ。

概要:
- コンセプト：死亡で別世界へ転生するシステム（マイクラ風）
- ジャンル：2Dサンドボックス（ドット絵）
- エンジン（候補）：Phaser（TypeScript）

開発環境（推奨）:
- Node.js + npm
- TypeScript
- Phaser
- VS Code

クイックスタート:
```bash
# プロジェクト作成（例）
npm init -y
npm install phaser
# または Vite のテンプレートを使う場合
npm create vite@latest my-game -- --template vanilla-ts
cd my-game
npm install
npm install phaser
npm run dev
```

共同開発手順（ローカル）:
1. リポジトリを初期化: `git init`
2. ファイルを追加してコミット
3. GitHub にリポジトリを作成してリモートを追加
4. ブランチを切って Pull Request ベースで作業

詳しいガイドは `CONTRIBUTING.md` を参照してください。

---

リポジトリ構成の提案:
- `src/` : ソースコード
- `assets/` : スプライト・音声等
- `docs/` : 仕様やメモ
- `plan.md`, `tech.md` : 企画・技術選定
