# falcom-kiseki-info

《軌跡檔案館》是玩家維護的《英雄傳說 軌跡》系列資料站，規劃收錄遊戲、劇情、攻略、新聞與周邊商品。首頁提供繁體中文、簡體中文、日本語與 English。

## 開發與預覽

使用 Node.js 18 以上產生四語 HTML，無需安裝套件。修改 `src/locales.mjs` 的文案或 `src/build.mjs` 的共用版型後，重新產生並一起提交 `docs/` 下的 HTML。樣式和互動位於 `docs/assets/`。

```sh
node src/build.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

本機預覽位於 [http://127.0.0.1:8080/](http://127.0.0.1:8080/)。繁中為根目錄，其餘語言位於 `zh-hans/`、`ja/`、`en/`。

## GitHub Pages

發布來源設為 [Settings → Pages](https://github.com/ccs96307/falcom-kiseki-info/settings/pages) 的 **Deploy from a branch**，分支選 `main`，目錄選 `/docs`。網站網址為 [ccs96307.github.io/falcom-kiseki-info](https://ccs96307.github.io/falcom-kiseki-info/)。

作品與公告的來源見各條連結與 [日本 Falcom 官方入口](https://www.falcom.co.jp/kiseki)。首頁的山谷主視覺為 ImageGen 生成的原創示意圖，檔案位於 `docs/assets/zemuria.webp`。

後續項目見 [TODO.md](TODO.md)。
