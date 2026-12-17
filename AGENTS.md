# webTimer 協作規則

適用於整個儲存庫。預設使用繁體中文與使用者溝通。

## 開始工作

1. 先讀 [README.md](README.md) 和 [docs/HANDOFF.md](docs/HANDOFF.md)，再檢查工作區。

   ```sh
   git status --short --branch
   git log -5 --oneline
   git diff
   git diff --cached
   ```

2. 用實際檔案與 Git 紀錄確認文件是否仍然正確。保留使用者既有的修改，避免覆蓋、丟棄或誤提交其他工作。
3. 依當次需求實作。技術選型尚未決定時，請勿把推測寫成既定需求。

## 裝置與公開說明

- iPhone、iPad、Android 手機和 Android 平板同等優先。開發與驗收涵蓋 Safari（iOS、iPadOS）和 Chrome（Android），保留桌面瀏覽器操作。
- 界面變更要檢查手機與平板的直向、橫向、觸控及安全區。涉及計時、提示音或離線功能時，分別檢查瀏覽器和主畫面啟動，依 [驗收清單](docs/HANDOFF.md#驗證) 記錄實測與待測項目。
- 發布時核對 GitHub 英文 About、英文 README 和網頁 18 語系使用說明。明列兩個平台及手機、平板，保留加入主畫面的方法與響鈴限制。GitHub About 獨立於 Git，推送不會自動更新。

## 留下可接手的紀錄

- 按有意義的工作階段建立本機 commit，用簡短訊息說明修改目的。用 Git 歷史追蹤逐次變更。
- 交接前更新 `docs/HANDOFF.md`，記下現況、重要決策及原因、實際驗證結果、未完成事項與下一步。移除過期資訊。
- 新增或更動安裝、啟動、測試及建置方式時，同步更新 `README.md`，提供可直接執行的指令。
- 提交前檢查差異與新增檔，排除密鑰、個資、環境設定與產生檔。請勿在文件或提交訊息中留下憑證。

## 「存檔並發布」

使用者下達「存檔並發布」時，依序完成本機 Git 提交與 GitHub 推送。僅在討論、引用這句話或一般開發時，不會觸發發布。

1. **檢查與驗證**　確認分支、變更範圍及交接文件，執行專案現有的測試與建置。若失敗，先嘗試修正，仍有阻礙則保留本機進度並說明未發布原因。
2. **本機存檔**　用 `git add -- <檔案路徑>` 加入本次變更，執行 `git diff --cached --check` 並檢閱 `git diff --cached`，再執行 `git commit`。若已全部提交，沿用目前的 HEAD，仍要檢查是否有待推送的提交。
3. **確認目的地**　用 `git remote -v` 和 `git branch -vv` 確認 GitHub 儲存庫與目標分支。預設推送目前分支至已確認的 GitHub 同名分支。若尚未設定遠端，先檢查可用的 GitHub 帳號與現有儲存庫。目標不明時向使用者確認。若需新建，先確認擁有者、名稱與公開或私人設定。
4. **遞增版本並推送**　確認工作區乾淨後從根目錄執行 `node tools/publish.mjs`。不要直接 `git push`，會略過編號。這個指令依 `origin/main` 的版本自動加一，同時更新頁面及離線快取。首次為 `v001`，其後為 `v002`、`v003` 等。沒有新提交就不加號。發布重試前先核對遠端。若有分歧，保留雙方修改，禁止強制推送覆蓋遠端。
5. **核對與回報**　比較 `git rev-parse HEAD` 與 `git ls-remote origin refs/heads/main` 的提交雜湊，核對線上 `version.js` 與機身顯示的版本。回報版本號、提交編號、GitHub 連結、分支與驗證結果。若推送失敗或無法核對，明確區分本機存檔與遠端狀態，說明原因和待辦。

使用者已確認發布至公開的 [peterkuo/webTimer](https://github.com/peterkuo/webTimer) 並啟用 GitHub Pages。推送 `main` 後，等待對應提交的 Pages 部署完成，再檢查 [計時器網站](https://peterkuo.github.io/webTimer/) 能否開啟。回報時附上 Apple 和 Android 手機、平板共用的網站網址。若網站尚未更新，明確區分 GitHub 推送與網站部署狀態。建立 GitHub Release 或變更儲存庫可見性，依使用者另行指示辦理。
