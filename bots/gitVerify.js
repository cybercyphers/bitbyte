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
  var pre_arg = null;
  var pre_js_arr = []; 

   for await(var arg of readObj){
    var pre_arg = arg;
      var isPast = parseInt(pre_arg?.lastLive) + 604200  >= Date.now();
         
   if(!arg?.lastLive){
      
        pre_arg.lastLive = Date.now();    
        var fetchGit = await fetch(pre_arg?.url,{
           method: "GET",
           signal: AbortSignal.timeout(5000)
        }).then((res)=>{
           if(res?.ok && res.status === 200){
           pre_arg.isLive = true 
        }}).catch((e)=>{ 
           return (e?.name?.trim()?.toLowerCase()?.startsWith("timeout") ? pre_arg.isLive = false : "");
        });
      
      pre_js_arr.push(pre_arg);
      console.log(fetchGit);
   }
      
      
      //console.log(pre_js_arr);
};
   
}catch(e){
   
   console.error(e);
   
  return { 
    ok:false, 
    reason:e 
  }; 
}

   

}
