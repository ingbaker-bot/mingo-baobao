# 敏哥報報 V1.4｜安全啟用說明（尚未啟用）
版本：2026-10-15。僅針對 GitHub 分支 `mingo-v1-review`；不合併 main、不發布未審核 DM。

## 已實作
- `dm-admin-v14.html`：iPhone 管理後台；GitHub OAuth 登入、草稿編輯、圖片上傳、送審、核准、發布、下架。
- `api/admin.js`：Vercel Serverless API；驗證 GitHub 帳號已驗證的電子郵件，依環境變數指定 admin/editor，檢查簽署 Cookie、CSRF、狀態轉換與圖片格式，伺服器端持有 GitHub Token。
- `data/dms.json`：僅 `status: published` 的文章會在 `dm-library.html` 顯示。
- GitHub 寫入目標固定 `ingbaker-bot/mingo-baobao` / `mingo-v1-review`，不寫 main。

## 尚待設定（不得在瀏覽器、對話或 GitHub 原始碼貼出機密）
1. 取得 Vercel 專案 `mingo-baobao` 在 `bakers-projects-7acc656c` 的環境變數設定權限。
2. GitHub 建立 OAuth App，Authorization callback URL：`https://<選定的固定管理網址>/api/admin?action=callback`。GitHub OAuth App callback URL 需使用固定網址，不能每次隨 Preview deployment URL 改變。建議先設定專屬的固定測試管理域名或 Preview branch alias；正式 production domain 不可在未核准前改動。
3. 在 Vercel 專案設定以下環境變數，限制到測試環境；請使用各自服務的 Secret UI：
   - `PUBLIC_BASE_URL`：固定 HTTPS 管理網址，**不帶結尾斜線**
   - `GITHUB_OAUTH_CLIENT_ID`：OAuth App Client ID
   - `GITHUB_OAUTH_CLIENT_SECRET`：OAuth App Client Secret
   - `GITHUB_REPO_TOKEN`：只授權指定儲存庫、Contents Read/Write 的 fine-grained token；若使用者介面允許，設定到期日與輪替。
   - `SESSION_SECRET`：至少 32 字元的隨機字串。
   - `ADMIN_EMAILS`：敏哥 GitHub 帳號已驗證電子郵件（可逗號分隔）。
   - `EDITOR_EMAILS`：助理 GitHub 帳號已驗證電子郵件（可逗號分隔）。
4. 重新部署測試分支，確認未登入 API 回 401、未授權帳號 403、助理不得核准或發布，管理者可審核、發布與下架。
5. 使用明確標示的虛構測試文章測試；原始「死亡前 2 年贈與」DM 不得直接上架。

## 已知限制與正式上線前必要改善
- Preview URL 可被知道網址的人造訪；「未列入專題庫」不等於保密，草稿圖片上傳至儲存庫後，也不應含有個資。
- OAuth 登入本身不保證身份為「敏哥」或「助理」；只有管理者設定的電子郵件白名單才能授權。助理要有 GitHub 帳號。
- 目前內容保存為 GitHub JSON，尚未建置完整的不可竄改審核軌跡、圖片孤兒檔清理、雙人複核、細粒度圖片審查及撤回歷史部署。
- 公開 DM 圖片可能被索引或快取，發布與下架只控制目前網站清單，不能保證歷史連結不可存取。
- 上傳圖片使用 Base64 JSON API，受 Vercel request body 限制，實際可用上限可能低於前端顯示的 3.5 MB；大型圖片應改成直傳儲存方案。
- API 使用簡單的 GitHub SHA 版本控制；多人同時修改可能遇到衝突，應於後續增加友善的衝突重試與審核歷程。
- 正式網站 `main` 仍不受 V1.4 操作影響，測試分支的發布僅更新該分支對應的 Preview。
