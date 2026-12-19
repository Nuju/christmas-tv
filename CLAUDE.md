# Claude Code 向けの決まり

- コミットメッセージと PR の本文に `Claude-Session:` 行（セッションの URL）を付けない。
  このリポジトリは公開されているため。
- `style.css`・`app.js`・`fullscreen.js` を変えたら、`npm run bump-cache` で
  `index.html` のキャッシュ対策の値を更新する。
- 元の音源・画像（`originals/`）はコミットしない。手順は README の「音声を作り直す」。
