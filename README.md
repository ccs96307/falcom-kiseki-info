# falcom-kiseki-info

《軌跡檔案館》是玩家維護的《英雄傳說 軌跡》系列資料站，規劃收錄遊戲、劇情、攻略、新聞與周邊商品。首頁提供繁體中文、簡體中文、日本語與 English。

## 開發與預覽

使用 Node.js 18 以上產生四語 HTML，無需安裝套件。修改 `src/locales.mjs` 的文案或 `src/build.mjs` 的共用版型後，重新產生並一起提交 `docs/` 下的 HTML。樣式和互動位於 `docs/assets/`。

```sh
node src/build.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

本機預覽位於 [http://127.0.0.1:8080/](http://127.0.0.1:8080/)。繁中為根目錄，其餘語言位於 `zh-hans/`、`ja/`、`en/`。

首頁新聞牆與新聞列表共用 `src/news.mjs`，更新新聞後重建即可。輪播只顯示發文日期最新的五則；每六秒換一則，也可暫停或手動切換。偏好減少動態效果時不預設自動輪播。

各語言下的 `games/` 是作品總覽，`games/<id>/` 是同一筆作品的四語詳情頁。作品、版本及來源維護在 `src/games.mjs`。版本資料以各地區發行商公告為準，作品標題的網站翻譯與遊戲本身的支援語言各自記錄。

作品封面使用發行商提供的 Steam 圖像、官方預告縮圖或新聞稿宣傳圖。圖片來源記錄於 `src/game-covers.mjs`。首頁、作品總覽和詳情頁共用 `docs/assets/covers/` 的 WebP 圖檔，詳情頁連回原來源。尚未公布專屬主視覺的條目會顯示公告連結。

年譜與角色分別位於各語言的 `timeline/`、`characters/`（個人檔案為 `characters/<id>/`）。事件、角色及引文來源分別維護在 `src/timeline.mjs`、`src/characters.mjs` 及 `src/lore-sources.mjs`。事件使用世界觀中的七耀曆，記錄來源能直接證實的年或月份。不同語系的年份若有出入，須保留原記載與對照來源。同一角色沿用固定 ID，簡體字轉寫、暫譯與官方表記在頁面各自標明。 無法從來源確認年份時，事件列為「年份待核」。

角色立繪按作品管理於 `src/portraits.mjs`，依作品首發日期由新到舊排列，並連回各自的官方角色頁。確認登場的作品個別列出佐證，背景設定提及的作品會另外標示。各篇章擴充資料維護在 `src/lore-expansion.mjs` 與 `src/timeline-expansion.mjs`。

## 獎盃查核與防雷

每次更新平台資料、教學或分級後執行：

```sh
node src/build.mjs
node src/audit-trophies.mjs
```

加上輸出路徑（例如 `node src/audit-trophies.mjs /tmp/trails.csv`）可匯出含劇透的四語逐列工作表，請勿放進公開的 `docs/`。檢核對照 Steam App ID、按平台合併的 PSN 組、已收錄的 Switch 紀錄對照表，並檢查四語條目順序、條件、教學、引用、章節跳轉及遮罩一致性。跨版本共通目標會分列；Switch 遊戲內獎勵門檻另計。檢核不代表實機解鎖驗證。

新增資料時，須在 `src/trophy-guidance.mjs` 引入具體解法，在 `src/trophy-spoilers.mjs` 核對各版本 ID，另確認操作說明有沒有提到劇情。請勿以顯示順序連接不同版次。完成進度按作品、版本和原始資料鍵寫入瀏覽器本機儲存，不同步至伺服器，也不記住劇透展開狀態。

## GitHub Pages

[GitHub Pages](https://github.com/ccs96307/falcom-kiseki-info/settings/pages) 從 `gh-pages` 根目錄發布。網站網址為 [ccs96307.github.io/falcom-kiseki-info](https://ccs96307.github.io/falcom-kiseki-info/)。

在 `main` 重新產生並提交更新後，透過終端機推送程式碼，並將 `docs/` 推至 `gh-pages`。發布工作流程位於 `docs/.github/workflows/publish.yml`，分割後會出現在 `gh-pages` 分支的工作流程目錄，並於推送時部署。

```sh
git push origin main
git subtree push --prefix=docs origin gh-pages
```

作品與公告的來源見各條連結與 [日本 Falcom 官方入口](https://www.falcom.co.jp/kiseki)。首頁使用日本 Falcom 公開的塞姆利亞大陸地圖，圖檔取自 [Ruliweb 刊載版本](https://m.ruliweb.com/ps/board/300001/read/2310449)，以 WebP 收錄於 `docs/assets/zemuria-map.webp`。索引頁的山谷背景為 ImageGen 生成的原創示意圖，檔案位於 `docs/assets/zemuria.webp`。

主視覺生成提示詞如下。

> Create a wide 3:2 original editorial hero illustration for a fan-made JRPG series encyclopedia. View from high above a fictional alpine continent at late twilight: forested valleys, meandering luminous river, a small warm-lit town on a promontory, distant jagged mountain silhouettes, atmospheric teal-blue mist, faint stars. Romantic landscape painting with fine-grained ink wash and subdued antique-gold glimmers. Main geographic detail to the right, left half very dark navy with low contrast for readable white text overlay, cinematic depth, high polish. Entirely fictional original geography. No letters, numbers, typography, icons, symbols, UI, borders, characters, logos, or existing game assets.

後續項目見 [TODO.md](TODO.md)。

首頁的夜間山脈背景 `docs/assets/atlas-night.webp` 是內建 ImageGen 生成的原創插畫。地圖仍使用上面列出的官方圖檔，並提供四個主要地區的篇章連結。

> Use case: stylized-concept. Create one wide 3:2 cinematic background plate for an original fantasy atlas website. Aerial nighttime view above a rugged alpine mountain range and deep-blue cloud banks, faintly lit by moonlight, with a narrow ribbon of icy turquoise light tracing a valley on the far right. Deep charcoal-navy, cold slate, and restrained teal with tiny amber lights far below. Sweep the mountain silhouettes diagonally from the lower center into the upper right for depth. Keep the left half in nearly black atmosphere with low detail and generous clear space for an HTML title. The middle right must accommodate a separate embedded map. Sophisticated game opening cinematic, layered mist, grounded painted realism, deep but legible contrast. No text, logos, maps, lettering, marked routes, characters, interfaces, or foreground objects.

作品頁的音樂來源維護於 `src/game-music.mjs`。作品頁嵌入 YouTube 上由 Falcom 或發行商發佈的片頭曲與預告。播放器預設要求有聲自動播放，瀏覽器如擋住可用 YouTube 播放鍵啟動。關閉後會在瀏覽器記住停用設定。音樂使用方式參考 [Falcom 樂曲使用規約](https://www.falcom.co.jp/music-use/rules)。
