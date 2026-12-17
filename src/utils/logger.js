const { EmbedBuilder } = require('discord.js');
const config = require('../../config.json');

async function sendLog(guild, title, description, color = 0xff0000) {
  if (!config.logChannelId) return;

  const logChannel = guild.channels.cache.get(config.logChannelId);
  if (!logChannel) return;

  const embed = new EmbedBuilder()
    .setTitle(title)
    .setDescription(description)
    .setColor(color)
    .setTimestamp();

  await logChannel.send({ embeds: [embed] }).catch(() => {});
}

module.exports = { sendLog };
