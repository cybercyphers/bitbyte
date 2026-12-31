import 
  path,
{ dirname } 
  from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));
import fs from 'node:fs';
import os from 'node:os';
import { parseArgs } from 'node:util';
import process from 'node:process';
import '../pre_install_check.js';
import { 
  sleep, 
  configFetchJs, 
  configFetchJson,
  help,
  returnErr
} from './configFunc.js';
import verifyGit from '../bots/gitVerify.js';
import {
  spawnSync,
  spawn
       } from "node:child_process";
const home_dir_path =  path.join(os.homedir(), ".bytebin");
const system_dir_path = path.join(__dirname, "../bots", "auto_bots.json");
import { createRequire } from "node:module";


export {
  fs,
  os,
  parseArgs,
  process,
  sleep,
  configFetchJs,
  configFetchJson,
  help,
  verifyGit,
  spawnSync,
  returnErr,
  system_dir_path,
  home_dir_path,
  createRequire,
  spawn
};
