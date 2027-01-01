
import { fork } from "node:child_process";
/*
    if user choose to install with no authentication but allow the bot or service to run from start
   */

var child_fork = await fork("./WAB/waSystemRequirementsSetup.js");
console.log(child_fork);

  export default async function runWab(byteBinConf,setupType="noauth"){
       var waBotSetUp = await satisfyWa(byteBinConf,String(setupType?.trim()));
   
   if(!waBotSetUp.ok){
     returnErr(new Error(waBotSetUp?.reason));
     process.exit(1);
   };

   if(!values.silent){
     console.log(
       `${setupName} setup started at ${new Date(waBotSetUp?.arguments?.timestamp || new Date(Date.now()))}`
     );
   };
/*spawn call*/
     process.exit(0);
   var waSpawnedAsync = await spawn(
     String(waBotSetUp?.arguments?.installer?.trim()),
     waBotSetUp.arguments?.startupSpawnerArgs,
     { 
       stdio:"inherit",
       cwd: String(executionPath || waBotSetUp?.arguments?.config?.path)
     }
   );
  };
