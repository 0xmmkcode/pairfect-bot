const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const mongodb = require('../database/mongodb');
const logger = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('stats')
    .setDescription('Show bot statistics and command usage'),
  aliases: ['statistics', 'botstats'],
  cooldown: 10,
  async execute(interaction) {
    try {
      await interaction.deferReply();

      // Get command statistics from database
      const commandStats = await mongodb.getCommandStats(10);
      const totalCommands = await mongodb.countDocuments('command_logs');
      
      // Get user and guild counts
      const userCount = await mongodb.countDocuments('users');
      const guildCount = await mongodb.countDocuments('guilds');

      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle('📊 Bot Statistics')
        .setDescription('Here are the current bot statistics and command usage:')
        .setTimestamp()
        .setFooter({ text: `Requested by ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() });

      // Add general stats
      embed.addFields({
        name: '🤖 General Statistics',
        value: `**Total Commands Executed:** ${totalCommands}\n**Unique Users:** ${userCount}\n**Servers:** ${guildCount}`,
        inline: false
      });

      // Add command usage stats
      if (commandStats.length > 0) {
        const commandUsage = commandStats
          .map((stat, index) => `${index + 1}. **/${stat._id}** - ${stat.count} times`)
          .join('\n');
        
        embed.addFields({
          name: '📈 Top Commands',
          value: commandUsage,
          inline: false
        });
      } else {
        embed.addFields({
          name: '📈 Top Commands',
          value: 'No command data available yet.',
          inline: false
        });
      }

      // Add bot uptime
      const uptime = process.uptime();
      const days = Math.floor(uptime / 86400);
      const hours = Math.floor((uptime % 86400) / 3600);
      const minutes = Math.floor((uptime % 3600) / 60);
      const seconds = Math.floor(uptime % 60);
      
      embed.addFields({
        name: '⏰ Uptime',
        value: `${days}d ${hours}h ${minutes}m ${seconds}s`,
        inline: true
      });

      // Add memory usage
      const memoryUsage = process.memoryUsage();
      const memoryMB = Math.round(memoryUsage.heapUsed / 1024 / 1024);
      
      embed.addFields({
        name: '💾 Memory Usage',
        value: `${memoryMB} MB`,
        inline: true
      });

      await interaction.editReply({ embeds: [embed] });
      
      logger.info(`Stats command executed by ${interaction.user.tag} in ${interaction.guild.name}`);
    } catch (error) {
      logger.error('Error executing stats command', error);
      await interaction.editReply('There was an error fetching the statistics.');
    }
  },
}; 