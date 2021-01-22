const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('<:zap:802094621903159357> ALFA BOT Moderasyon Komutları!')
.setTimestamp()
.addField('<:zap:802094621903159357> .rolver', 'İstedğiniz Kişiye istediğiniz Rolü Verir.')
.addField('<:zap:802094621903159357> .sil', 'İstediğiniz Kadar mesaj Silersiniz.')
.addField('<:zap:802094621903159357> .yetkilerim','Yetkilerinizi Gösterir.')
.addField('<:zap:802094621903159357> .yavaşmod','Kanala Yazma Süresi Ekler')
.addField('<:zap:802094621903159357> .sunucubilgi','Sunucunuzun Bilgilerini Gösterir.')
.addField('<:zap:802094621903159357> .kilitle','İstediğiniz Kanalı Kilitler.')
.addField('<:zap:802094621903159357> .kilitaç','Kilitlenmiş Kanalın Kilidini Açar.')
.addField('<:zap:802094621903159357> .davet','Botun Davet Linkini Gösterir.')
.addField('<:zap:802094621903159357> .oylama','Oylama Başlatır.')
.addField('<:zap:802094621903159357> .rolver','İstediğiniz Kişiye İstediğiniz Rolü Verir.')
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
  name: 'moderasyon',
  description: 'Tüm komutları gösterir.',
  usage: 'moderasyon'
};