// Contenu réel uniquement. Sources : site actuel, dossier d'informations (01), présentation officielle
// de la Weekend Cup, affiches et messages de communication. Rien d'inventé.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const contact = {
  email: "sporting241contact@gmail.com",
  // Format international sans le 0 après l'indicatif (audit : l'ancien lien utilisait 241 0 62...)
  phoneIntl: "24162978604",
  phoneDisplay: "+241 62 97 86 04",
  city: "Libreville et Akanda, Gabon",
};

export const waLink = (text: string): string =>
  `https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(text)}`;

export const WA_ENROL = "Bonjour, je souhaite inscrire mon enfant à Big Man TKD.";
export const WA_INFO = "Bonjour Sporting 241, je souhaite avoir des informations.";
export const WA_PARTNER = "Bonjour, je souhaite proposer un partenariat à Sporting 241.";
export const WA_SCHOOL = "Bonjour, je souhaite un programme ou un événement sur mesure pour notre structure.";

// Équipe : fournie par la direction (organigramme + photos, 05/12/2026). Fondateur et gérant confirmé par le client : Lucas EKOGHE MENGUE.
export const founder = {
  name: "EKOGHE MENGUE Lucas", role: "Fondateur et Gérant",
  linkedin: "https://www.linkedin.com/in/lucas-ekoghe-mengue-25241b387",
};

export type Member = { name: string; role: string; img: string; alt: string; linkedin?: string };
// Profils LinkedIn : seul celui du directeur technique est fourni. Les autres mènent à la 404 en attendant, à remplacer ici.
export const LINKEDIN_SOON = "/profil-bientot-disponible";
export const team: Member[] = [
  { name: "EKOGHE MENGUE Lucas", role: "Fondateur et Gérant", linkedin: founder.linkedin, img: "/images/equipe-lucas-ekoghe-mengue.webp", alt: "Portrait de EKOGHE MENGUE Lucas, en costume bleu et cravate rayée, dans un bureau lumineux" },
  { name: "MBA OVONO Ludovic", role: "Assistant logistique", img: "/images/equipe-ludovic-mba-ovono.webp", alt: "Portrait de MBA OVONO Ludovic, en costume bleu marine, lunettes rondes, sur fond gris" },
  { name: "KOUOYO KAH Jones Nivael", role: "Responsables des opérations", linkedin: "https://www.linkedin.com/in/jones-nivael-kouoyo-kah-b6b4362b2", img: "/images/equipe-jones-kouoyo-kah.webp", alt: "Portrait de KOUOYO KAH Jones Nivael, en chemise blanche et cravate beige, sur fond gris" },
  { name: "NGOUBADJAMBO Richard", role: "Directeur technique", linkedin: "https://www.linkedin.com/in/richard-ngoubadjambo-239244325/", img: "/images/equipe-richard-ngoubadjambo.webp", alt: "Portrait de NGOUBADJAMBO Richard, en chemise bordeaux et lunettes noires, dans un bureau" },
  { name: "SANDZA DINGHT Junior", role: "Technicien supérieur en électronique et informatique industrielle", linkedin: "https://www.linkedin.com/in/junior-sandza-dinght-98258638a", img: "/images/equipe-junior-sandza-dinght.webp", alt: "Portrait de SANDZA DINGHT Junior, en chemise rose et lunettes rondes, sur fond blanc" },
  { name: "Olivier Kinga Delalain", role: "Développeur full stack, applications mobiles et intelligence artificielle", linkedin: "https://www.linkedin.com/in/olivier-kinga-delalain-887820219", img: "/images/equipe-olivier-kinga-delalain.webp", alt: "Portrait de Olivier Kinga Delalain, en costume bleu marine et lunettes, bras croisés, sur fond gris clair" },
];

// Organisation fonctionnelle (organigramme interne). `who` = personne déjà présentée plus haut.
export const directions: { name: string; roles: { role: string; who?: string }[] }[] = [
  { name: "Secrétariat administratif et financier", roles: [{ role: "Secrétaire administratif et financier" }] },
  { name: "Direction des ressources humaines", roles: [{ role: "Directeur des ressources humaines" }] },
  { name: "Direction marketing et communication", roles: [{ role: "Directeur marketing et communication" }, { role: "Infographe" }, { role: "Photographe vidéaste" }, { role: "Community manager" }] },
  { name: "Direction technique", roles: [{ role: "Directeur technique", who: "NGOUBADJAMBO Richard" }, { role: "Technicien supérieur en électronique et informatique industrielle", who: "SANDZA DINGHT Junior" }, { role: "Développeur full stack, applications mobiles et intelligence artificielle", who: "Olivier Kinga Delalain" }] },
  { name: "Direction des opérations", roles: [{ role: "Responsables des opérations", who: "KOUOYO KAH Jones Nivael" }, { role: "Assistant logistique", who: "MBA OVONO Ludovic" }, { role: "Responsable accueil clientèle" }, { role: "Responsable QHSE" }] },
];

export const nav = [
  { href: "/poles", label: "Pôles" },
  { href: "/clubs", label: "Clubs" },
  { href: "/evenements", label: "Événements" },
  { href: "/a-propos", label: "À propos" },
] as const;

// Devise (4 mots) et six valeurs détaillées
export const values = ["Discipline", "Respect", "Développement", "Solidarité"] as const;
export const sixValues = [
  { n: "01", name: "Discipline", text: "Le sport comme école de rigueur et de caractère." },
  { n: "02", name: "Éducation", text: "Suivi scolaire, langues, mentalité de réussite." },
  { n: "03", name: "Autonomie", text: "Des carrières et des revenus construits grâce au sport." },
  { n: "04", name: "Culture africaine", text: "Songo, traditions et fierté du patrimoine." },
  { n: "05", name: "Communauté", text: "Le club est une famille." },
  { n: "06", name: "Durabilité", text: "Un impact social et économique sur le long terme." },
];

export const vision =
  "Être présent dans tous les sports utiles au développement : sports de combat, sports collectifs, sports de l'esprit (échecs, songo), sport automobile, sports aquatiques et pêche sportive.";

export const sportFamilies = [
  { name: "Sports de combat", disc: "Taekwondo", status: "Actuelle", text: "Discipline, confiance, respect, ouverture internationale." },
  { name: "Sports collectifs", disc: "Football ; basket et tennis envisagés", status: "En préparation", text: "Esprit d'équipe, détection de talents, parcours de carrière." },
  { name: "Sports de l'esprit", disc: "Échecs, songo", status: "À venir", text: "Concentration, stratégie, patrimoine culturel." },
  { name: "Sport automobile", disc: "À développer", status: "À venir", text: "Métiers techniques, passion, opportunités économiques." },
  { name: "Sports aquatiques", disc: "Pêche sportive ; autres à définir", status: "À venir", text: "Valorisation des cours d'eau, tourisme sportif." },
];

export const founderWord =
  "Le sport m'a appris la discipline, le respect et le goût de l'effort. Je souhaite que chaque enfant, chaque athlète et chaque club du Gabon en tire une mentalité solide, des opportunités concrètes et un avenir construit en Afrique.";

export type PoleStatus = "En activité" | "En développement" | "En préparation" | "À venir";

export const poles: { n: string; name: string; text: string; detail: string; status: PoleStatus }[] = [
  { n: "01", name: "Gestion de clubs", text: "Créer, structurer et gérer des clubs sportifs durables.", detail: "Suivi administratif, financier et technique. Chaque club est un actif de Sporting 241 : Big Man TKD (Nzeng Ayong), Sporting TKD (Akanda), club de football en préparation.", status: "En activité" },
  { n: "02", name: "Baob Sport", text: "Le magasin de sport en ligne, filiale de Sporting 241.", detail: "Équipements, tenues et accessoires pour clubs et pratiquants. Filiale en cours de constitution en société distincte.", status: "En préparation" },
  { n: "03", name: "Activités extrascolaires", text: "Des programmes sportifs dans les écoles.", detail: "Programmes multi-disciplines pour les enfants, dans le prolongement de l'expérience menée en taekwondo : discipline, santé et mentalité.", status: "En développement" },
  { n: "04", name: "Événementiel sportif", text: "Stages, compétitions et détections de talents.", detail: "Premier événement : stage d'initiation au taekwondo (juin 2026). Prochain rendez-vous : la Weekend Cup 2026.", status: "En activité" },
  { n: "05", name: "Média Sporiz", text: "Le média sportif et culturel de Sporting 241.", detail: "Actualité, interviews, magazines et vidéos, avec quatre rubriques : Sporiz Actu, Culture, TV et Mag. Sporiz SARL sera une filiale de Sporting 241.", status: "En préparation" },
  { n: "06", name: "SponSport", text: "La mise en relation entre sponsors et athlètes.", detail: "Une solution pour relier les athlètes qui ont besoin de soutien pour démarrer ou progresser et les sponsors.", status: "En développement" },
  { n: "07", name: "Connect Club", text: "La digitalisation de la gestion des clubs.", detail: "Administration, finances et base de données de clubs. Utile aussi aux fédérations et aux autorités sportives.", status: "En développement" },
  { n: "08", name: "Certifié Sporting 241", text: "La certification des professionnels du sport.", detail: "Un programme de certification des professionnels du sport actifs dans les services de Sporting 241 : gestion de club, encadrement.", status: "À venir" },
];

// Couleur + libellé : l'information ne repose jamais sur la couleur seule
export const statusStyle: Record<PoleStatus, string> = {
  "En activité": "bg-brand-green text-white",
  "En développement": "bg-gold text-navy",
  "En préparation": "bg-royal text-white",
  "À venir": "bg-white/20 text-white",
};

export const stats = [
  { value: 8, label: "pôles d'activité" },
  { value: 1, label: "club ouvert" },
  { value: 1, label: "événement organisé" },
  { value: 2, label: "nouvelles zones annoncées", hint: "Owendo et PK12" },
];

export const journey = [
  { date: "Les débuts", title: "Naissance de Sporting 241", text: "Création de l'entreprise de développement par le sport, sous forme de SARL en cours de formalisation, à Libreville." },
  { date: "Juin 2026", title: "Premier stage d'initiation", text: "Un stage d'initiation au taekwondo pour les enfants de 5 à 13 ans. Le premier événement organisé par Sporting 241." },
  { date: "Octobre 2026", title: "Ouverture de Big Man TKD", text: "Le premier club Sporting 241 ouvre ses portes à Nzeng Ayong, pour les enfants et les adultes." },
  { date: "Décembre 2026", title: "Weekend Cup 2026", text: "Une compétition de football amateur, du samedi 12 au dimanche 27 décembre, pour les catégories U7 à U15 et U16 à U23." },
  { date: "Prochaine étape", title: "Owendo et PK12", text: "Le taekwondo arrive dans deux nouvelles zones du Grand Libreville." },
  { date: "À venir", title: "Sporting TKD et le club de football", text: "Un nouveau club de taekwondo à Akanda et un club de football, aujourd'hui en préparation." },
];

export const posters = [
  { src: "/images/affiche-big-man-enfants.jpg", w: 1132, h: 1412, alt: "Affiche Big Man TKD : inscriptions ouvertes pour les enfants" },
  { src: "/images/affiche-big-man-adultes.webp", w: 900, h: 1350, alt: "Affiche Big Man TKD : cours de taekwondo pour adultes dès 16 ans" },
  { src: "/images/affiche-big-man-avantages.jpg", w: 854, h: 1281, alt: "Affiche Big Man TKD : les avantages du taekwondo pour les enfants" },
  { src: "/images/affiche-taekwondo-owendo-pk12.webp", w: 788, h: 1400, alt: "Affiche : le taekwondo arrive à Owendo et au PK12" },
];

export const bigMan = {
  address: "Nzeng Ayong, à la montée de Mbélé, deuxième ruelle",
  kids: { reg: "à partir de 10 000 FCFA", places: "30 places maximum", goal: "Maîtrise de soi, respect, confiance" },
  adults: { reg: "10 000 FCFA", monthly: "30 000 FCFA par mois", hours: "Mardi et samedi, de 17h30 à 20h30", goal: "Forme physique, self-défense, dépassement de soi", welcome: "Premier entraînement gratuit le premier jour" },
  perks: ["Un suivi sport et études", "Des opportunités de voyage (tourisme sportif)", "La participation à des compétitions", "La discipline, le respect et la confiance en soi"],
};

export const weekendCup = {
  form: "https://forms.gle/qsVjWqEZumQ61duK8",
  place: "Ballon d'Or, Libreville",
  weekends: [
    { n: 1, title: "Lancement et première compétition", date: "12 et 13 décembre", cls: "bg-brand-green text-white" },
    { n: 2, title: "Nouvelle compétition et suivi des performances", date: "19 et 20 décembre", cls: "bg-gold text-navy" },
    { n: 3, title: "Dernière compétition, bilan et récompenses", date: "26 et 27 décembre", cls: "bg-royal text-white" },
  ],
  categories: [
    { name: "U7 à U15", teams: "15 équipes", text: "Un terrain dédié aux plus jeunes, avec 7 équipes Sporting 241 et 8 équipes invitées." },
    { name: "U16 à U23", teams: "15 équipes", text: "Un second terrain dédié, avec 7 équipes Sporting 241 et 8 équipes invitées." },
  ],
  pillars: [
    { t: "Détecter les talents", d: "Observer le potentiel de tous les participants pendant les trois week-ends." },
    { t: "Valoriser les clubs", d: "Donner de la visibilité aux clubs déjà actifs et à leurs joueurs dans un cadre structuré." },
    { t: "Encourager la progression", d: "Une expérience compétitive qui valorise l'effort, la stratégie et le travail d'équipe." },
    { t: "Créer des opportunités", d: "Détection, perspectives audiovisuelles et, pour les jeunes sans club, orientation vers des clubs." },
  ],
  rules: [
    "Les journées de compétition se déroulent de 9h00 à 15h00. Chaque participant respecte les horaires communiqués.",
    "Respect des arbitres, des organisateurs, des encadreurs, des adversaires et des autres participants.",
    "Politesse exigée : aucun propos injurieux, menaçant ou discriminatoire n'est accepté.",
    "Respect des décisions arbitrales et des consignes du staff technique et de l'organisation.",
    "Chaque équipe présente sept titulaires au coup d'envoi et peut disposer de remplaçants.",
    "Les participants mineurs doivent disposer des autorisations parentales nécessaires.",
  ],
};

// Réponses limitées aux faits publiés. À valider par la direction (annexe A).
export const faq = [
  { q: "Quel est l'âge pour s'inscrire à Big Man TKD ?", a: "Le club accueille les enfants et les adultes dès 16 ans. Pour un enfant, écrivez-nous afin de vérifier la catégorie adaptée." },
  { q: "Combien coûte l'inscription ?", a: "Pour les enfants, les inscriptions démarrent à partir de 10 000 FCFA. Pour les adultes, le droit d'inscription est de 10 000 FCFA, puis 30 000 FCFA par mois." },
  { q: "Quels sont les horaires des cours ?", a: "Les cours adultes ont lieu le mardi et le samedi, de 17h30 à 20h30. Pour les enfants, écrivez-nous pour connaître l'horaire de la section." },
  { q: "Y a-t-il un essai gratuit ?", a: "Oui, le premier entraînement est gratuit le premier jour. Venez voir comment se passe un cours avant de vous décider." },
  { q: "Où se trouve le club et comment vous contacter ?", a: "À Nzeng Ayong, à la montée de Mbélé, deuxième ruelle. Contactez-nous par WhatsApp ou téléphone au +241 62 97 86 04. Nous répondons sous 24 h ouvrées, plus vite sur WhatsApp." },
];

export const partnerTypes = ["Sponsor", "Institution", "Partenaire technique", "Organisation internationale", "Autre"];

export type Img = { src: string; w: number; h: number; alt: string; cap?: string };

// Affiches et photos réelles. Toute photo d'enfant exige une autorisation parentale écrite avant publication.
export const gallery: Img[] = [
  { src: "/images/affiche-weekend-cup.webp", w: 800, h: 998, alt: "Affiche Weekend Cup 2026 : un joueur de football et le trophée", cap: "Weekend Cup 2026" },
  { src: "/images/wc-rejoins.webp", w: 800, h: 1000, alt: "Affiche Weekend Cup 2026 : Joue, gagne, deviens une star, inscriptions ouvertes", cap: "Weekend Cup : inscriptions" },
  { src: "/images/wc-avenir.webp", w: 800, h: 1000, alt: "Affiche Weekend Cup 2026 : plus qu'un tournoi, un avenir, pour les U7 à U12", cap: "Weekend Cup : U7 à U12" },
  { src: "/images/wc-talent.webp", w: 800, h: 1000, alt: "Affiche Weekend Cup 2026 : ton talent mérite d'être vu, pour les U13 à U23", cap: "Weekend Cup : U13 à U23" },
  { src: "/images/affiche-big-man-enfants.jpg", w: 1132, h: 1412, alt: "Affiche Big Man TKD : inscriptions ouvertes pour les enfants", cap: "Big Man TKD : enfants" },
  { src: "/images/affiche-big-man-adultes.webp", w: 900, h: 1350, alt: "Affiche Big Man TKD : cours de taekwondo pour adultes dès 16 ans", cap: "Big Man TKD : adultes" },
  { src: "/images/affiche-big-man-avantages.jpg", w: 854, h: 1281, alt: "Affiche Big Man TKD : les avantages du taekwondo pour les enfants", cap: "Les avantages du taekwondo" },
  { src: "/images/affiche-taekwondo-owendo-pk12.webp", w: 788, h: 1400, alt: "Affiche : le taekwondo arrive à Owendo et au PK12", cap: "Owendo et PK12" },
  { src: "/images/affiche-football-sporting241.webp", w: 787, h: 1400, alt: "Affiche du futur club de football Sporting 241", cap: "Club de football" },
  { src: "/images/affiche-baob-sport.jpg", w: 1132, h: 1412, alt: "Affiche Baob Sport, le magasin de sport en ligne de Sporting 241", cap: "Baob Sport" },
  { src: "/images/affiche-jeunesse-gabonaise.jpg", w: 944, h: 1672, alt: "Affiche : le sport au service de la jeunesse gabonaise, taekwondo et football au coucher du soleil", cap: "La jeunesse gabonaise" },
  { src: "/images/photo-cours-taekwondo.jpg", w: 780, h: 1040, alt: "Photo réelle d'un cours de taekwondo : des enfants en dobok alignés face à leur entraîneur", cap: "Un cours de taekwondo" },
];
