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
      setupType: "noauth"                                     }){
  /*child call*/
var child_forked = await fork(path.join(__dirname,".","waSystemRequirementsSetup.js"),{
    stdio:["pipe","pipe","pipe","ipc"]
});
      
 var pid = parseInt(child_forked?.pid);
    //console.log(child_forked);  /*satisfyWa(byteBinConf,String(options.setupType?.trim()));*/
   
   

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
      var promiseData = await new Promise((resolve,reject)=>{
     var stdErrData = [];
          
  child_forked.on("message",(msg)=>{
    resolve(msg);
});


/*child_forked?.stderr.on("message",(Emsg)=>{
       stdErrData.push(Emsg);
    /*if(!options.silent){
        console.error(Emsg);
    }
});*/

child_forked.on("error",(Emsg)=>{
    reject(Emsg);
});

      });
//promise ends here
      
/* on forked child exiting*/
child_forked.on("exit",(code,signal)=>{
    console.log(promiseData,code,signal);
    
    if(code !== 0){
       return { 
           ok:false,
          reason: `forked child pid:${pid} exited with code ${String(code)} and signal ${String(signal)}`
       };
    }
    else{
        extMsg = {
            ok:true,
            message:`forked child pid:${pid} exited with code ${String(code)} and signal ${String(signal)}`
        };
    };
});
      
  };
