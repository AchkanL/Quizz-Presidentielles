/*
 * Configuration du comparateur présidentiel 2027.
 * Les positions ne sont pas stockées ici : elles sont chargées depuis le CSV public
 * d'A voté ! (Licence Ouverte 2.0) afin de conserver les citations et sources à jour.
 */
const CONFIG = {
  sourceUrl: "https://avote2027.fr/donnees/positions.csv",
  sourceName: "A voté ! — positions sourcées",
  sourceDate: "28 décembre 2026",
  sourceLicence: "Licence Ouverte 2.0",
  pollSource: "https://www.data.gouv.fr/datasets/sondages-presidentielle-2027-moyenne-des-intentions-de-vote-au-premier-tour-et-duels-du-second-tour",
  pollDate: "27 octobre – 11 décembre 2026",
  pollMethod: "Moyenne des intentions de vote sur les 45 derniers jours, toutes hypothèses publiées comptées comme observations.",
  minCoverage: 0.60,
  expressCount: 10,
  candidates: [
    { id: "marine-le-pen", name: "Marine Le Pen", party: "Rassemblement national", rank: 1, poll: 33.3 },
    { id: "jean-luc-melenchon", name: "Jean-Luc Mélenchon", party: "La France insoumise", rank: 2, poll: 18.5 },
    { id: "david-lisnard", name: "David Lisnard", party: "Nouvelle Énergie", rank: 3, poll: 13.3 },
    { id: "raphael-glucksmann", name: "Raphaël Glucksmann", party: "Place publique", rank: 4, poll: 11.9 },
    { id: "edouard-philippe", name: "Édouard Philippe", party: "Horizons", rank: 5, poll: 10.8 },
    { id: "gabriel-attal", name: "Gabriel Attal", party: "Renaissance", rank: 6, poll: 5.8 },
    { id: "bruno-retailleau", name: "Bruno Retailleau", party: "Les Républicains", rank: 7, poll: 5.3 },
    { id: "eric-zemmour", name: "Éric Zemmour", party: "Reconquête", rank: 8, poll: 3.5 },
    { id: "marine-tondelier", name: "Marine Tondelier", party: "Les Écologistes", rank: 9, poll: 2.4 },
    { id: "dominique-de-villepin", name: "Dominique de Villepin", party: "La France humaniste", rank: 10, poll: 2.2 }
  ]
};
