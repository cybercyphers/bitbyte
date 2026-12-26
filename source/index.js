//use strict;
import {
  fs,
  os,
  parseArgs,
  sleep,
  configFetchJs,
  configFetchJson,
  help,
  verifyGit,
  process
} from "../modules/module.js";
  
import path,{ dirname } from 'node:path';
import { spawnSync } from "node:child_process";
import { 
  fileURLToPath
} from 'node:url';
var __dirname = dirname(fileURLToPath(import.meta.url));

var verified_response = await verifyGit();

if(!verified_response.ok){
  console.error(verified_response.reason || "unknown error, reinstall required or wait for a stable version" )
   process.exit(1);
};

const args = process.argv;
//argvs;

const { values, positionals } = parseArgs({
  args: process.argv.slice(2),
  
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
if(args.length < 3){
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
  
  console.log(`bitbyte 2026, a standalone computer binary that provides developers, whatsapp bot users and terminal lovers with a simple way to deploy various services, such as whatsapp bots, developers apis, Ai models and many other services;\n ${readLicense}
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
  console.log(`usage: bitbyte [options]

  -v, --version              print the current version
  -l, --list                 list available bots
  -i, --install <name>       clone the named bot into ./<name>
  -h, --help                 show this message`);
  process.exit(0);
}
//install | clone  route

else if(values.install){
  var installName = (typeof values.install === "string" && values.install) || positionals[0];

  if(!installName){
    console.error("--install needs a bot name, run `bitbyte --list` to see the available ones");
    process.exit(1);
  }

  var bots = JSON.parse(fs.readFileSync(path.join(__dirname,"../bots","auto_bots.json"),"utf8"));
  var bot = bots.find((entry) => entry.name === installName);

  if(!bot){
    console.error(`unknown bot: ${installName}, run \`bitbyte --list\` to see the available ones`);
    process.exit(1);
  }

  var target = path.join(process.cwd(), bot.name);
  var clone = spawnSync("git",["clone", bot.url, target],{ stdio: "inherit" });

  if(clone.status !== 0){
    console.error(`could not clone ${bot.url}`);
    process.exit(1);
  }

  console.log(`${bot.name} installed to ${target}`);
}

  //plugin list route;
  
else if(values.list){
  if(values.list && positionals.length > 0){
    help();
  }else{
    
  var readContent = fs.readFileSync(path.join(__dirname,"../bots","auto_bots.json"),"utf8");
  var listed = JSON.parse(readContent);

  for(var bot of listed){
    console.log(`${bot.name}
  repo:     ${bot.url}
  category: ${bot.category || "unknown"}
  syntax:   ${bot.syntax || "unknown"}
  live:     ${bot.isLive === null || bot.isLive === undefined ? "unknown" : bot.isLive}`);
  };
  }
}








