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
  process,
  spawnSync,
  returnErr,
  createRequire,
  spawn
} from "../modules/module.js";
import satisfyWa from "./waSystemRequirementsSetup.js"
import {
  parseJson
} from "../modules/configFunc.js";
import { 
  values,
  positionals
} from "./argvs.js";
import 
  path,
{ dirname } 
  from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));
var verified_response = await verifyGit();
var require = createRequire(import.meta.url);
if (!verified_response.ok) {
  console.error(
    verified_response.reason ||
      "unknown error, reinstall required or wait for a stable version"
  );
  process.exit(1);
}

const args = process.argv;
//argvs;



var home_dir_path =  path.join(os.homedir(), ".bytebin");
    /*/bytebin registry: verifyGit stamps it in the home directory, so the
    CLI reads the same file instead of a cwd copy that never gets updated*/
var system_dir_path = path.join(__dirname, "../bots", "auto_bots.json");

//nothing
if (args.length < 3) {
  //console.log(fs.existsSync(license_path));
 const licensePath = path.join(__dirname,"..","LICENSE");
  
  var readLicense = (fs.existsSync(licensePath) ? fs.readFileSync(licensePath,{
    encoding:"utf8",
    recursive: true
  }) : "N/A");

  console.log(`bytebin 2026, a standalone computer binary that provides developers, whatsapp bot users and terminal lovers with a simple way to deploy various services, such as whatsapp bots, developers apis, Ai models and many other services;\n ${readLicense}
  `);
  readLicense = null;
}

if (values?.version && positionals.length > 0) {
  help();
} else {
  if (values?.version && positionals.length === 0) {
    console.log(configFetchJson("version"));
    process.exit(0);
  }
}

//routes that read the registry verify it first; version, help and devs
//must work without the git probe, even offline or on a broken install
const needsRegistry = Boolean(values?.list || values?.install || values?.sW);
if (needsRegistry) {
  var verified_response = await verifyGit();
  if (!verified_response.ok) {
    console.error(
      verified_response.reason ||
        "unknown error, reinstall required or wait for a stable version"
    );
    process.exit(1);
  }
}

if (values?.help) {
  console.log(`usage: bytebin [options]

  -v, --version              print the current version
  -l, --list                 list available bots
  -i, --install <name>       clone the named bot into ./<name>
  -h, --help                 show this message
  -d --devs                  List all contributors
     --setup                 setup a selected bot or program
  `);
  process.exit(0);
}

  //devs fetch routes
  
  else if(values?.devs && positionals.length === 0){
    var fetchedContributors = configFetchJson("contributors");
    console.log("\t\t\tCONTRIBUTORS");
    
for(var arg of fetchedContributors){
  console.log(`Dev:  ${arg?.name || "N/A"}
  Repo_url:  ${arg?.url || "N/A"}
  Telegram: ${arg?.telegram || "N/A"}`?.trim());
    };
    process.exit(0);
  }
  
//plugin list route;
else if (values?.list) {
  if (values.list && positionals.length > 0) {
    help();
  } else {
    
    
    var readContent = fs.existsSync(home_dir_path) ? fs.readFileSync(
      home_dir_path,
      "utf8"
    ) : fs.readFileSync(system_dir_path,"utf8")

    try{
var listed = JSON.parse(readContent);
    }catch{
      throw new Error("The json file has beem tampered with, re-installation is required");
    };
    
    for (var bot of listed) {
      console.log(`${bot.name}
  repo:     ${bot.url}
  category: ${bot.category || "unknown"}
  syntax:   ${bot.syntax || "unknown"}
  live:     ${
    bot.isLive === null || bot.isLive === undefined ? "unknown" : bot.isLive
  }`);
    }
  }
}

//install | clone  route
  
else if (values?.install) {
  var installName =
    (typeof values.install === "string" && values.install) || positionals[0];

  if (!installName) {
    console.error(
      "--install or -i needs a bot name, run `bytebin --list` to see the available ones"
    );
    process.exitCode = 1;
  }
   
  
  var readRegistry = fs.existsSync(home_dir_path) ?
    fs.readFileSync(home_dir_path, "utf8") :
    fs.readFileSync(system_dir_path, "utf8");
  var bots;
  try {
    bots = JSON.parse(readRegistry);
  } catch {
    console.error("the bytebin registry file has been tampered with, re-installation is required");
    process.exitCode = 1;
  }

  var bot = bots.find((entry) => entry.name?.toLowerCase()?.trim() === installName?.trim()?.toLowerCase());

  if (!bot) {
    console.error(
      `unknown bot: ${installName}, run \`bytebin --list\` to see the available ones`
    );
    process.exit(1);
  }

  var target = values.dir ? String(path.join(os.homedir(),`${values.dir}`,installName )) : path.join(process.cwd(), String(bot.name)?.trim()?.toLowerCase());

  /*/one copy of a bot at a time: refuse before cloning if the same repo
  already sits at the target, in the home directory or in the working
  directory, so an install with an absolute path never duplicates an
  existing install and the other way around*/
  var alreadyAt = [target, path.join(os.homedir(), installName), path.join(process.cwd(), installName.toLowerCase())].find(fs.existsSync);
  if(alreadyAt){
    console.error(`${installName} already exists at ${alreadyAt}, remove it first or pick another name with --dir`);
    process.exit(1);
  }

  var pre_path_popped = target.split(path.sep);
  pre_path_popped?.pop();
  pre_path_popped = pre_path_popped.join(path.sep);

  if(!fs.existsSync(String(pre_path_popped))){
     if(!values.silent){
       console.log(`${pre_path_popped} does not exists in your directory tree, creating directory...`);
     }
fs.mkdirSync(String(pre_path_popped),{
  recursive:true,
  force:true
                                     });
    if(!values.silent){
      console.log(`${pre_path_popped} creation success`);
    }
  }

  
  if(fs.existsSync(target)){
    if(!values.silent){
     console.log(`${installName} already exists in ${target} directory`);
    };
    process.exitCode = 1;
  };
  
  if(!values.silent){
       console.log(`installing ${installName?.trim()?.toLowerCase()} into ${target} directory....`);
    }
  var clone = spawnSync("git", ["clone", bot.url, target], {
    stdio: values.silent? "ignore" : "inherit",
  });
      
  if (clone?.status !== 0) {
    console.error(`could not clone ${bot.url} it might have been toggled to private or revoked`);
    process.exit(1);
  }
if(!values?.silent){
  console.log(`${bot.name} installation success to path ${target}`);
};
}
   /*bot setup route;*/
else if(values?.sW){
  
  var setupName = values?.sW?.trim()?.toLowerCase();
  var readObj = parseJson();
  var specificObject = readObj.some(arg=> arg?.name?.trim()?.toLowerCase() === setupName);
  if(!specificObject){
    console.error(
      `unknown bot: ${setupName}, run \`bytebin --list\` to see the available ones`
    );
    process.exitCode = 1;
  };

  if((!values.dir || !fs.existsSync(setupName)) && !fs.existsSync(path.join(os.homedir(),setupName))){
   
     console.error(`${setupName} was not found in your directory tree or the path to ${setupName} is not specified, cmd: bytebin --install ${setupName} to install ${setupName} or bytebin --sW ${setupName} --dir </path/to/${setupName}`);
    process.exit(1);
  }
  else{ 

    var executionPath = fs.existsSync(path.join(os.homedir(),setupName))
      ?
      path.join(os.homedir(),setupName)
      : 
      fs.existsSync(String(values?.dir)) 
      ? 
      String(values?.dir) 
      : 
      null;

    var byteBinPath = `${executionPath}/bytebin.config.mjs`;

    if(!executionPath){
      console.error(`${setupName} could not be found in your directory tree`);
      process.exit(1);
    }
 
    if(!fs.existsSync(byteBinPath)){
      console.error(`${setupName} could not be setup because it is not supported at the moment, please wait for an update if possible`);
      process.exit(1);
    };

    var byteBinConfigImport = await import(byteBinPath);
    var byteBinConf = byteBinConfigImport?.default;
    if(!byteBinConf){
      console.error(`${setupName} setup failed, configuration file is empty or has been tampered with, please wait for an update or re-install program`);
      process.exit(1);
    }
    byteBinConf.path = String(executionPath);
     
    if(!byteBinConf.allowBytebinSetUp){
      console.error(`ByteBin setup has been disabled by the Author, please choose another program`);
  
  
  if(!values['no-rm-dir']){
    console.log(`removing ${executionPath}...`);
    try{   
  await fs.promises.rm(executionPath,{
    recursive:true,
    force:true
  })
      console.log(`${executionPath} removed....done.`);
   process.exit(1);
      
  }catch(err){
    if(err){
      console.log(`failed revoking ${executionPath}, manually revoke from your directory tree to save resource if not needed`);
    }
  process.exit(1);
    }
  }
}
    

 if (values['no-auth']) {
  const activeFlags = Object.keys(values).filter((key) => Boolean(values[key]));
   
  if ((activeFlags.length > 4 ) || positionals.length > 0) {
    returnErr(new Error('subcommand call --no-auth cannot include any other value'));
    process.exit(1);
  }
    /*
    if user choose to install with no authentication but allow the bot or service to run from start
   */
       var waBotSetUp = await satisfyWa(byteBinConf,"noAuth");
   
   if(!waBotSetUp.ok){
     returnErr(new Error(waBotSetUp?.reason));
     process.exit(1);
   };

   if(!values.silent){
     console.log(
       `${setupName} setup started at ${new Date(waBotSetUp?.arguments?.timestamp || new Date(Date.now()))}`
     );
   };
//spawn call
   console.dir(waBotSetUp,{
     depth:null
   });
     process.exit(0);
   var waSpawnedAsync = await spawn(
     String(waBotSetUp?.arguments?.installer?.trim()),
     waBotSetUp.arguments?.startupSpawnerArgs,
     { 
       stdio:"inherit",
       cwd: String(executionPath || waBotSetUp?.arguments?.config?.path)
     }
   )

   
 }

    
  }
  
}



process.on("uncaughtException",(uExp)=>{
  return returnErr(uExp || "unknown excpetion");
})


process.on("unhandledRejection",(uRjn)=>{
  return returnErr(uRjn || "unknown rejection" );
})
