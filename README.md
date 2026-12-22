# COWALK

葛藤と向き合い、自分らしい生き方を探求する対人支援サービス「COWALK」のサイトです。
GitHub Pages（main ブランチの直下）で公開しています。ビルドは不要です。

- 公開URL: https://cowalk-ryo.github.io/COWALK/
- 構成と文章のマスター: Notion「サービスサイトのラフ案作成」
- デザインの基準: Notion「デザインコンセプト」

## 構成

```
index.html              サイト本体
privacy.html            プライバシーポリシー
assets/css/style.css    デザイン（色・書体・余白は冒頭の変数で管理）
assets/js/main.js       スマートフォン用メニュー
assets/img/             写真・ロゴ・共有時の画像
```

## 更新方法

main に反映すると、1〜2分ほどで公開サイトに反映されます。

## フォーム

Google フォームを使用しています。URLを変えるときは、`forms.gle` を検索して差し替えてください。

- 申し込み: https://forms.gle/eUHg9wujpLWYsKAs9
- お問い合わせ: https://forms.gle/hUKG42wgo8MBAnYDA

## 表示が古いまま残るのを防ぐ

`style.css`、`main.js`、画像を変えたときは、`index.html` と `privacy.html` の `?v=20261222c` の部分も新しい値に変えてください。
