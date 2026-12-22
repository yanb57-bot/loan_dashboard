# 貸款總控 × 配息對撞儀表板 — PWA 安裝與部署說明

本安裝包由 **貸款總控 × 央行利率 × 2027 配息現金流對撞儀表板 (v16-v6)** 匯出，包含在 **Android 與 iOS 手機**上安裝為類 App（全螢幕、桌面圖示、離線可用）所需的完整檔案。

## 📦 套件內容
- `index.html`：主程式（已內嵌匯出當下的貸款、央行紀錄、配息標的與帳本快照）
- `manifest.webmanifest`：PWA 應用程式描述檔（名稱、圖示、顏色、獨立視窗模式與捷徑）
- `sw.js`：Service Worker 離線快取程式（快取版號：`v16-v6-1`，跨網域 API 請求維持即時連線）
- `icons/icon-192.png`、`icons/icon-512.png`：Android / 桌面安裝圖示
- `icons/icon-maskable-512.png`：Android 自適應裁切安全區圖示
- `icons/apple-touch-icon.png`：iOS 主畫面專用圖示（180×180 不透明底）
- `.nojekyll`：避免 GitHub Pages 以 Jekyll 忽略任何資源檔

---

## 🌐 第一步：部署到 HTTPS 免費空間（三選一）

> ⚠️ 瀏覽器基於安全限制，**直接點擊本機檔案 (`file://`) 無法註冊 Service Worker 或安裝成 PWA App**。請先將本資料夾所有檔案上傳到任一免費 HTTPS 靜態空間：

1. **GitHub Pages（推薦，長期穩定）**
   - 建立 Repository（公開即可）→ 將解壓縮後的全部檔案上傳到根目錄（確保 `index.html` 在最外層）。
   - 前往 **Settings → Pages → Branch 選 `main` / `(root)` → Save**。
   - 等待約 1～2 分鐘即可取得 `https://你的帳號.github.io/專案名稱/`。
2. **Netlify Drop（最快，拖曳即上線）**
   - 開啟 `https://app.netlify.com/drop`，直接把整個解壓縮資料夾拖曳進去即可取得 HTTPS 網址。
3. **Cloudflare Pages**
   - 登入 Cloudflare Dashboard → Workers & Pages → Create → Upload assets → 上傳本資料夾即可。

---

## 📱 第二步：安裝到手機主畫面

### Android（建議使用 Chrome 或 Edge）
1. 用 **Chrome** 開啟部署完成的 HTTPS 網址。
2. 等待頁面出現「**📲 安裝到桌面，像 App 一樣離線開啟**」提示並點擊，或點右上角 **⋮ →「安裝應用程式」／「加到主畫面」**。
3. 確認安裝後，桌面即會出現「**貸款×配息總控**」獨立 App 圖示（可長按圖示直達「對撞 / 貸款 / 配息 / 帳本」捷徑）。

### iOS（iPhone / iPad，必須使用 Safari）
1. 用 **Safari** 開啟部署完成的 HTTPS 網址（Chrome/LINE 內建瀏覽器無法加入為獨立 Web App）。
2. 點擊底部工具列的 **分享按鈕（`□↑`）**。
3. 向下滑動點選 **「加入主畫面」**。
4. 確認開啟 **「作為網頁 App 開啟」**（若有顯示此開關）後按右上角 **「新增」**。
5. 之後直接從桌面圖示開啟，即為無網址列的全螢幕類 App 體驗。

---

## 🔄 更新版本與資料備份提醒
- **資料儲存在哪裡？** 所有新增/修改會自動寫入該網址獨立的瀏覽器 `localStorage`。建議定期在 App 工具列點 **「📤 備份」** 下載 JSON 檔留存。
- **如何更新程式？** 若日後重新匯出新版 PWA，請將新版「快取版本號」改為不同字串（例如 `v16-v6-2`）後覆蓋上傳；手機開啟 App 時會偵測到更新並提示重新載入，且原本的 `localStorage` 資料會保留。
- **若更換部署網址**：請先在舊 App 匯出 JSON 備份，到新網址 App 按「📥 匯入」即可完整轉移。
