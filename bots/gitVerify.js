import {
  fs,
  os,
} from '../module/modules.js";
  
import path,{ dirname } from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));

export default async function verifyReachability(){  
try{
   var pre_arg = null;
  var pre_js_arr = []; 
  var shouldCommit = false;
/*
   each user git verification;
*/
   var bot_file_path = path.join(__dirname, "auto_bots.json");
   var bot_home_path = path.join(os.homedir(), ".bitbin");
   
   var readObj = (await fs.promises
  .readFile(bot_home_path, "utf8")
  .then(JSON.parse)
  .catch(async() => fs.promises.readFile(bot_file_path,"utf8").then(JSON.parse).catch(()=> null)));

    
  if(!readObj){
    throw new Error("an important json file missing from directory, reinstall program");
    //fallback, miracle happen;
     return { 
       ok:false, 
       reason:"json file missing from directory"
     };
  };

   
   if(!fs.existsSync(bot_home_path)){
     fs.writeFileSync(bot_home_path,"");
  }

  /*run process if dir available;*/ 
   for await(var arg of readObj){
      
    var pre_arg = arg;
      var isPast = (parseInt(pre_arg?.lastLive) + 604800000) <= Number(Date.now());
      
   /*console.log((((typeof arg?.lastLive) !== "number") || isPast));*/
         
   if(((typeof arg?.lastLive) !== "number" && typeof arg?.lastLive !== "string") || isPast){
         shouldCommit = true;
        
        pre_arg.lastLive = Date.now();    
        var fetchGit = await fetch(pre_arg?.url, {
  method: "GET",
  signal: AbortSignal.timeout(5000)
})
  .then((res) => (pre_arg.isLive = res.status === 200 && res?.ok))
  .catch(() => (pre_arg.isLive = false));
      fetchGit = null;
/*
      push into array anyways live -> { false | true }
*/
      pre_js_arr.push(pre_arg);  
      //console.log(pre_js_arr);
      
   };
      
      
};
   
if(shouldCommit){ fs.writeFileSync(bot_home_path,JSON.stringify(pre_js_arr,null,2));
           //console.log("hiii");  
                  
                  return {
                     ok:true, 
                     commited: true, 
                     timestamp: Date.now(),
                     filePath: String(bot_home_path)
                  }
   }
   else{
      return {
                     ok:true, 
                     commited: false, 
                     timestamp: Date.now(),
                     filePath: String(bot_home_path)
                  }
   }
}catch(e){
   
   console.error(e);
   
  return { 
    ok:false, 
    reason:e 
  }; 
}

   

}
