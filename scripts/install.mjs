import { accessSync, constants as fsConstants } from 'node:fs';
import { dirname,resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { installPlugin } from '../lib/lifecycle.mjs';
import { isWslEnvironment } from '../lib/wsl.mjs';
const hasStandardPosixNode=()=>['/usr/local/bin/node','/usr/bin/node','/bin/node'].some(p=>{try{accessSync(p,fsConstants.X_OK);return true;}catch{return false;}});
const [major,minor]=process.versions.node.split('.').map(Number);
try{
  if(major<22||major===22&&minor<13)throw Error('需要 Node.js 22.13 或更高版本');
  const args=process.argv.slice(2),homeIndex=args.indexOf('--home');
  const result=await installPlugin({source:resolve(dirname(fileURLToPath(import.meta.url)),'..'),home:homeIndex>=0?args[homeIndex+1]:undefined});
  if(args.includes('--json'))console.log(JSON.stringify(result));
  else{
    console.log(`已安裝 Agy Powertools ${result.version}`);
    console.log('請重新開啟 Antigravity，安裝過程中未關閉用戶端。');
    if(result.sidecarNodeWarning){
      console.log(`警告：${result.sidecarNodeWarning}`);
    }
    if(process.platform==='darwin'){
      if(result.removedLegacyMacApps?.length){
        console.log('已自動清理舊版冗餘啟動器 Antigravity (Powertools).app。');
      }
      console.log('macOS 提示：日後直接正常開啟原版 Antigravity 即可，冷啟動無除錯連接埠時會自動帶參數重啟一次啟用外掛（可在設定或右側 Powertools 面板關閉自動重啟並改為手動點擊重啟）。');
    }
    if(isWslEnvironment()&&!/^\/(?:usr\/local\/bin|usr\/bin|bin)\//.test(process.execPath)&&!hasStandardPosixNode()){
      console.log(`WSL2 提示：目前 Node.js 位於 ${process.execPath}。由於 Antigravity 透過非登入 Shell 啟動 WSL2 後端，若外掛未載入，建議執行：sudo ln -sf "${process.execPath}" /usr/local/bin/node`);
    }
  }
}catch(error){console.error('安裝失敗：'+error.message);process.exitCode=1;}
