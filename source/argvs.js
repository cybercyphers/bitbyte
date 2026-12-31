import { 
  parseArgs,
  help,
  returnErr
} from "../modules/module.js";
//declare tmp values;

var values,positionals;

try{ 
  
  ({ values, positionals } = parseArgs({
  args: process.argv.slice(2),

  options: {
    version: {
      short: "v",
      type: "boolean",
    },
    help: {
      short: "h",
      type: "boolean",
    },
    install: {
      short: "i",
      type: "string",
    },
    list: {
      short: "l",
      type: "boolean",
    },
    devs: {
      short: "d",
      "type":"boolean"
    },
    silent: {
      short: "s",
      type: "boolean"
    },
    dir: {
      type: "string"
    },

    sW: {
      type: "string",
    },
    session:{
      type: "string",
      short:"S"
    },
    phone:{
      type:"string"
    },
    prefix: {
      type: "string"
    },
    'no-auth':{
      type: "boolean",
      short: "N"
    },
    'no-rm-dir':{
      type:"boolean"
    }
  },
  allowPositionals: true,
}))

} catch (err) {
  if(String(err?.code)?.trim()?.toUpperCase() === 'ERR_PARSE_ARGS_UNKNOWN_OPTION'){
   console.error(`${err.message}, run bytebin --help to see the valid options`);
   process.exit(1);
  }
  else{
    returnErr(err);
    process.exit(1);
  }
  };

export {
  values,
  positionals
};
