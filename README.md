# shooting_danmaku

Phaser 3 + Vite + TypeScript で作っている東方風の弾幕STGプロトタイプです。  
オブジェクトプール（敵・弾）＋コンポーネント（発射）＋パターン関数（弾幕定義）で組み立てています。 :contentReference[oaicite:1]{index=1}

> 注意: リソース（画像・音など）はライセンス都合でリポジトリに含めていません。
> `assets/` 配下に必要なファイルを用意してください（詳細は「Assets」参照）。 :contentReference[oaicite:2]{index=2}

---

## できていること（現状）

- Phaser 3 / Arcade Physics ベースのSTGシーン
- ステージ枠 + プレイフィールド（`StgConfig`） + 背景スクロール :contentReference[oaicite:3]{index=3}
- プレイヤー移動（キーボード矢印 / ゲームパッド） :contentReference[oaicite:4]{index=4}
- 敵・弾のオブジェクトプール（`EnemyPool` / `BulletPool`） :contentReference[oaicite:5]{index=5}
- 発射コンポーネント
  - 敵: `ShootComponent`（一定間隔 + 遅延） :contentReference[oaicite:6]{index=6}
  - プレイヤー: `PlayerShootComponent`（キー押下中に連射） :contentReference[oaicite:7]{index=7}
- 弾幕パターンを関数で定義
  - 例: プレイヤー狙い（扇状に36発） `aim001Pattern` :contentReference[oaicite:8]{index=8}
  - 例: 自機ショット2連 `player001shootPattern` :contentReference[oaicite:9]{index=9}
- 当たり判定（自機弾 vs 敵）と被弾エフェクト / 敵ダメージSE :contentReference[oaicite:10]{index=10}
- デバッグ表示（ログ10行フェード、FPS表示） :contentReference[oaicite:11]{index=11}

---

## 操作

- 移動: キーボード矢印（↑↓←→） :contentReference[oaicite:12]{index=12}
- ショット: `Z` キー押しっぱなし :contentReference[oaicite:13]{index=13}
- ゲームパッド: 接続イベントを拾って入力に使います（`input.gamepad: true`） :contentReference[oaicite:14]{index=14}

---

## セットアップ

依存関係を入れて起動します。

```bash
npm install
npm run dev
```
