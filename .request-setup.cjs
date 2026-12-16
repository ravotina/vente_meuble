const fs = require('node:fs');
const translations = {
  fr: {
    success: 'Votre demande a bien été envoyée. Un responsable vous contactera prochainement avec les coordonnées indiquées.',
    successTitle: 'Demande envoyée', confirmClose: 'Compris', sending: 'Envoi en cours…',
    emailSent: 'Un email de confirmation vous a été envoyé.',
    emailPending: 'Votre demande est bien enregistrée, mais l’email de confirmation n’a pas encore pu être envoyé.',
    errors: {
      invalid: 'Vérifiez les informations du formulaire.', phone: 'Renseignez un numéro de téléphone valide (8 à 20 caractères).',
      email: 'Renseignez une adresse email valide.', facebook: 'Renseignez un lien de profil Facebook valide.',
      description: 'Pour un devis, ajoutez au moins 10 caractères. La description est limitée à 2 000 caractères.',
      changed: 'Une demande a déjà été enregistrée avec ces références. Fermez puis rouvrez le formulaire pour une nouvelle demande.',
      productUnavailable: 'Ce produit n’est plus disponible. Rechargez le catalogue.',
      rateLimit: 'Plusieurs demandes ont déjà été envoyées avec ces coordonnées. Réessayez dans une heure.',
      save: 'La demande n’a pas pu être enregistrée. Réessayez dans quelques instants.',
      network: 'La confirmation n’a pas pu être récupérée. Vérifiez votre connexion puis réessayez : votre demande ne sera pas enregistrée deux fois.',
    },
  },
  mg: {
    success: 'Voaray tsara ny fangatahanao. Hifandray aminao tsy ho ela ny tompon’andraikitra amin’ny alalan’ny fifandraisana nomenao.',
    successTitle: 'Voaray ny fangatahana', confirmClose: 'Ekena', sending: 'Mandefa…',
    emailSent: 'Nisy email fanamafisana nalefa taminao.',
    emailPending: 'Voatahiry tsara ny fangatahanao, saingy mbola tsy afaka nalefa ny email fanamafisana.',
    errors: {
      invalid: 'Hamarino ny fampahalalana ao amin’ny taratasy.', phone: 'Ampidiro ny laharana finday marina (tarehintsoratra 8 hatramin’ny 20).',
      email: 'Ampidiro ny adiresy email marina.', facebook: 'Ampidiro ny rohy mankany amin’ny kaonty Facebook marina.',
      description: 'Ho an’ny tombam-bidy, soraty ny fanazavana misy tarehintsoratra 10 farafahakeliny, ary tsy mihoatra ny 2 000.',
      changed: 'Efa voatahiry ny fangatahana amin’io laharana io. Akatony ary sokafy indray ny taratasy raha hanao fangatahana vaovao.',
      productUnavailable: 'Tsy misy intsony ity vokatra ity. Avereno sokafana ny katalaogy.',
      rateLimit: 'Efa nisy fangatahana maromaro tamin’ireo fifandraisana ireo. Andramo indray afaka adiny iray.',
      save: 'Tsy voatahiry ny fangatahana. Andramo indray afaka fotoana fohy.',
      network: 'Tsy azo ny fanamafisana. Hamarino ny fifandraisana amin’ny internet ary andramo indray: tsy hotahirizina indroa ny fangatahanao.',
    },
  },
};
const emails = {
  fr: {
    orderSubject: 'Maison — Votre demande de commande a bien été reçue', quoteSubject: 'Maison — Votre demande de devis a bien été reçue',
    greeting: 'Bonjour,', orderReceived: 'Nous avons bien reçu votre demande de commande pour « {product} ».',
    quoteReceived: 'Nous avons bien reçu votre demande de devis pour « {product} ».', reference: 'Référence de votre demande : {reference}',
    followUp: 'Un responsable vous contactera prochainement pour préciser les détails et la suite de votre demande.', signature: 'Merci pour votre confiance,\nL’équipe Maison',
  },
  mg: {
    orderSubject: 'Maison — Voaray ny fangatahana kaomandinao', quoteSubject: 'Maison — Voaray ny fangatahana tombam-bidinao',
    greeting: 'Manao ahoana,', orderReceived: 'Voaray tsara ny fangatahana kaomandinao momba ny « {product} ».',
    quoteReceived: 'Voaray tsara ny fangatahana tombam-bidinao momba ny « {product} ».', reference: 'Laharan’ny fangatahanao : {reference}',
    followUp: 'Hifandray aminao tsy ho ela ny tompon’andraikitra mba hiresahana ny antsipiriany sy ny tohiny.', signature: 'Misaotra anao,\nNy ekipan’ny Maison',
  },
};
for (const lang of ['fr', 'mg']) {
  const file = `message/${lang}.json`;
  const messages = JSON.parse(fs.readFileSync(file, 'utf8'));
  Object.assign(messages.requestForm, translations[lang]);
  delete messages.requestForm.notice;
  messages.requestEmail = emails[lang];
  fs.writeFileSync(file, JSON.stringify(messages, null, 2) + '\n');
}
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
pkg.scripts['requests:retry-emails'] = 'node --conditions=react-server --import tsx scripts/retry-request-emails.ts';
pkg.scripts['test:requests'] = 'node --conditions=react-server --import tsx --test src/features/requests/validation.test.ts src/features/requests/email.test.ts';
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
