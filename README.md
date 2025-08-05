# Discord Bot Boilerplate

A complete Discord bot boilerplate built with Node.js, Discord.js, and dotenv. This project provides a solid foundation for creating Discord bots with slash commands, event handling, and a modular structure.

## 🚀 Features

- **Slash Commands**: Modern Discord slash command support
- **Prefix Commands**: Traditional prefix-based commands for backward compatibility
- **Event System**: Modular event handling
- **Command Cooldowns**: Built-in cooldown system
- **Error Handling**: Comprehensive error handling and logging
- **Environment Configuration**: Secure configuration management with dotenv
- **Modular Structure**: Clean, organized code structure

## 📋 Prerequisites

- Node.js 16.0.0 or higher
- A Discord bot token
- Discord application with bot permissions

## 🛠️ Setup Instructions

### 1. Clone or Download the Project

```bash
git clone <your-repo-url>
cd discord-bot-boilerplate
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

1. Copy the example environment file:
   ```bash
   cp env.example .env
   ```

2. Edit `.env` and add your Discord bot credentials:
   ```env
   DISCORD_TOKEN=your_discord_bot_token_here
   CLIENT_ID=your_client_id_here
   GUILD_ID=your_guild_id_here
   BOT_PREFIX=!
   BOT_STATUS=online
   BOT_ACTIVITY=!help for commands
   ```

### 4. Discord Bot Setup

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section and create a bot
4. Copy the bot token and add it to your `.env` file
5. Go to "OAuth2" → "URL Generator"
6. Select the following scopes:
   - `bot`
   - `applications.commands`
7. Select the following bot permissions:
   - Send Messages
   - Use Slash Commands
   - Read Message History
   - Embed Links
8. Use the generated URL to invite your bot to your server

### 5. Deploy Commands

Register your slash commands with Discord:

```bash
npm run deploy
```

### 6. Start the Bot

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## 📁 Project Structure

```
discord-bot-boilerplate/
├── src/
│   ├── commands/          # Command files
│   │   ├── ping.js
│   │   ├── help.js
│   │   └── userinfo.js
│   ├── events/            # Event handlers
│   │   ├── ready.js
│   │   └── interactionCreate.js
│   ├── index.js           # Main bot file
│   └── deploy-commands.js # Command deployment script
├── .env                   # Environment variables (create from env.example)
├── env.example           # Example environment file
├── package.json
└── README.md
```

## 🤖 Available Commands

- `/ping` - Check bot latency
- `/help` - Show all available commands
- `/userinfo [user]` - Get information about a user

## 🛠️ Adding New Commands

1. Create a new file in `src/commands/`
2. Follow the structure of existing commands:

```javascript
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('commandname')
    .setDescription('Command description'),
  aliases: ['alias1', 'alias2'], // Optional
  cooldown: 5, // Optional cooldown in seconds
  async execute(interaction) {
    // Your command logic here
    await interaction.reply('Command executed!');
  },
};
```

3. Deploy the commands:
   ```bash
   npm run deploy
   ```

## 🎯 Adding New Events

1. Create a new file in `src/events/`
2. Follow the structure of existing events:

```javascript
const { Events } = require('discord.js');

module.exports = {
  name: Events.EventName,
  once: false, // true for once events, false for on events
  execute(...args) {
    // Your event logic here
  },
};
```

## 🔧 Configuration Options

| Environment Variable | Description | Default |
|---------------------|-------------|---------|
| `DISCORD_TOKEN` | Your Discord bot token | Required |
| `CLIENT_ID` | Your Discord application client ID | Required |
| `GUILD_ID` | Your Discord server ID | Required |
| `BOT_PREFIX` | Prefix for traditional commands | `!` |
| `BOT_STATUS` | Bot's online status | `online` |
| `BOT_ACTIVITY` | Bot's activity message | `!help for commands` |

## 🚨 Troubleshooting

### Common Issues

1. **Bot not responding to commands**
   - Make sure you've deployed the commands: `npm run deploy`
   - Check that your bot has the correct permissions

2. **Environment variables not loading**
   - Ensure your `.env` file is in the root directory
   - Check that all required variables are set

3. **Commands not showing up**
   - Verify your bot has the `applications.commands` scope
   - Make sure you've run the deploy script

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you encounter any issues or have questions, please open an issue on the repository. 