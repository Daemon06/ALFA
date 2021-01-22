const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('<:zap:802094621903159357> ALFA BOT Komut Sistemleri')
.setTimestamp()
.addField('<:zap:802094621903159357> .moderasyon', 'Moderasyon menüsünü açar')
.addField('<:zap:802094621903159357> .guard', 'Guard Menüsünü açar')
.addField('<:zap:802094621903159357> .kayıt-yardım','Kayıt menüsünü açar.')
.addField('<:zap:802094621903159357> .eğlence-yardım','Eğlence menüsünü açar.')
.setFooter('© 2021 ALFA Bot', client.user.avatarURL())
.setTimestamp()
.setThumbnail(client.user.avatarURL())
message.channel.send(embed)
};

exports.conf = {
  enabled: true,
  guildOnly: false, 
  aliases: [], 
  permLevel: 0 
};

exports.help = {
  name: 'yardım',
  description: 'Tüm komutları gösterir.',
  usage: 'yardım'
};