const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Shows all available commands'),
  aliases: ['h', 'commands'],
  cooldown: 5,
  async execute(interaction) {
    const commands = interaction.client.commands;
    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('🤖 Bot Commands')
      .setDescription('Here are all the available commands:')
      .setTimestamp()
      .setFooter({ text: `Requested by ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() });

    const commandList = [];
    commands.forEach(command => {
      const description = command.data.description || 'No description available';
      commandList.push(`**/${command.data.name}** - ${description}`);
    });

    embed.addFields({
      name: '📋 Available Commands',
      value: commandList.join('\n') || 'No commands available',
      inline: false
    });

    await interaction.reply({ embeds: [embed] });
  },
}; 