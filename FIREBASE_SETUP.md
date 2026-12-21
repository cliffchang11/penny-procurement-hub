# Firebase 雲端同步設定指南

本專案已內建 **Firebase Authentication（Google 登入）** 與 **Cloud Firestore（雲端即時同步）** 支援。
在尚未設定 Firebase 之前，本機可直接使用「本機體驗模式」試用所有功能；設定完成後，即可在公司電腦、家裡筆電與手機自動同步。

## 步驟一：建立 Firebase 專案
1. 前往 [Firebase Console](https://console.firebase.google.com/) 新增專案（例如 `penny-procurement-hub`）。
2. 左側選單進入 **Build > Authentication**，點擊「Get started」，在 Sign-in method 啟用 **Google** 登入。
3. 左側選單進入 **Build > Firestore Database**，建立資料庫（選擇亞洲區域如 `asia-east1` 台灣）。

## 步驟二：設定 Firestore 安全規則
1. 打開 Firestore 的 **Rules** 分頁。
2. 將專案根目錄的 [`firestore.rules`](./firestore.rules) 內容貼上，並把 `'penny@example.com'` 改成 Penny 實際使用的 Gmail 帳號，點擊 **Publish**。

## 步驟三：填入環境變數
1. 在 Firebase 專案設定（Project Settings > General > Your apps）新增一個 Web App，取得 `firebaseConfig`。
2. 複製 `.env.example` 為 `.env`：
   ```bash
   cp .env.example .env
   ```
3. 將 Firebase 設定值與白名單 Email（`VITE_ALLOWED_EMAILS`）填入 `.env` 後重新啟動或部署即可！

## 步驟四：部署到 Vercel 注意事項
1. **Vercel 環境變數**：在 Vercel 專案的 **Settings > Environment Variables** 中，把 `.env.example` 裡的 7 個 `VITE_*` 變數（包含 `VITE_ALLOWED_EMAILS`）全部填入。
2. **重新部署（Redeploy）**：因為 Vite 會在建置（Build）階段把 `VITE_*` 變數打包進前端，填入環境變數後請務必觸發一次 Redeploy。
3. **Firebase 授權網域（關鍵）**：到 Firebase Console 的 **Authentication > Settings > Authorized domains**，點擊 **Add domain**，把你們的 Vercel 網址（例如 `penny-hub.vercel.app`）加進去，Google 登入才會成功。


