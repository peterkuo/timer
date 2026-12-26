# webTimer 接手紀錄

## v020 · 依 docs/REVIEW.md 完成 Top 3 與關鍵 Bug 修繕（2026-12-26）

- **修繕項目**：
  1. **鼠鍵混用焦點陷阱修復＋液晶區退格（`app.js`、`style.css`）**：指標點擊 `#keys button`、`#clear`、`#sound`、`#start`、`#warning` 後自動 `blur()`（保留鍵盤 Tab 導覽焦點），解決滑鼠輸入數字後按 `Space`／`Enter` 誤觸原按鈕的問題；新增點擊／左滑液晶區 `#time` 退回一碼（不新增畫面按鈕，與 v013 四碼覆寫相容）。
  2. **重整「？」說明頁資訊架構（`index.html`、`site.js`、`style.css`、`locales.js`）**：將 iPhone／iPad 與 Android 加入主畫面教學提至「試鈴」正下方；將 `#update`、GoatCounter 統計聲明、`#offline` 與 `<details id="versions">` 收進折疊區 `<details id="moreInfo">`（安裝版預設展開），並於 `@media (hover: none)` 隱藏無效的 `Ctrl+S · ⌘S`。
  3. **收斂 `#warning` 視覺層級＋`?t=MMSS` 預填與分享＋清除 Undo（`app.js`、`index.html`、`style.css`、`locales.js`）**：縮減 `#warning` 垂直留白，正常狀態移除誤開 Help 的行為與焦點，僅於 `.alert`（靜音／音訊受阻）呈現可點膠囊樣式（維持三態疊層 0.00px 零位移）；支援 `?t=MMSS` 啟動預填與 `#share` 帶入當前設定時間；進行中／暫停中按下 `#clear` 提供 4 秒浮動 Undo 復原列（R099）；18 語系同步補齊 `moreInfo`、`clearedNotice`、`undo`。
- **自動化驗證**：`node --test` **33/33 PASS**（含新增 `?t=0500`、點液晶退格、正常 `#warning` 不誤開 dialog、清除 Undo 回歸測試）；`stability-lint timer` 0 error / 0 warn；`stability-smoke timer` 5/5 gates PASS。
- **發布與目錄同步**：透過 `node tools/publish.mjs` 封存 `v019`、自動遞增為 `v020`、重建 `webTimer.html` 並推送 `origin/main`；公開清單留待總控統一同步。

## v014 協作紀錄

- 同步原先待存的裝置優先順序、防休眠音訊與更新規則歷史說明。v013 已有更新、下載分組及螢幕按鍵調整，本版未改計時功能。

## v013 移除螢幕倒退鈕

- 依使用者確認移除顯示區的倒退鈕。輸入時只保留最後四位，輸錯可直接再輸入四位。保留實體鍵盤 Backspace、清除、原有按鍵配置及計時邏輯。沿用 R030 已準備的 v013，重建 webTimer.html。
- Node 測試 31 項通過。Edge 模擬手機、平板直橫向及斷網開啟單檔，驗證 12:34 接著輸入 0500 變成 05:00、按鍵和顯示區位置穩定、鍵盤退格、清除、開始和暫停。另驗證 18 語系切換。手機實測待確認。

## v013 更新說明（R030）

- 「？」把更新與下載說明各自放在對應操作旁。另存目前版本不會更新主畫面版。區網 HTTP 無 Service Worker 時不顯示手動更新指示。保留既有更新機制。

## 2026-12-20 工作區搬移

計時器位於共用工作區的 `webApp/webTimer`，與 `webapp-kit`、`webApps` 同層。共用規範及工具已調整。計時器指令仍在本專案根目錄執行，Git 歷史、版號、遠端和正式網址不變。這次只調整開發環境，未發布網站。搬移後 `node --test` 通過 31 項，已驗證本機清單首頁與發布工具路徑。

## v010 正式站瀏覽統計

- 使用 taione 的 GoatCounter，限定正式站 /webTimer/ 及其 index.html。線上頂層頁面可見時只計一次，僅傳固定路徑、固定標題及隨機防快取值。不載入第三方統計腳本。此設定取代先前統計相關紀錄，搜尋驗證維持原狀。
- 執行 node --test tests/page-view.test.mjs 檢查私人參數隔離及離線、預覽、其他路徑不計數。發布時另核對正式請求，後台收件須獨立確認。

## v009 依開啟方式更新

- 一般分頁在開啟或重載時自動查版，主畫面與獨立安裝版保留舊有 manual 快取，只有從說明按「檢查更新並安裝」才更新。browser 快取獨立，整批取得成功才換版。離線沿用可用快取，下載的 HTML 維持原版。此規則取代下方舊版兩種方式都手動更新的紀錄。
- 保留 version.js 與原專案的操作保護。舊版 Service Worker 尚未交接時，可能需要再開啟一次。實機待測 iPhone、iPad、Android 手機與平板，特別是主畫面與瀏覽器交替開啟。
- 本機驗證通過 Node 測試 28 項。Edge 手機尺寸模擬以先前 Git 版建立快取，再切換新版，確認一般分頁自動升級、模擬主畫面保留原版、手動更新後兩種模式均可離線重開。

### 先前紀錄

- 本次發布目標 v008，分支 main。已驗證 18 份安裝檔及 Edge 本機繁中預填「計時器」。Node 測試 27 項通過。 上線後核對公開目錄、正式快取與本機清單。

## 主畫面預設名稱

- 安裝名稱跟隨當前介面，包含網址指定、手動選擇與切回自動。 分頁保留即時讀數，主畫面只用名稱。webapp-kit 已同步先確認大致版面、依使用頻率討論擬真與手機優勢，以及長時間打字以電腦為主的例外。 名稱沿用公開目錄，啟動位置不隨語言改變。
- 修改 tools/directory-names.json 或圖示後執行 node tools/offline.mjs，同步更新 home-names.js、18 份安裝檔與單檔離線版。 sw.js 快取各語系安裝檔。
- 本機共用清單已刷新。Edge 手機尺寸模擬驗證 Apple 名稱、瀏覽器解析的安裝檔、語言切換和斷網重開。另測 file:// 離線開啟。 iPhone、iPad 及 Android 的實機新增、圖示文字與啟動仍待驗證。既有圖示不保證自動改名。本次主畫面名稱更新列入 v008，沿用 https://peterkuo.github.io/webTimer/ 的 main 根目錄部署。

## 共用規範同步

共用 design.md 已明定新舊 App 預設禁用無聲或極弱音訊防休眠，例外須事前取得明確同意。檢查 webTimer 未發現此做法，螢幕 Wake Lock 和響鈴維持原樣。

webapp-kit 已將新 Web App 的目標裝置討論納入開工流程。此規則適用於新專案，計時器的裝置支援範圍不變。

共用 design.md 已新增擬真工具先查實物說明與使用場景、有疑問先討論，再確認版面的流程。另補上分頁語言、桌面自適應、對齊與握持區平衡。更新機制改為瀏覽器自動查版、安裝版手動更新、單檔固定。webTimer 已依此規則調整。

webapp-kit 的 design.md 已更新裝置優先順序，取代舊文件中的「同等優先」。先確保 iPhone 正確，再依序檢查 iPad、Android 手機與 Android 平板。計時器也要檢查桌面全螢幕、半螢幕及視窗縮放時的操作。

共用 design.md 已補充行動裝置優先的取捨原則。若計時器難以兼顧電腦版，先說明受影響的操作與方案，與使用者確認再調整。

webapp-kit 已於 e892997 把問號手動更新、頂端安全留白和新 App 發布後自動登錄 GitHub 公開目錄納入共用規範及範本。共用 publishing.md 現已要求新舊 App 每次「存檔並發布」都自動同步兩份清單。webTimer 沿用原發布工具，由執行發布的 AI 在同一次工作補齊 GitHub 公開目錄及 Local 測試清單的同步與驗收。

## 舊版手動更新與頂端檢查（歷史紀錄）

本次列入 [webApps](https://peterkuo.github.io/webApps/) 公開目錄，README 加入回程連結。當時首次成功快取後，僅在問號內按「檢查更新並安裝」才查版。新版下次啟動生效。

Edge 模擬手機、平板直橫向與安全區，測過重開、復線不換版、更新失敗保留原版，以及安裝後斷網重開。仍需在 iPhone、iPad 的 Safari 和主畫面實測頂端清晰度及工具列伸縮，Android 手機和平板 Chrome 亦待實機確認。

最後更新於 2026-12-19。先讀 [協作規則](../AGENTS.md) 和 [README](../README.md)，以 `git status -sb`、`git log -5 --oneline` 確認現況。

## 產品與版本

- v006 發布範圍包含單檔離線下載、署名、授權和交接文件。發布前已重建 webTimer.html，24 項測試通過。已登記共用 webApps.html，發布後核對兩端版本。

- 依共用規範的裝置優先順序驗收。目標是在瀏覽器和主畫面都能計時、離線使用，並保留桌面支援。使用者希望盡量滿版，偏好無印風格，重視易讀和易按。米白機身、灰綠液晶、橘色主鍵。上方只放版本號與功能圖示，說明由問號開啟。
- GitHub 英文 About 已線上更新，發布時用 `gh repo view peterkuo/webTimer --json description,homepageUrl` 核對。英文 README 與問號內的 18 語系說明分列 Safari（iPhone、iPad）和 Chrome（Android 手機、平板）的主畫面操作，對應 `locales.js` 的 `installApple`、`installAndroid`。
- 首次公開的舊版為 `8201aca`。新版從 `v001` 開始。實際上線版本請核對 [網站](https://peterkuo.github.io/webTimer/) 和 `git show origin/main:version.js`。本機顯示的號碼不代表已發布。
- 使用者下達「存檔並發布」時依 [發布流程](../AGENTS.md#存檔並發布) 執行。公開儲存庫為 [peterkuo/webTimer](https://github.com/peterkuo/webTimer)，Pages 來源是 `main` 根目錄。使用 `node tools/publish.mjs` 發布，不能跳過版本遞增。首次自動沿用 v001，後續每次有新提交才加一，重試不重複加號。

## 程式結構

- 共用規則已集中到獨立本機 Git 庫 `../webapp-kit`。全域 AGENTS.md 引導靜態 App 工作讀取共用庫。新專案使用該庫的 `tools/new.mjs`。webTimer 早於此工具，無自動產生的比對基準，保留原有發布、快取與單檔流程，請勿重新初始化。
- 長期偏好在共用庫更新，webTimer 的 [可攜範本](starter/AGENTS.md) 供沒有共用庫的 AI 備援。本次已同步單檔下載、MIT、TaiOne 署名與臺灣寄語、18 語系、權利檢查和發布規則。其他專案的程式碼及備援副本不會自動更新。
- 使用者確認 TaiOne 僅作個人筆名，以純文字署名，不作為品牌。已同步根目錄與通用版 AGENTS.md，產品名稱維持 webTimer。MIT 署名和臺灣寄語保留。發布前依[來源與授權清單](RIGHTS.md)核對同名商標線索與圖示來源限制。

- `index.html`、`style.css` 管理雙排按鍵與直橫版。網頁原文英文，`locales.js` 收錄 [Typing Studio](https://github.com/peterkuo/typing-studio/tree/main/lang) 的 17 種語系與孟加拉文，共 18 種。支援中文地區與字體標記，阿拉伯文保留時間和鍵盤的由左至右順序。
- 語言優先順序為有效的網址指定（如 `?lang=zh-TW`）、已儲存的手動選擇、自動偵測。自動模式只看瀏覽器回報的首選語言 `navigator.languages[0]`，清單缺少首項時才讀 `navigator.language`。依使用者要求，首選不支援或無法取得時直接使用英文，不往後尋找其他語言。
- `timer.js` 保留原始輸入、毫秒快照及起始時間。用裝置時鐘差值校正，倒數向上取整，正計時向下取整。上限 99:59。修改系統時間會影響讀數。
- `app.js` 管理 SVG、Web Audio、螢幕常亮和本機儲存。保留舊版 `mint-timer-v1` 以還原計時，語言另存 `webTimer.language`。最後三秒預排第一組音訊，暫停、清除及靜音時取消。靜音與音訊被擋時需顯示可點選的警示。系統音量、靜音開關及實際輸出無法由網頁確認，保留試鈴及前景提醒。
- 提示列的三種訊息疊放於同一個格子，使用 `visibility: hidden` 保留所需高度。切換鈴聲時應只改變訊息和圖示。回歸測試請在窄視窗比較切換前後液晶區、數字鍵與開始鍵的座標和高度。
- version.js 提供頁面版號及自動、手動查版依據。新增檔案要同步調整預覽伺服器與快取清單。開發時可用新連接埠隔離舊快取。
- 網頁的 `download.js` 以 Ctrl+S 或 ⌘S 觸發問號裡同一個下載連結。瀏覽器接管快捷鍵時可使用該連結。根目錄的 `webTimer.html` 是可直接開啟的下載成品，無統計、驗證標籤、外部資源或使用者資料。單檔不會自動更新。
- 在根目錄執行 `node tools/offline.mjs` 重新產生單檔，再執行 `node --test`。別直接編輯成品。`index.html` 的 web:head、web:install 註解標示僅網站使用的區段。新增腳本或素材需檢查打包和散布條件。發布工具會在更新版號後重建單檔並一起提交。

## 網站統計與搜尋

- `site.js` 沿用 Typing Studio 的 GoatCounter 站台 `taione.goatcounter.com`，只在正式 HTTPS 網站且瀏覽器回報連線時載入。固定統計路徑 `/webTimer/` 與標題 `webTimer`，停用事件綁定，避免把倒數時間送入標題。請勿把統計腳本寫入離線快取。
- `index.html` 依使用者最新提供的 Google 標籤恢復 `v001` 的驗證碼，取代 `v002` 的值。發布時核對正式首頁的 `<head>` 只有一個 Google 驗證標籤且內容與本機一致。`tests/site.test.cjs` 也檢查語系網址、`hreflang`、`sitemap.xml` 和 `locales.js` 是否一致。
- 先前驗證失敗截圖中 Google 讀到的值與前兩版均不同。若仍失敗，請先核對 Search Console 的完整資源網址與登入帳號。Google 擁有權驗證、[網站地圖](https://peterkuo.github.io/webTimer/sitemap.xml) 提交及 GoatCounter 後台收件尚未確認。

## 驗證

- 執行 `node --test`，24 項通過。包含無網路與儲存 API 的單檔執行模擬、快捷鍵、MIT 與版本一致性、語言、計時、響鈴排程、快取、圖示與本機暫存 Git 發布測試。Windows 沙箱若阻擋 Git 的 sh.exe，需在沙箱外執行完整測試。
- 本機預覽確認了繁中下載連結與寄語，HTTP 下載回應和建置檔位元組一致。內建瀏覽器 Ctrl+S 操作逾時且禁止自動開啟 file://。待一般桌面瀏覽器實測 Ctrl+S、Mac ⌘S 及點選下載，將檔案獨立放到空資料夾、斷網開啟並測試倒數、切換語言、重載、試鈴與授權全文。
- 桌面瀏覽器已驗證自動繁中、英文直達、手動選擇與重載、試鈴介面、靜音警示、倒數到期和變色。已檢視 390×844 與 844×390 版面，另於 320×568 和 568×320 逐一切換 18 種語言檢查溢出。
- 跨平台說明更新後，20 項測試全數通過。桌面瀏覽器模擬 360×800、390×844、768×1024、800×1280 及其橫向尺寸。繁中與英文說明都能看到兩個平台的內容，無橫向溢出，手機橫向可在對話框內捲動。其他語系已檢查欄位完整性，尚待母語者校對。
- 實機待測範圍包括 iPhone 和 iPad 的 Safari、Android 手機和平板的 Chrome。每類裝置都要在瀏覽器及加入主畫面後檢查直橫向、安全區、觸控、試鈴與到時音量、鎖屏與切換 App 後恢復、螢幕常亮、離線冷啟動及快取升級。記錄裝置、系統與瀏覽器版本，區分實機結果與視窗模擬。

## v019 · R2 規範升級、UI 打磨與 CI（2026-12-25）

- **查核與升級依據**：依 `webapp-kit` `d6540e5` 最新規範與 R2 指示全面補齊（保留既有 `v018` R053 分享鈕與 R034 分段加粗說明，未更改 `webApps` 公開清單）。
- **已完成項目**：
  - **四層 `docs/KNOWLEDGE.md`**：升級為願景／憲法／真人原話 → 技術真相與決策依據 → 核心決策與踩坑 → 近期收件區（精簡 ≤ 150 行）。
  - **防禦性前端與穩健性**：`mint-timer-v1` 寫入加入 `schemaVersion: 1` 並支援舊資料無縫遷移與損毀 JSON 安全降級；新增全域 `error` / `unhandledrejection` 低調自救列 `#errorBar`（提供「重新載入／重設設定」，18 語翻譯完整）；`silence()` 補上 `try/catch`；確認零外部執行期 CDN 依賴。
  - **Design Tokens、WCAG AA 與微互動打磨**：定義 `:root` 共用變數（`--bg`、`--surface`、`--ink`、`--ink-soft`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`）；微調 `#start` 漸層（`#c8451c`→`#b43915`，白字對比 ≥ 4.86:1）與 `--accent: #c04119`（靜音圖示對比 ≥ 4.59:1）達 WCAG AA；補齊全域 `prefers-reduced-motion: reduce`、桌面 `@media (hover: hover)` 微回饋、`dialog` `overscroll-behavior: contain` 與 `#offline`/`#shareUrl` `min-height: 44px`；分享複製改採 `<dialog>` 內 1.8s 自動淡出浮動 `#toast`（不擠動版面）；補齊 `?` 鍵開啟說明（保留 `Esc` 關彈窗／清除與 `Ctrl/⌘+S` 下載）；補齊 `og:type`、`og:title`、`og:description`（另在 `web:head` 補 `og:url` 與 `og:image`，離線單檔維持零外部 URL）。
  - **GitHub Actions CI**：新增 `.github/workflows/verify.yml`（Node 24 執行 `node --test`，公開 `main` 推送後附加 `continue-on-error` 線上 `version.js` 核對）。
  - **封存與發布**：以 `node tools/publish.mjs` 封存 `v018` 至 `history/v018.html` 與 `history/index.json`，重建 `webTimer.html` 並發布 `v019` 至 `origin/main`。
- **已知限制與實機待測**：
  - 尚未於 iPhone／iPad Safari、Android 手機／平板 Chrome 實機驗收主畫面、安全區、鎖屏響鈴、Wake Lock 與雙模式更新。
  - 新增 `errorNotice`／`reloadApp`／`resetApp`（18 語）待母語者校對；`webApps` 公開清單由協調者統一批次同步。

## v018 · R053 分享按鈕與 R034 說明重點加粗（2026-12-25）

- **已實作與決策**：
  - **R053 分享按鈕**：歸類為「純個人即時工具」，於「？」說明頁頂端加入 `#share` 按鈕（不動主畫面，維持 80/20 極簡）；點擊優先呼叫 `navigator.share`（使用者取消不誤報），不支援時改寫剪貼簿並提示已複製，仍不可用時展開唯讀全選網址欄供手動複製；分享連結由 `#moreApps` 衍生 `https://peterkuo.github.io/timer/`，不含私人參數且離線單檔亦可用。
  - **R034 說明分段與重點粗體**：18 語系 `how` 與 `details` 分為兩段並加粗關鍵動作與提醒，由 `app.js` 安全建立 DOM 節點（無 `innerHTML`）。
  - **規則拍板**：R035／R038（未提供 Siri 捷徑）歸類 `na`；R018／R022（稽核參考 `#429`，`max-height: 550px` 橫直版切換）維持原斷點不硬改。
- **已測項目與結果**：`node --test` 31/31 PASS；Edge 無頭 CDP 煙霧測試驗證 `v018 by TaiOne`、R053 分享鈕點擊與剪貼簿/手動複製回饋、R034 `<strong>` 分段、桌面 `1280×800` 與手機 `390×844`／`320×568` 無溢位、`0` `console.error`/`pageerror`/失敗請求，及 `file://` 離線單檔正常運作。
- **實機待測與後續**：iPhone／iPad Safari 與 Android Chrome 實機驗收；若本機連線 `peterkuo.github.io:443` 仍逾時，待網路可連通時補跑 `node tools/publish-app.mjs timer --sync`。

## v017 · 48h 規範檢查與修補（2026-12-25）

- **查核依據**：人工比對 `../webapp-kit` 共用規範（`timer` 無 `.webapp-kit` 基準，未重跑 `new.mjs`），同步新建 [docs/KNOWLEDGE.md](KNOWLEDGE.md)。
- **已修補項目**：
  - **R042 署名與說明底部連結**：頂部 `<h1>` 顯示 `v017 by TaiOne`（`#version` 僅含版號，`.byline` 獨立於版號欄位；`h1`／`.version-line` 覆寫 `user-select: text` 確保可選取複製）；`<dialog><footer>` 最底新增 18 語系原生連結 `#moreApps` 指向 `https://peterkuo.github.io/webApps/`（`target="_blank" rel="noopener noreferrer"`，附 `aria-label` 說明另開新分頁，觸控高 ≥ 44px、可見焦點框）。
  - **離線與封存白名單（對應提案 R045）**：`tools/history.mjs` `fixedHTML()` 與 `tests/offline.test.mjs` 精準白名單單一 `#moreApps` 標籤，其餘外部 `href`/`src`/`https://` 維持嚴格阻擋；已重建 `webTimer.html`。
  - **R037 清單來源識別**：`sw.js` 導覽遇到 `from=webApps` 時優先走 `browser` 快取，`<head>` 注入 `window.__fromWebApps=true` 後移除 `from` 與 `__launch`（保留 `lang` 等參數）；`site.js` 同步辨識並清理 `from=webApps`、隱藏安裝版手動更新鍵，不觸及 `manual` 快取。
  - **窄容器防重疊**：`style.css` 於 `@container (max-width: 560px)` 隱藏置中 `.vents` 圓點，避免與 `v017 by TaiOne` 重疊。
- **已送共通規範提案**：`R069`（回條 `#2741`，R037 範本與 `window.__fromWebApps` 傳遞）、`R070`（回條 `#2742`，R042 18 語 `#moreApps` 標準文案納入範本）。
- **已測項目與結果**：
  - `node --test`：**31/31 PASS**（含新增 `from=webApps` 與 `#moreApps` 離線白名單斷言）。
  - Edge 無頭瀏覽器 CDP 煙霧測試：**22/22 PASS**（14 檔 JS 語法、無重複 id 與非法路徑、`0` `console.error`/`pageerror`/失敗請求；`1280×800`、`390×844`、`320×568`、`568×320`、`844×390`、`768×1024` 無水平溢位、主按鍵可見且 `h1`/`.vents`/`nav` 無重疊；靜音切換位移 `0.00px`；取代輸入、上限提示、倒數與 `localStorage` 重整還原；`R042` 多語與 RTL；`R037` 參數清理；`file://` 離線單檔）。
- **已知限制與實機待測**：
  - 尚未於 iPhone／iPad Safari、Android 手機／平板 Chrome 實機驗收主畫面加入、頂端安全區、鎖屏／背景響鈴、Wake Lock、離線冷啟動與雙模式更新。
  - 18 語系新增 `moreApps`／`moreAppsLabel` 文案未經母語者校對；實機 `Ctrl+S`／`⌘S` 下載與空資料夾斷網開啟待手動複驗。
  - `icons/mint-*.png` 尚缺產生腳本與獨立來源紀錄（見 `docs/RIGHTS.md`）；`tools/publish.mjs` 發布須走 `webapp-kit/tools/publish-app.mjs timer --publish` 以同步雙清單。
- **下一步（待後續討論）**：
  - **R053 分享按鈕**：建議歸類為純個人即時工具，置於「？」說明頁頂端。
  - **R018／R022（稽核參考 `#429`）**：`1280×550 → 1280×551` 橫直版切換跳變與實體廚房計時器對齊。
  - **R034 說明文字分段與重點粗體**（18 語系 `how`／`warning`／`details` 目前為純文字），以及確認 **R035／R038**（無 Siri 捷徑）標記 `na`。

## v016 · 公開目錄連結

- README 連往既有 `/webApps/` 目錄，已於 `8f2b90d` 發布。

## v015 · 直接更名

- webTimer 移至 [timer](https://peterkuo.github.io/timer/)，保留 Git 歷史、舊版封存與原有偏好儲存鍵。舊圖示可能需要從新網址重新加入主畫面。後續使用新專案名稱，較早的紀錄沿用當時路徑。
