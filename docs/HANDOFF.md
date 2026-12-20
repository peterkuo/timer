# webTimer 接手紀錄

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

共用 design.md 已新增擬真工具先查實物說明與使用場景、有疑問先討論，再確認版面的流程。另補上分頁語言、桌面自適應、對齊與握持區平衡。更新機制改為瀏覽器自動查版、安裝版手動更新、單檔固定。webTimer 已依此規則調整。

webapp-kit 的 design.md 已更新裝置優先順序，取代舊文件中的「同等優先」。先確保 iPhone 正確，再依序檢查 iPad、Android 手機與 Android 平板。計時器也要檢查桌面全螢幕、半螢幕及視窗縮放時的操作。

webapp-kit 已於 e892997 把問號手動更新、頂端安全留白和新 App 發布後自動登錄 GitHub 公開目錄納入共用規範及範本。共用 publishing.md 現已要求新舊 App 每次「存檔並發布」都自動同步兩份清單。webTimer 沿用原發布工具，由執行發布的 AI 在同一次工作補齊 GitHub 公開目錄及 Local 測試清單的同步與驗收。

## 手動更新與頂端檢查

本次列入 [webApps](https://peterkuo.github.io/webApps/) 公開目錄，README 加入回程連結。首次成功快取後，僅在問號內按「檢查更新並安裝」才查版。新版下次啟動生效。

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
- version.js 提供頁面版本與手動更新比對依據。新增檔案要同步調整預覽伺服器與快取清單。開發時可用新連接埠隔離舊快取。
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
