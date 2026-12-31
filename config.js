// Configuration du lot statique GitHub Pages « On joue à quoi ? ».
// Sa simple présence dit au jeu : « pas de serveur Muse, transports
// directs navigateur ». Par défaut, aucun compte à créer : les
// salles en ligne passent en direct par les relais publics gratuits
// (MQTT wss shiftr/EMQX/HiveMQ + HTTPS shiftr + ntfy), et Deezer en
// direct aussi. Laisse les deux valeurs vides pour ce mode.
//
// Optionnel (plan Claude) : Supabase Realtime gratuit sans carte.
// 1) Crée un projet gratuit sur supabase.com (région Europe).
// 2) Settings -> API : copie "Project URL" et la clé "publishable"
//    (ou "anon public") ci-dessous. JAMAIS la clé secret/service_role.
// 3) Republie ce fichier. Les salles passeront alors par Supabase
//    seul (200 connexions simultanées, 100 messages/seconde en
//    gratuit ; projet en pause après 7 jours sans activité, à
//    rouvrir dans le tableau de bord Supabase pour le réveiller).
window.__OJQ_CONFIG__ = {
  supabaseUrl: "",
  supabasePublishableKey: "",
};
