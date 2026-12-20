//use strict;
import "../pre_install_check.js";
import { parseArgs } from "node:util";
import process from "node:process";
import { 
  sleep,
  configFetchJs
} from "./configFunc.js";

const { values, positionals } = parseArgs({
  options:{
    print:{
      short:"p",
      type:"string"
    }
  },
  allowPositionals: true
});

console.log(process.argv);
