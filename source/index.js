//use strict;
import "../pre_install_check.js";
import { parseArgs } from "node:util";
import process from "node:process";
import { 
  sleep,
  configFetchJs,
  configFetchJson
} from "./configFunc.js";

const args = process.argv;
const { values, positionals } = parseArgs({
  args: process.argv.slice(1),
  
  options:{
    version:{
      short:"v",
      type:"boolean"
    },
    help:{
      short:"h",
      type:"boolean"
    }
  },
  allowPositionals: true
});



//nothing





if(values?.version && positionals.length > 0){
  //soon;
  help();
}
else{
  
  if(values?.version && positionals.length === 0 ){
   console.log(configFetchJson("version"));
   process.exit(0);
 }
  
}

if(values?.help){
  console.log("please wait for an update");
  process.exit(0);
}











