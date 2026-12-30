// Page « Demande envoyée » : Caree y renvoie le visiteur (bouton « Revenir sur le site »)
// après une demande de réservation. On compte alors UNE conversion Google Ads « demande »
// (aucune donnée du patient n'est envoyée : seulement « une demande a eu lieu »).
// Si la page s'ouvre à l'intérieur de la fenêtre de réservation du site, c'est la page
// d'accueil qui compte la conversion et affiche le message de remerciement.
(function () {
  var dansCadre = false;
  try { dansCadre = window.parent !== window && window.parent.location.host === location.host; } catch (e) {}
  if (dansCadre) {
    document.documentElement.classList.add("merci-cadre");
    window.parent.postMessage({ type: "resa-envoyee" }, location.origin);
    return;
  }
  try { if (sessionStorage.getItem("conversion-demande")) return; sessionStorage.setItem("conversion-demande", "1"); } catch (e) {}
  var cible = (window.ADS_CONVERSIONS || {}).demande;
  if (cible && typeof gtag === "function") gtag("event", "conversion", { send_to: cible, value: 1.0, currency: "EUR" });
})();
