import {
  values,
  positionals
} from "../source/argvs.js";
import 
  path,
{ dirname } 
  from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));
import { fs } from "../modules/module.js";
export default async function satisfyWaRequirements(config={},format){
  format = format ? format?.trim()?.toLowerCase() : null  
  /*
  --sW subcommand is also inly deploying whatsapp bots
  */ 
if(config?.category?.trim()?.toLowerCase() !== "wab"){
   console.error(`--sW can only run whatsapp bots, try other commands`);
    process.exitCode = 1;
    return;
  }
  
  var installer = config?.installer?.trim();
  
  if(config['.npmrc']?.required === true){
    var npmrcKeys = Object.keys(config['.npmrc']?.options);
    var npmrcValues = Object.values(config['.npmrc']?.options);
    
    var npmrcPathInDir = config['.npmrc'].hasNpmrc ? config['.npmrc'].npmrcPath : `${config?.path}/.npmrc`;
    
    if(!fs.existsSync(npmrcPathInDir) || !(fs?.readFileSync(npmrcPathInDir,"utf8")?.trim())){
      //console.log(npmrcKeys,npmrcValues);
      //store values
      var keysAndVar = "";
      
      for(var i = 0; i < npmrcKeys.length; i++){
        /*
        loop through keys and set .npmrc any better guess
        */
        keysAndVar += `${npmrcKeys[i]?.trim()}=${(Boolean(npmrcValues[i]) || false)}\n`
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
        keysAndVar2 += `${npmrcKeys[k]?.trim()}=${(Boolean(npmrcValues[k]) || false)}\n`
      }
      
      var keyValSplit = keysAndVar2.split("\n");

      var npmrcReduceFunc = [...keyValSplit, ...filteredNpmrc];
      var valSimilar_0_arr = [];
      var npmrcReduceFunc1 = npmrcReduceFunc.filter(dirt=>{
  if(dirt?.trim()?.indexOf('=') !== -1){
    valSimilar_0_arr.push(dirt?.split('=')[0]?.trim());
  };
       return (dirt?.trim() !== '' && dirt?.trim() !== '\n' && dirt?.indexOf('=') !== -1);
      });
      /*reducing and unque func*/
    var finalAccum = npmrcReduceFunc1.reduce((accum,curr,ind,arr)=>{
      
      if(curr && ind > 0){
         //console.log(curr);
     var preVal = null;
       //console.log(preVal?.split('=')[0]?.trim(),"anddddd", curr?.split('=')[0]?.trim());
        
    for(var k = parseInt(ind); (k > 0 && k !== 0); k--){
    preVal = arr[ind - k];   
      console.log(k);
      if(curr?.split('=')[0]?.trim() === preVal?.split('=')[0]?.trim()){
      
           accum.push(curr);
     // console.log(accum);
         }
      }
      };
      return accum; 
      
    },[]);

  console.log(finalAccum);
    }
    
  }
  
  
  if(format === "noauth"){
                           
     
  }
  else if(format === "sessiononly"){
    
  }
  else{
  //console.log(config);
}
};
