# Mingo V0.9｜部署前核准門檻

**目前：尚未核准部署，禁止連接自動部署。**

- [x] GitHub `ingbaker-bot/mingo-baobao` 設為 Private
- [x] 已建立專案說明及部署前規則
- [x] 單檔 `index.html` 已上傳並核對 Git Blob SHA：`aa4358a3c9d1bad3009f666cb511e7a6b895d1f1`
- [ ] 完成內嵌人物及 LINE QR 圖片的手機實際顯示／掃碼驗收
- [ ] 確認 Vercel 新專案登入保護適用於預覽及正式網址
- [ ] 由敏哥**明確核准測試站部署**
- [ ] 部署後以未登入 Safari 實測確實無法讀取
- [ ] 部署後以已登入 Safari 測試首頁、文章、圖片、LINE 連結及 QR
- [ ] 第一篇文章另行取得**正式發布核准**（不得以測試站部署核准取代）

## 狀態說明
`index.html` 為單檔網站，已內嵌已核准的自行車版、比讚版人物及官方 LINE QR 素材；這次上傳**不代表瀏覽器互動驗收通過**。

`vercel.json` 的 noindex 與 `robots.txt` 不是存取控制；GitHub Private 也不是 Vercel 網站的登入保護。Vercel 專案仍未建立或部署。
