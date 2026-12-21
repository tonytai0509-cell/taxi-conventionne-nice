// Assistant « Une question ? » : réponses préparées et validées, sans IA.
// Rien n'est envoyé ni enregistré : la question écrite est seulement comparée
// à des mots-clés, dans le navigateur du visiteur.
(function () {
  if (document.getElementById("iaAssistant")) return;

  var TEL = "+33448472484";
  var TEL_AFF = "04 48 47 24 84";
  var CAREE = "https://caree.fr/r/ZZ9Q4U";

  var Q = {
    rembourse: "Suis-je remboursé ?",
    documents: "Quels documents préparer ?",
    vsl: "Taxi conventionné ou VSL ?",
    zone: "Quelles villes et quels hôpitaux ?",
    reguliers: "Trajets réguliers (dialyse, chimio, radio)",
    reserver: "Comment réserver ?",
    horaires: "Quels sont vos horaires ?",
    conductrice: "Taxi avec une conductrice",
    tarif: "Combien ça coûte ?",
    delai: "Combien de temps à l'avance réserver ?",
    annuler: "Annuler ou modifier ma course",
    hospitalisation: "Entrée ou sortie d'hôpital",
    distance: "Trajet longue distance",
    chauffeurs: "Qui sont vos chauffeurs ?",
    accompagnant: "Un proche peut-il m'accompagner ?",
    fauteuil: "Je suis en fauteuil roulant",
    attente: "Le chauffeur m'attend pendant les soins ?",
    paiement: "Comment payer ?",
    nonmedical: "Faites-vous des courses non médicales ?",
    aeroport: "Aéroport ou gare ?",
    facture: "Facture pour ma mutuelle",
    enfant: "Siège enfant",
    plus: "Autres questions…"
  };

  var R = {
    rembourse: {
      t: "Les trajets en taxi conventionné peuvent être pris en charge par l'Assurance Maladie, sur <b>prescription médicale de transport</b> et sous certaines conditions. Le remboursement peut atteindre <b>100 %</b> dans certaines situations (affection de longue durée, hospitalisation…).<br><br>En cas de doute, la centrale vérifie avec vous ce qu'il faut pour votre transport.",
      suite: ["documents", "tarif", "reserver"]
    },
    documents: {
      t: "Selon votre situation :<br>• une <b>prescription médicale de transport</b>, normalement établie avant le trajet ;<br>• parfois un <b>accord préalable</b> de l'Assurance Maladie (par exemple pour certains trajets longs ou en série) ;<br>• votre <b>carte Vitale</b>.<br><br>La centrale peut vérifier avec vous les documents nécessaires.",
      suite: ["rembourse", "vsl", "reserver"]
    },
    vsl: {
      t: "Ce sont deux modes de transport assis différents. Le <b>taxi conventionné</b> est un taxi agréé par l'Assurance Maladie ; le <b>VSL</b> est un véhicule sanitaire léger d'une société d'ambulances.<br><br>C'est votre médecin qui prescrit le mode de transport adapté à votre état de santé.",
      suite: ["rembourse", "documents"]
    },
    zone: {
      t: "Nous intervenons à <b>Nice</b> et dans les Alpes-Maritimes : <a href=\"taxi-conventionne-saint-laurent-du-var.html\">Saint-Laurent-du-Var</a>, <a href=\"taxi-conventionne-cagnes-sur-mer.html\">Cagnes-sur-Mer</a>, <a href=\"taxi-conventionne-antibes.html\">Antibes</a>, <a href=\"taxi-conventionne-cannes.html\">Cannes</a>, <a href=\"taxi-conventionne-grasse.html\">Grasse</a>, <a href=\"taxi-conventionne-menton.html\">Menton</a>…<br><br>Hôpitaux et centres de soins : <a href=\"taxi-hopital-pasteur-nice.html\">Pasteur</a>, <a href=\"taxi-hopital-archet-nice.html\">l'Archet</a>, <a href=\"taxi-centre-antoine-lacassagne-nice.html\">Antoine-Lacassagne</a>, <a href=\"taxi-clinique-saint-george-nice.html\">Saint George</a>, <a href=\"taxi-hopital-les-sources-nice.html\">Les Sources</a>.<br><br>Pas de transport médical vers ou depuis Monaco (les courses privées, oui).",
      suite: ["reserver", "reguliers"]
    },
    reguliers: {
      t: "Oui, nous organisons les transports récurrents pour les soins en série : <a href=\"taxi-dialyse-nice.html\">dialyse</a>, <a href=\"taxi-chimiotherapie-nice.html\">chimiothérapie</a>, <a href=\"taxi-radiotherapie-nice.html\">radiothérapie</a>. Sous réserve de disponibilité et des conditions de prise en charge.<br><br>Le plus simple : appelez la centrale avec votre planning de séances.",
      suite: ["documents", "rembourse"]
    },
    reserver: {
      t: "Deux possibilités :<br>• par <b>téléphone</b> au " + TEL_AFF + " ;<br>• <b>en ligne</b>, sans compte, en moins de deux minutes.<br><br>La centrale vous recontacte pour confirmer la course.",
      suite: ["documents", "horaires"]
    },
    horaires: {
      t: "La centrale est disponible <b>7j/7</b>. Pour un rendez-vous médical, pensez à réserver à l'avance, surtout pour les trajets réguliers.",
      suite: ["reserver", "zone"]
    },
    conductrice: {
      t: "C'est possible avec nos partenaires, sous réserve de disponibilité. Précisez-le simplement en appelant la centrale.",
      suite: ["reserver", "horaires"]
    },
    tarif: {
      t: "Le prix d'une course en taxi conventionné suit les tarifs fixés par la convention avec l'Assurance Maladie. Selon votre prise en charge, tout ou partie est remboursé, et le <b>tiers payant</b> peut vous éviter d'avancer les frais.<br><br>Pour une estimation de votre trajet, appelez la centrale.",
      suite: ["rembourse", "paiement", "documents"]
    },
    delai: {
      t: "Idéalement la <b>veille</b>, ou quelques jours avant pour un rendez-vous fixe ou des séances régulières. Pour un trajet le jour même, appelez la centrale : on fait le maximum pour vous trouver un taxi.",
      suite: ["reserver", "annuler", "horaires"]
    },
    annuler: {
      t: "Prévenez la centrale <b>le plus tôt possible</b>, par téléphone. Une course annulée à l'avance, c'est une place libérée pour un autre patient.",
      suite: ["delai", "reserver"]
    },
    hospitalisation: {
      t: "Oui, nous organisons l'<b>entrée à l'hôpital</b> comme le <b>retour à domicile</b> après une hospitalisation, sur prescription médicale de transport. Appelez la centrale avec la date et l'heure prévues.",
      suite: ["documents", "rembourse", "accompagnant"]
    },
    distance: {
      t: "Oui, nous faisons aussi les longs trajets. Pour une prise en charge <b>au-delà de 150 km</b>, il faut en général un <b>accord préalable</b> de l'Assurance Maladie : pensez à le demander avant le départ.",
      suite: ["documents", "aeroport", "tarif"]
    },
    chauffeurs: {
      t: "Nous travaillons avec un réseau de <b>plus de 250 taxis agréés et conventionnés</b>, conduits par des chauffeurs professionnels habitués aux trajets vers les hôpitaux et centres de soins.",
      suite: ["conductrice", "reserver"]
    },
    accompagnant: {
      t: "Oui, un proche peut vous accompagner. Pensez simplement à le <b>préciser lors de la réservation</b>.",
      suite: ["fauteuil", "reserver"]
    },
    fauteuil: {
      t: "Oui, à condition que votre fauteuil <b>se plie facilement et rapidement</b> et que vous puissiez voyager assis. Si votre état nécessite un transport allongé ou en fauteuil non pliable, c'est une ambulance ou un véhicule adapté qu'il vous faut : parlez-en à votre médecin.",
      suite: ["vsl", "accompagnant"]
    },
    attente: {
      t: "Le chauffeur ne reste pas sur place pendant vos soins. Mais dès que vous appelez à la fin de votre rendez-vous, on fait le maximum pour être là <b>dans les 10 à 15 minutes</b>.",
      suite: ["reguliers", "reserver"]
    },
    paiement: {
      t: "Vous pouvez régler par <b>carte bancaire</b> ou en <b>espèces</b>. Avec le <b>tiers payant</b>, la part prise en charge par l'Assurance Maladie est réglée directement : vous n'avancez pas ces frais.",
      suite: ["facture", "rembourse"]
    },
    nonmedical: {
      t: "Oui, carrément ! Hôtels, entreprises, particuliers : nous faisons aussi <b>toutes les courses de taxi</b>, pas seulement les transports médicaux.",
      suite: ["aeroport", "reserver"]
    },
    aeroport: {
      t: "Aéroport, gare, port, montagne… <b>Du moment que ça roule, on y va !</b> 🚕 Seule exception : pas de transport médical vers ou depuis Monaco.",
      suite: ["nonmedical", "reserver", "delai"]
    },
    facture: {
      t: "Bien sûr. Nous remettons des <b>factures spéciales taxi conventionné</b>, conformes aux exigences de la CPAM, que vous pouvez aussi transmettre à votre mutuelle.",
      suite: ["paiement", "rembourse"]
    },
    enfant: {
      t: "Nous n'avons pas de siège enfant dans tous les véhicules. Dans un taxi, le Code de la route <b>n'impose pas</b> de siège auto pour les enfants. Si vous préférez, vous pouvez apporter le vôtre ou le demander lors de la réservation.",
      suite: ["accompagnant", "reserver"]
    }
  };

  // DEBUT-RECHERCHE
  // Mots-clés et synonymes (sans accents, en minuscules) pour la case « Écrivez votre question ».
  // Les expressions de plusieurs mots sont cherchées telles quelles ; les mots seuls tolèrent
  // les fautes de frappe (1 lettre d'écart à partir de 6 lettres, 2 à partir de 8).
  // Un mot précédé de « = » doit être écrit exactement.
  var MOTS = [
    ["urgence", ["urgence", "urgent", "urgente", "malaise", "douleur", "douleurs", "respire", "respirer", "respiration", "samu", "pompier", "pompiers", "accident", "saigne", "saignement", "inconscient", "evanoui", "evanouie", "avc", "crise cardiaque", "mal a la poitrine", "je meurs", "au secours"]],
    ["conductrice", ["femme", "conductrice", "=chauffeuse", "=chauffeuses", "chauffeur femme", "une dame", "feminin", "feminine"]],
    ["accompagnant", ["accompagn", "accompagne", "accompagner", "accompagnateur", "accompagnatrice", "accompagnant", "proche", "aidant", "avec moi", "venir avec", "vient avec", "venir aussi"]],
    ["fauteuil", ["fauteuil", "roulant", "handicap", "handicape", "handicapee", "pmr", "mobilite reduite", "deambulateur", "canne anglaise", "bequille", "bequilles", "marcher", "plier", "pliable"]],
    ["enfant", ["siege", "siege auto", "rehausseur", "bebe", "enfant", "enfants", "poussette", "cosy", "nourrisson"]],
    ["attente", ["attend", "attendre", "attente", "patienter", "reste sur place", "rester sur place", "pendant les soins", "pendant ma seance", "revenir me chercher", "le retour"]],
    ["delai", ["a l avance", "combien de temps avant", "combien de temps a l avance", "delai", "la veille", "le jour meme", "aujourd hui", "tout de suite", "maintenant", "demain", "dernier moment", "derniere minute"]],
    ["vsl", ["vsl", "ambulance", "ambulancier", "vehicule sanitaire", "sanitaire", "allonge", "allongee", "brancard"]],
    ["rembourse", ["rembours", "rembourse", "remboursement", "pris en charge", "prise en charge", "cpam", "secu", "securite sociale", "assurance maladie", "ald", "100", "conventionne", "conventionnee", "caisse", "ameli", "longue maladie"]],
    ["paiement", ["paiement", "payer", "paye", "paie", "regler", "reglement", "carte bancaire", "carte bleue", "cb", "espece", "especes", "liquide", "cash", "cheque", "cheques", "sans contact", "moyen de paiement"]],
    ["facture", ["facture", "factures", "attestation", "justificatif", "recu", "mutuelle", "note de taxi"]],
    ["tarif", ["prix", "tarif", "tarifs", "combien", "cout", "coute", "couter", "avance", "avancer", "tiers payant", "cher", "gratuit", "gratuite", "euro", "euros", "argent", "devis", "estimation", "rien a payer", "ca coute"]],
    ["documents", ["document", "documents", "papier", "papiers", "prescription", "prescrire", "prescrit", "ordonnance", "bon de transport", "bons de transport", "vitale", "accord prealable", "entente prealable", "cerfa", "formulaire", "amener", "apporter", "fournir", "quoi prendre", "papier du medecin", "mot du medecin"]],
    ["hospitalisation", ["sors de l hopital", "sortir de l hopital", "sors de clinique", "hospitalisation", "hospitalise", "hospitalisee", "sortie d hopital", "sortie de l hopital", "entree a l hopital", "sortie de clinique", "retour a domicile", "rentrer chez moi", "opere", "operee", "operation", "intervention", "chirurgie"]],
    ["reguliers", ["dialyse", "dialise", "dializ", "dialyses", "hemodialyse", "chimio", "chimiotherapie", "radio", "radiotherapie", "rayons", "seance", "seances", "regulier", "reguliers", "reguliere", "serie", "cure", "cures", "chaque semaine", "plusieurs fois", "tous les jours", "recurrent", "kine", "kinesitherapie", "reeducation", "traitement", "protontherapie"]],
    ["annuler", ["annuler", "annulation", "annule", "modifier", "modification", "changer", "decaler", "reporter", "empechement", "empeche"]],
    ["distance", ["longue distance", "long trajet", "loin", "km", "kilometre", "kilometres", "marseille", "lyon", "paris", "toulon", "montpellier", "italie", "autre region", "autre departement"]],
    ["aeroport", ["aeroport", "gare", "port", "train", "avion", "vol", "tgv", "terminal", "croisiere", "bateau"]],
    ["nonmedical", ["non medical", "non medicale", "non medicales", "pas medical", "hotel", "hotels", "entreprise", "entreprises", "societe", "touriste", "touristes", "soiree", "restaurant", "mariage", "loisir", "course classique", "taxi normal", "taxi classique", "particulier"]],
    ["horaires", ["horaire", "horaires", "heure", "heures", "nuit", "dimanche", "samedi", "week", "weekend", "ferie", "feries", "ouvert", "ouverte", "dispo", "disponible", "disponibilite", "matin", "soir", "7j", "tard", "tot", "noel", "toute la journee", "24h"]],
    ["zone", ["ville", "villes", "zone", "secteur", "hopital", "hopitaux", "clinique", "cliniques", "pasteur", "archet", "lacassagne", "saint george", "st george", "sources", "cannes", "antibes", "grasse", "menton", "cagnes", "saint laurent", "st laurent", "slv", "monaco", "var", "nice", "cimiez", "alpes maritimes", "vence", "villefranche", "beaulieu", "cannet", "mandelieu", "carros", "jusqu"]],
    ["chauffeurs", ["chauffeur", "chauffeurs", "conducteur", "conducteurs", "qui conduit", "professionnel", "professionnels", "serieux", "agree", "agrees", "confiance"]],
    ["reserver", ["reserv", "reserver", "reservation", "commander", "rendez vous", "rdv", "appeler", "appel", "telephone", "numero", "whatsapp", "contact", "contacter", "joindre", "course", "prendre un taxi", "besoin d un taxi", "venir me chercher", "me chercher"]]
  ];


  function sansAccents(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  // Distance entre deux mots (lettres en trop, en moins, changées ou inversées).
  function ecart(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        var c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  function motProche(mot, cle) {
    if (cle.charAt(0) === "=") return mot === cle.slice(1);
    if (mot === cle) return true;
    if (cle.length >= 4 && mot.indexOf(cle) === 0) return true;
    var tol = cle.length >= 8 ? 2 : cle.length >= 6 ? 1 : 0;
    if (!tol || mot.length < 5) return false;
    if (Math.abs(mot.length - cle.length) <= tol && ecart(mot, cle) <= tol) return true;
    if (cle.length >= 8 && mot.length > cle.length && ecart(mot.slice(0, cle.length), cle) <= tol) return true;
    return false;
  }
  function trouver(texte) {
    var t = " " + sansAccents(texte) + " ";
    var mots = t.trim().split(" ");
    var meilleur = null, score = 0;
    for (var i = 0; i < MOTS.length; i++) {
      var n = 0;
      var vus = {};
      MOTS[i][1].forEach(function (cle) {
        if (cle.indexOf(" ") !== -1) {
          if (!vus[cle] && (t.indexOf(" " + cle + " ") !== -1 || (cle.length > 8 && t.indexOf(" " + cle) !== -1))) { vus[cle] = 1; n++; }
          return;
        }
        // Chaque mot de la question ne compte qu'une fois par sujet.
        for (var k = 0; k < mots.length; k++) { if (!vus[k] && motProche(mots[k], cle)) { vus[k] = 1; n++; return; } }
      });
      if (i === 0 && n) return "urgence";
      if (n > score) { score = n; meilleur = MOTS[i][0]; }
    }
    return meilleur;
  }
  // FIN-RECHERCHE

  // Lémy, la petite assistante : une goutte de lumière dorée, qui flotte et cligne des yeux.
  function mascotte(cls) {
    var g = "iaG" + cls.length + Math.floor(Math.random() * 1e6);
    var N = "#24170c";
    return '<span class="ia-perso ' + cls + '" aria-hidden="true">' +
      '<svg class="ia-visage" viewBox="0 0 40 40">' +
        '<defs><radialGradient id="' + g + '" cx="42%" cy="40%" r="62%">' +
          '<stop offset="0" stop-color="#fffdf4"/><stop offset=".35" stop-color="#fff0c4"/><stop offset=".75" stop-color="#ffcf8a"/><stop offset="1" stop-color="#f6a877"/></radialGradient></defs>' +
        '<path class="ia-galet" d="M20.5 3.5C24 8 35.5 17 35.5 25.2 35.5 32.4 29 37 20.5 37 12 37 5.5 32.4 5.5 25.2 5.5 17 17 8 20.5 3.5Z" fill="url(#' + g + ')"/>' +
        // Yeux ouverts (avec cils)
        '<g class="ia-yeux ia-f-normal"><ellipse cx="16" cy="22" rx="1.5" ry="2.1" fill="' + N + '"/><ellipse cx="25" cy="22" rx="1.5" ry="2.1" fill="' + N + '"/>' +
        '<circle cx="16.45" cy="21.3" r=".55" fill="#fff"/><circle cx="25.45" cy="21.3" r=".55" fill="#fff"/><circle cx="15.6" cy="22.8" r=".25" fill="#fff"/><circle cx="24.6" cy="22.8" r=".25" fill="#fff"/>' +
        '<path d="M14.6 20.6l-1.1-.9M15.1 20l-.7-1.1M26.4 20.6l1.1-.9M25.9 20l.7-1.1" stroke="' + N + '" stroke-width=".55" stroke-linecap="round"/></g>' +
        // Yeux plissés de joie, yeux qui dorment, clin d'œil
        '<path class="ia-f-joie" d="M14.2 22.8q1.8-2.4 3.6 0M23.2 22.8q1.8-2.4 3.6 0" fill="none" stroke="' + N + '" stroke-width="1" stroke-linecap="round"/>' +
        '<path class="ia-f-dodo" d="M14.2 22q1.8 1.5 3.6 0M23.2 22q1.8 1.5 3.6 0" fill="none" stroke="' + N + '" stroke-width="1" stroke-linecap="round"/>' +
        '<g class="ia-f-clin"><ellipse cx="16" cy="22" rx="1.5" ry="2.1" fill="' + N + '"/><circle cx="16.45" cy="21.3" r=".55" fill="#fff"/>' +
          '<path d="M14.6 20.6l-1.1-.9M15.1 20l-.7-1.1" stroke="' + N + '" stroke-width=".55" stroke-linecap="round"/>' +
          '<path d="M23.2 22.6q1.8-2.2 3.6 0" fill="none" stroke="' + N + '" stroke-width="1" stroke-linecap="round"/></g>' +
        // Sourcils inquiets
        '<path class="ia-sourcils" d="M14.2 18.3l2.8-1.1M26.8 18.3l-2.8-1.1" stroke="' + N + '" stroke-width=".8" stroke-linecap="round"/>' +
        '<ellipse cx="12" cy="25.6" rx="2.3" ry="1.2" fill="#ff8f8f" opacity=".45"/><ellipse cx="28.8" cy="25.6" rx="2.3" ry="1.2" fill="#ff8f8f" opacity=".45"/>' +
        // Bouches : sourire, rire, petit « o », endormie
        '<path class="ia-b-sourire" d="M18.6 25.6q1.9 1.6 3.8 0" fill="none" stroke="' + N + '" stroke-width="1" stroke-linecap="round"/>' +
        '<path class="ia-b-rire" d="M18.2 25.2q2.3 3.2 4.6 0Z" fill="#c9605a" stroke="' + N + '" stroke-width=".7" stroke-linejoin="round"/>' +
        '<ellipse class="ia-b-o" cx="20.5" cy="26.2" rx="1.1" ry="1.3" fill="#c9605a" stroke="' + N + '" stroke-width=".6"/>' +
        '<path class="ia-b-dodo" d="M19.4 26h2.2" stroke="' + N + '" stroke-width=".9" stroke-linecap="round"/>' +
        // Étincelles du matin
        '<g class="ia-matin" fill="#f2c14e"><path d="M31.5 6.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z"/><path d="M35 12.5l.45 1.1 1.1.45-1.1.45-.45 1.1-.45-1.1-1.1-.45 1.1-.45Z"/></g>' +
      '</svg></span>';
  }
  var ICO_TEL = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.7 5.1 6.5 6.5l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z" fill="currentColor"/></svg>';
  var ICO_ENV = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12 20 4l-6 16-2.5-6.5L4 12Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';

  // Cartes de l'accueil : intitulé court et petite icône.
  function ico(d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var CARTES = [
    ["rembourse", "Remboursement", ico('<path d="M12 3 4 6v6c0 5 3.4 8.7 8 9 4.6-.3 8-4 8-9V6l-8-3Z"/><path d="M9 12.5l2 2 4-4.5"/>')],
    ["documents", "Documents", ico('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>')],
    ["vsl", "Taxi ou VSL ?", ico('<path d="M5 16v-3.5l1.8-4.6c.3-.8 1-1.4 1.9-1.4h6.6c.9 0 1.6.6 1.9 1.4L19 12.5V16"/><path d="M4 16h16v2.5H4zM10 4h4"/>')],
    ["zone", "Villes et hôpitaux", ico('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')],
    ["reguliers", "Trajets réguliers", ico('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/>')],
    ["reserver", "Réserver", ico('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')],
    ["horaires", "Horaires", ico('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>')],
    ["conductrice", "Conductrice", ico('<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c0-3.8 3.1-6.3 7-6.3s7 2.5 7 6.3"/>')],
    ["plus", "Autres questions", ico('<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>')]
  ];

  var racine = document.createElement("div");
  racine.id = "iaAssistant";
  racine.innerHTML =
    '<button type="button" class="ia-bulle" aria-haspopup="dialog" aria-controls="iaFenetre" aria-label="Une question ? Ouvrir Lémy, l\'assistante">' +
      '<span class="ia-etiq" aria-hidden="true">Une question ?</span><span class="ia-dit" aria-hidden="true"></span>' +
      '<span class="ia-rond">' + mascotte("ia-perso-bulle") + '<span class="ia-ombre"></span><span class="ia-zz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span></span></button>' +
    '<div class="ia-fond" hidden></div>' +
    '<section class="ia-fen" id="iaFenetre" role="dialog" aria-modal="false" aria-labelledby="iaTitre" hidden>' +
      '<div class="ia-tete"><span class="ia-av">' + mascotte("ia-perso-tete") + '</span>' +
        '<span><b id="iaTitre">Lémy</b><small>Assistante de la centrale</small></span>' +
        '<button type="button" class="ia-x" aria-label="Fermer l\'assistante">✕</button></div>' +
      '<div class="ia-fil" aria-live="polite"></div>' +
      '<form class="ia-saisie" autocomplete="off">' +
        '<label class="ia-saisie-titre" for="iaChamp">✍️ Ou posez votre question avec vos mots</label>' +
        '<span class="ia-champ-zone"><svg class="ia-crayon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="M13.5 6.5l4 4"/></svg>' +
        '<input id="iaChamp" type="text" maxlength="200" placeholder="Ex : remboursé pour ma dialyse ?" enterkeyhint="send" /></span>' +
        '<button type="submit" aria-label="Envoyer">' + ICO_ENV + '</button>' +
      '</form>' +
      '<p class="ia-avert">Sans nom ni information médicale, s\'il vous plaît. Urgence : <a href="tel:15">15</a> ou <a href="tel:112">112</a>.</p>' +
    '</section>';
  document.body.appendChild(racine);

  var bulle = racine.querySelector(".ia-bulle");
  var fond = racine.querySelector(".ia-fond");
  var fen = racine.querySelector(".ia-fen");
  var fil = racine.querySelector(".ia-fil");
  var form = racine.querySelector(".ia-saisie");
  var champ = racine.querySelector("#iaChamp");
  var avert = racine.querySelector(".ia-avert");
  // L'avertissement tient toujours sur une seule ligne : le texte rétrécit si besoin.
  function ajusterAvert() {
    avert.style.fontSize = "";
    var taille = parseFloat(getComputedStyle(avert).fontSize) || 11;
    while (avert.scrollWidth > avert.clientWidth + 1 && taille > 7) {
      taille -= 0.5;
      avert.style.fontSize = taille + "px";
    }
  }
  window.addEventListener("resize", function () { if (!fen.hidden) ajusterAvert(); });
  champ.addEventListener("input", function () { form.classList.toggle("ia-pret", champ.value.trim().length > 0); });
  var demarre = false;

  function bas() { fil.scrollTop = fil.scrollHeight; }

  function message(cls, html) {
    var m = document.createElement("div");
    m.className = "ia-m " + cls;
    m.innerHTML = html;
    if (cls.indexOf("bot") === 0) {
      var ligne = document.createElement("div");
      ligne.className = "ia-ligne";
      ligne.innerHTML = '<span class="ia-mini">' + mascotte("ia-perso-mini") + "</span>";
      ligne.appendChild(m);
      fil.appendChild(ligne);
    } else {
      fil.appendChild(m);
    }
    bas();
    return m;
  }
  function retirer(m) { var l = m.parentNode && m.parentNode.classList.contains("ia-ligne") ? m.parentNode : m; l.remove(); }

  function accueil() {
    var a = document.createElement("div");
    a.className = "ia-accueil";
    a.innerHTML = '<span class="ia-accueil-perso">' + mascotte("ia-perso-accueil") + '<span class="ia-ombre"></span></span>' +
      '<p class="ia-accueil-titre">Bonjour, je suis Lémy 👋</p>' +
      '<p class="ia-accueil-txt">Je réponds à vos questions sur le taxi conventionné. Touchez un sujet ou écrivez votre question.</p>';
    var g = document.createElement("div");
    g.className = "ia-grille ia-puces";
    CARTES.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.innerHTML = '<span class="ia-g-ico">' + c[2] + "</span><span>" + c[1] + "</span>";
      b.addEventListener("click", function () { choisir(c[0]); });
      g.appendChild(b);
    });
    a.appendChild(g);
    fil.appendChild(a);
    fil.scrollTop = 0;
  }

  var AUTRES = ["delai", "annuler", "attente", "accompagnant", "fauteuil", "hospitalisation", "distance", "aeroport", "paiement", "facture", "tarif", "nonmedical", "chauffeurs", "enfant"];

  function choisir(id) {
    if (id === "plus") {
      fil.querySelectorAll(".ia-puces").forEach(function (p) { p.remove(); });
      message("bot", "Voici d'autres questions qu'on me pose souvent :");
      puces(AUTRES);
      return;
    }
    demander(id, Q[id]);
  }

  function puces(ids) {
    var w = document.createElement("div");
    w.className = "ia-puces";
    ids.forEach(function (id) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = Q[id];
      b.addEventListener("click", function () { choisir(id); });
      w.appendChild(b);
    });
    fil.appendChild(w);
    bas();
  }

  function actions() {
    var html = '<div class="ia-actions"><a class="a1" href="tel:' + TEL + '">' + ICO_TEL + ' Appeler la centrale</a>' +
      '<a class="a2 ia-resa" href="' + CAREE + '" target="_blank" rel="noopener">Réserver en ligne</a>';
    return html + "</div>";
  }

  function repondre(id) {
    var ecrit = message("bot ia-ecrit", "<span></span><span></span><span></span>");
    emotion("pense");
    setTimeout(function () {
      retirer(ecrit);
      emotion(id === "urgence" ? "inquiet" : "joie", id === "urgence" ? 0 : 1600);
      if (id === "urgence") {
        message("bot ia-urgence", "S'il s'agit d'une <b>urgence médicale</b>, appelez immédiatement le <a href=\"tel:15\">15</a> (SAMU) ou le <a href=\"tel:112\">112</a>.");
        return;
      }
      if (!id) {
        message("bot", "Je n'ai pas de réponse toute prête à cette question. La centrale vous répond directement au <b>" + TEL_AFF + "</b>, 7j/7." + actions());
        puces(["rembourse", "documents", "zone", "plus"]);
        caler();
        return;
      }
      var r = R[id];
      message("bot", r.t + actions());
      puces(r.suite);
      caler();
    }, 450);
  }

  var derniere = null;
  function demander(id, texte) {
    fil.querySelectorAll(".ia-puces").forEach(function (p) { p.remove(); });
    var m = message("moi", "");
    m.textContent = texte;
    derniere = m;
    repondre(id);
  }
  // Après une réponse, la question posée remonte en haut pour lire la réponse depuis le début.
  function caler() {
    if (!derniere) return bas();
    fil.scrollTop = Math.max(0, derniere.offsetTop - 10);
  }

  // Le bouton « retour » du téléphone ferme Lémy au lieu de quitter la page.
  var histo = false;
  function ouvrir() {
    fen.hidden = false; fond.hidden = false;
    if (!histo && window.history && history.pushState) { try { history.pushState({ lemy: 1 }, ""); histo = true; } catch (e) {} }
    ajusterAvert();
    document.body.classList.add("ia-ouvert");
    bulle.setAttribute("aria-expanded", "true");
    if (!demarre) {
      demarre = true;
      derniere = null;
      accueil();
    }
    if (window.matchMedia("(min-width: 900px)").matches) champ.focus();
  }
  function fermer(depuisRetour) {
    if (fen.hidden) return;
    fen.hidden = true; fond.hidden = true;
    if (histo) { histo = false; if (depuisRetour !== true) { try { history.back(); } catch (e) {} } }
    // À la prochaine ouverture, la conversation repart de zéro.
    fil.innerHTML = ""; champ.value = ""; demarre = false;
    document.body.classList.remove("ia-ouvert");
    bulle.setAttribute("aria-expanded", "false");
    bulle.focus();
    etat(persoBulle, "clin", 1300);
    activite();
    setTimeout(function () { if (telEnVue()) guider(true); }, 1400);
  }

  bulle.addEventListener("click", function () {
    if (!fen.hidden) { fermer(); return; }
    reveiller(true);
    if (calme) { ouvrir(); return; }
    etat(persoBulle, "joie", 900);
    persoBulle.classList.remove("ia-saute"); void persoBulle.offsetWidth; persoBulle.classList.add("ia-saute");
    etincelles();
    setTimeout(ouvrir, 420);
  });
  window.addEventListener("popstate", function () { if (!fen.hidden) fermer(true); });
  // Retour sur la page depuis le cache du navigateur : Lémy repart fermée et à zéro.
  window.addEventListener("pageshow", function (e) { if (e.persisted && !fen.hidden) { histo = false; fermer(true); } });
  racine.querySelector(".ia-x").addEventListener("click", fermer);
  fond.addEventListener("click", fermer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !fen.hidden) fermer(); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var texte = champ.value.trim();
    if (!texte) return;
    champ.value = "";
    form.classList.remove("ia-pret");
    demander(trouver(texte), texte);
  });

  // « Réserver en ligne » : ouvre la fenêtre Caree de la page d'accueil si elle existe.
  fil.addEventListener("click", function (e) {
    var lien = e.target.closest && e.target.closest(".ia-resa");
    if (!lien) return;
    var declencheur = document.querySelector(".tel-resa-cta[data-ouvrir-resa]") || document.querySelector("[data-ouvrir-resa]");
    var dialogue = document.getElementById("fenetreResa");
    if (declencheur && dialogue && typeof dialogue.showModal === "function") {
      e.preventDefault();
      fermer();
      declencheur.click();
    }
  });

  // Lémy apparaît d'un coup peu après l'ouverture de la page, puis reste toujours là.
  function visible() {
    racine.classList.add("ia-visible");
    coucou();
  }
  if (document.readyState === "complete") setTimeout(visible, 900);
  else window.addEventListener("load", function () { setTimeout(visible, 900); });

  // ===== Petites animations de Lémy =====
  var persoBulle = racine.querySelector(".ia-perso-bulle");
  var dit = racine.querySelector(".ia-dit");
  var rond = racine.querySelector(".ia-rond");
  var calme = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var minuteurs = {};

  // Expression d'un personnage (joie, pense, inquiet, clin, dodo, surpris, regard), puis retour au naturel.
  function etat(el, e, duree) {
    if (!el) return;
    var cle = el.className;
    clearTimeout(minuteurs[cle]);
    el.setAttribute("data-e", e || "");
    if (duree) minuteurs[cle] = setTimeout(function () { el.setAttribute("data-e", ""); }, duree);
  }
  function emotion(e, duree) {
    etat(racine.querySelector(".ia-perso-tete"), e, duree);
    etat(racine.querySelector(".ia-perso-accueil"), e, duree);
  }

  // Une petite phrase au-dessus de Lémy, quelques secondes.
  var minuteurDit = null;
  function parler(texte, duree) {
    if (!fen.hidden || dort) return;
    dit.textContent = texte;
    racine.classList.add("ia-parle");
    clearTimeout(minuteurDit);
    minuteurDit = setTimeout(function () { racine.classList.remove("ia-parle"); }, duree || 3500);
  }

  function etincelles() {
    if (calme || !rond.animate) return;
    for (var i = 0; i < 10; i++) {
      var e = document.createElement("span");
      e.className = "ia-etincelle";
      rond.appendChild(e);
      var ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.5, dist = 34 + Math.random() * 22;
      var a = e.animate([
        { transform: "translate(-50%, -50%) scale(.4)", opacity: 1 },
        { transform: "translate(calc(-50% + " + Math.cos(ang) * dist + "px), calc(-50% + " + Math.sin(ang) * dist + "px)) scale(1)", opacity: 0 }
      ], { duration: 650 + Math.random() * 250, easing: "cubic-bezier(.2,.7,.3,1)" });
      a.onfinish = (function (x) { return function () { x.remove(); }; })(e);
    }
  }

  // Coucou à l'arrivée de la bulle (une fois par visite).
  function dejaVu(cle) { try { if (sessionStorage.getItem(cle)) return true; sessionStorage.setItem(cle, "1"); } catch (e) {} return false; }
  var coucouFait = false;
  function coucou() {
    if (coucouFait || !racine.classList.contains("ia-visible")) return;
    coucouFait = true;
    // Elle surgit avec un petit « pop » à chaque ouverture de page ; le « Coucou » une fois par visite.
    persoBulle.classList.add("ia-pop");
    etat(persoBulle, "joie", 1500);
    if (dejaVu("lemy-coucou")) return;
    setTimeout(function () { parler("Coucou ! Une question ?", 3500); }, 600);
  }

  // Réaction à la page : la FAQ.
  if ("IntersectionObserver" in window) {
    var faq = document.getElementById("faq");
    if (faq) {
      var oFaq = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting && fen.hidden && racine.classList.contains("ia-visible")) {
          oFaq.disconnect();
          etat(persoBulle, "joie", 1200);
          parler("Psst… je peux répondre aussi !", 4000);
        }
      }, { threshold: 0.3 });
      oFaq.observe(faq);
    }
  }

  // ===== Au téléphone de réservation : Lémy vient à côté et montre où appuyer =====
  var telG = document.getElementById("telResa");
  var guide = false, cibleCourante = null, boucle = null;
  var doigt = document.createElement("span");
  doigt.className = "ia-doigt";
  doigt.setAttribute("aria-hidden", "true");
  doigt.innerHTML = '<span class="ia-cible"></span><svg viewBox="0 0 24 24" width="30" height="30"><path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V10h.5V8.5a1.5 1.5 0 0 1 3 0V10h.5v-.5a1.5 1.5 0 0 1 3 0V15c0 3.9-2.6 6.5-6.2 6.5-2.4 0-3.9-1-5.1-2.8L4.9 15a1.5 1.5 0 0 1 2.4-1.8L9 15V11Z" fill="#fff" stroke="#0b1f3a" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  racine.appendChild(doigt);

  function cibleTel() {
    return telG.classList.contains("ouvert") ? telG.querySelector(".tel-app-resa-icone") : telG.querySelector(".tel-glisser i");
  }
  function placer() {
    if (!guide) return;
    var c = cibleTel();
    if (!c) return;
    var r = c.getBoundingClientRect(), rt = telG.getBoundingClientRect();
    var tx = r.left + r.width / 2, ty = r.top + r.height / 2;
    // La main : le bout du doigt sur la cible.
    doigt.style.left = (tx - 12.5) + "px";
    doigt.style.top = (ty - 3) + "px";
    // Lémy : au bord droit du téléphone, à la hauteur de la cible.
    var x = Math.min(rt.right - 22, window.innerWidth - 70), y = Math.max(70, Math.min(ty - 30, window.innerHeight - 140));
    bulle.style.left = x + "px"; bulle.style.top = y + "px";
    bulle.style.right = "auto"; bulle.style.bottom = "auto";
    if (c !== cibleCourante) {
      cibleCourante = c;
      etat(persoBulle, "regard", 0);
      // Le petit message seulement s'il y a la place à droite (sur ordinateur), pour ne jamais cacher l'écran.
      if (window.innerWidth - (x + 70) > 180) parler(telG.classList.contains("ouvert") ? "Ici pour réserver !" : "Touchez l'écran !", 3500);
      else racine.classList.remove("ia-parle");
    }
    boucle = requestAnimationFrame(placer);
  }
  function guider(oui) {
    if (oui === guide) return;
    if (oui && (!fen.hidden || !racine.classList.contains("ia-visible"))) return;
    guide = oui;
    racine.classList.toggle("ia-guide", oui);
    cancelAnimationFrame(boucle);
    if (oui) {
      reveiller(true);
      cibleCourante = null;
      placer();
    } else {
      bulle.style.left = bulle.style.top = bulle.style.right = bulle.style.bottom = "";
      etat(persoBulle, "", 0);
      racine.classList.remove("ia-parle");
    }
  }
  if (telG && "IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      guider(e[0].intersectionRatio >= 0.55);
    }, { threshold: [0, 0.55, 0.8, 1] }).observe(telG);
  }
  bulle.addEventListener("click", function () { if (guide) guider(false); }, true);
  function telEnVue() {
    if (!telG) return false;
    var r = telG.getBoundingClientRect(), vis = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
    return r.height > 0 && vis / Math.min(r.height, window.innerHeight) >= 0.55;
  }

  // La sieste : 30 secondes sans rien faire, Lémy s'endort ; elle se réveille en sursaut au moindre geste.
  var dort = false, derniereActivite = Date.now();
  function reveiller(sansSursaut) {
    if (!dort) return;
    dort = false;
    racine.classList.remove("ia-dort");
    if (!sansSursaut) {
      etat(persoBulle, "surpris", 800);
      persoBulle.classList.remove("ia-sursaut"); void persoBulle.offsetWidth; persoBulle.classList.add("ia-sursaut");
    } else {
      etat(persoBulle, "", 0);
    }
  }
  function activite() { derniereActivite = Date.now(); reveiller(false); }
  ["scroll", "touchstart", "mousemove", "keydown", "wheel"].forEach(function (ev) {
    window.addEventListener(ev, activite, { passive: true });
  });
  setInterval(function () {
    if (dort || guide || !fen.hidden || !racine.classList.contains("ia-visible")) return;
    if (Date.now() - derniereActivite > 30000) {
      dort = true;
      racine.classList.remove("ia-parle");
      racine.classList.add("ia-dort");
      etat(persoBulle, "dodo", 0);
    }
  }, 2000);

  // Selon l'heure : un peu plus lumineuse la nuit, petites étincelles le matin.
  var h = new Date().getHours();
  if (h >= 21 || h < 6) racine.classList.add("ia-nuit");
  else if (h >= 6 && h < 10) racine.classList.add("ia-matin-on");
})();
