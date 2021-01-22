const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('» ALFA BOT Guard Komutları!')
.setTimestamp()
.addField('<:zap:802094621903159357> .ban', 'İdsini Girdiğiniz Kişiyi Sunucudan Banlar.')
.addField('<:zap:802094621903159357> kick.', 'Etiketlediğiniz Kişiyi Sunucudan Atar.')
.addField('<:zap:802094621903159357> .Yakında','Yakında Geliyor...')
.addField('<:zap:802094621903159357> .Yakında','Yakında Geliyor...')
.addField('<:zap:802094621903159357> .Yakında','Yakında Geliyor...')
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
  name: 'guard',
  description: 'Tüm komutları gösterir.',
  usage: 'guard'
};