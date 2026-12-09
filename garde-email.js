/* garde des formulaires e-mail : adresses jetables, contenus insultants, robots trop rapides.
   Renvoie un message d'erreur, ou '' si tout va bien. Le blocage définitif reste côté serveur. */
(function(){
var T0=Date.now();
var JETABLES=['yopmail.com','yopmail.fr','yopmail.net','bankours.com','zeub.com','mailinator.com','guerrillamail.com','guerrillamail.info','sharklasers.com','grr.la','10minutemail.com','10minutemail.net','temp-mail.org','tempmail.com','tempmail.net','tempmailo.com','temp-mail.io','tempr.email','trashmail.com','trashmail.fr','trash-mail.com','getnada.com','nada.email','maildrop.cc','dispostable.com','jetable.org','mohmal.com','emailondeck.com','minuteinbox.com','throwawaymail.com','mail.tm','mailnesia.com','fakeinbox.com','spamgourmet.com','mytemp.email','moakt.com','emailfake.com','tmail.ws','cuvox.de','armyspy.com','dayrep.com','einrot.com','fleckens.hu','gustr.com','jourrapide.com','rhyta.com','superrito.com','teleworm.us','mailcatch.com','spam4.me','byom.de','tmpmail.org','tmpmail.net','discard.email','inboxkitten.com','mailpoof.com','burnermail.io','1secmail.com','1secmail.net','1secmail.org','kzccv.com','qiott.com','wuuvo.com','txcct.com','dpptd.com'];
var GROS=/(bite|zizi|turlute|couille|chatte|salope|^pute|putain|encul|niquer|ntm(?![a-z])|connard|connasse|b[aâ]tard|merde|branle|teub|zboub|p[eé]nis|vagin|fuck|pussy|bitch|nazi|hitler)/i;
window.FRGgarde=function(email,prenom,hp){
  email=String(email||'').trim().toLowerCase();prenom=String(prenom||'');
  if(hp)return 'bot';
  if(Date.now()-T0<2500)return 'bot';
  var d=email.split('@')[1]||'';
  if(JETABLES.some(function(j){return d===j||d.endsWith('.'+j)}))return 'Les adresses temporaires ne sont pas acceptées : indiquez votre adresse habituelle.';
  var loc=(email.split('@')[0]||'').replace(/[._\-0-9]+/g,'');
  if(GROS.test(loc)||GROS.test(d.split('.')[0])||GROS.test(prenom.replace(/[\s._\-]+/g,'')))return 'Merci d’indiquer une adresse et un prénom réels.';
  return '';
};
})();
