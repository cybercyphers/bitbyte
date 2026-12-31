import satisfyWa from "./WAB/waSystemRequirementsSetup.js"

/*
    if user choose to install with no authentication but allow the bot or service to run from start
   */
  export default async function runWab(byteBinConf){
       var waBotSetUp = await satisfyWa(byteBinConf,"noAuth");
   
   if(!waBotSetUp.ok){
     returnErr(new Error(waBotSetUp?.reason));
     process.exit(1);
   };

   if(!values.silent){
     console.log(
       `${setupName} setup started at ${new Date(waBotSetUp?.arguments?.timestamp || new Date(Date.now()))}`
     );
   };
//spawn call
   console.dir(waBotSetUp,{
     depth:null
   });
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
