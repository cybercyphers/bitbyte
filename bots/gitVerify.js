import fs from "node:fs";
import path,{ dirname } from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));




export default async function verifyReachability(){  
try{
   //each user git verification;

  var readObj = await fs.promises
  .readFile(path.join(__dirname, "auto_bots.json"), "utf8")
  .then(JSON.parse)
  .catch(() => null);

    
  if(!readObj){
    throw new Error("json file missing from directory");
    //fallback, miracle happen;
     return { 
       ok:false, 
       reason:"json file missing from directory"
     };
  };

  /*run process if dir available;*/
  var pre_js = {};
  var pre_js_arr = []; 
for(var [key,value] of Object.entries(readObj)){
   if(key === "url"){
      console.log(value);
   }
}
   
   
}catch(e){
  return { 
    ok:false, 
    reason:e 
  }; 
}

}
