# Osaki Lab RESEARCH STUDIO

大崎研究室向け統合研究プラットフォーム（開発中）。

## Applications
- [Bee Aggregation Analyzer v0.1.1](apps/bee-analyzer/README.md) — ミツバチ集合体形成の手動計測・密度分布解析。
- PDE Simulator — 将来追加予定。

## 起動
リポジトリを clone し、ルートで `python3 -m http.server 5173` を実行。ブラウザで http://localhost:5173/apps/bee-analyzer/ を開く。単体HTML版はダウンロードして直接開けます。

GitHub Codespaces では同じコマンドを実行し、Ports タブの 5173 を Private のまま開いてください。

## データ管理
実験動画・画像・解析結果・未発表モデルは登録しない。Web公開は未設定。GitHub Pages 自動公開ワークフローは有効化せず、別途アクセス制御を検討する。
