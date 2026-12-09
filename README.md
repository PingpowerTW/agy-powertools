<div align="center">
  <img src="assets/logo.svg" width="72" height="72" alt="Agy Powertools Logo" />
  <h1>Agy Powertools</h1>
  <p><strong>Antigravity 2.0 繁體中文 / English 本機增強外掛</strong></p>
  <p>純淨繁中與英文雙語介面、上下文與用量統計、多帳號切換、額度估算、免 TUN 獨立代理、多裝置同步、SSH 與 WSL2 支援、外部模型子智能體</p>
  <!-- plugin-badges:start -->
  <p>
    <a href="https://github.com/PingpowerTW/agy-powertools/releases"><img src="https://img.shields.io/github/v/release/PingpowerTW/agy-powertools?label=Release&color=2563eb" height="20" alt="Release" /></a>
    <a href="https://github.com/PingpowerTW/agy-powertools/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/PingpowerTW/agy-powertools/ci.yml?label=CI" height="20" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/PingpowerTW/agy-powertools?label=License&color=16a34a" height="20" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Antigravity-2.33--2.39%2B-0f172a" height="20" alt="Antigravity 2.33-2.39+" />
    <img src="https://img.shields.io/badge/Node.js-%3E%3D22.13-339933" height="20" alt="Node.js >= 22.13" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20WSL2-475569" height="20" alt="Platform" />
    <img src="https://img.shields.io/badge/Language-%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87%20%7C%20English-0284c7" height="20" alt="Language: 繁體中文 | English" />
  </p>
  <!-- plugin-badges:end -->
  <p><strong>繁體中文</strong> | <a href="README_EN.md">English</a></p>
  <p>
    <a href="#本分支特色">本分支特色</a> |
    <a href="#介面預覽">介面預覽</a> |
    <a href="#主要功能">主要功能</a> |
    <a href="#安裝與解除安裝">安裝與解除安裝</a> |
    <a href="#設定說明">設定說明</a> |
    <a href="#開發與驗證指令">開發與驗證</a> |
    <a href="#更新日誌">更新日誌</a>
  </p>
</div>

<p align="center">
  <img src="docs/images/hero-workspace.png" alt="Agy Powertools 使用介面" width="100%" />
</p>

> 透過本機除錯介面掛載於 Antigravity 2.0 內部，唯讀解析本機會話資料庫與日誌檔案，不修改用戶端安裝檔案，也不開啟外部網頁。

---

## 本分支特色（PingpowerTW Fork）

此儲存庫 Fork 自 [WhiteBr1ck/agy-powertools](https://github.com/WhiteBr1ck/agy-powertools)，針對台灣繁體中文環境、執行期安全與啟動效能進行精簡與強化：

1. **純淨繁體中文 / English 雙語介面**
   - 全面移除簡體中文（`zh-CN`）與其餘 10 種外語語系包，僅保留 **繁體中文（`zh-TW`）** 與 **English（`en`）**，大幅縮減程式碼與套件體積。
   - 擴充 [lib/zh-tw.mjs](lib/zh-tw.mjs) 台灣慣用詞彙與常見簡繁漏字對照，並修正倒數計時、歡迎語、設定驗證訊息與 Sidecar 狀態正規化；既有設定檔若仍含舊版 `zh-CN` 或其他語系值，執行期將自動無縫正規化為 `zh-TW`。
2. **安全加固**
   - 本機 HTML 預覽伺服器（`lib/local-html-preview.mjs`）強制設定 `Cross-Origin-Resource-Policy: same-origin` 與嚴格 CSP，並以隨機權杖綁定本機迴路位址，防止跨來源讀取與路徑遍歷。
   - 強化本機 Claude Code CLI 橋接偵測（`lib/claude-bridge.mjs`）與權限邊界檢查，維持多帳號憑證在系統憑證庫中的隔離存放。
   - 嚴格保持唯讀解析本機狀態與會話紀錄，絕不匯入原始 Refresh Token 或修改用戶端程式檔。
3. **啟動與效能優化**
   - 透過 esbuild 預編譯並壓縮原生腳本整合包（`lib/native-scripts.min.js`，減少約 12.86% 體積），並採用跨平台 LF 正規化 `srcHash` 校驗，消除 Windows CRLF 換行差異導致的快取失效。
   - 最佳化自動核準冷卻鎖定、背景輪詢定時器與翻譯監聽開銷，降低長對話串流期間的 CPU 負擔。

---

## 介面預覽

<table>
  <tr>
    <th width="50%">輸入框指標、雙環額度與 Git 列</th>
    <th width="50%">右側任務進度、目前額度與子智能體</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-composer.png" alt="輸入框上下文、會話統計、雙環額度浮動視窗與 Git 分支列" width="100%" />
      <p>在輸入框旁檢視上下文分類拆解、近期速度與快取命中雙曲線、5 小時與週限額狀態（含 7 天勻速參考刻度），頂部可選顯示目前專案與 Git 分支列。</p>
    </td>
    <td>
      <img src="docs/images/card-overview-panel.png" alt="右側任務進度、目前額度與子智能體" width="100%" />
      <p>在右側概覽中即時展示步驟進度條、完成清單、工具呼叫統計、目前帳號額度以及關聯子智能體清單，支援窄視窗固定。</p>
    </td>
  </tr>
  <tr>
    <th>用量概覽（淺色）</th>
    <th>用量概覽（深色）</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-dashboard-light.png" alt="用量概覽淺色主題" width="100%" />
      <p>預設依本輪週限額週期彙總請求次數、Token、快取命中率、參考費用、活動熱力圖與模型健康狀態，支援依來源與帳號篩選。</p>
    </td>
    <td>
      <img src="docs/images/card-dashboard-dark.png" alt="用量概覽深色主題" width="100%" />
      <p>跟隨用戶端自動切換淺色與深色主題，檢視各模型的 Token 佔比、費用佔比、快取命中率與首字回應耗時。</p>
    </td>
  </tr>
  <tr>
    <th>請求記錄與來源篩選</th>
    <th>多帳號切換、倒數計時與消耗曲線（預設關閉）</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-requests.png" alt="請求記錄與來源篩選" width="100%" />
      <p>依帳號、來源、模型、會話和結果篩選單次請求，標出短間隔掉快取、上下文壓縮與實際回傳模型變化。</p>
    </td>
    <td>
      <img src="docs/images/card-accounts.png" alt="多帳號切換與額度消耗曲線" width="100%" />
      <p>透過系統憑證管理員本機儲存並切換多個 Google 帳號，集中檢視 5 小時與週限額、重置倒數與本機消耗曲線。</p>
    </td>
  </tr>
  <tr>
    <th>分層設定、繁中 / 英文切換與自訂主題</th>
    <th>帳號選項、免 TUN 獨立代理與更新設定</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-settings.png" alt="分層設定與自訂主題" width="100%" />
      <p>設定項目依 6 個分類整理並支援跨組搜尋，提供繁體中文與 English 雙語切換、本機字體字重、緊湊排版、使用者氣泡著色與多主題自訂 CSS。</p>
    </td>
    <td>
      <img src="docs/images/card-proxy.png" alt="帳號開關與免 TUN 代理設定" width="100%" />
      <p>單獨為 Antigravity 設定 HTTP 或 SOCKS5 代理（無需全域 TUN），支援自動偵測本機代理、連通性測試與 Windows 桌面直啟捷徑。</p>
    </td>
  </tr>
  <tr>
    <th>進階功能與外部子智能體（預設關閉）</th>
    <th>多裝置同步、WebDAV 與更新管道切換</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-ai-assist.png" alt="進階功能與多欄模型選擇器" width="100%" />
      <p>提供思維過程翻譯、標題自動翻譯、輸入框意圖預測、提示詞增強，以及基於官方 MCP 的本機 Codex、Claude Code CLI 與自訂模型子智能體。</p>
    </td>
    <td>
      <img src="docs/images/card-channels.png" alt="系統同步與更新管道切換" width="100%" />
      <p>支援透過共享目錄或 SSH 彙總多裝置統計，以及 WebDAV 非敏感設定同步；可在「關於」欄切換穩定版與測試版更新管道。</p>
    </td>
  </tr>
</table>

---

## 主要功能

- **繁體中文與 English 雙語介面**：完整涵蓋側欄、選單、彈窗、設定頁與 Swarm 面板，不改動聊天正文與程式碼區塊；支援本機 `custom-i18n.json` 自訂詞典熱重載，亦可切換僅將所選語言套用於 Powertools 介面而保持原生宿主為英文。
- **上下文、速度與額度指示**：輸入框旁即時檢視上下文分類拆解、快取複用比例與壓縮次數，檢視速度碼表、近期吞吐與快取命中雙曲線及首字耗時，並可選顯示 `5 小時 + 週限額` 同心雙環指示器與外框光環。
- **本機用量統計與多裝置彙總**：左側欄提供 `Powertools` 管理頁（亦可從標題欄快捷浮動視窗開啟），彙總桌面端與 `agy` CLI、T3 Code / Orca Antigravity ACP 用量，支援 16 種顯示幣別即時匯率與中文 `萬/億` 單位；可透過共享目錄或 SSH 彙總多台裝置統計，不同步聊天內容。
- **排版、檢索與右側概覽**：支援緊湊排版、使用者訊息氣泡著色、本機字體字重與 4 套內建自訂 CSS 主題；擴充原生搜尋以匹配歷史對話正文、程式碼區塊與終端機指令；右側概覽即時解析任務步驟、進度條、子智能體狀態與帳號額度，並在背景對話完成時於視窗標題顯示未讀計數。
- **會話操作與輸入輔助**：支援從任意歷史回覆分支新會話、原位編輯已發送訊息、匯出對話為 Markdown、檔案右鍵「開啟方式 >」（支援跳轉行號）、拖曳資料夾建立專案，以及本機大檔自動轉原生檔案引用、長文字貼上自動轉 `.txt` 附件、離線 Office / 本機 HTML 預覽（預設關閉）。
- **多帳號切換與免 TUN 代理（預設關閉）**：基於 Windows 憑證管理員、macOS 鑰匙圈或 Linux Secret Service 本機隔離儲存多個 Google 帳號，支援額度耗盡自動切號、帳號隱私打碼與隱藏 Claude / GPT 額度條；獨立代理支援 HTTP / SOCKS5 / HTTPS、自動偵測本機連接埠、連通性檢查與強制 HTTP/1.1。
- **SSH 遠端與 WSL2 適配**：桌面端連線 SSH 遠端視窗時直接讀取遠端會話與用量，無需在伺服器安裝外掛；Windows + WSL2 環境自動處理跨系統連線、憑證隔離與重啟。
- **實驗性 AI 與外部子智能體（預設關閉）**：在設定頁「進階功能」中提供思維過程翻譯、步驟摘要翻譯、新會話標題自動翻譯、輸入框 `Tab` 意圖預測、`Alt+Shift+E` 提示詞增強、四協定自訂供應商（OpenAI、OpenAI Responses、Anthropic、Gemini），以及透過官方 MCP 委派任務給本機 Codex、Claude Code CLI 或自訂模型子智能體。

### 進階視覺動效

<p align="center">
  <img src="docs/images/card-border-beam.webp" alt="工作時輸入框流光預覽" width="100%" />
</p>

<p align="center">
  <img src="docs/images/card-sidebar-beam.webp" alt="側欄執行中會話流光預覽" width="100%" />
</p>

<p align="center">
  <img src="docs/images/card-progress-orb.webp" alt="右側任務進度 3D 粒子球形態預覽" width="100%" />
</p>

- **工作時輸入框流光（預設關閉）**：基於輕量 WebGL 著色器，於 Agent 執行任務時沿輸入框邊框旋轉顯示，閒置後自動淡出並停止算繪；提供 6 套配色、速度與粗細調整。
- **側欄執行中會話流光（預設關閉）**：圍繞側欄執行中的會話顯示邊框動效，支援「底部掃光」「內發光脈衝」「外光暈脈衝」3 種樣式，等待核準時切換為琥珀色。
- **3D 任務進度粒子球（可單獨關閉）**：於右側概覽「任務進度」依執行階段即時變形切換 5 種 3D 粒子形態，視窗失焦或隱藏時自動暫停以節省資源。

---

## 穩定版與測試版

Powertools 提供 **穩定版（Stable）** 與 **測試版（Beta）** 兩條更新管道，兩者共用同一份本機設定與歷史資料：

| 比較項目 | 穩定版（Stable） | 測試版（Beta） |
| --- | --- | --- |
| 預設狀態 | 新安裝預設使用 | 需於設定中手動切換 |
| 更新節奏 | 較穩健，合入已驗證的修正與用戶端適配 | 較頻繁，優先體驗新特性 |
| 適用場景 | 日常主力使用，重視穩定性 | 搶先試用新功能並回饋問題 |

### 如何切換管道

1. 開啟 **Powertools -> 設定**，捲動至任一設定頁底部的 **關於** 區域。
2. 將 **更新管道** 切換為 **測試版 (Beta)** 或 **穩定版 (Stable)**，再點擊 **檢查更新**。
3. 從測試版切回穩定版時**不會強制降級**，用戶端會保留目前版本，待更高版本號的穩定版發佈後自動匯合，且完全保留個人設定、帳號與用量資料。

---

## 安裝與解除安裝

> 環境需求：請先安裝並啟動過一次 Antigravity。安裝器會優先使用本機 Node.js `>= 22.13`，未安裝時自動呼叫用戶端內建的 `agy-node`，無需額外執行 `npm install` 或系統管理員權限。

### 方式一：交給 Agent 自動安裝（推薦）

將下方提示發送給 Antigravity 或其他可執行本機指令的 Agent：

> 請幫我安裝 Agy Powertools：https://github.com/PingpowerTW/agy-powertools 。先閱讀 README 和 docs/INSTALL_AGENT.md，使用專案提供的統一安裝器，優先使用已有 Node.js 或 Antigravity 內建執行環境。保留其他外掛、帳號設定和聊天記錄，不要強制關閉目前用戶端。安裝後核對版本並告訴我結果；需要重啟時最後提醒我。

詳細步驟請見 [Agent 安裝指南](docs/INSTALL_AGENT.md)。

### 方式二：命令列安裝

從 [Releases](https://github.com/PingpowerTW/agy-powertools/releases) 下載最新壓縮檔解壓（或直接 clone 本儲存庫），於專案根目錄執行：

```powershell
# Windows (PowerShell)
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

```sh
# macOS / Linux / WSL2
sh ./install.sh
```

覆蓋安裝會保留所有個人設定，且安裝過程不會強制關閉 Antigravity。重新開啟 Antigravity 後，左側欄出現 **Powertools** 即代表掛載成功。

> macOS 提示：若正常開啟原版用戶端未偵測到除錯連接埠，外掛會自動帶參數重啟一次；亦可在設定頁「系統與維護」建立 `~/Applications/Antigravity (Powertools).app` 直啟啟動器。

### 更新與解除安裝

- **應用內更新**：前往 **Powertools -> 設定 -> 關於 -> 檢查更新**，點擊 **立即更新**；所有更新包皆經過 SHA-256 校驗，若新版本啟動異常將自動回滾至舊版。
- **解除安裝**：執行 `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1`（Windows）或 `sh ./uninstall.sh`（macOS / Linux / WSL2）。加上 `--keep-settings` 參數可保留個人設定。解除安裝不影響原生聊天記錄、Google 帳號或其他外掛。

---

## 設定說明

所有選項於 **Powertools -> 設定** 的 6 個分類分頁中即時生效，支援跨組搜尋、依分組還原預設值、匯出與匯入設定。

<details>
<summary><strong>展開檢視全部設定項目、環境變數與資料目錄</strong></summary>

### 一般與外觀

| 設定項目 | 預設值 | 說明 |
| --- | --- | --- |
| 啟用 Powertools | 開啟 | 外掛總開關，關閉後暫停介面增強並保留設定 |
| 語言 | `zh-TW`（繁體中文） | 支援 **繁體中文（`zh-TW`）** 與 **English（`en`）** |
| 翻譯 Antigravity 原生介面 | 開啟 | 關閉後原生介面維持英文，僅將所選語言套用於 Powertools 介面 |
| 本機字體與字重 | 跟隨用戶端 | 搜尋本機字體並設定介面與程式碼字體及字重，內建終端機維持預設 |
| 緊湊排版 | 開啟 | 收緊聊天行高、段落間距與工具行高，保留用戶端字號 |
| 使用者訊息氣泡著色 | 關閉 | 為使用者訊息新增底色與細邊框，支援強調色、5 套預設與混色強度 |
| 自訂樣式 (CSS) | 關閉 | 支援本機 `custom.css` 熱重載，並提供 4 套內建主題預設管理 |
| 標題欄快捷概覽 | 關閉 | 於視窗右上角顯示快捷浮動視窗入口，無需切換分頁即可檢視面板 |

### 動效與側欄

| 設定項目 | 預設值 | 說明 |
| --- | --- | --- |
| 動畫幀率上限 | 跟隨螢幕 | macOS 可選 15 / 24 / 30 / 45 / 60 FPS 以控制動效與 3D 小球更新頻率 |
| 工作時輸入框流光 | 關閉 | 工作時沿輸入框邊框顯示流光，可調配色、速度與邊框粗細 |
| 輸入框額度光環 | 關閉 | 沿輸入框外框顯示目前模型剩餘額度，可選週期與配色風格 |
| 側欄執行中會話流光 | 關閉 | 執行中側欄會話顯示掃光或脈衝邊框，等待核準時切換琥珀色 |
| 側欄標題顯示建立日期 | 關閉 | 於側欄標題前顯示輕量 `MM-DD` 建立日期，不修改原始標題 |
| 側欄進行中會話監控分組 | 關閉 | 於側欄頂部集中顯示執行中會話、子任務與等待核準項目，閒置自動隱藏 |
| 專案預設顯示會話數 | `預設 (6)` | 控制側欄每個專案預設展示條數（`預設 (6)` / `1-10` / `全部展開`） |
| 工作列未讀提醒 | 開啟 | 背景對話完成時於視窗標題前顯示 `(N)` 未讀數 |
| 永遠顯示會話目錄 / 保持概覽 | 開啟 | 多輪對話左側常駐輪次目錄，切換會話保留右側概覽展開狀態 |
| 窄視窗固定概覽面板 | 關閉 | 視窗縮窄時維持右側概覽停靠，亦可透過概覽頂欄圖釘切換 |
| 輸入框工作樹與分支列 | 關閉 | 於輸入框上方顯示目前專案路徑與 Git 分支膠囊，點擊搜尋切換本機分支 |

### 統計與增強

| 設定項目 | 預設值 | 說明 |
| --- | --- | --- |
| 合併統計其他來源用量 | CLI 開啟 / 其餘關閉 | 支援分別開關 `agy` CLI、本機 T3 Code / Orca ACP 與安全預檢模型消耗 |
| 費用口徑 / 計數單位 / 顯示幣別 | 標準價 / `K/M/B` / `USD` | 支援國際或中文 `萬/億` 單位與 16 種幣別即時匯率換算 |
| 上下文圓環 / 速度與統計 | 開啟 | 輸入框旁顯示上下文拆解與速度碼表，支援語意彩色、靜謐灰與僅圖示模式 |
| 輸入框額度指示器 | 關閉 | 於上下文圓環旁顯示 `自動`、`5 小時`、`週限額` 或 `5 小時 + 週限額` 雙環 |
| 任務進度 / 概覽顯示額度 | 開啟 / 關閉 | 右側概覽顯示 3D 狀態球（可單獨關閉）、點陣進度條、步驟清單與帳號 / Codex 額度 |
| 子智能體統計 / 每輪用時 / 底欄統計 | 開啟 / 開啟 / 關閉 | 顯示子智能體用量、回覆頂部用時（點擊展開工具）與單輪底欄統計 |
| 階段匯報 / 並行檢索與讀取 | 關閉 / 關閉 | 工作時匯報簡短進展並於完成後摺疊；可選提示模型同輪合併搜尋與讀取 |
| 主對話思考塊預設展開 | 關閉 | 主對話思考塊於生成與完成後維持展開，尊重手動摺疊 |
| MCP 工具卡片自動收起 | 關閉 | 原生 MCP 工具卡片完成後（或預設）自動收起，保護執行中、待核準與出錯卡片 |
| 原生搜尋全文檢索 | 開啟 | 於原生搜尋彈窗同步檢索對話正文、程式碼區塊與終端機指令 |
| 分支 / 編輯 / 匯出 / 檔案右鍵 | 開啟 | 會話分支、原位編輯、匯出 Markdown、右鍵「開啟方式 >」與貼上 `ssh` 指令 |
| 貼上長文字自動轉為附件 | 關閉 | 貼上超過門檻（`1K-8K` 字元）的純文字時轉為會話私有 `.txt` 附件 |
| Office 檔案預覽 | 關閉 | 離線預覽 `.xlsx`、`.csv`、`.tsv` 與 `.docx`（支援搜尋、分頁、工作表與大綱） |
| 內建瀏覽器本機 HTML 預覽 | 關閉 | 透過隨機權杖本機迴路位址安全預覽 `.html` / `.htm` 與同目錄資源 |
| 拖曳資料夾到側邊欄建立專案 | 開啟 | 拖入本機資料夾直接建立或開啟專案，可選自動置頂 |

### 帳號與網路

| 設定項目 | 預設值 | 說明 |
| --- | --- | --- |
| 啟用多帳號切換 | 關閉 | 支援側欄切換器、隱私打碼、隱藏 Claude / GPT 額度條與額度耗盡自動切號 |
| 啟用獨立代理（免 TUN） | 關閉 | 支援 HTTP / SOCKS5 / HTTPS、自動偵測本機代理、連通性測試、強制 HTTP/1.1 與桌面直啟 |

### 系統與維護

| 設定項目 | 預設值 | 說明 |
| --- | --- | --- |
| macOS 冷啟動自動重啟 / 直啟圖示 | 開啟 / 按需 | 無除錯連接埠冷啟動時自動帶參重啟一次，或建立 `~/Applications` 直啟圖示 |
| 上下文目標（實驗性） | `預設` | 可選 `預設`、`256K`、`500K`、`1M`；選為 `預設` 不改動原生設定 |
| 多裝置用量同步 | 關閉 | 透過共享目錄或 SSH 彙總多裝置統計（不同步聊天內容），支援隱私脫敏匯出 |
| WebDAV 同步 | 關閉 | 同步設定、自訂 CSS 主題、自訂詞典與帳號非敏感備註，不上傳金鑰與權杖 |
| 設定遷移與重設 | - | 匯出或匯入 JSON 設定（不含代理憑證與帳號金鑰），或還原預設設定 |
| 更新管道 | `穩定版 (Stable)` | 於「關於」欄切換穩定版與測試版，切回穩定版不強制降級 |

### 進階功能（Beta）

| 設定項目 | 預設值 | 說明 |
| --- | --- | --- |
| 思維過程翻譯 / 步驟摘要翻譯 | 關閉 | 翻譯思考塊與步驟摘要，支援內建免費引擎或自訂 AI 模型、雙語對照與獨立目標語言 |
| 新會話標題自動翻譯 | 關閉 | 自動翻譯新增會話標題並重新命名，支援自訂翻譯提示詞 |
| 輸入框意圖預測 | 關閉 | 閒置且輸入框為空時於行內提示下一步續寫，按 `Tab` 採納 |
| 輸入框提示詞增強 | 關閉 | 預設 `Alt+Shift+E`（支援自訂快捷鍵）結合專案上下文原位改寫草稿並支援還原 |
| 子智能體 (Powertools) | 關閉 | 透過官方 MCP 將本機程式碼庫任務委派給本機 Codex、Claude Code CLI 或自訂模型 |
| 自訂供應商與模型選擇 | - | 管理 OpenAI、OpenAI Responses、Anthropic 與 Gemini 供應商，統一多欄指派模型 |

### 環境變數與檔案路徑

| 名稱 / 路徑 | 說明 |
| --- | --- |
| `ANTIGRAVITY_USER_DATA_DIR` | 使用獨立用戶端設定目錄時指定使用者資料目錄 |
| `ANTIGRAVITY_CLI_DATA_DIR` | 自訂 `agy` CLI 資料目錄（預設 `~/.gemini/antigravity-cli`） |
| `ANTIGRAVITY_CDP_PORT_FILE` | 顯式指定 `DevToolsActivePort` 路徑（相容 `AGY_BROWSER_ACTIVE_PORT_FILE`） |
| `~/.gemini/config/plugins/agy-powertools/` | 外掛程式與執行腳本安裝目錄 |
| `~/.gemini/antigravity/plugin_data/agy-powertools/` | 個人設定、帳號中繼資料、配額紀錄與單價快取目錄 |

</details>

---

## 開發與驗證指令

若您自行修改本分支程式碼，可使用專案內建腳本進行打包與測試驗證（需 Node.js `>= 22.13`）：

| 指令 | 用途 |
| --- | --- |
| `npm run build:native` | 以 esbuild 重新產生 `lib/native-scripts.min.js` 與跨平台 LF `srcHash` |
| `npm test` | 執行 `tests/*.test.mjs` 完整自動化測試套件 |
| `npm run build:release` | 於 `dist/` 建立發行套件 `.bundle.gz`、`.sha256` 與 `.zip` |
| `npm run install:local` | 將目前工作目錄直接安裝至本機 `~/.gemini/config/plugins/agy-powertools` |
| `npm run uninstall:local` | 從本機移除外掛安裝與註冊資訊 |

---

## 社群伴生擴充

下列擴充由社群作者在獨立儲存庫維護發佈，不包含在 Powertools 發行包內。它們依約定邊界與 Powertools 協同運作，安裝與問題回饋請以各倉庫為準：

- **[agy-supplier-models](https://github.com/holoiallo/agy-supplier-models)**（作者 [`@holoiallo`](https://github.com/holoiallo)，[Releases](https://github.com/holoiallo/agy-supplier-models/releases)）：複用 Powertools 自訂供應商設定，將第三方模型接入原生模型選擇器，用於主對話直連與工具呼叫。
- **[agy-colab-panel](https://github.com/cyscjl/agy-colab-panel)**（作者 [`@cyscjl`](https://github.com/cyscjl)，[Releases](https://github.com/cyscjl/agy-colab-panel/releases)）：於原生外掛視窗或右側概覽檢視 Google Colab 剩餘 CU 額度與執行個體 RAM / GPU 佔用。
- **[agy-powertools-mods-windows-tray](https://github.com/Arcueid77/agy-powertools-mods-windows-tray)**（作者 [`@Arcueid77`](https://github.com/Arcueid77)，[Releases](https://github.com/Arcueid77/agy-powertools-mods-windows-tray/releases)）：Windows x64 系統匣助手，將最小化的 Antigravity 視窗隱藏至系統匣並一鍵還原。
- **[agy-powertools-mods-agent-commander](https://github.com/buguoshixc/agent-commander)**（作者 [`@buguoshixc`](https://github.com/buguoshixc)，[Releases](https://github.com/buguoshixc/agent-commander/releases)）：透過標準 ACP/CLI 協定將本機 DSH、Qoder Desktop/CLI、OpenCode、Gemini CLI 等編碼 Agent 接入 Powertools 子智能體與官方 MCP。

**開發自己的伴生擴充**：詳見 [社群伴生外掛開發指南](docs/COMPANION_PLUGINS.md)。

---

## 更新日誌

### v2.20.0

**本分支優化與語系重整（PingpowerTW Fork）**
- **語系純淨化（繁中 / 英文）** 全面移除 `zh-CN` 簡體中文與其餘 10 種外語語系包，僅保留繁體中文（`zh-TW`）與 English（`en`）；補強 `lib/zh-tw.mjs` 台灣慣用語與簡繁漏字轉換，修正原生設定介面、歡迎語、倒數計時、Sidecar 提示與錯誤訊息，並於執行期將舊設定自動正規化為 `zh-TW`。
- **安全加固與瀏覽器隔離** 為本機 HTML 預覽加上 `Cross-Origin-Resource-Policy: same-origin` 與嚴格 CSP 隔離保護，強化 Claude Code CLI 本機偵測與跨環境邊界驗證。
- **打包壓縮與效能調校** 導入 esbuild 產生 `lib/native-scripts.min.js`（縮減約 12.86%）並將 `scripts/build-native-bundle.mjs` 與 `lib/native-host.mjs` 的 `srcHash` 計算統一以 LF 換行正規化，避免 Windows CRLF 造成雜湊漂移；精簡自動核準與背景輪詢開銷。

**上游 v2.20.0 穩定版功能合入**
- **新功能** 合併 Antigravity 2.39.0 相容與額度同步、本機 Claude Code CLI 子智能體與原生自動喚醒（#437）、外部 Antigravity ACP 用戶端自動發現與帳號額度歸屬、輸入框 Git 分支列、離線 Office 與本機 HTML 預覽、多主題自訂 CSS 管理、WebDAV 非敏感設定同步、輸入框提示詞增強、週限額 7 天節奏刻度、模型路由變體對照、帳號隱私打碼（PR #433）、「翻譯 Antigravity 原生介面」獨立開關（#470，PR #471）、工作時輸入框流光邊框粗細（PR #445）及社群伴生外掛目錄（PR #466）。
- **問題修復** 降低長對話串流期間介面翻譯開銷（#452）、修復 Windows 非 ASCII 使用者名稱路徑更新失敗（#454，PR #456）與就地備份佔用問題（#461）、修復直連推理模型上下文壓縮長度截斷（#472，PR #473）、固定側欄「進行中」分組順序（PR #450）並改善 SSH 免密失敗重試間隔（#463）。

<details>
<summary>檢視歷史穩定版本（v2.10.0 - v2.19.5）</summary>

- **v2.19.3 - v2.19.5**：支援 16 種全球幣別即時匯率、收緊背景額度輪詢原則、修復 Windows PowerShell 受限模式安裝與熱更新校驗，最佳化子智能體非同步派發與未定價模型統計。
- **v2.19.0 - v2.19.2**：新增穩定版 / 測試版更新管道切換、自訂樣式編輯器、新會話標題自動翻譯、依專案用量分佈、Linux SSH 遠端多帳號切換、側欄「進行中」置頂監控分組與 Windows 桌面直啟捷徑。
- **v2.18.0**：推出外部子智能體（Powertools），透過官方 MCP 將本機程式碼庫任務委派給本機 OpenAI Codex 或自訂供應商模型。
- **v2.17.0 - v2.17.3**：新增思維過程翻譯、輸入框意圖預測與四協定自訂供應商；新增多裝置用量同步、代理自動偵測、長文字貼上轉附件、雙環額度指示器、3D 任務狀態球與上下文壓縮計價。
- **v2.10.0 - v2.16.14**：重構分層設定頁與跨組搜尋；合併 `agy` CLI 用量；新增流光動效、標題欄快捷浮動視窗、全文檢索、多帳號切換、免 TUN 代理、SSH 遠端統計、WSL2 支援、應用內校驗更新、會話分支與原位編輯。

</details>

---

## 授權與連結

- **開源授權**：[MIT License](LICENSE)（Fork 自 [WhiteBr1ck/agy-powertools](https://github.com/WhiteBr1ck/agy-powertools)）
- **問題回饋**：[GitHub Issues](https://github.com/PingpowerTW/agy-powertools/issues)（回報時請附上作業系統、Antigravity 版本與外掛版本）
