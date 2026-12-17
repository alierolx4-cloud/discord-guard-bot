const { Events } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`[READY] ${client.user.tag} aktif ve sunucuyu koruyor.`);
  },
};
