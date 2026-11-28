/* =========================================================================
   DONNÉES DU PORTFOLIO — modifiez ce fichier pour ajouter / changer un projet.
   Chaque projet :
     id, title, subtitle, category ("web" | "iot" | "nfc"), date,
     image (capture dans assets/shots), video (optionnel, dans assets/video),
     live (lien du site en ligne, optionnel), github (lien du dépôt, optionnel),
     githubPrivate (true si le dépôt est privé), tags, points, pitch (message client)
   ========================================================================= */

const PROFILE = {
  name: "Zakaria Benouadah",
  age: 24,
  nationality: "Algérien",
  location: "Alger, Algérie",
  title: "Ingénieur en Systèmes de Télécommunications",
  roles: [
    "Ingénieur Télécom",
    "Développeur Full-Stack",
    "Expert IoT & Embarqué",
    "Créateur de plateformes en production",
  ],
  email: "zakariabenouadah@gmail.com",
  phone: "+213792539592",
  phoneDisplay: "+213 792 53 95 92",
  github: "https://github.com/zakaria-37",
  linkedin: "https://www.linkedin.com/in/zakaria-benouadah-8b725a2a0/",
};

const PROJECTS = [
  {
    id: "erp",
    title: "MARIA BAG — ERP de gestion",
    subtitle: "Plateforme complète utilisée chaque jour par une société de maroquinerie",
    category: "web",
    date: "Déc. 2025 – Présent",
    featured: true,
    image: "",
    video: "assets/video/maria-bag-erp.mp4",
    videoMain: true,
    confidential: true,
    live: "",
    github: "",
    tags: ["JavaScript", "Supabase", "PostgreSQL", "IndexedDB", "PWA", "Web Push", "Electron", "Android TWA"],
    points: [
      "Production, stocks, coût de revient, ventes & achats, factures PDF, paie, inventaire, bénéfices.",
      "Architecture offline-first : IndexedDB synchronisée avec Supabase, aucune perte de données.",
      "Moteur de placement des gabarits sur rouleau de tissu (métrage, chutes, plan de coupe).",
      "Multi-utilisateurs : rôles, Row Level Security, fonctions Edge (Deno / TypeScript).",
      "Circuit magasins → dépôt sur smartphone avec notifications push.",
      "Web (PWA), Android et Desktop (Electron) — déploiement continu sur Render.",
    ],
    pitch:
      "Votre entreprise tourne encore sur Excel et papier ? Je construis votre ERP sur mesure : stocks, production, ventes, factures et paie réunis dans une seule application, qui marche même sans Internet, sur PC, Android et iPhone. MARIA BAG l'utilise tous les jours — votre société peut être la prochaine.",
  },
  {
    id: "agrotel",
    title: "AGROTEL — Serre intelligente",
    subtitle: "Plateforme IoT + Intelligence Artificielle pour l'agriculture connectée",
    category: "iot",
    date: "Mai 2026",
    featured: true,
    image: "assets/shots/agrotel.png",
    live: "",
    github: "https://github.com/zakaria-37/agroTEL",
    tags: ["ESP32", "ESP8266", "MQTT", "Python / Flask", "SQL", "Computer Vision", "IA"],
    points: [
      "Télémesure temps réel : température, humidité, détection de présence (PIR).",
      "Irrigation automatisée et contrôle à distance des équipements.",
      "Protocoles MQTT (broker) et API REST entre capteurs, microcontrôleurs et serveur.",
      "IA : détection humaine sur flux vidéo ESP32-CAM + assistant conversationnel d'aide à la décision.",
    ],
    pitch:
      "Vous voulez surveiller et piloter vos installations à distance ? Je conçois la chaîne complète — capteurs, électronique, réseau et tableau de bord avec IA. Une seule personne, du capteur jusqu'à l'écran : moins d'intermédiaires, plus de fiabilité.",
  },
  {
    id: "store",
    title: "Maria Bag Store — E-commerce",
    subtitle: "Boutique en ligne avec espace d'administration",
    category: "web",
    date: "2026",
    image: "assets/shots/store.png",
    live: "https://maria-bag-store.onrender.com",
    github: "https://github.com/zakaria-37/maria-bag-store",
    githubPrivate: true,
    tags: ["Python / Flask", "Tailwind CSS", "JavaScript", "Render"],
    points: [
      "Catalogue produits élégant, adapté mobile.",
      "Panneau d'administration pour gérer produits et images.",
      "Hébergé et redéployé automatiquement sur Render.",
    ],
    pitch:
      "Votre marque mérite une vitrine qui vend 24h/24. Je crée votre boutique en ligne avec un design soigné et une administration simple : vous ajoutez vos produits vous-même, sans dépendre de personne.",
  },
  {
    id: "agroshop",
    title: "AgroShop — E-commerce agricole",
    subtitle: "Site de vente de produits agricoles avec comptes clients et commandes",
    category: "web",
    date: "Juin 2026",
    image: "assets/shots/agroshop.svg",
    live: "",
    github: "https://github.com/zakaria-37/agroshop",
    tags: ["Python / Flask", "SQLAlchemy", "JWT", "HTML / CSS / JS"],
    points: [
      "Catalogue par catégories, panier et gestion des commandes.",
      "Authentification des utilisateurs (JWT) et espace administrateur.",
      "Base de données relationnelle (utilisateurs, produits, commandes).",
    ],
    pitch:
      "Agriculteur, coopérative ou distributeur ? Vendez directement à vos clients en ligne. Je construis une plateforme de vente complète — produits, commandes, clients — pensée pour votre métier.",
  },
  {
    id: "deco",
    title: "Abdou Deco — Devis instantané",
    subtitle: "Application mobile de devis pour plaque de plâtre & faux plafonds",
    category: "web",
    date: "Nov. 2026",
    image: "assets/shots/deco.png",
    mobile: true,
    live: "https://abdou-deco.onrender.com",
    github: "https://github.com/zakaria-37/dec-app",
    tags: ["PWA", "Service Worker", "JavaScript", "Mobile-first"],
    points: [
      "Calcul automatique des quantités et du prix d'un chantier.",
      "Application installable sur téléphone (PWA), fonctionne hors ligne.",
      "Devis prêt à envoyer au client en quelques secondes.",
    ],
    pitch:
      "Artisan ou entrepreneur ? Arrêtez de calculer vos devis à la main. Je vous fais une application sur votre téléphone qui calcule les quantités et les prix instantanément — vous gagnez du temps et vous impressionnez vos clients.",
  },
  {
    id: "nfc",
    title: "Carte de visite NFC — CEO Maria Bag",
    subtitle: "Carte NFC + page de contact digitale avec vidéo d'intro",
    category: "nfc",
    date: "Nov. 2026",
    image: "assets/shots/nfc.png",
    video: "assets/video/maria-bag-intro.mp4",
    mobile: true,
    live: "https://nfc-card-qisa.onrender.com",
    github: "https://github.com/zakaria-37/NFC-card",
    tags: ["NFC", "QR Code", "vCard", "HTML / CSS", "Render"],
    points: [
      "Un simple contact du téléphone ouvre la page du gérant.",
      "Boutons Appeler, WhatsApp, Enregistrer le contact (vCard) et réseaux sociaux.",
      "Conception de la carte recto/verso prête à imprimer avec QR personnalisé.",
    ],
    pitch:
      "Votre carte de visite finit à la poubelle ? Passez au NFC : vos clients approchent leur téléphone et vous enregistrent en un clic. Je m'occupe de tout — page, design de la carte et programmation de la puce.",
  },
  {
    id: "plaque",
    title: "Plaque NFC / QR des points de vente",
    subtitle: "Plaque 10×10 cm qui relie les magasins à tous les réseaux de la marque",
    category: "nfc",
    date: "Nov. 2026",
    image: "assets/shots/plaque.png",
    video: "assets/video/maria-bag-intro.mp4",
    mobile: true,
    live: "https://code-qr-hanout.onrender.com",
    github: "https://github.com/zakaria-37/code-qr-hanout",
    tags: ["NFC", "QR Code", "Print design", "HTML / CSS"],
    points: [
      "Page de liens : usine (Google Maps), Instagram, Facebook, TikTok, Telegram.",
      "Plaque carrée prête à imprimer avec fond perdu et QR personnalisé.",
      "Puce NFC programmée — mise à jour des liens sans réimprimer.",
    ],
    pitch:
      "Transformez chaque client en abonné. Une plaque NFC/QR sur votre comptoir et vos clients rejoignent vos réseaux en une seconde. Les liens changent ? Je les modifie en ligne, la plaque reste la même.",
  },
  {
    id: "links",
    title: "Page réseaux + cadre QR Forex",
    subtitle: "Hub de liens professionnel et cadre QR 20×30 cm pour la boutique",
    category: "nfc",
    date: "Nov. 2026",
    image: "assets/shots/links.png",
    mobile: true,
    live: "https://page-code-qr.onrender.com",
    github: "https://github.com/zakaria-37/page-code-qr",
    tags: ["QR Code", "HTML / CSS", "Render", "Print"],
    points: [
      "Page pro regroupant boutique, Instagram, Facebook et TikTok.",
      "Cadre QR 20×30 cm prêt à imprimer sur Forex.",
      "Le QR ne change jamais : les liens se mettent à jour en ligne.",
    ],
    pitch:
      "Un seul QR pour tous vos réseaux, affiché dans votre magasin. Simple, élégant et efficace — je vous livre la page en ligne et le fichier prêt pour l'imprimeur.",
  },
  {
    id: "health",
    title: "Télésurveillance de santé IoT",
    subtitle: "Projet de fin d'études (Licence) — USTHB",
    category: "iot",
    date: "Juin 2024",
    image: "assets/shots/health.svg",
    live: "",
    github: "",
    tags: ["ESP32", "MAX30100", "DS18B20", "DHT22", "Blynk", "C/C++"],
    points: [
      "Mesure du rythme cardiaque, SpO₂, température corporelle et ambiante.",
      "Transmission Wi-Fi temps réel vers une application mobile.",
      "Algorithme d'alerte avec notifications instantanées en cas de seuil critique.",
    ],
    pitch:
      "Clinique, laboratoire ou startup santé ? Je conçois des dispositifs connectés fiables qui mesurent, transmettent et alertent en temps réel — avec des capteurs calibrés et une application claire.",
  },
];

const SKILLS = [
  { icon: "📡", title: "Télécom & Réseaux", items: ["4G / 5G NR", "IEEE 802.11", "3GPP", "TCP/IP", "RSRP / RSRQ", "Chaîne RF", "Atoll"] },
  { icon: "〰️", title: "Signal & Com. numériques", items: ["OFDM", "MIMO", "QAM / QPSK", "CDMA", "FFT", "Filtrage", "MATLAB"] },
  { icon: "🔌", title: "IoT & Embarqué", items: ["ESP32 / ESP8266", "ESP32-CAM", "MQTT", "ESP-NOW", "C/C++", "PCB EasyEDA", "Capteurs"] },
  { icon: "💻", title: "Web & Données", items: ["JavaScript", "Python / Flask", "Node.js", "PostgreSQL", "Supabase", "PWA", "IndexedDB"] },
  { icon: "🚀", title: "Déploiement & Outils", items: ["Git / GitHub", "Render CI/CD", "Electron", "Android TWA", "Playwright", "VS Code"] },
  { icon: "🤖", title: "IA appliquée", items: ["Computer Vision", "Assistant conversationnel", "IA embarquée", "IA & réseaux"] },
];

const TIMELINE = [
  { date: "2024 – 2026", title: "Master 2 — Systèmes de Télécommunications", place: "USTHB, Alger", text: "IoT, systèmes intelligents, architectures réseau et développement web." },
  { date: "Déc. 2025 – Présent", title: "Développeur Full-Stack — MARIA BAG", place: "Alger", text: "ERP complet en production : web, Android et desktop." },
  { date: "Mai 2026", title: "AGROTEL — Serre intelligente", place: "Projet IoT & IA", text: "Architecture IoT complète avec vision par ordinateur et assistant IA." },
  { date: "2021 – 2024", title: "Licence en Télécommunications", place: "USTHB, Alger", text: "PFE : système de télésurveillance de santé basé sur l'IoT." },
  { date: "2020 – 2021", title: "Baccalauréat Sciences expérimentales ×2", place: "Mention Bien", text: "14,17/20 puis 14,85/20 en candidat libre." },
];
