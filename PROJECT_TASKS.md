# 敏哥報報｜專案進度與待辦
更新日期：2026-10-16（台北）
Repository: ingbaker-bot/mingo-baobao
工作分支：mingo-v1-review。main 未經敏哥明確同意不得修改或合併。

## 維護規則
- 本檔為開發待辦主紀錄；後續新增需求先加入本檔，標示狀態、順序及驗收條件。
- 每完成一階段更新紀錄；程式檢查、部署成功與 iPhone 實測分別記錄，不互相替代。
- 保留既有文章、DM、後台角色及發布流程。正式發布須另行取得敏哥同意。
- 既有 DEPLOY_APPROVAL.md 為 V0.9 歷史紀錄；目前測試部署已由敏哥於對話授權，不代表正式發布核准。

## 已完成
| ID | 工作 | 驗證及狀態 |
|---|---|---|
| D01 | 建立閱讀頁、雙人管理、LINE 分享及統一工作入口 | 既有功能沿用；使用者回報首頁可開啟 |
| D02 | Q 版單車人物改為站內 assets/mingo-q-cyclist.png | 檔案存在、reader-v20.html 已引用；2026-10-16 敏哥確認 iPhone 顯示驗收通過 |
| D03 | 工作台、管理及 LINE 分享統一導覽 | 程式檢查、GitHub 回讀及部署成功 |
| D04 | 工作台管理操作優先；新版客戶首頁統一為 reader-v20.html | 已部署；原有已送出的舊分享網址仍可存在 |
| D05 | OAuth 成功後從 V1.5 改回 V1.7 雙人管理頁 | 管理員及助理回呼模擬測試通過，已部署；敏哥確認連結正確 |
| D06 | 文章未儲存提醒，補上 LINE 離頁提醒 | 語法及文章狀態邏輯檢查通過；本輪隨測試分支部署，待手機實測 |

## 依序待辦
| 順序 | ID | 工作 | 狀態／驗收條件 |
|---|---|---|---|
| 1 | T01 | iPhone 驗收 Q 版人物圖片、大小及位置 | ✅ 已完成：2026-10-16 敏哥回報「1、ok」 |
| 2 | T02 | 處理 Vercel Toolbar 對閱讀影響 | ✅ 已完成：敏哥儲存 Toolbar Off、新部署成功後，2026-10-16 回報「手機可以」，驗收通過 |
| 3 | T03 | 未儲存提醒手機驗收 | 暫緩（敏哥指示）：編輯文章後切換／清空／登出；LINE 文案修改後離頁；iOS 關閉 App 不能依賴 beforeunload |
| 4 | T04 | LINE 建議稿避免硬截斷專業條件 | 已開發、待手機驗收：取消 420／520 字硬截斷並保留完整內文；超過 6000 字提示人工精簡，禁止儲存超限內容；舊存稿不自動覆寫 |
| 5 | T05 | 敏哥及助理完整操作驗收 | 單人主要流程已通過；助理因尚無人選暫緩 |
| 6 | T06 | 對外網址及閱讀權限確認 | ✅ 已完成：未登入網路測試及敏哥 iPhone 私密瀏覽驗收通過 |
| 7 | T07 | 正式發布 | 未授權：前項驗收完成後另請敏哥同意，不修改 main |

## 本輪變更
- 修正 OAuth 回呼的舊版導向：9e9ff2c。
- 文章未儲存提醒：b4a266b。
- LINE 分享離頁提醒：c691d0a。
- 不加入自動儲存或保存草稿至裝置；提醒不等於內容已儲存。

## 2026-10-16 Toolbar 處理
- 官方依據：https://vercel.com/docs/vercel-toolbar/managing-toolbar
- 僅要求關閉 mingo-baobao 的 Preview Toolbar，不更改 Production 或 Deployment Protection。
- Vercel 讀取／更新均回傳專案 scope 權限不足；未成功變更設定，未宣稱已關閉。

## 2026-10-16 00:31（台北）Toolbar 設定已儲存
- 敏哥提供畫面：Pre-Production Deployments=Off、Production Deployments=Off，並回報「已儲存」。
- 本次文件提交觸發 mingo-v1-review 新部署，讓新部署套用已儲存設定；不修改 main、文章或管理功能。
- 完成條件：新部署成功後，iPhone 重新開啟 reader-v20.html，確認 Vercel 浮動工具列已消失。

## 2026-10-16 LINE 完整建議稿
- Toolbar 手機驗收通過。
- LINE 建議稿保留完整內文、觀點與提醒；不再僅取首段或硬截斷。
- 長文及末段條件保留、超過 6000 字仍完整產生、新版文章網址與 JavaScript 語法檢查通過。
- 操作提醒：重新產生建議稿不等於儲存；既有 LINE 存稿保持原樣。超限時需人工精簡，檢查專業條件後再分享。

## 2026-10-16 清單更新按鈕檢討（新增 T08）
- 使用者指出：重新載入按鈕在第二篇文章下方，容易誤認為只有該篇具備功能。
- T08 已開發、待手機驗收：全清單更新改名「更新文章清單」，移到清單標題旁；加入用途、已發布篇數、更新中／失敗狀態，更新時防止重複點擊。
- 每篇文章只保留「編輯 LINE 分享文」；清單更新與「依文章重新產生建議稿」分開。
- 驗證：唯一按鈕位於文章列表外且在列表之前，JavaScript 語法通過；本輪測試分支部署後待 iPhone 驗收。
- 待驗收順序：T08 清單辨識 → T04 完整建議稿 → T03 未儲存提醒 → T05 雙人流程 → T06 訪客閱讀權限 → T07 正式發布（未授權）。

## 2026-10-16 自動同步文章清單（T09）
- 敏哥確認 T08 手機畫面及連結 OK；但手動更新用途仍造成操作負擔。
- T09 已開發、待手機驗收：初次進入、頁面重新顯示、視窗回到前景及瀏覽器快取返回時同步清單；8 秒節流及單一請求鎖避免重複請求。
- 同步不呼叫 choose、不覆蓋 LINE 文字、不清除 dirty、不自動儲存；文章下架時保留文字並暫停分享及儲存，登入失效時保留文字。
- 正常隱藏手動按鈕，僅讀取失敗顯示「重新連線」；重試保留編輯內容。
- 驗證：JavaScript 語法、未儲存文字保留、標題同步、事件節流、下架狀態及離線重試模擬通過。
- 驗收順序：T09 自動同步／文字保留 → T04 完整建議稿 → T03 未儲存提醒 → T05 雙人流程 → T06 訪客權限 → T07 正式發布（未授權）。

## 2026-10-16 00:48 手機驗收進度
- T09 自動同步清單／切換 App 後 LINE 文字保留：敏哥回報「這部份 ok」，手機驗收通過。
- 下一階段 T03：在 LINE 分享編輯文字後點選另一篇文章，應出現未儲存提醒；按取消後原文章及修改文字仍保留。本次驗收不儲存測試文、不更動文章。
- T04 完整建議稿仍待手機驗收，不以 T09 驗收結果替代。
- 目前驗收順序：T03 未儲存提醒 → T04 完整建議稿 → T05 雙人流程 → T06 訪客閱讀權限 → T07 正式發布（未授權）。

## 2026-10-16 00:52 驗收順序調整
- 敏哥指示未儲存提醒「這部份先這樣」，T03 暫緩手機驗收，不標記通過；功能已部署保留。
- 下一項 T04：檢視依文章重新產生的 LINE 建議稿，確認完整內文、敏哥觀點及敏哥提醒均保留，先不儲存或分享。

## 2026-10-16 00:59 LINE 手機操作回報
- 敏哥回報「看不出來差異，但 line 的功能都可以使用」：記錄 LINE 功能操作驗收通過。
- T04 取消硬截斷已有程式測試證據；本次回報不視為全文完整性的人工逐段比對通過。
- T03 未儲存提醒仍暫緩；T05 助理角色完整流程仍待驗收。
- 下一項優先 T06：以 Safari 私密瀏覽、未登入 Vercel 的狀態開啟客戶閱讀網址，確認訪客是否被登入牆阻擋。不更動 Deployment Protection，亦不修改 main。

## 2026-10-16 01:01 訪客閱讀阻擋確認
- T06：敏哥以訪客狀態測試回報「要求登入不順暢」，訪客閱讀驗收未通過。
- Vercel 平台登入保護阻擋閱讀頁；與 Toolbar 開關及站內 GitHub 管理登入不同。
- 尚未解除 Deployment Protection；公開測試部署會影響整個部署的靜態頁面／資源可存取範圍，而非僅閱讀頁。站內管理 API 仍須保留身分及角色驗證。
- 下一步待敏哥確認：是否開放目前測試站給持有連結者閱讀；若維持測試保護，則對外閱讀留待另行核准正式發布。main 維持不變。

## 2026-10-16 01:21 測試站訪客開放授權
- 敏哥明確回覆「可以開放」：同意目前測試站可供持有連結者閱讀。
- main／正式發布仍未授權，不改站內 GitHub 管理登入或角色驗證。
- Vercel 平台 API 已知回傳 scope 權限不足，且本機沒有可用 CLI；需敏哥至專案 Deployment Protection 設定操作 Vercel Authentication。
- 狀態：已取得開放授權，尚未確認設定已關閉；待私密瀏覽確認首頁、文章及 DM 圖片可讀取。

## 2026-10-16 04:44 訪客開放驗證
- 敏哥回報 Vercel Authentication 設定「已儲存」。
- 未帶登入 cookie 實測 reader-v20.html HTTP 200，內容為真正閱讀頁而非 Vercel 登入頁。
- /api/public-dms HTTP 200，回傳兩篇文章；其中一篇 DM 圖片 /api/public-image-v18 HTTP 200、image/png、2,510,235 bytes。
- /api/admin?action=list 未登入 HTTP 401（請先登入），管理操作仍受站內驗證保護。
- T06 網路端訪客讀取檢查通過；iPhone 私密瀏覽及每篇 DM 實際顯示仍待驗收。測試站開放不代表 main 合併或正式發布。

## 2026-10-16 04:49 訪客手機驗收通過
- 敏哥依前一步私密瀏覽及文章閱讀檢查回報「確認正常」：T06 訪客免登入閱讀及本次手機文章／DM 顯示驗收通過。
- 已通過：Q 版人物、Toolbar 關閉、管理跳轉、頁面導覽、LINE 操作、自動同步與文字保留、訪客閱讀。
- 保留未完成：T03 未儲存提醒手機驗收暫緩；T04 全文逐段人工比對未確認（程式檢查通過）；T05 助理角色完整流程待驗收；T07 main 合併及正式發布尚未授權。
- 下一個主要階段：助理角色登入、建立草稿及送交敏哥確認；不使用既有已發布文章做破壞性測試。

## 2026-10-16 04:51 助理流程暫緩
- 敏哥目前尚無助理，指示助理流程暫緩；T05 助理角色實機驗收延期，不列為現階段單人使用的先決條件。
- 下一階段改驗收敏哥本人文章建立流程：新增獨立測試草稿→儲存→清單確認→完整預覽；先不發布，不修改既有兩篇文章。
- 後續再檢查單人發布、下架及還原流程；main 合併及正式發布仍未授權。

## 2026-10-16 04:54 單人草稿流程驗收
- 敏哥回報新增「流程測試｜不發布」、儲存草稿及完整預覽「正常」：單人草稿建立與預覽手機驗收通過。
- 下一項：僅使用該測試草稿驗收移至垃圾桶及還原為草稿；不更動兩篇已發布文章、不永久刪除、不發布。

## 2026-10-16 04:55 垃圾桶與還原驗收
- 敏哥回報測試正常：測試草稿移至垃圾桶及還原為草稿手機驗收通過。
- 下一項：在同一測試草稿上傳一張已核准、無個資的現有 DM，儲存後重新編輯，確認圖片保留及完整預覽顯示。
- 只操作測試草稿；原兩篇文章保持不變；本階段不發布。

## 2026-10-16 04:58 圖片流程驗收
- 敏哥回報測試正常：測試草稿圖片上傳、儲存後保留及完整預覽手機驗收通過。
- 下一項引導敏哥手動驗收測試文章發布→訪客頁讀取→下架；測試站已公開，發布期間測試文會對外可見。
- 僅操作「流程測試｜不發布」這篇，發布測試時建議更名「流程測試｜請忽略」。不動原有兩篇、不代替敏哥按發布、不合併 main。
- 驗收結果待回報，不能提前標記通過。

## 2026-10-16 05:01 發布流程驗收及發布前檢查
- 敏哥回報測試文章發布→客戶閱讀→下架正常：單人內容主要流程手機驗收通過。
- 新增 T10（已修正並以未登入 HTTP 驗證）：根目錄／index.html 原先顯示舊 V1.0 頁；改導向 reader-v20.html。直接 data/dms.json 原先回傳含 10 筆非公開項目的管理資料；改以 Vercel 優先 redirect 導向 404 API，阻擋 /data/*、/drafts/*、/docs/*、PROJECT_TASKS.md、DEPLOY_APPROVAL.md 的網站直接存取。GitHub 檔案仍保留。
- 部署及實測：data/dms.json、drafts/death-two-year-gifts-001.json、PROJECT_TASKS.md 均 404；/ 與 /index.html 最終導向新版閱讀頁 HTTP 200；public-dms HTTP 200 且僅兩篇已發布文章。管理 list 先前未登入驗證 401；站內權限程式未變更。
- 分支比較：main 仍為 840cc645，測試分支沒有落後 main；尚未合併或正式部署。
- 新增 T11（正式發布前待規劃）：管理／LINE 頁仍綁定測試網域，管理及公開 API 仍寫讀 mingo-v1-review；正式環境網域、OAuth 回呼、讀寫分支需在正式上線方案中明確處理，不能直接把合併 main 當成上線完成。
- 未完成／暫緩：T03 手機未儲存提醒暫緩、T04 全文逐段人工比對未確認、助理流程因尚無助理暫緩。正式發布仍待獨立同意。

## 2026-10-16 05:06 根目錄驗收及上線準備
- 敏哥回報根目錄可直接開啟：T10 首頁入口手機驗收通過。
- 已建立 docs/RELEASE_PLAN.md，列出正式域名、OAuth、PUBLIC_BASE_URL、角色秘密值及內容讀寫 ref 分離；這是待執行計畫，不代表已設定。
- 下一個必要輸入：Vercel Domains 顯示的正式網域；目前 API 無專案設定權限，不猜測正式網址。
- 保留 PR #1，未合併；main 不變。

## 2026-10-16 05:08 正式網域與環境分離
- 敏哥 Domains 截圖確認 mingo-baobao.vercel.app，Valid Configuration。
- T11 程式準備中：後台／公開文章／新舊圖片 API 依 VERCEL_ENV 分離正式 main 與 Preview 測試分支；管理／LINE canonical 支援已確認正式主機；工作台絕對連結改同站。
- 模擬驗證通過：兩環境存檔目標、公開資料排除草稿、canonical；修改檔案語法檢查通過。
- 待正式環境 PUBLIC_BASE_URL、OAuth App／秘密值及正式界面文案核對後，才準備最終正式發布核准。main 未變動。

## 2026-10-16 05:21 正式網址變數回報完成
- 敏哥依指引回報 Production 專用 PUBLIC_BASE_URL 設定完成；Preview 原設定應保留。此項為使用者回報，尚未由部署環境讀回驗證。
- 下一步建立獨立正式 OAuth App，Homepage=https://mingo-baobao.vercel.app，Authorization callback=https://mingo-baobao.vercel.app/api/admin?action=callback。
- 獨立 App 是分開管理正式與測試設定的選擇，非宣稱 GitHub 僅允許單一 callback；官方現行文件支援多個 callback。
- 不更動既有測試 OAuth App。Client Secret 僅由敏哥填入 Vercel Production Secret，不貼入聊天、文件或 GitHub。
- main 及正式發布仍未授權。

## 2026-10-16 05:29 正式 OAuth App 建立成功
- 敏哥截圖顯示 Application created successfully，App 名稱「敏哥報報－正式站」，由 ingbaker-bot 擁有。
- 尚未驗證 callback 全文、正式 Client ID／Client Secret 設定或正式登入；不將建立 App 等同上線完成。
- 下一步由敏哥自行將正式 App Client ID 填入 Vercel Production 專用 GITHUB_OAUTH_CLIENT_ID（Config），不覆寫 Preview 值。
- 本紀錄不保存 Client ID 或任何 Secret 值；main 未修改。

## 2026-10-16 05:34 正式 Client ID 回報已儲存
- 敏哥回報 Production 專用 GITHUB_OAUTH_CLIENT_ID 已儲存；尚未由正式登入驗證。
- 下一步：在新建「敏哥報報－正式站」OAuth App 產生 Client Secret，直接填入 Vercel Production 專用 GITHUB_OAUTH_CLIENT_SECRET（Secret）。不修改 Preview，值不貼入對話或文件。
- 正式環境其餘必要變數、正式文案及登入實測仍待完成；不合併 main。

## 2026-10-16 05:39 正式 OAuth Secret 回報完成
- 敏哥回報 Production 專用 GITHUB_OAUTH_CLIENT_SECRET 已儲存；本對話未接收或保存 Secret 值。
- 待核對：GITHUB_REPO_TOKEN、SESSION_SECRET、ADMIN_EMAILS 三筆是否具 Production scope；僅查看名稱與環境，不讀取或索取值。
- SESSION_SECRET 正式值需至少 32 字元且與測試分開；正式 GitHub repo token 需要目標倉庫內容讀寫權限；ADMIN_EMAILS 需符合登入帳號已驗證信箱。尚未實測，不標記已完成。
- 正式文案準備、最後版本檢查及正式發布核准仍未完成，main 未更動。

## 2026-10-16 05:44 環境及分支截圖核對
- 三張截圖確認 PUBLIC_BASE_URL、GITHUB_OAUTH_CLIENT_ID、GITHUB_OAUTH_CLIENT_SECRET 各有獨立 Production 設定；對應 Preview/mingo-v1-review 設定仍存在，這是正確分離，不需改成 main 或刪除。
- 截圖中的 GITHUB_REPO_TOKEN、SESSION_SECRET、ADMIN_EMAILS 顯示 Preview/mingo-v1-review；尚未看到這三筆獨立 Production 設定，不能據截圖直接斷定帳戶完全不存在，但目前未核對通過。
- 重新讀取測試分支 api/admin.js 確認：VERCEL_ENV=production 使用 main；其他環境使用 mingo-v1-review。此程式尚未合併 main。
- 正式部署的 Git Production Branch 必須另於 Vercel Git 設定核對 main；Environment Variables 的 Custom Preview Branch 不是正式分支設定。
- 下一步先補／確認 Production 專用 ADMIN_EMAILS，保留 Preview，之後處理獨立 SESSION_SECRET 及 repo token。

## 2026-10-16 05:47 正式管理員信箱回報完成
- 敏哥依上一階段回報 Production ADMIN_EMAILS 設定完成；未讀取信箱值，尚待正式登入驗證。
- 下一步：建立與 Preview 不同的 Production 專用 SESSION_SECRET，至少 32 字元隨機值、類型 Secret、無 Preview branch 限制。由敏哥直接於 Vercel 保存，對話及文件不保存值。
- GITHUB_REPO_TOKEN Production scope 仍待確認／設定。main 未修改。

## 2026-10-16 05:52 正式 Session Secret 回報完成
- 敏哥回報 Production 專用 SESSION_SECRET 已儲存；未接收密值，字元長度／環境獨立性尚待實際服務驗證。
- 下一步建立正式站專用 fine-grained PAT：owner ingbaker-bot、Only select repositories=mingo-baobao、Contents read/write；Metadata read 為預設。保存至 Vercel Production GITHUB_REPO_TOKEN（Secret），Preview 不動。
- Token 值不寫入對話／紀錄；正式登入、倉庫寫入及 main 發布仍未執行。

## 2026-10-16 06:00 正式必要變數回報補齊及畫面準備
- 敏哥回報 Production 專用 GITHUB_REPO_TOKEN 已儲存；至此六項必要變數均已依回報補齊。未讀取密值，權限／長度／實際生效仍待正式部署後驗證。
- 已在測試分支準備環境正確的畫面：管理／工作台／LINE 顯示依主機判定的正式站或測試站標籤，發布與儲存提示不再固定聲稱只寫測試分支；客戶閱讀頁使用正式品牌標題。語法及文案檢查通過。
- 尚待：核對 Vercel Production Branch=main、既有正式部署回復目標、最後版本及單次正式發布同意。所有本輪程式變更仍僅測試分支。

## 2026-10-16 06:06 Production Branch 核對
- 敏哥截圖確認 Branch Tracking=main；Auto-assign Custom Production Domains=Enabled，設定無需更動。
- 目前正式 main 基準：840cc645cb2bae37c451ecb1be9234d8ec007138；準備版本 741518b65e8909c1f57236f8d9bce4912d177c23 的測試部署成功。
- PR #1 尚未合併，GitHub 當下 mergeable=null／unknown；實際合併前須重新確認可合併狀態與最新 head，不能繞過保護規則。
- 六項 Production 設定均依使用者回報完成，密值及正式登入／寫入權限尚未以正式部署驗證。
- 下一步等待敏哥明確同意：將測試分支合併至 main，觸發 mingo-baobao.vercel.app 正式部署，驗證客戶閱讀／DM／未登入管理拒絕及正式登入。測試草稿保留草稿，不另行發布內容。
- 目前未執行合併或正式部署。

## 2026-10-16 06:08 正式發布已授權，部署受額度限制
- 敏哥明確回覆「同意」，授權合併並正式發布。
- PR #1 已成功 merge，main 合併版本：6cd81931fcb3838a0f96266871735da57d1c40ac；原 main 基準 840cc645cb2bae37c451ecb1be9234d8ec007138。
- Vercel commit status=failure，原文：Deployment rate limited — retry in 24 hours. 正式部署未完成，不得標記上線成功。
- 未登入實測正式 https://mingo-baobao.vercel.app/ 仍回舊頁（非 mingo-avatar 閱讀頁），public-dms 及 admin session 端點均 404，符合新版未部署的狀態。
- 暫停程式提交與部署重試；不透過換專案／帳號等方式繞過用量限制。
- 待辦 T12：額度恢復後，在原 Vercel 專案以 main 的已授權合併版本重新執行 Production 部署；再驗證首頁、兩篇文章及各 DM、未登入管理拒絕、登入 callback。遇額度／存取錯誤要如實記錄。
- T07 狀態更新：合併完成／部署受阻／正式驗收未完成。此紀錄只更新測試分支，避免額外改動已合併的正式程式版本。
- 後續工作以批次修改及少量部署執行，避免每個進度紀錄都各觸發一次部署。
