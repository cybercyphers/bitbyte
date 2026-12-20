//use strict;

import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  options:{
    print:{
      short:"p",
      type:"string"
    }
  },
  allowPositionals: true
});

console.log(values,positionals);
