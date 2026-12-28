// Réglages de la commune : pour une autre ville, copier ce dépôt et ne modifier que ce fichier (+ textes et icônes).
const CFG={
 app:'RoubaixInTheAir',
 commune:'Roubaix',
 key:'roubaix',              // identifiant de la commune dans les données MetropoleInTheAir
 home:[50.6905,3.1746],         // centre de la commune (lat, lng)
 near:12,                       // rayon « Pas loin » en km
 data:'https://app.metropoleintheair.com/data/live/mel.json', // agenda des 95 communes de la MEL, mis à jour 3 fois par jour
 ajouts:'_mel',                 // rendez-vous faits à la main de toute la MEL, regroupés (data/ajouts/_mel.json)
 email:'contact@metropoleintheair.com'
};
