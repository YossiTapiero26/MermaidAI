# Exemple Complexe - Processus de Validation d'Utilisateur

Voici un exemple de texte complexe pour tester l'extension Cursor Visual Docs :

## Description du Processus

Le système de validation d'utilisateur fonctionne de la manière suivante : lorsqu'un utilisateur tente de se connecter, le système vérifie d'abord si l'email fourni est valide en utilisant une expression régulière. Si l'email est valide, le système interroge la base de données pour récupérer les informations de l'utilisateur correspondant à cet email. 

Ensuite, le système vérifie si le mot de passe fourni correspond au hash stocké en base de données en utilisant l'algorithme bcrypt. Si le mot de passe est correct, le système vérifie si le compte utilisateur est actif et non suspendu. 

Si toutes ces vérifications sont positives, le système génère un token JWT avec une durée de validité de 24 heures, contenant l'ID utilisateur, le rôle, et les permissions. Ce token est ensuite stocké dans un cookie sécurisé et l'utilisateur est redirigé vers son tableau de bord.

Si l'email n'est pas valide, le système retourne une erreur "Email invalide". Si l'utilisateur n'existe pas en base, le système retourne "Utilisateur non trouvé". Si le mot de passe est incorrect, le système retourne "Mot de passe incorrect" et incrémente un compteur de tentatives de connexion. Si le compte est inactif ou suspendu, le système retourne "Compte inactif" ou "Compte suspendu" selon le cas.

En cas d'échec de connexion, le système enregistre l'événement dans un log de sécurité avec l'adresse IP, l'email tenté, et l'horodatage. Si le nombre de tentatives échouées dépasse 5 dans les 15 dernières minutes, le système bloque temporairement l'adresse IP pour 30 minutes.

Une fois connecté, l'utilisateur peut accéder à ses données personnelles, modifier son profil, consulter son historique de connexions, et effectuer les actions autorisées selon son rôle (administrateur, utilisateur standard, ou modérateur).

Le système vérifie également la validité du token JWT à chaque requête authentifiée, et si le token est expiré ou invalide, l'utilisateur est automatiquement déconnecté et redirigé vers la page de connexion.

En cas de déconnexion volontaire ou automatique, le token JWT est invalidé côté serveur, le cookie est supprimé, et l'utilisateur est redirigé vers la page d'accueil avec un message de confirmation.
