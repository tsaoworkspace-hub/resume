# 曹志宗 Frank Tsao｜個人作品集

以 Vue 3 和 Vite 製作的一頁式網站，介紹我的開發經歷、技能和兩個專案。HireFlow 是個人全端招募平台，KICKS 是我參與的球鞋交易團隊專題。

[作品集網站](https://tsaoworkspace-hub.github.io/resume/)

## 本機開發

建議使用 Node.js 24 LTS。安裝套件並啟動本機開發伺服器。

```bash
npm ci
npm run dev
```

開啟終端機顯示的網址。也可以用以下指令建置並預覽正式版。

```bash
npm run build
npm run preview
```

## 專案結構

```text
src/
  App.vue           單頁的區塊順序
  main.js           Vue 入口與頁內連結
  components/       導覽、各區塊、作品卡片與共用對話框
  styles/           共用樣式及各區塊的 CSS
  data/projects.js  作品說明、技術、截圖及 GitHub 連結
  assets/           山景、人像、專案截圖與圖示
```

更新作品內容時，先看 `src/data/projects.js`。調整配色或共用字體時，先看 `src/styles/base.css`。各項互動放在使用它的 Vue 元件中。

## GitHub Pages

1. 將專案內容提交到 `resume` repository 的根目錄。保留 `.github/workflows/deploy.yml` 和 `package-lock.json`。
2. 在 GitHub 的 **Settings → Pages** 將 **Source** 改成 **GitHub Actions**。
3. 推送到 `main` 後，**Deploy portfolio to GitHub Pages** 會建置並發布。若先推送才切換設定，可在 **Actions** 執行 **Run workflow**。

GitHub 上保留可閱讀的原始碼。實際上線的是 Vite 產生的 `dist/`。
