//use strict;
import fs from 'node:fs';
import os from "node:os";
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
  configFetchJson,
  help
} from "./configFunc.js";

import verifyGit from "../bots/gitVerify.js";
 var verified_response = await verifyGit();
console.log(verified_response);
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
    },
    install:{
      short:"i",
      type:"string"
    },
    list:{
      short:"l",
      type:"boolean"
    }
  },
  allowPositionals: true
});



//nothing
if(args.length === 1 || args.length < 2){
  //console.log(fs.existsSync(license_path));
  
  var readLicense = `MIT License

Copyright (c) 2026 cyber cyphers

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;
  
  console.log(`BITBIN 2026, a standalon computer binary that provides developers, whatsapp bot users and terminal lovers with a simple way to deploy various services, such as whatsapp bots, developers apis, Ai models and many other services;\n ${readLicense}
  `);
  readLicense = null;
}




if(values?.version && positionals.length > 0){
  //soon;
  
  help();
}
else{
  
  if(values?.version && positionals.length === 0 ){
   console.log(configFetchJson("version"));
   process.exit(0);
 };
  
  
}

if(values?.help){
  console.log("please wait for an update...");
  process.exit(0);
}
//install | clone  route

else if(values.install){
  fs.writeFileSync(path.join(process.cwd(),(positionals[0] || "index" )),"");
}

  //plugin list route;
  
else if(values.list){
  if(values.list && positionals.length > 0){
    help();
  }else{
    
  var readContent = fs.readFileSync(path.join(__dirname,"../bots","auto_bots.json"));
    
    console.log(JSON.parse(readContent));
  };
}








