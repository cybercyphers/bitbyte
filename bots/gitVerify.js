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

   for await(var arg of readObj){
      var pre_arg = arg;
      var isPast = parseInt(pre_arg?.lastLive) + 604200  >= Date.now();
         
         if(!arg?.lastLive){
        pre_arg?.lastLive = Date.now
            
   }
      console.log(pre_arg);
};
   
}catch(e){
  return { 
    ok:false, 
    reason:e 
  }; 
}

   

}
