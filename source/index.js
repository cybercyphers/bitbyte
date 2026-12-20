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
    }
  },
  allowPositionals: true
});
console.log(args, values,positionals);
 if(values?.version){
   console.log(configFetchJson("version"));
   process.exit(0);
 }
