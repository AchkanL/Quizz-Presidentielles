# Qui me ressemble en 2027 ?

Questionnaire citoyen de comparaison entre les réponses de l'utilisateur et les positions publiques documentées de dix personnalités suivies pour l'élection présidentielle de 2027.

## Fonctionnement

- Le questionnaire charge les positions depuis le fichier CSV public d'**A voté !** : https://avote2027.fr/donnees/positions.csv
- Les données sont utilisées sous **Licence Ouverte 2.0** et les sources individuelles restent consultables depuis les résultats.
- Une position absente est considérée comme inconnue, jamais comme neutre.
- Le score correspond à la proximité entre deux réponses sur une échelle de -2 à +2 : 100 % pour une position identique, 0 % pour deux positions opposées.
- Un candidat n'est classé que si au moins 60 % des réponses exprimées disposent d'une position documentée.
- Les réponses sont conservées dans le navigateur. L'export JSON permet de les partager volontairement et de compiler des réponses de groupe.
- Le mode express sélectionne dix questions parmi les sujets qui différencient le plus les candidats.

## Sélection des dix personnalités

La sélection est une photographie de la moyenne des intentions de vote sur 45 jours, selon le jeu de données référencé sur data.gouv.fr :
https://www.data.gouv.fr/datasets/sondages-presidentielle-2027-moyenne-des-intentions-de-vote-au-premier-tour-et-duels-du-second-tour

Période de référence enregistrée dans cette version : photographie du 30 décembre 2026. Source : https://sondage-presidentielle2027.fr/. Ce classement n'est pas une prévision ni une liste de candidatures officielles. La sélection est définie dans `data.js`.

## Mise à jour des données

Les positions sont chargées à l'ouverture du site depuis le CSV source. La configuration des dix personnalités et la période de référence des sondages sont dans `data.js`. Vérifier les sources et actualiser cette sélection à intervalles réguliers pendant la campagne.

## Fichiers

- `index.html` : interface et calculs côté navigateur.
- `data.js` : configuration de la sélection, sources et paramètres de calcul.

Aucune réponse individuelle n'est transmise à un serveur par le code du questionnaire.
