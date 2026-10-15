# 敏哥報報｜正式發布準備清單
日期：2026-10-16；狀態：準備中，尚未授權合併 main 或正式發布。

## 已確認的上線基礎
- 單人草稿、預覽、垃圾桶還原、圖片保留、測試發布及下架均經敏哥手機驗收。
- 訪客免登入閱讀正常；管理 API 未登入回傳 401。
- 網址根目錄已導向 reader-v20.html；內部資料路徑直接存取已阻擋。
- 現有 PR #1 尚未合併；不以存在 PR 當作發布授權。

## 上線設定表
| 項目 | 現在測試站 | 正式站需要完成 |
|---|---|---|
| 對外網址 | mingo-baobao-git-mingo-v1-review-bakers-projects-7acc656c.vercel.app | 從 Vercel 專案 Domains 核對正式域名；不猜測、不要求購買新域名 |
| 工作台連結 | 工作台按鈕仍包含測試完整網址 | 改為同站相對連結 |
| 管理／LINE canonical | JavaScript 綁定測試網域 | 改由可信環境設定取得正式 canonical；保留 Preview 固定網域的 OAuth 相容性 |
| PUBLIC_BASE_URL | 目前實際密值未讀取；測試行為已驗證 | Production 設為核對後正式 https origin，Preview 保持現況 |
| OAuth | 回呼為 origin()/api/admin?action=callback | 正式用獨立 OAuth App 或核對能支援兩環境的既有設定；不破壞測試登入 |
| 管理 API | 固定寫 mingo-v1-review | 生產與測試目標分開設定，正式站不得繼續誤寫測試分支 |
| 公開文章 API | 固定讀 mingo-v1-review | 與正式後台寫入目標一致 |
| 公開圖片 API（新／舊） | 圖片與 manifest 查詢固定測試 ref | 文章與圖片必須同一正式內容來源 |
| 角色與 session | GitHub OAuth、ADMIN_EMAILS、EDITOR_EMAILS、SESSION_SECRET | 保留角色驗證；正式／測試秘密值依環境區隔，助理暫不啟用 |
| 搜尋收錄 | noindex, nofollow, noarchive | 第一版先保留；搜尋收錄另立需求，不隨發布自動打開 |
| 資料 | 兩篇已發布文章，另有草稿／垃圾桶 | 保留現有內容；測試草稿不發布、不永久刪除 |

## 待修改程式範圍
workbench.html、dm-admin-v17.html、line-share-v19.html、api/admin.js、
api/public-dms.js、api/public-image-v18.js、api/public-image.js；
僅在 mingo-v1-review 準備與測試，不直接修改 main。

## 正式發布順序
1. 核對正式域名及 Production／Preview 設定範圍。
2. 準備環境分離程式，保留 Preview 的原行為。
3. 用模擬環境測試 canonical、OAuth callback、內容 ref、權限與發布規則。
4. 敏哥在 Vercel 設定正式環境，秘密值不貼入聊天或 GitHub。
5. 提供最終差異、目標版本、驗證結果及回復方式，取得正式發布同意。
6. 同意後才執行 main 合併與正式部署，未登入閱讀／管理登入／LINE 專題連結再驗收。

## 回復原則
正式環境如有問題，回復先前正式部署；保留內容備份，不以覆寫 data/dms.json 方式倒退資料。
實際可回復的部署 ID 要在發布前從 Vercel 核對，現在不填未驗證值。

## 尚未完成的驗收
- 未儲存提醒手機測試：敏哥暫緩。
- LINE 完整內容逐段人工比對：未確認；程式測試與基本操作通過。
- 助理端：目前無助理，暫緩。
