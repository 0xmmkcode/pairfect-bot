const { Events } = require('discord.js');
const logger = require('../utils/logger');
const mongodb = require('../database/mongodb');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      logger.error(`No command matching ${interaction.commandName} was found.`);
      return;
    }

    try {
      // Log command execution
      logger.command(interaction.commandName, interaction.user, interaction.guild);
      
      // Save command log to database
      await mongodb.saveCommandLog(
        interaction.commandName,
        interaction.user.id,
        interaction.guild.id,
        { channelId: interaction.channel.id }
      );
      
      await command.execute(interaction);
    } catch (error) {
      logger.error(`Error executing command ${interaction.commandName}`, error);
      const errorMessage = { 
        content: 'There was an error while executing this command!', 
        ephemeral: true 
      };
      
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(errorMessage);
      } else {
        await interaction.reply(errorMessage);
      }
    }
  },
}; 