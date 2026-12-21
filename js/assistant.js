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
    tarif: "Combien ça coûte ?"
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
      t: "Nous intervenons à <b>Nice</b> et dans les Alpes-Maritimes : <a href=\"taxi-conventionne-saint-laurent-du-var.html\">Saint-Laurent-du-Var</a>, <a href=\"taxi-conventionne-cagnes-sur-mer.html\">Cagnes-sur-Mer</a>, <a href=\"taxi-conventionne-antibes.html\">Antibes</a>, <a href=\"taxi-conventionne-cannes.html\">Cannes</a>, <a href=\"taxi-conventionne-grasse.html\">Grasse</a>, <a href=\"taxi-conventionne-menton.html\">Menton</a>…<br><br>Hôpitaux et centres de soins : <a href=\"taxi-hopital-pasteur-nice.html\">Pasteur</a>, <a href=\"taxi-hopital-archet-nice.html\">l'Archet</a>, <a href=\"taxi-centre-antoine-lacassagne-nice.html\">Antoine-Lacassagne</a>, <a href=\"taxi-clinique-saint-george-nice.html\">Saint George</a>, <a href=\"taxi-hopital-les-sources-nice.html\">Les Sources</a>.<br><br>Pas de courses vers ou depuis Monaco.",
      suite: ["reserver", "reguliers"]
    },
    reguliers: {
      t: "Oui, nous organisons les transports récurrents pour les soins en série : <a href=\"taxi-dialyse-nice.html\">dialyse</a>, <a href=\"taxi-chimiotherapie-nice.html\">chimiothérapie</a>, <a href=\"taxi-radiotherapie-nice.html\">radiothérapie</a>. Sous réserve de disponibilité et des conditions de prise en charge.<br><br>Le plus simple : appelez la centrale avec votre planning de séances.",
      suite: ["documents", "rembourse"]
    },
    reserver: {
      t: "Trois possibilités :<br>• par <b>téléphone</b> au " + TEL_AFF + " ;<br>• par <b>WhatsApp</b> ;<br>• <b>en ligne</b>, sans compte, en moins de deux minutes.<br><br>La centrale vous recontacte pour confirmer la course.",
      suite: ["documents", "horaires"],
      wa: true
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
      suite: ["rembourse", "documents"]
    }
  };

  // Mots-clés (sans accents, en minuscules) pour la case « Écrivez votre question ».
  var MOTS = [
    ["urgence", ["urgence", "urgent", "malaise", "douleur", "respire", "samu", "pompier", "accident", "saigne", "inconscient"]],
    ["conductrice", ["femme", "conductrice", "chauffeuse", "dame"]],
    ["vsl", ["vsl", "ambulance", "vehicule sanitaire"]],
    ["tarif", ["prix", "tarif", "combien", "cout", "coute", "payer", "paye", "avance", "tiers payant", "cher", "facture"]],
    ["documents", ["document", "papier", "prescription", "ordonnance", "bon de transport", "vitale", "accord prealable", "cerfa", "mutuelle"]],
    ["reguliers", ["dialyse", "chimio", "radio", "seance", "regulier", "serie", "cure", "chaque semaine", "plusieurs fois"]],
    ["rembourse", ["rembours", "pris en charge", "prise en charge", "cpam", "secu", "assurance maladie", "ald", "100"]],
    ["horaires", ["horaire", "heure", "nuit", "dimanche", "week", "ferie", "ouvert", "dispo", "matin", "soir", "7j"]],
    ["zone", ["ville", "zone", "hopital", "clinique", "pasteur", "archet", "lacassagne", "saint george", "sources", "cannes", "antibes", "grasse", "menton", "cagnes", "saint laurent", "aeroport", "monaco", "var", "nice"]],
    ["reserver", ["reserv", "commander", "rendez", "appeler", "telephone", "whatsapp", "contact", "joindre", "course"]]
  ];

  function sansAccents(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ");
  }
  function trouver(texte) {
    var t = " " + sansAccents(texte) + " ";
    for (var i = 0; i < MOTS.length; i++) {
      for (var j = 0; j < MOTS[i][1].length; j++) {
        if (t.indexOf(MOTS[i][1][j]) !== -1) return MOTS[i][0];
      }
    }
    return null;
  }

  // Petite mascotte : un taxi doré aux grands yeux (cligne des yeux de temps en temps).
  function mascotte(id, taille) {
    return '<svg class="ia-mascotte" width="' + taille + '" height="' + taille + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + 'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7df9c"/><stop offset="1" stop-color="#cf9f3f"/></linearGradient></defs>' +
      '<rect x="23" y="5" width="18" height="8" rx="2.5" fill="#0b1f3a"/>' +
      '<text x="32" y="11.3" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="5.6" fill="#f2d690">TAXI</text>' +
      '<path d="M13 31 19.5 15.5Q20.5 13 23.5 13h17q3 0 4 2.5L51 31Z" fill="url(#' + id + 'c)"/>' +
      '<path d="M18.5 29 23.2 17.6q.6-1.4 2.2-1.4h13.2q1.6 0 2.2 1.4L45.5 29Z" fill="#0b1f3a"/>' +
      '<g class="ia-yeux"><ellipse cx="27" cy="23" rx="4" ry="4.4" fill="#fff"/><ellipse cx="37" cy="23" rx="4" ry="4.4" fill="#fff"/>' +
      '<circle cx="27.6" cy="23.6" r="2.4" fill="#0b1f3a"/><circle cx="37.6" cy="23.6" r="2.4" fill="#0b1f3a"/>' +
      '<circle cx="28.5" cy="22.4" r=".9" fill="#fff"/><circle cx="38.5" cy="22.4" r=".9" fill="#fff"/></g>' +
      '<rect x="7" y="28" width="50" height="19" rx="8" fill="url(#' + id + 'c)"/>' +
      '<circle cx="15" cy="36" r="4.2" fill="#fffbe9"/><circle cx="49" cy="36" r="4.2" fill="#fffbe9"/>' +
      '<ellipse cx="22.5" cy="39.5" rx="3" ry="1.8" fill="#f08a7e" opacity=".45"/><ellipse cx="41.5" cy="39.5" rx="3" ry="1.8" fill="#f08a7e" opacity=".45"/>' +
      '<path d="M27.5 37.5q4.5 4.5 9 0" fill="none" stroke="#0b1f3a" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="11" y="44" width="42" height="4.5" rx="2.2" fill="#0b1f3a" opacity=".85"/>' +
      '<rect x="12" y="47" width="9" height="8" rx="3" fill="#0b1f3a"/><rect x="43" y="47" width="9" height="8" rx="3" fill="#0b1f3a"/>' +
      '</svg>';
  }
  var ICO_TEL = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.7 5.1 6.5 6.5l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z" fill="currentColor"/></svg>';
  var ICO_ENV = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12 20 4l-6 16-2.5-6.5L4 12Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';

  var racine = document.createElement("div");
  racine.id = "iaAssistant";
  racine.innerHTML =
    '<button type="button" class="ia-bulle" aria-haspopup="dialog" aria-controls="iaFenetre" aria-label="Une question ? Ouvrir l\'assistant">' +
      '<span class="ia-etiq" aria-hidden="true">Une question ?</span><span class="ia-rond">' + mascotte("iaB", 44) + '</span></button>' +
    '<div class="ia-fond" hidden></div>' +
    '<section class="ia-fen" id="iaFenetre" role="dialog" aria-modal="false" aria-labelledby="iaTitre" hidden>' +
      '<div class="ia-tete"><span class="ia-av">' + mascotte("iaT", 34) + '</span>' +
        '<span><b id="iaTitre">Taxou, l\'assistant de la centrale</b><small>Répond instantanément</small></span>' +
        '<button type="button" class="ia-x" aria-label="Fermer l\'assistant">✕</button></div>' +
      '<p class="ia-avert">N\'écrivez ni votre nom ni d\'informations médicales. En cas d\'urgence, appelez le <a href="tel:15">15</a> ou le <a href="tel:112">112</a>.</p>' +
      '<div class="ia-fil" aria-live="polite"></div>' +
      '<form class="ia-saisie" autocomplete="off">' +
        '<label class="ia-cache" for="iaChamp">Votre question</label>' +
        '<input id="iaChamp" type="text" maxlength="200" placeholder="Écrivez votre question…" enterkeyhint="send" />' +
        '<button type="submit" aria-label="Envoyer">' + ICO_ENV + '</button>' +
      '</form>' +
    '</section>';
  document.body.appendChild(racine);

  var bulle = racine.querySelector(".ia-bulle");
  var fond = racine.querySelector(".ia-fond");
  var fen = racine.querySelector(".ia-fen");
  var fil = racine.querySelector(".ia-fil");
  var form = racine.querySelector(".ia-saisie");
  var champ = racine.querySelector("#iaChamp");
  var demarre = false;

  function bas() { fil.scrollTop = fil.scrollHeight; }

  function message(cls, html) {
    var m = document.createElement("div");
    m.className = "ia-m " + cls;
    m.innerHTML = html;
    fil.appendChild(m);
    bas();
    return m;
  }

  function puces(ids) {
    var w = document.createElement("div");
    w.className = "ia-puces";
    ids.forEach(function (id) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = Q[id];
      b.addEventListener("click", function () { demander(id, Q[id]); });
      w.appendChild(b);
    });
    fil.appendChild(w);
    bas();
  }

  function actions(wa) {
    var html = '<div class="ia-actions"><a class="a1" href="tel:' + TEL + '">' + ICO_TEL + ' Appeler la centrale</a>' +
      '<a class="a2 ia-resa" href="' + CAREE + '" target="_blank" rel="noopener">Réserver en ligne</a>';
    if (wa) html += '<a class="a2" href="https://wa.me/33624125779" target="_blank" rel="noopener">WhatsApp</a>';
    return html + "</div>";
  }

  function repondre(id) {
    var ecrit = message("bot ia-ecrit", "<span></span><span></span><span></span>");
    setTimeout(function () {
      ecrit.remove();
      if (id === "urgence") {
        message("bot ia-urgence", "S'il s'agit d'une <b>urgence médicale</b>, appelez immédiatement le <a href=\"tel:15\">15</a> (SAMU) ou le <a href=\"tel:112\">112</a>.");
        return;
      }
      if (!id) {
        message("bot", "Je n'ai pas de réponse toute prête à cette question. La centrale vous répond directement au <b>" + TEL_AFF + "</b>, 7j/7." + actions(false));
        puces(["rembourse", "documents", "zone"]);
        return;
      }
      var r = R[id];
      message("bot", r.t + actions(r.wa));
      puces(r.suite);
    }, 450);
  }

  function demander(id, texte) {
    fil.querySelectorAll(".ia-puces").forEach(function (p) { p.remove(); });
    var m = message("moi", "");
    m.textContent = texte;
    repondre(id);
  }

  function ouvrir() {
    fen.hidden = false; fond.hidden = false;
    document.body.classList.add("ia-ouvert");
    bulle.setAttribute("aria-expanded", "true");
    if (!demarre) {
      demarre = true;
      message("bot", "Bonjour 👋 Je suis Taxou ! Je réponds à vos questions sur le taxi conventionné. Choisissez une question ou écrivez la vôtre.");
      puces(["rembourse", "documents", "vsl", "zone", "reguliers", "reserver", "horaires", "conductrice"]);
    }
    if (window.matchMedia("(min-width: 900px)").matches) champ.focus();
  }
  function fermer() {
    fen.hidden = true; fond.hidden = true;
    document.body.classList.remove("ia-ouvert");
    bulle.setAttribute("aria-expanded", "false");
    bulle.focus();
  }

  bulle.addEventListener("click", function () { fen.hidden ? ouvrir() : fermer(); });
  racine.querySelector(".ia-x").addEventListener("click", fermer);
  fond.addEventListener("click", fermer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !fen.hidden) fermer(); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var texte = champ.value.trim();
    if (!texte) return;
    champ.value = "";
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

  // La bulle apparaît une fois qu'on a commencé à descendre (pour ne pas cacher le titre).
  function visible() {
    racine.classList.toggle("ia-visible", window.scrollY > 300 || !fen.hidden);
  }
  window.addEventListener("scroll", visible, { passive: true });
  visible();
})();
