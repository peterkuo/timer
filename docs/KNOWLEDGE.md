# timer 專案知識庫

> 最後壓縮日期：2026-12-25（初次整理）
> 本檔只記錄 `timer` 專案專屬的關鍵原則、決策與踩坑（壓縮後建議 ≤ 120 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

- **R053 分享按鈕位置**：尚未實作分享按鈕。建議歸類為「純個人即時工具」，將分享按鈕放「？」說明頁頂端，維持主畫面極簡；留待與使用者確認後再實作。
- **R018／R022（稽核參考 #429）**：`style.css` `@media (orientation: landscape) and (max-height: 550px)` 在 `1280×550 → 1280×551` 會從左右切換成上下排列，讀數與按鍵尺寸跳變；實體廚房計時器對齊與斷點策略待討論。
- **R034 說明文字分段與重點粗體**：`how`、`warning`、`details` 目前以純文字渲染，18 語系尚未標示粗體重點，待確認文案調整範圍。
- **素材與發布工具**：`icons/mint-*.png` 尚無產生腳本或獨立來源證明（見 `docs/RIGHTS.md`）；`tools/publish.mjs` 尚未內建 `webApps` 同步，發布須改走 `webapp-kit/tools/publish-app.mjs timer --publish`。

## 🏛️ 第一層：憲法原則（不可動底線）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。

- 產品名稱維持 `timer`（不冠名 `TaiOne Timer`）；`TaiOne` 僅作純文字作者署名與 MIT 著作權聲明，保留臺灣寄語。
- 介面採無印風極簡滿版（米白機身、灰綠液晶、橘色主鍵），主畫面避免無關裝飾或低頻開關；操作優先順序為 iPhone → iPad → Android 手機 → Android 平板（保留桌面）。
- 預設禁用無聲音訊防休眠（R020）；僅使用螢幕 Wake Lock API 與前景響鈴。
- 必支援 `Ctrl+S`、`⌘S` 與「？」下載單檔離線 HTML（`webTimer.html`），不含統計、外部追蹤或使用者資料（僅允許 R042 `#moreApps` 單一靜態連結）。
- 保留既有儲存鍵（`mint-timer-v1`、`webTimer.language`、`archive:webTimer:<ver>:`）與 `webTimer.html` 檔名，避免遺失使用者資料或舊連結失效。
- 瀏覽器分頁與 `webApps` 清單入口（R037）自動查版；主畫面獨立安裝版僅手動更新。`:browser` 與 `:manual` 兩組快取嚴格隔離。

## ⭐ 第二層：核心重點與現行決策（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-21`｜v015 直接更名｜由 `/webTimer/` 移至 `/timer/`，保留 Git 歷史、封存檔與原有儲存鍵。
- `2026-12-20`｜v013 移除螢幕倒退鈕｜輸入只保留最後四位，輸錯可直接再輸入四位；保留實體鍵盤 Backspace 與清除鈕，避免主畫面擁擠。
- `2026-12-20`｜v010 瀏覽統計｜採 GoatCounter（`taione.goatcounter.com`），僅在正式站 HTTPS 線上頂層頁送出固定 `/timer/` 與 `timer`，排除本機、離線、單檔與私人參數。
- `2026-12-20`｜v009／v011／v012 快取與歷史｜一般分頁自動查版、主畫面手動更新；歷史版本按需載入並與現行資料隔離，啟用時只補齊缺漏的 `versions.js`。
- `2026-12-18`｜自動語系判斷｜優先序為網址 `?lang=` → 已存偏好 → `navigator.languages[0]`（無則 `navigator.language`）；首選不支援一律回退英文，不往後找第二語系。
- `2026-12-25`｜v017 規範修補｜補齊 R042（`v017 by TaiOne` 與 18 語 `#moreApps` 說明底連結、離線與封存白名單）、R037（`sw.js`／`site.js` 支援 `from=webApps`）、`h1` 可選取與窄容器隱藏 `.vents`；已提報共通規範提案 `R069`（#2741）與 `R070`（#2742）。

### 踩坑與解法（防重踩）
- `main` 設了 `user-select: none`，導致版號無法選取複製；`h1` 與 `.version-line` 須明確覆寫 `user-select: text`。
- 加入 R042 `#moreApps` 連結後，`tools/history.mjs` 的 `fixedHTML()` 與 `tests/offline.test.mjs` 原先封鎖所有 `href`/`https://`；改為精準白名單該單一 `#moreApps` 標籤（與提案 R045 一致），其餘外部引用維持嚴格阻擋。
- `h1` 加上 `by TaiOne` 後寬度增加，窄容器若保留置中 `.vents` 圓點會發生重疊；已於 `@container (max-width: 560px)` 隱藏 `.vents`。
- `tests/site.test.cjs` 以無 `window`/`history` 的 VM 沙箱載入 `site.js`；讀取 `window.__fromWebApps` 或呼叫 `history.replaceState` 前須檢查型別存在。
- `sw.js` 若在 `<head>` 刪除 `from=webApps` 參數，`site.js` 會誤判為獨立安裝版；須先寫入 `window.__fromWebApps=true` 再刪除 `from` 與 `__launch`。
- 提示列三種訊息疊放同一格並以 `visibility: hidden` 保留高度，避免切換靜音／警告時擠動按鍵。
- 寫入 `locales.js` 時 18 語系需同步且不得漏鍵；`node --test` 在 Windows 沙箱內若遇 Git `sh.exe` 被擋，須在沙箱外執行完整測試。

## 📥 第三層：近期討論收件區（待壓縮）

- `2026-12-25`｜v017 收尾與發布｜已完成 `node --test`（31/31）與 Edge CDP（22/22）驗收、送出提案 `R069`/`R070`，進入 Git 提交與 GitHub Pages 發布；留待後續討論 R053、R018／R022（#429）、R034 及實機測試。
