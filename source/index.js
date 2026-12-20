//use strict;

import { parseArgs } from "node:util";

const data = parseArgs({
  options:{
    print:{
      short:"p",
      type:"string"
    }
  }
});

console.log(data);
