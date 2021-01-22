const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('<:zap:802094621903159357> ALFA BOT Eğlence Komutları!')
.setTimestamp()
.addField('<:zap:802094621903159357> .sorusor', 'Sorduğunuz Soruyu Cevaplar')
.addField('<:zap:802094621903159357> .şanslısayım', 'Şanslı Sayınızı Tahmin Eder')
.addField('<:zap:802094621903159357> .renkara', 'Kodunu Girdiğiniz Rengi Gösterir.')
.addField('<:zap:802094621903159357> .ağla', 'Botu Ağlatırsınız.')
.addField('<:zap:802094621903159357> .avatar', 'Etiketlediğiniz Kişinin Profil Fotoğrafını Gösterir.')
.addField('<:zap:802094621903159357> .ilginçbilgi', 'İlginç Bir Bilgi Söyler')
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
  name: 'eğlence-yardım',
  description: 'Tüm komutları gösterir.',
  usage: 'eğlence-yardım'
};