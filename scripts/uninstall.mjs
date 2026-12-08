import { tmpdir } from 'node:os';
import { uninstallPlugin } from '../lib/lifecycle.mjs';
try{
  const args=process.argv.slice(2),homeIndex=args.indexOf('--home');process.chdir(tmpdir());
  const result=await uninstallPlugin({home:homeIndex>=0?args[homeIndex+1]:undefined,purge:!args.includes('--keep-settings')});
  if(args.includes('--json'))console.log(JSON.stringify(result));
  else{
    console.log(result.purged?'已解除安裝並清理外掛資料，原生聊天記錄已保留。':'已解除安裝，個人設定已保留。');
    if(result.retained.length)console.log(`有 ${result.retained.length} 項無法確認歸屬的檔案未刪除。`);
    if(Array.isArray(result.lockedPaths)&&result.lockedPaths.length){
      console.log(`外掛已停用並取消註冊，但以下目錄仍被其他行程佔用（請先完全結束 Antigravity 並關閉位於該目錄的終端機，再手動刪除）：\n- ${result.lockedPaths.join('\n- ')}`);
    }
  }
}catch(error){console.error('解除安裝失敗：'+error.message);process.exitCode=1;}
