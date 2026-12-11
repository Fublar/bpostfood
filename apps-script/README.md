# Bpost Food — installation privée

Cette version doit être déployée sur Google Apps Script, **pas** directement comme fichier HTML de GitHub Pages. Le site existant reste inchangé pendant la mise en service.

1. Connectez-vous à votre compte Google personnel et créez un projet sur https://script.google.com/ (Nouveau projet).
2. Copiez intégralement `Code.gs` dans le fichier de script, puis créez un fichier HTML nommé exactement `Index` et copiez `Index.html`.
3. Dans les paramètres du projet, créez la propriété de script `ADMIN_PIN` avec un PIN privé de 6 chiffres recommandé (4 à 10 acceptés). Ne le publiez pas sur GitHub. Ajoutez éventuellement `PAYMENT_URL` avec votre propre lien de cagnotte Bancontact Pay HTTPS. Le lien doit être renouvelé avant son expiration. Ne communiquez aucun identifiant bancaire.
4. Dans l'éditeur, choisissez la fonction `setup_` et exécutez-la. Acceptez les autorisations Google. Une feuille de calcul privée est créée dans votre Drive. La valeur initiale ADMIN_PIN est supprimée et remplacée par une empreinte HMAC avec secret aléatoire. Gardez le projet et la feuille privés. Ne partagez pas l'édition.
5. Déployer > Nouveau déploiement > Application Web. Exécuter en tant que Moi ; accès Toute personne (y compris anonyme si votre compte le permet). Si votre organisation interdit cette option, utilisez votre compte personnel ou un autre hébergement. Copiez l'URL de l'application finissant par /exec.
6. Testez depuis deux appareils distincts : une commande liquide, un favori, l'accès admin, la confirmation manuelle et la clôture. Testez Bancontact seulement avec votre propre lien vérifié. Transmettez uniquement l'URL /exec (pas le PIN) pour raccorder ensuite l'accueil GitHub.

## Règles
- Les commandes sont associées au vendredi à venir dans le fuseau Europe/Brussels. À minuit samedi, la nouvelle semaine démarre sans commandes ni panier actif. L'historique reste dans la feuille privée. Les favoris restent dans le navigateur.
- Chinois le premier vendredi du mois, formulaire historique conservé, clôture 11 h 55 dans cette interface (le formulaire externe reste indépendant). Italien les autres vendredis, clôture serveur 16 h 55.
- Paiements : espèces ou Bancontact. Le lien de paiement n'est pas une API bancaire, le collègue saisit le montant et l'organisateur confirme la réception. Sans PAYMENT_URL, Bancontact est indisponible.
- PIN : 5 échecs bloquent la connexion 15 minutes globalement. Une session admin à la fois, expiration 30 minutes sans appel autorisé. Pour changer le PIN, recréer ADMIN_PIN puis relancer setup_. Un PIN court reste faible ; l'accès public peut faire l'objet d'abus. Ne pas utiliser cette application pour des données sensibles.
- Aucun paiement, nom ou historique ne doit être commité dans GitHub. Le service de commandes public ne demande pas de compte aux collègues ; partager le lien uniquement avec l'équipe.
- Les tarifs proviennent du catalogue de la branche v2, à vérifier auprès de Vivaldi avant mise en production, notamment les suppléments. Les notes ne peuvent pas ajouter des prestations non tarifées.
- Tests locaux de logique et syntaxe uniquement ; le déploiement Google réel et les essais multi-appareils restent nécessaires.
