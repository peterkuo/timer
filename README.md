# webTimer

專案目前已建立本機 Git 版本管理與 AI 接手流程。功能需求、技術選型與執行方式尚待確定。

## 從這裡接手

1. 閱讀 [AGENTS.md](AGENTS.md)，了解協作規則和「存檔並發布」的操作流程。
2. 閱讀 [接手紀錄](docs/HANDOFF.md)，確認目前進度、已驗證項目與待辦事項。
3. 在專案根目錄執行以下指令，確認本機狀態與最近修改。

```sh
git status --short --branch
git log -5 --oneline
```

## 版本管理

預設分支為 `main`。使用者下達「存檔並發布」時，AI 會先在本機提交變更，再推送至 GitHub 並核對遠端版本。
