# Ely Mural Art Studio

伊萊藝術空間製造所的作品、藝術岩面服務與預約網站。使用 React、TypeScript、Vite 及在建置時編譯的 Tailwind CSS。

## 本機開發

使用 Node.js 22，在此目錄執行 `npm ci`，接著以 `npm run dev` 啟動網站。預設文案與作品保存在 `constants.ts`，預設圖片放在 `public/images`。後台的編輯儲存在當前瀏覽器。

## 建置與發布

執行 `npm run build` 產生 `dist/`，以 `npm run preview` 檢查建置結果。保留原站 GitHub Pages 工作流程，推送至 main 時會建置並發布。子頁使用 hash 網址，支援重新整理與瀏覽器返回。預約沿用原站設定的 Formspree 表單。

## 設計參考

以 Craft Anything 0.6.1 的 clean-room 模式觀察 Casa Momo 在 1440、820、390 像素寬度的公開畫面。首頁借用實景攝影與對角標題的構圖，照片、岩面系列和施工資訊來自 Ely Studio。
