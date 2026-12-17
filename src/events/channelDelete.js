const { Events, AuditLogEvent } = require('discord.js');
const config = require('../../config.json');
const { sendLog } = require('../utils/logger');

module.exports = {
  name: Events.ChannelDelete,
  async execute(channel) {
    if (!config.protections.channelDelete || !channel.guild) return;

    const fetchedLogs = await channel.guild
      .fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.ChannelDelete,
      })
      .catch(() => null);

    const deletionLog = fetchedLogs?.entries.first();
    if (!deletionLog) return;

    const { executor } = deletionLog;
    if (!executor || executor.id === channel.client.user.id) return;
    if (config.whitelist.includes(executor.id)) return;

    await channel.guild.channels
      .create({
        name: channel.name,
        type: channel.type,
        parent: channel.parentId ?? undefined,
        permissionOverwrites: channel.permissionOverwrites.cache.map((po) => ({
          id: po.id,
          allow: po.allow,
          deny: po.deny,
        })),
        reason: `Guard: ${executor.tag} tarafından silinen kanal geri yüklendi.`,
      })
      .catch(() => {});

    await sendLog(
      channel.guild,
      '🛡️ Kanal Silme Engellendi',
      `**İşlemi Yapan:** ${executor.tag} (\`${executor.id}\`)\n**Silinen Kanal:** \`#${channel.name}\`\n**Durum:** Kanal otomatik olarak geri yüklendi.`
    );
  },
};
