# 顧客データ分析ダッシュボード

cust.csv 形式の顧客データを分析するダッシュボードです。

## 技術スタック

- **Next.js** (App Router)
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Base UI** (`@base-ui/react`) - ヘッドレスUIコンポーネント
- **Recharts** - グラフ

## セットアップ

```bash
npm install
```

## 開発

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## ビルド

プロジェクトパスに日本語が含まれる場合、Turbopack でエラーになるため Webpack でビルドします。

```bash
npm run build
npm run start
```

## データ

- 初期表示: `public/data/cust.csv` を自動読み込みします。
- 「CSVを選択」ボタンから任意の cust.csv 形式のファイルをアップロードできます。

### CSV 形式（例）

- customerid, lastname, firstname, areacode, area, birthday, age, sex, totalprice, lastorderdate

## 機能

- KPI: 顧客数・総売上・平均購入額・都道府県数
- 地域別顧客数（上位15件）
- 年齢層別・性別・購入額分布
- 最終注文年別トレンド
