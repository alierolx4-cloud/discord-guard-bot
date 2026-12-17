# Discord Guard Bot (v14)

Modular Discord Guard & Anti-Raid bot built with **Node.js** and **discord.js v14**.

## Features
- **Channel Delete Protection:** Automatically restores deleted channels with permissions.
- **Role Delete Protection:** Automatically restores deleted roles with colors and permissions.
- **Whitelist System:** Trusted users configured via `config.json` are bypassed.
- **Embed Logging:** Logs all blocked actions to a designated channel.

## Setup
```bash
npm install
cp config.example.json config.json
# Edit config.json with your token, guildId, logChannelId, and whitelist IDs
npm start
```

## License
MIT
