
import {
  values,
  positionals
} from "../../source/argvs.js";
import
path,
{ dirname }
from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));
import {
  fs
} from "../../modules/module.js";

import { 
  procSend
} from "../../modules/configFunc.js";

/*clean, cleanup cleanup your ass*/
//process.stdout.write("\x1Bc");
/*
 strict whatsapp system setup, begins
*/

process.on("message",async(msg)=>{
  if(msg?.cmd?.prompt?.trim()?.toLowerCase() === "install"){
    if(typeof msg?.cmd?.config !== "object"){
      if(!values?.silent){
      console.error("Caught an internal server bug, please report tp be dealt with.");  
      }
      /*
      panic level, immediete exit i think too bad to continue from this level on this type of bug encountered
      */
      
      procSend({
        ok:false,
        panicCode: 1,
        code: 1,
        reason: "Caught an internal server bug, please report tp be dealt with."
      })
        process.exit();
    }
    
   var waInstalledModules = await setup_and_install_wa_modules(msg?.cmd?.config,msg?.cmd?.format?.trim?.toLowerCase());
    //console.log(waInstalledModules);
    
    procSend(waInstalledModules);
    process.exit();
  }
})


export default async function setup_and_install_wa_modules(config={},format){
  try{
  format = format ? format?.trim()?.toLowerCase() : null
  /*
  --sW subcommand is also inly deploying whatsapp bots
  */
  if(config?.category?.trim()?.toLowerCase() !== "wab"){
    
    return {
       ok:false,
       reason: `--sW can only run whatsapp bots, try other commands`
     }
  }

  var installer = config?.installer?.trim();

  /*if bot syatem require .npmrc to function*/

  if(config['.npmrc']?.required === true){
    var npmrcKeys = Object.keys(config['.npmrc']?.options);
    var npmrcValues = Object.values(config['.npmrc']?.options);

    var npmrcPathInDir = config['.npmrc'].hasNpmrc ? config['.npmrc'].npmrcPath : `${config?.path}/.npmrc`;
  
    var npmrcSplit = (config['.npmrc']?.npmrcPath?.trim() || '=');
    
  if(!fs.existsSync(npmrcPathInDir) || !(fs?.readFileSync(npmrcPathInDir,"utf8")?.trim())){
      //console.log(npmrcKeys,npmrcValues);
      //store values
      var keysAndVar = "";

      for(var i = 0; i < npmrcKeys.length; i++){
        /*
        loop through keys and set .npmrc any better guess
        */
        keysAndVar += `${npmrcKeys[i]?.trim()+ npmrcSplit +(Boolean(npmrcValues[i]) || false)}\n`
      }
      if(!values.silent){
        console.log("setting .npmrc configuration....");
      };
      fs.writeFileSync(npmrcPathInDir,String(keysAndVar));
      if(!values.silent){
        console.log(".npmrc configuration complete....");
      };
    }
    else{
      var readNpmrc = fs.readFileSync(npmrcPathInDir,"utf8");

      var existingKeys = new Set(
        readNpmrc
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(line => line && !line.startsWith('#') && !line.startsWith(';')))

      var filteredNpmrc = [...existingKeys];
      var keysAndVar2 = "";

      for(var k = 0; k < npmrcKeys.length; k++){
        /*
        loop through keys and set .npmrc any better guess
        */
        keysAndVar2 += `${npmrcKeys[k]?.trim()+ npmrcSplit+ (Boolean(npmrcValues[k]) || false)}\n`
      }

      var keyValSplit = keysAndVar2.split("\n");
      var seenSet = new Set();
      var unseenSet = new Set();
      var npmrcReduceFunc = [...keyValSplit, ...filteredNpmrc];

      var npmrcReduceFunc1 = npmrcReduceFunc.filter(dirt=>{
          return (dirt?.trim() !== '' && dirt?.trim() !== '\n' && dirt?.indexOf('=') !== -1);
        });

      /*reducing and unque func*/
      var finalAccum = npmrcReduceFunc1.reduce((accum,curr,ind,arr)=>{
          var key_0 = curr?.split(npmrcSplit)[0]?.trim();

          if(seenSet.has(key_0)){
            accum.push(curr);
          }
          else{
            seenSet.add(key_0);
            unseenSet.add(String(curr?.trim()));
          }
          //console.log(unseenSet);
          
          return [...unseenSet];
        },[]);
      /*cleanup your ass*s, you aint a weakset*/
      seenSet.clear();
      unseenSet.clear();

      /*if silent mode is disabled*/

      if(!values.silent){
        console.log(`updating ${npmrcPathInDir}...`);
      };
      fs.writeFileSync(npmrcPathInDir,String(finalAccum?.join("\n")));

      if(!values.silent){
        console.log(`done.`);
      };
    }

  };//.npmrc setup ends its reign

    
   var installer = (
     config?.installer?.trim() 
                    || 
                    config?.startUpMain?.trim()
                    ||
                    "npm"
                   );
  
   var mainFilePath = 
     (config.mainEntry
     ? 
     String(config.mainEntry)?.trim()
     : 
     fs.existsSync(`${config.path}/index.js`)
     ?
     `${config.path}/index.js`
     :
     fs.existsSync(`${config.path}/main.js`)
     ?
     `${config.path}/main.js`
     :
     null);

     var startupSpawnerArgs = (config?.startUpArgs) ? (config?.startUpArgs) : mainFilePath ? [ mainFilePath?.trim() ] : null;

return {
  ok:'pending, to be updates in the future'
}

    
      if(
    !startupSpawnerArgs
    ||
    !mainFilePath
  ){
    return {
      ok:false,
      reason: `The selected bot temporarily has no way to startup in configuration file, please wait for an update or select a new Whatsapp bot`
    }
  }

  }catch(e){
    return {
      ok:false,
      reason:(e?.stack ?? String(e))
    }
   }
  }; //install function ends;







async function startWaSystem(config={}){
    try{
  
    /*process.send({
      ok:true,
      arguments:{
        installer,
        startupSpawnerArgs,
        config,
        pre_install: {
          package: (config?.pre_install_packageManager?.required
                    ? config?.pre_install_packageManager?.manager?.trim()+String(config?.pre_install_packageManager?.versionTagSeparator?.trim())+config?.pre_install_packageManager?.version?.trim()
                    : null
                   )
        }
                    },
        timestamp: Date.now()
    });*/
  
  if(format === "noauth"){
 /*  
if user decides to setup the system with no authentication method
*/
  }
  else if(format === "sessiononly"){
    //soon to update
  }
  else{
    //soon to update
  }
  }catch(e){
    return {
      ok:false,
      reason:(e?.stack ?? String(e))
    }
  }
}
