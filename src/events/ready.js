const { Events, ActivityType } = require('discord.js');
const logger = require('../utils/logger');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    logger.bot(`${client.user.tag} is online and ready!`);
    
    // Set bot status and activity
    client.user.setPresence({
      activities: [{ 
        name: process.env.BOT_ACTIVITY || '!help for commands', 
        type: ActivityType.Playing 
      }],
      status: process.env.BOT_STATUS || 'online',
    });

    // Log bot information
    logger.info('Bot Information:', {
      name: client.user.username,
      id: client.user.id,
      servers: client.guilds.cache.size,
      users: client.users.cache.size,
      commands: client.commands.size
    });
    
    // Log all guilds the bot is in
    logger.info('Connected to servers:');
    client.guilds.cache.forEach(guild => {
      logger.info(`  - ${guild.name} (${guild.id})`);
    });
  },
}; 