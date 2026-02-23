# shooting_danmaku

Phaser 3 + Vite + TypeScript で作っている東方風の弾幕STGプロトタイプです。  
オブジェクトプール（敵・弾）＋コンポーネント（発射）＋パターン関数（弾幕定義）で組み立てています。

> 注意: リソース（画像・音など）はライセンス都合でリポジトリに含めていません。
> `public/assets/` 配下に必要なファイルを用意してください。

---

## できていること（現状）

- Phaser 3 / Arcade Physics ベースのSTGシーン
- ステージ枠 + プレイフィールド（`StgConfig`） + 背景スクロール
- プレイヤー移動（キーボード矢印 / ゲームパッド）
- 敵・弾のオブジェクトプール（`EnemyPool` / `BulletPool`）
- 発射コンポーネント
  - 敵: `ShootComponent`（一定間隔 + 遅延）
  - プレイヤー: `PlayerShootComponent`（キー押下中に連射）
- 弾幕パターンを関数で定義
  - 例: プレイヤー狙い（扇状に36発） `aim001Pattern`
  - 例: 自機ショット2連 `player001shootPattern`
- 当たり判定（自機弾 vs 敵）と被弾エフェクト / 敵ダメージSE
- デバッグ表示（ログ10行フェード、FPS表示）

---

## 操作

- 移動: キーボード矢印（↑↓←→）
- ショット: `Z` キー押しっぱなし
- ゲームパッド: 接続イベントを拾って入力に使います（`input.gamepad: true`）

---

## セットアップ

依存関係を入れて起動します。

```bash
npm install
npm run dev
```
