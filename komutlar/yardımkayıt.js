const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('<:zap:802094621903159357> ALFA BOT Kayıt Komutları!')
.setTimestamp()
.addField('<:zap:802094621903159357> .erkek-rol', 'Erkek Rolünü Seçersiniz.')
.addField('<:zap:802094621903159357> .kız-rol', 'Kız Rolünü Seçersiniz.')
.addField('<:zap:802094621903159357> .alınacak-rol', 'Kayıt Edilen Kişiden Alınacak Rolü Seçersiniz.')
.addField('<:zap:802094621903159357> .kayıt-kanal', 'Gelen Kişileri Kayıt Edilecek Kanalı Seçersiniz.')
.addField('<:zap:802094621903159357> .kayıtçı-rol', 'Gelen Kişileri Kayıt Edicek Rolü Seçersiniz.')
.addField('<:zap:802094621903159357> .kayıtçı-ver', 'Etiketlediğiniz Kişiye Kayıtçı Rolünü Verir.')
.addField('<:zap:802094621903159357> .erkek', 'Etiketlediğiniz Kişiyi Erkek Üye Olarak Kayıt Edersiniz.')
.addField('<:zap:802094621903159357> .kız', 'Etiketlediğiniz Kişiyi Kız Üye Olarak Kayıt Edersiniz.')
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
  name: 'kayıt-yardım',
  description: 'Tüm komutları gösterir.',
  usage: 'kayıt-yardım'
};