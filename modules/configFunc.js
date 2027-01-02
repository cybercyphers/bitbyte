import fs from 'node:fs';
import path,{ 
  dirname
} from 'node:path';
import { 
  fileURLToPath, 
} from 'node:url';
import os from "node:os";
var __dirname = dirname(fileURLToPath(import.meta.url));
import { 
  createRequire
       } from "node:module";
import vm from 'node:vm';

import { 
  spawnSync,
  spawn,
  execFileSync
} from "child_process";

import crypto from "node:crypto";
import { 
  system_dir_path
  ,home_dir_path
  ,process
} from "./module.js";


export async function sleep(milliseconds){
    await new Promise(resolve => setTimeout(resolve,milliseconds));
}




export function configFetchJs(folder = "./configurations", file = "config.js") {
    const requireInstance = createRequire(import.meta.url);
    
    const relativePath = `${folder}/${file}`;
    const absolutePath = requireInstance.resolve(relativePath);
    
    const fileSource = fs.readFileSync(absolutePath, 'utf8');
   
    const executableCode = fileSource.replace(/export\s+default\s*/, 'exports.default = ');
    
    const sandbox = { exports: {} };
    vm.createContext(sandbox);
    vm.runInContext(executableCode, sandbox);
    
    return sandbox.exports.default;
};



export function configFetchJson(data,dir="../",file="package.json"){
   var fullPath = path.join(__dirname,dir,file)
  if(!fs.existsSync(fullPath)){
     throw new Error(`${fullPath} was accidentally revoked`);
  }
  var readPath = fs.readFileSync(fullPath,{ encoding:"utf8" });
  if(readPath){
    return (JSON.parse(readPath)[data] || JSON.parse(readPath)?.[data]);
  };

  return null;
}


export function help(){
  console.log(`invalid command call, try cmd: bytebin --help`);
  process.exit(1);
}

export function returnErr(e){
  var errDetail = (e?.stack || e?.message || "unknown")
  console.error(`${errDetail}: An error occured while processing request`);
  
  return {
    ok:false,
    reason: errDetail
  }
}
 
export function parseJson(filePath=String(home_dir_path)){
  
  filePath = ((fs.existsSync(filePath)) 
               ? 
               filePath 
               : 
fs.existsSync(home_dir_path) 
               ? 
              home_dir_path
               : 
        fs.existsSync(system_dir_path) 
               ? 
               system_dir_path
               :
               null
              );
  
  if(!filePath){
    throw new Error("the file path provided does not exist in your directory");
  };
  
  var readFileContent= null;
  try{
      readFileContent =  JSON.parse(fs.readFileSync(filePath,"utf8"));
  }catch{
    readFileContent = JSON.parse(fs.readFileSync(system_dir_path));
  }
  return readFileContent;
}


//processSend short function for child_process.fork

export function procSend(conf={ 
  ok:null,
  reason: null
}){
  try{
   return process?.send(conf);
  }catch(e){
    return config;
  }
};


