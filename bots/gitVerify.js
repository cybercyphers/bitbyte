import fs from "node:fs";
import path,{ dirname } from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));

async function verifyReachability(){
  
try{
   //each user git verification;

  var readObj = JSON.parse(fs.readFileSync(path.join(__dirname,".","auto_bots.json l")));
  
  
}catch(e){
  return { 
    ok:false, 
    reason:e 
  }; 
}

}
