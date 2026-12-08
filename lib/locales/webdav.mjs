const languages = ['en', 'zh-TW'];

const rows = `
title|WebDAV Cloud Sync (Beta)|WebDAV 雲端同步（測試版）
enable|Enable WebDAV sync|啟用 WebDAV 同步
privacy|Sync non-secret configuration only. API keys and OAuth tokens are never uploaded.|僅同步非機密設定。API 金鑰與 OAuth 權杖不會上傳。
server|Server URL|伺服器網址
username|Username|使用者名稱
folder|Remote folder|遠端資料夾
password|Password|密碼
saveConfig|Save connection settings|儲存連線設定
savePassword|Save password|儲存密碼
saved|Password saved|密碼已儲存
clear|Clear password|清除密碼
cleared|Password cleared|密碼已清除
http|HTTP sends credentials in plaintext. Prefer HTTPS on untrusted networks.|HTTP 會以明文傳送憑證。使用不受信任的網路時請優先選擇 HTTPS。
settings|Portable settings|可移轉設定
css|Custom CSS|自訂 CSS
themes|Custom CSS themes|自訂 CSS 佈景主題
i18n|Custom translations|自訂翻譯
accounts|Account notes and groups|帳號備註與群組
test|Test connection|測試連線
upload|Upload snapshot now|立即上傳快照
list|Refresh remote snapshots|重新整理遠端快照
preview|Preview & restore|預覽並還原
restoreMode|Restore mode|還原模式
merge|Merge|合併
replace|Replace portable configuration|取代可移轉設定
restore|Apply restore|套用還原
cancel|Cancel|取消
empty|No remote snapshots|沒有遠端快照
unknown|Unknown|未知
connected|Connection successful|連線成功
uploaded|Snapshot uploaded|快照已上傳
duplicate|A matching snapshot already exists|已有相同的快照
restored|Restored. A local backup was created.|還原完成，已建立本機備份。
configSaved|Connection settings saved|連線設定已儲存
noChanges|No changes to apply|沒有要套用的變更
webdavSsh|WebDAV sync is unavailable in SSH windows.|SSH 視窗無法使用 WebDAV 同步。
webdavDisabled|Enable WebDAV sync on the beta channel first.|請先在測試版頻道啟用 WebDAV 同步。
webdavEndpoint|Enter a valid HTTP or HTTPS URL without embedded credentials and check the folder and username.|請輸入未內嵌憑證的有效 HTTP 或 HTTPS 網址，並檢查資料夾與使用者名稱。
webdavNetwork|WebDAV request failed. Check the server and try again.|WebDAV 請求失敗。請檢查伺服器後再試一次。
webdavAuth|The server denied access. Check your credentials and folder permissions.|伺服器拒絕存取。請檢查憑證與資料夾權限。
webdavRedirect|The server returned an unsafe redirect. Use the direct WebDAV URL.|伺服器回傳了不安全的重新導向。請使用 WebDAV 的直接網址。
webdavXml|The server returned an invalid WebDAV listing.|伺服器回傳了無效的 WebDAV 清單。
webdavLimit|The snapshot or listing exceeds a size limit.|快照或清單超過大小上限。
webdavKeyring|The system credential store could not complete the password operation.|系統憑證儲存區無法完成密碼操作。
webdavPassword|Enter a valid password.|請輸入有效密碼。
webdavStale|The restore preview expired or its data changed. Refresh and preview again.|還原預覽已過期或資料已變更。請重新整理後再預覽。
webdavSnapshot|The snapshot contains invalid or unselected configuration.|快照包含無效或未選取的設定。
webdavSecret|A possible credential was found. Remove it from the synced content before trying again.|發現疑似憑證。請先從同步內容移除，再試一次。
webdavLocal|Could not read or update local configuration.|無法讀取或更新本機設定。
webdavRollback|Restore failed and rollback was incomplete. Check the local WebDAV backup folder.|還原失敗，且未能完整復原。請檢查本機 WebDAV 備份資料夾。
`.trim().split('\n').map(row => row.split('|'));

const messages = Object.fromEntries(languages.map((language, index) => [language,
  Object.freeze(Object.fromEntries(rows.map(([key, ...translations]) => [key, translations[index]])))
]));

export function getWebdavMessages(language = 'zh-TW') {
  if (typeof language === 'string' && /^zh(?:[-_]|$)/i.test(language.trim())) return messages['zh-TW'];
  return Object.hasOwn(messages, language) ? messages[language] : messages.en;
}
