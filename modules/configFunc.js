import fs from 'node:fs';
import path,{ dirname } from 'node:path';
import { 
  fileURLToPath, 
  pathToFileURL
} from 'node:url';
import os from "node:os";
var __dirname = dirname(fileURLToPath(import.meta.url));
import { createRequire } from "node:module";
import vm from 'node:vm';
import { 
  spawnSync,
  spawn,
  execFileSync
} from "child_process"
import crypto from "node:crypto";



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
  console.log(`invalid command call, try cmd: bitbyte --help`);
  process.exit(1);
}
