//use strict;
import fs from 'node:fs';
import path,{ dirname } from 'node:path';
import { 
  fileURLToPath, 
  pathToFileURL
} from 'node:url';
import os from "node:os";
var __dirname = dirname(fileURLToPath(import.meta.url));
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
if(args.length === 1 || args.length < 2){
  var license_path = path.join(__dirname,"..","LICENSE");
  console.log(fs.existsSync(license_path));
  
  var readLicense = fs.existsSync(license_path) ? fs.readFileSync(license_path,{ encoding:"utf8" }) : "";
  
  console.log(`BITBIN 2026, a standalon computer binary that provides developers, whatsapp bot users and terminal lovers with a simple way to deploy various services, such as whatsapp bots, developers apis, Ai models and many other services;\n ${readLicense}
  `);
}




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











