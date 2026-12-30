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
  pollSource: "https://sondage-presidentielle2027.fr/",
  pollDate: "30 décembre 2026",
  pollMethod: "Moyenne pondérée des sondages au premier tour, selon la méthodologie publiée par la source.",
  minCoverage: 0.60,
  expressCount: 10,
  candidates: [
    { id: "marine-le-pen", name: "Marine Le Pen", party: "Rassemblement national", rank: 1, poll: 31.1 },
    { id: "jean-luc-melenchon", name: "Jean-Luc Mélenchon", party: "La France insoumise", rank: 2, poll: 17.7 },
    { id: "david-lisnard", name: "David Lisnard", party: "Nouvelle Énergie", rank: 3, poll: 15.5 },
    { id: "raphael-glucksmann", name: "Raphaël Glucksmann", party: "Place publique", rank: 4, poll: 11.0 },
    { id: "edouard-philippe", name: "Édouard Philippe", party: "Horizons", rank: 5, poll: 6.6 },
    { id: "gabriel-attal", name: "Gabriel Attal", party: "Renaissance", rank: 6, poll: 3.3 },
    { id: "bruno-retailleau", name: "Bruno Retailleau", party: "Les Républicains", rank: 7, poll: 3.1 },
    { id: "eric-zemmour", name: "Éric Zemmour", party: "Reconquête", rank: 8, poll: 2.9 },
    { id: "dominique-de-villepin", name: "Dominique de Villepin", party: "La France humaniste", rank: 9, poll: 1.9 },
    { id: "fabien-roussel", name: "Fabien Roussel", party: "Parti communiste français", rank: 10, poll: 1.5 }
  ]
};
