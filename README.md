# 薄荷計時器 · webTimer

**[開啟薄荷計時器](https://peterkuo.github.io/webTimer/)**

專為 iPhone 設計的靜態網頁計時器。兩排數字鍵搭配七段液晶顯示，可直向或橫向使用。沒有後端、廣告、追蹤或外部套件。

## 操作

- **倒數**　依序按 `1`、`3`、`0` 再按「開始」，即為 1 分 30 秒。輸入保留最後四位，右兩位是秒。按開始時會自動進位，最長 99 分 59 秒。
- **正計時**　清除後直接按「開始」，從零往上計時，達上限時停止。
- **暫停與繼續**　使用同一顆綠色按鍵。暫停時按數字可輸入新時間。「清除」會歸零。
- **到時提醒**　畫面變橘色，提示音最多持續一分鐘。按「停止」可叫回原設定。右上喇叭可切換提示音，開啟時會試播。
- **恢復**　網頁會在本機儲存計時與聲音設定。回到網頁時依系統時間重新計算。若顯示「輕觸啟用聲音」，請點一下液晶區。

## 加入 iPhone 主畫面

1. 用 iPhone 的 Safari 開啟 [薄荷計時器](https://peterkuo.github.io/webTimer/)。
2. 按「分享」→「加入主畫面」，若有「打開為網頁 App」請開啟，然後按「加入」。參見 [Apple 使用手冊](https://support.apple.com/zh-tw/guide/iphone/iphea86e5236/ios)。
3. 從主畫面連網開啟一次，讓離線快取完成。快取被清除後需要重新連網。

**要準時聽到提示音，請保持網頁在前景並確認音量。** 計時期間會嘗試讓螢幕常亮，[系統可能拒絕或釋放常亮請求](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API)。[iOS 可能暫停背景網頁](https://webkit.org/blog/8970/how-web-content-can-affect-power-usage/)，鎖屏、切換 App 或關閉網頁時無法保證準時響鈴。

## 本機預覽與測試

免安裝套件、免建置。直接開啟 `index.html` 可試用基本計時。完整預覽使用 Node.js 22 以上，在專案根目錄執行以下指令。

```sh
node tools/preview.mjs
```

以瀏覽器開啟 [本機預覽](http://127.0.0.1:4173/)。這個網址僅供該電腦使用。可在指令後加上其他連接埠號碼。執行所有測試請另開終端機。

```sh
node --test
```

## 部署與維護

[GitHub 儲存庫](https://github.com/peterkuo/webTimer) 的 `main` 分支根目錄是 GitHub Pages 的發布來源。`.nojekyll` 讓 Pages 直接提供靜態檔案。推送後可從 [Actions](https://github.com/peterkuo/webTimer/actions) 查看部署進度。

網站檔案為 `index.html`、`style.css`、`timer.js`、`app.js`、`manifest.webmanifest`、`sw.js` 與 `icons/`。保留相對路徑即可部署至 HTTPS 靜態主機或 GitHub Pages 專案子目錄。

變更快取內容時請同步更新 `sw.js` 內的版本字串，並確認新增資源列入 `files`。新版安裝後，關閉同一網站的所有分頁與主畫面 App 再開啟，讓新版接管。

AI 接手請先閱讀 [AGENTS.md](AGENTS.md) 與 [接手紀錄](docs/HANDOFF.md)。
