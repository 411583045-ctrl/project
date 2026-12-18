# 核能知多少？｜互動科普小遊戲

一個使用 HTML、CSS、JavaScript 製作的繁體中文核能科普網頁，可免費部署到 GitHub Pages。

## 功能
- 首頁與可自行填寫的「專題介紹」欄位
- 8 題常見核能／輻射迷思是非挑戰，含答題解說與計分
- 核能、核電廠發電流程、輻射與 μSv/h 基礎知識
- 嵌入核能安全委員會環境輻射監測網，並提供官方網站備用連結
- 手機與桌面版響應式版面

## 本機預覽
下載或解壓縮專案後，直接以瀏覽器開啟 `index.html` 即可預覽。若瀏覽器限制部分外部內容，請透過 VS Code Live Server 或其他靜態伺服器預覽。

## 部署到 GitHub Pages
1. 登入 GitHub，建立一個新的 Public repository，例如 `nuclear-education-game`。
2. 將本資料夾內的 `index.html`、`style.css`、`script.js`、`README.md` 上傳到 repository 根目錄。
3. 進入 repository 的 **Settings → Pages**。
4. 在 **Build and deployment** 選擇 **Deploy from a branch**。
5. Branch 選 `main`，資料夾選 `/ (root)`，按 **Save**。
6. 等待 GitHub Pages 部署完成，頁面會顯示公開網址。

## 自訂專題介紹
首頁「專題介紹」區塊已保留空白文字欄位，方便先行填寫。若希望把介紹永久寫入網站，請編輯 `index.html` 中 `id="projectIntro"` 的區塊，將 textarea 換成自己的段落文字，或保留 textarea 作為可輸入欄位。

## 即時監測資料
監測頁以 iframe 嘗試顯示官方環境輻射監測網，並提供「開啟官方監測網站」連結作為備援。若官方網站不允許 iframe 嵌入，玩家仍可透過備用連結查看最新資料。本專案不自行抓取、重製或推估即時數值；請以官方頁面顯示的測站、時間及單位為準。

官方資料來源：
- https://rmsp.nusc.gov.tw/index.html
- 核能安全委員會環境輻射監測網

## 注意事項
- 網站是科普教育用途，不提供個人健康風險或醫療判斷。
- 監測分級文字依官方網站頁面所列內容呈現；若官方更新，請同步檢查並更新本頁說明。
- Google Fonts 需要網路連線；若不希望載入外部字型，可移除 `index.html` 中的 Google Fonts 連結。
