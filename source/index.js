//use strict;
import "../pre_install_check.js";
import { parseArgs } from "node:util";
import process from "node:process";
import { 
  sleep,
  configFetchJs
} from "./configFunc.js";

const args = process.argv;
const { values, positionals } = parseArgs({
  options:{
    version:{
      short:"v",
      type:"boolean"
    }
  },
  allowPositionals: true
});
console.log(args.length, values,positionals);
 if(values?.version && args.length < 3){
   console.log(configFetchJson("version"));
   process.exit(0);
 }
