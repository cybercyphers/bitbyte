import
path,
{ dirname }
from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));
import { fork } from "node:child_process";
/*
    if user choose to install with no authentication but allow the bot or service to run from start
   */
//child alive check
const isChildAlive = (child)=>{
    return Boolean(child?.exitCode === null && child?.signalCode === null && child?.killed === false);
};


//console.log(child_fork);

  export default async function runWab(byteBinConf,options={
      setupType: "noauth"
  }){
  /*child call*/
var child_forked = await fork(path.join(__dirname,".","waSystemRequirementsSetup.js"),{
    stdio:["pipe","inherit","inherit","ipc"]
});
      
 var pid = (parseInt(child_forked?.pid) || null);
    //console.log(child_forked);  /*satisfyWa(byteBinConf,String(options.setupType?.trim()));*/
      if(options.cmd){
          
   child_forked.send({
       cmd: options.cmd?.trim()
   });
          
      };
   

   /*if(options.silent){
     console.log(
       `${setupName} setup started at ${new Date(waBotSetUp?.arguments?.timestamp || new Date(Date.now()))}`
     );
   };*/
/*spawn call*/
      
   /*var waSpawnedAsync = await spawn(
     String(waBotSetUp?.arguments?.installer?.trim()),
     waBotSetUp.arguments?.startupSpawnerArgs,
     { 
       stdio:"inherit",
       cwd: String(executionPath || waBotSetUp?.arguments?.config?.path)
     }
   );
*/

      

const promiseData = await new Promise((resolve)=>{
    
    child_forked.on("message",(msg)=>{
         resolve({
            ok:true,
            message: [ msg ]
        });
        
    });

    child_forked.on("error",(e)=>{
        resolve({
           ok:false,
           reason: e
       });
    });



/* on forked child exiting*/
child_forked.on("exit",async(code,signal)=>{
     
    if(code !== 0){
         resolve({ 
           ok:false,
           signal,
           reason: `forked child pid:${pid} exited with code ${String(code)}`
       });
    }
    else{
         resolve({
            ok:true,
            signal,
            message:[`forked child pid:${pid} exited with code ${String(code)}`]
        });
    };
});
    
}); //promise system ends its reign;
      return promiseData;
  };
