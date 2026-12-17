const { Events, AuditLogEvent } = require('discord.js');
const config = require('../../config.json');
const { sendLog } = require('../utils/logger');

module.exports = {
  name: Events.RoleDelete,
  async execute(role) {
    if (!config.protections.roleDelete || !role.guild) return;

    const fetchedLogs = await role.guild
      .fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.RoleDelete,
      })
      .catch(() => null);

    const deletionLog = fetchedLogs?.entries.first();
    if (!deletionLog) return;

    const { executor } = deletionLog;
    if (!executor || executor.id === role.client.user.id) return;
    if (config.whitelist.includes(executor.id)) return;

    await role.guild.roles
      .create({
        name: role.name,
        color: role.color,
        permissions: role.permissions,
        hoist: role.hoist,
        mentionable: role.mentionable,
        reason: `Guard: ${executor.tag} tarafından silinen rol geri yüklendi.`,
      })
      .catch(() => {});

    await sendLog(
      role.guild,
      '🛡️ Rol Silme Engellendi',
      `**İşlemi Yapan:** ${executor.tag} (\`${executor.id}\`)\n**Silinen Rol:** \`@${role.name}\`\n**Durum:** Rol otomatik olarak geri yüklendi.`
    );
  },
};
