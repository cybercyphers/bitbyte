//use strict;

import { parseArgs } from "node:util";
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

console.log(values.print,positionals);
