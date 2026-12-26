# timer 專案知識庫

> 最後壓縮日期：2026-12-25（升級四層結構 · v019）
> 本檔為 `timer` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

- **素材來源與發布入口**：`icons/mint-*.png` 尚缺產生腳本或獨立來源證明（見 `docs/RIGHTS.md`）；`tools/publish.mjs` 尚未內建 `webApps` 公開清單同步，對外同步須改走 `webapp-kit/tools/publish-app.mjs timer --sync`。

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 提供一款打開 1 秒就懂、跨手機／平板／桌面皆極簡好按的滿版倒數計時器與正計時器，無帳號、可離線、可另存單檔永久留存。

### 🏛️ 不可動憲法原則
- 產品名稱維持 `timer`（不冠名 `TaiOne Timer`）；`TaiOne` 僅作純文字作者署名與 MIT 著作權聲明，保留臺灣寄語。
- 無印風極簡滿版（米白機身、灰綠液晶、橘色主鍵），主畫面不塞無關裝飾或低頻開關；操作優先序：iPhone → iPad → Android 手機 → Android 平板（保留桌面）。
- 預設禁用無聲音訊防休眠（R020）；僅使用螢幕 Wake Lock API 與前景響鈴。
- 必支援 `Ctrl+S`、`⌘S` 與「？」下載單檔離線 HTML（`webTimer.html`），不含統計、追蹤或使用者資料（僅允許 R042 `#moreApps` 單一靜態連結）。
- 保留既有儲存鍵（`mint-timer-v1`、`webTimer.language`、`archive:webTimer:<ver>:`）與 `webTimer.html` 檔名，避免遺失使用者資料或舊連結失效。
- 瀏覽器分頁與 `webApps` 清單入口（R037）自動查版；主畫面獨立安裝版僅手動更新。`:browser` 與 `:manual` 兩組快取嚴格隔離。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `HANDOFF`：「盡量滿版，偏好無印風格，重視易讀和易按。米白機身、灰綠液晶、橘色主鍵。上方只放版本號與功能圖示，說明由問號開啟。」
- `README`／`locales`：「`TaiOne`，諧音『臺灣』。希望你喜歡這些小工具，也因此多喜歡臺灣一點。」
- `2026-12-20`（v013）：移除顯示區倒退鈕，輸入只保留最後四位，輸錯可直接再輸入四位。
- `2026-12-25`（v018）：依專家判斷直接實作 R053（放「？」頂端）與 R034（18 語重點加粗分段）。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

> 以白話記錄「AI 知道、但真人未必清楚」的平台限制、隱藏假設、技術取捨代價與未來可選方案。

- `2026-12-25`｜**瀏覽器無法保證背景一定響鈴**｜iOS／Android 鎖屏或切換 App 後會凍結網頁與音訊；網頁也讀不到硬體音量或靜音開關。代價：只能提供前景提醒、試鈴鈕與最後 3 秒預排音訊，重要事項須提醒使用者改用系統計時器。
- `2026-12-25`｜**雙快取架構（一般分頁自動／安裝版手動）**｜Service Worker 導覽時讀不到 `display-mode`，因此首次進入須透過輕量重導向腳本帶 `?__launch=` 判斷；代價是網址會短暫經一次 `history.replaceState` 清理，好處是安裝版不會在使用途中被強制換版。
- `2026-12-25`｜**`fixedHTML()` 會嚴格掃描整份離線 HTML**｜封存工具會將 `localStorage.getItem/setItem/removeItem(` 改寫加上 `archive:webTimer:<ver>:` 前綴，若註解或程式碼出現裸 `localStorage`（例如 `.clear()`），會直接拒絕封存。未來若需擴充儲存方式，須同步調整隔離規則。
- `2026-12-25`｜**橙色主鍵與靜音圖示對比度取捨**｜原 `#e56335`～`#d95324` 配白字僅 3.40–4.03:1（窄螢幕 13–16px 低於 WCAG AA 4.5:1），v019 微調為 `#c8451c`～`#b43915`（≥ 4.86:1）與 `--accent: #c04119`（≥ 4.59:1），維持無印赤陶色調並兼顧可讀性。
- `2026-12-25`｜**語言選單保留 44px 地球圖示按鈕**｜`timer` 頂列須在 320px 窄螢幕同時容納 `vXXX by TaiOne` 與三顆功能鍵，故維持地球圖示包裹原生 `<select>` 而不展開 112px 文字下拉，徹底避免截字與換行。
- `2026-12-25`｜**GoatCounter 隱私界線**｜僅在正式站 HTTPS 線上頂層頁送出固定 `/timer/` 與 `timer` 計數，完全不載入第三方 JS、不傳查詢參數／倒數時間；離線、本機與單檔完全不統計。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜v019 R2 規範升級、UI 打磨與 CI｜補齊 CSS Design Tokens（`--bg`/`--surface`/`--ink`/`--accent`/`--line`/`--radius`/`--tap-min`）、`og:type`/`title`/`description`（另在 `web:head` 補 `og:url`/`og:image`）、`schemaVersion: 1` 儲存包裝與損毀降級、全域 `error`/`unhandledrejection` 自救列（18 語）、不擠動版面 1.8s 浮動複製 Toast、`?` 快捷鍵開說明、桌面 `:hover` 微互動、WCAG AA 對比微調及 `.github/workflows/verify.yml`（執行 `node --test`）。
- `2026-12-25`｜v018 R053 與 R034｜歸類為純個人即時工具，於「？」頂端加入 `#share`（原生分享 → 剪貼簿 → 唯讀網址欄三段備援，由 `#moreApps` 衍生正式網址）；18 語 `how`/`details` 分段並以 DOM 建立 `<strong>`（零 `innerHTML`）；R035/R038 為 `na`；R018/R022 `#429` 維持原斷點。
- `2026-12-25`｜v017 R042 與 R037｜頂部 `vXXX by TaiOne` 可選取、說明底 18 語 `#moreApps` 並精準白名單於離線/封存；`sw.js`/`site.js` 支援 `from=webApps`；已提報提案 `R069`（#2741）、`R070`（#2742）。
- `2026-12-21`｜v015 直接更名｜由 `/webTimer/` 移至 `/timer/`，保留 Git 歷史、封存檔與原有儲存鍵。
- `2026-12-20`｜v013 移除螢幕倒退鈕｜輸入只保留最後四位，保留實體鍵盤 Backspace 與清除鈕。
- `2026-12-20`｜v009–v012 雙模式快取與歷史版本｜歷史版本按需載入並與現行資料隔離；啟用時只補齊缺漏的 `versions.js`。
- `2026-12-18`｜自動語系判斷｜優先序為 `?lang=` → 已存偏好 → `navigator.languages[0]`（無則 `navigator.language`）；首選不支援一律回退英文。

### 踩坑與解法（防重踩）
- **Top-layer `<dialog>` 內的 Toast**：`showModal()` 開啟的對話框位於瀏覽器 top layer，外層 `position: fixed` 會被遮罩擋住；把 `#toast` 放進 `<dialog>` 內並用 `position: fixed` 即可浮在最上層且 0.00px 擠動。
- **`tests/audio.test.cjs` VM Mock 限制**：測試只實作 `classList.toggle`（無 `add`/`remove`），`dialog` 無 `addEventListener`，`document` 無 `createElement`；新增 UI 控制須直接放進 `index.html` 並以 `classList.toggle('show', bool)` 操作、檢查可選方法存在。
- **`fixedHTML()` 禁出現裸 `localStorage`**：註解與程式碼都只能出現 `.getItem(` / `.setItem(` / `.removeItem(`。
- **`main` 設 `user-select: none`**：`h1` 與 `.version-line` 須覆寫 `user-select: text`；窄容器 `@container (max-width: 560px)` 隱藏 `.vents` 防與 `by TaiOne` 重疊。
- **`sw.js` 清理參數順序**：須先寫入 `window.__fromWebApps=true` 再刪除 `from` 與 `__launch`。
- **`tests/site.test.cjs` 沙箱無 `window`/`history`**：讀取 `window.__fromWebApps` 與呼叫 `history.replaceState` 前須檢查型別存在。
- **提示列高度預留**：三種訊息疊放同一格並以 `visibility: hidden` 保留高度，切換靜音／警告時按鍵位移為 0.00px。
- **18 語系同步與單檔腳本數**：`locales.js` 18 語系鍵集合必須一致；`tests/offline.test.mjs` 固定檢查 `webTimer.html` 為 5 個 `<script>`，功能擴充優先併入既有 `app.js`。

## 📥 第四層：近期討論收件區（待壓縮）

- `2026-12-26`｜v020 依 `docs/REVIEW.md` 完成 Top 3 與關鍵 Bug 修繕｜指標點擊按鍵後 `blur()` 修復鼠鍵混用空白鍵誤觸、液晶區 `#time` 輕觸／左滑退格、重整「？」將安裝教學提到前段並將更新／離線／GoatCounter／版本歷史收進 `<details id="moreInfo">`（觸控裝置隱藏 `Ctrl+S · ⌘S`）、`#warning` 正常態不誤開 Help 且 `.alert` 採輕膠囊零位移樣式、支援 `?t=MMSS` 預填與分享、進行中清除提供 4 秒 Undo 膠囊（18 語齊全）。
- `2026-12-25`｜v019 R2 全面升級與自動發布完成｜補齊四層知識庫、Design Tokens、WCAG AA 對比、Open Graph、`schemaVersion`、全域錯誤逃生列、1.8s 非擠動 Toast、`?` 快捷鍵與 GitHub Actions CI；由 `tools/publish.mjs` 封存 `v018` 至 `history/v018.html` 並發布 `v019`。待後續：實機（iOS/Android）驗收與由協調者統一同步 `webApps` 公開清單。
