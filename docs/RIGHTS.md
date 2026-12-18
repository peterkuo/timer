# webTimer 來源與授權查核

2026-12-18 本機盤點。依使用者指示，TaiOne 僅作個人筆名，以純文字署名，不作為品牌。自有程式與文件採用 [MIT License](../LICENSE)。此紀錄供維護者辨識來源、保留聲明與追蹤未解問題。未經律師審查。

## 名稱與署名

- TaiOne 諧音「臺灣」，只用於純文字作者署名、寄語和授權。產品名稱仍為 webTimer。未採用他人的設計字、商標圖樣或背書說法。
- 初查有同名 [TaiOne 應用程式](https://apps.apple.com/us/app/taione/id6809188935)。臺灣商標公開資料彙整可見「TaiOne 設計字」[02553111](https://www.findcompany.com.tw/trademark/02553111_114053136)（第 9 類含軟體及可下載應用程式）及 [02520391](https://www.taiwansee.com/trademarks/02520391)（第 42 類）。另有同名的 [webtimer 開源專案](https://github.com/gvtulder/webtimer)。本專案未以這些項目為素材來源。
- 上述名稱相同或相似是待查線索，不能直接判斷侵權或安全。發布前應至[智慧局商標檢索系統](https://cloud.tipo.gov.tw/S282/S282WV1/)核對現況、圖樣、指定商品與使用情境，依[商標法第 68 條](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0070001&flno=68)評估。跨國推出另查目標市場，可從 [WIPO](https://www.wipo.int/en/web/global-brand-database) 開始，必要時請商標專業人士確認。

## 內容與散布

| 項目 | 本次查核結果與後續要求 |
| --- | --- |
| 程式、CSS、SVG、翻譯和文件 | 以本庫 Git 歷史和檔案為查核範圍。核心為原生瀏覽器 API，開發工具用 Node.js 內建模組，無打包的第三方程式庫。未發現獨立外部素材授權註記。Git 紀錄無法獨立證明每一項創作的權利歸屬。 |
| 主畫面 PNG 圖示 | `icons/mint-*.png` 由提交 `fe966d3` 引入，`e9695f1` 更新。圖示為幾何計時器，未見外部作者中繼資料，未留產生腳本或獨立來源證明。單檔版不打包這三個 PNG。若要獨立再散布，宜補齊來源或改用有可重現來源的圖示。 |
| 字型與響鈴 | CSS 使用裝置字型，未散布字型檔。Web Audio 振盪器即時產生音效，未使用錄音或歌曲。 |
| 作者及授權 | 採用 [GitHub MIT 範本](https://api.github.com/licenses/mit)填入年份與署名，可對照 [OSI 原文](https://opensource.org/license/mit)。根目錄保留 LICENSE，下載版的說明可展開全文。MIT 僅適用於有權授權的部分。新增外部內容時另存原授權及適用範圍。 |
| 網站服務 | GitHub Pages 主機、Google 驗證標籤及 GoatCounter 外部統計不納入單檔。線上版使用固定頁名與路徑，統計由第三方服務提供。檢視 [GoatCounter 隱私說明](https://www.goatcounter.com/help/privacy)與[使用條款](https://www.goatcounter.com/help/terms)，部署地區的隱私告知及同意要求需另核對。 |

## 2026-12-19 發布核對

沿用共用庫的筆名查核紀錄。本次核對同名簡報計時器及公開網路索引，產品用途與程式來源獨立，未取用其他專案識別或素材。名稱查核未涵蓋各國完整註冊案。既有三張 PNG 未變更，新增的單檔不散布 PNG 或外部服務腳本，保留 MIT 全文。

## 新增素材時

記下來源網址、版本、作者或權利人、取得日期、授權、修改內容、再散布條件及聲明位置。逐一檢查網站和離線包。遇到無法確認的外部素材，先替換、移除或取得許可。[WIPO 的著作權問答](https://www.wipo.int/en/web/copyright/faq-copyright)可作基本查核參考。
