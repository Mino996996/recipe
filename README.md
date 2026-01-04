# レシピメモアプリ

検索とフィルター機能を備えたReactベースのレシピ管理アプリケーションです。

## 特徴

- 📝 レシピの追加・編集・削除
- 🔍 タイトルと材料での検索機能
- 🏷️ カテゴリフィルター（和食、洋食、中華、その他）
- 🥕 材料フィルター
- 💾 ローカルストレージでのデータ永続化
- 📱 レスポンシブデザイン（モバイル対応）
- 🎨 Tailwind CSSによる美しいUI

## 技術スタック

- **フロントエンド**: React 18 + TypeScript
- **ビルドツール**: Vite
- **スタイリング**: Tailwind CSS v4
- **状態管理**: React Hooks
- **データ永続化**: ローカルストレージ

## セットアップ

### 必要条件

- Node.js 18以上
- npm または yarn

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/YOUR_USERNAME/recipe.git
cd recipe

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

アプリは http://localhost:5173/ で起動します。

### ビルド

```bash
# プロダクションビルド
npm run build

# ビルドのプレビュー
npm run preview
```

## 使い方

1. **レシピの追加**: 画面右上の「+ 新規レシピ」ボタンをクリック
2. **検索**: 検索バーにレシピ名や材料を入力
3. **フィルター**: 左サイドバーでカテゴリや材料を選択
4. **詳細表示**: レシピカードの「詳細」ボタンをクリック
5. **編集**: 「編集」ボタンでレシピを更新
6. **削除**: 「削除」ボタンでレシピを削除（確認ダイアログ付き）

## プロジェクト構成

```
/recipe
├── src/
│   ├── types/           # TypeScript型定義
│   │   └── recipe.ts
│   ├── hooks/           # カスタムReact Hooks
│   │   └── useLocalStorage.ts
│   ├── utils/           # ユーティリティ関数
│   │   └── recipeUtils.ts
│   ├── components/      # Reactコンポーネント
│   │   ├── RecipeCard.tsx
│   │   ├── RecipeList.tsx
│   │   ├── RecipeForm.tsx
│   │   ├── RecipeDetail.tsx
│   │   ├── SearchBar.tsx
│   │   └── FilterPanel.tsx
│   ├── App.tsx          # メインコンポーネント
│   └── main.tsx         # エントリーポイント
├── public/              # 静的ファイル
└── package.json
```

## 将来の拡張予定

- [ ] バックエンドAPIとの連携
- [ ] ユーザー認証機能
- [ ] 画像アップロード機能
- [ ] レシピのエクスポート・インポート
- [ ] お気に入り機能
- [ ] 調理時間でのフィルタリング
- [ ] 難易度でのフィルタリング

## ライセンス

MIT

## 開発

```bash
# 型チェック
npm run type-check

# リンター
npm run lint
```
