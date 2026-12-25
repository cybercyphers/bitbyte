import fs from 'node:fs';
import os from 'node:os';
import { parseArgs } from 'node:util';
import process from 'node:process';
import '../pre_install_check.js';
import { sleep, configFetchJs, configFetchJson, help } from './configFunc.js';
import verifyGit from '../bots/gitVerify.js';

export {
  fs,
  os,
  dirname,
  parseArgs,
  process,
  sleep,
  configFetchJs,
  configFetchJson,
  help,
  verifyGit,
};
