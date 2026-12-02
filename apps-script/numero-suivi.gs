/*
 * MBC Cargo — numéro de suivi unique (à coller dans le projet Apps Script « MBC CARGO serveur »)
 *
 * 1. Ajouter la fonction ci-dessous au projet.
 * 2. Dans doPost(e), ajouter le cas « nextTracking » à côté de « save » :
 *
 *      if (body.action === "nextTracking") {
 *        // vérifier body.token exactement comme pour l'action « save »
 *        return ContentService.createTextOutput(
 *          JSON.stringify(nextTracking(body.ym, Number(body.floor) || 0))
 *        ).setMimeType(ContentService.MimeType.JSON);
 *      }
 *
 * 3. Redéployer : Déployer > Gérer les déploiements > Modifier > Nouvelle version.
 */
function nextTracking(ym, floor) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // un seul appel à la fois : aucun doublon possible
  try {
    const props = PropertiesService.getScriptProperties();
    const key = "track_" + ym;
    const current = Math.max(Number(props.getProperty(key)) || 0, floor);
    const next = current + 1;
    props.setProperty(key, String(next));
    return { ok: true, trackingNumber: "MBC-" + ym + "-" + String(next).padStart(4, "0") };
  } finally {
    lock.releaseLock();
  }
}
