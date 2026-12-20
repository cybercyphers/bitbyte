import process from "node:process";

var pre_version = Number(process?.versions?.node?.trim()?.split(".")[0]);
 if(
   pre_version && typeof pre_version === "number" && pre_version >= 20
 ){
   //console.log(`Your version of node is valid, proceeding...`);
  
 }
else{
  throw new Error("Your version of node or system is too low and might break, please upgrade your system to a node >= 20 for safety");
 //if error throw mistaken, fallback;
 
    process.exit(1);
}

/*if(process.argv[0] === process.argv[1]){
    process.argv.shift();
}else{
  //sleep bruh
}
*/
