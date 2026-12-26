# bitbyte

a small node CLI that sets up and manages self-hosted services on your machine, starting with WhatsApp bots. it resolves bot entries from its registry (`bots/auto_bots.json`), clones them where you want them, and tracks whether each registered repo is still reachable.

## requirements

- node >= 20 (bitbyte has no dependencies beyond node itself)
- git (used by `--install`)

## install

clone and run the launcher:

```
git clone https://github.com/cybercyphers/bitbyte.git
cd bitbyte
./bit.sh --help
```

`bit.sh` checks your node version and hands everything over to the CLI, so it can also be wired up as an npm `bin` entry.

## usage

```
bitbyte [options]

  -v, --version          print the current version
  -l, --list             list available bots
  -i, --install <name>   clone the named bot into ./<name>
  -h, --help             show this message
```

running `bitbyte` with no options prints the version banner and license.

## the bot registry

`bots/auto_bots.json` is the list of bots bitbyte knows about:

```
{
  "name": "cypherMd",
  "url": "https://github.com/cybercyphers/cypher_md.git",
  "verified": true,
  "category": "WAB",
  "syntax": "terminal",
  "lastLive": null,
  "isLive": null
}
```

- `name` is what you pass to `--install`
- `url` is the git repo to clone
- `category` and `syntax` describe the bot (free-form for now)
- `lastLive` / `isLive` are managed by bitbyte, leave them `null`

## state

bitbyte keeps its copy of the registry in `~/.bitbin`. on each run it re-checks any entry whose reachability check is older than a week, stamps the result, and saves the full list back. deleting `~/.bitbin` resets it to the bundled registry.

## development

```
node source/index.js [options]
```

CI runs `node --check` over every source file plus a CLI smoke test (`--version`, `--list`, `--help`) on node 20 and 22.

## license

MIT
