const THEMES={e:"Économie et travail",s:"Société et institutions",c:"Écologie",i:"International"};
// [thème, affirmation, 1 si version express]
const Q=`e1|Les gros héritages doivent être davantage taxés.
e1|L'âge légal de départ à la retraite doit être abaissé.
e1|Les aides sociales doivent être davantage conditionnées à une activité.
e1|Le SMIC doit être nettement augmenté.
e1|Le nombre de fonctionnaires doit être réduit.
e0|Il faut réduire les dépenses publiques pour pouvoir baisser les impôts.
e0|Les cotisations payées par les entreprises doivent baisser.
e0|L'État doit encadrer les loyers dans les zones tendues.
e0|Les aides aux entreprises doivent être soumises à des contreparties.
e0|Les heures supplémentaires doivent être davantage encouragées.
e0|L'aide financière aux familles doit être renforcée.
e0|L'épargne doit être moins taxée.
s1|Les citoyens doivent pouvoir déclencher des référendums.
s1|Les peines pour les délits doivent être plus sévères.
s1|L'immigration légale doit être fortement réduite.
s1|Le scrutin proportionnel doit être instauré pour les législatives.
s1|L'aide à mourir doit être accessible aux patients atteints d'une maladie incurable.
s0|L'école doit donner plus de moyens aux élèves défavorisés qu'aux autres.
s0|Le port de signes religieux doit être davantage restreint dans l'espace public.
s0|L'installation des médecins doit être régulée pour couvrir les déserts médicaux.
s0|Les élus condamnés pour atteinte à la probité doivent être sanctionnés plus sévèrement.
c1|Il faut construire de nouveaux réacteurs nucléaires.
c1|La fiscalité sur les carburants doit baisser.
c1|L'État doit interdire les pesticides les plus nocifs, même si les rendements baissent.
c1|Les agriculteurs doivent être soumis à moins de normes environnementales.
c1|Les entreprises les plus polluantes doivent payer davantage, même si leurs prix augmentent.
c0|La rénovation énergétique des logements loués doit rester obligatoire.
c0|La construction de nouvelles autoroutes doit être arrêtée.
c0|Le développement des éoliennes doit être freiné.
c0|Les vols intérieurs doivent être limités quand le train offre une alternative.
c0|L'accès à l'eau pour l'irrigation doit être davantage restreint.
c0|Les zones à faibles émissions en ville doivent être abandonnées.
c0|Les transports du quotidien doivent passer avant les nouvelles lignes à grande vitesse.
c0|Les contacts entre lobbies (agricoles compris) et décideurs doivent être rendus publics.
i1|La France doit augmenter son budget de défense.
i1|Le soutien militaire à l'Ukraine doit se poursuivre.
i1|La France doit s'opposer aux accords de libre-échange qui fragilisent ses agriculteurs.
i1|La France doit reconnaître moins de compétences à l'Union européenne.
i1|La France doit envisager une défense commune avec ses voisins européens.
i0|La France doit pouvoir déroger aux règles européennes quand son intérêt l'exige.
i0|La France doit sortir du commandement intégré de l'OTAN.
i0|L'Union européenne doit pouvoir emprunter en commun pour investir.
i0|L'aide publique au développement doit être réduite.
i0|Les produits importés doivent respecter les mêmes normes que les produits français.
i0|Il faut limiter les investissements étrangers dans les entreprises stratégiques.
i0|La France doit prendre ses distances avec les États-Unis.`.split("\n").map(l=>({t:l[0],x:l[1]==="1",q:l.slice(3)}));

// Situation : [clé, question, choix]
const PROFIL=[
["age","Tranche d'âge",["Moins de 30","30 à 49","50 à 64","65 et plus"]],
["enfants","Enfants à charge",["0","1","2","3","4 ou plus"]],
["statut","Statut",["Cadre du privé","Cadre du public","Non-cadre du privé","Non-cadre du public","Indépendant ou employeur","Agriculteur","Étudiant","Sans emploi","Retraité"]],
["secteur","Secteur",["Primaire","Secondaire","Tertiaire","Santé","Défense","Éducation"]],
["revenu","Revenu brut annuel du foyer",["Moins de 25 000 €","25 000 à 40 000 €","40 000 à 60 000 €","60 000 à 100 000 €","Plus de 100 000 €"]],
["logement","Logement",["Locataire","Propriétaire d'une maison","Propriétaire d'un appartement","Autre"]],
["bailleur","Mettez-vous un logement en location ?",["Oui","Non"]],
["heritage","Héritage attendu",["Aucun","Modeste","Important","Je ne sais pas"]],
["voiture","Voiture indispensable au quotidien ?",["Oui","Non"]]
];

// Mesures touchant la situation : [numéro d'affirmation (dès 1), test, +1 favorable / -1 défavorable, libellé]
const MESURES=[
[1,p=>p.heritage==="Important",-1,"Succession"],
[2,p=>p.age==="50 à 64",1,"Retraite"],
[4,p=>p.revenu==="Moins de 25 000 €",1,"SMIC"],
[5,p=>/public/.test(p.statut||""),-1,"Emploi public"],
[7,p=>p.statut==="Indépendant ou employeur",1,"Cotisations"],
[8,p=>p.logement==="Locataire",1,"Loyers"],
[8,p=>p.bailleur==="Oui",-1,"Loyers perçus"],
[10,p=>/cadre/i.test(p.statut||""),1,"Heures supplémentaires"],
[11,p=>+p.enfants>0||p.enfants==="4 ou plus",1,"Aide aux familles"],
[23,p=>p.voiture==="Oui",1,"Carburants"],
[25,p=>p.statut==="Agriculteur",1,"Normes agricoles"],
[27,p=>p.logement==="Locataire",1,"Logement rénové"],
[27,p=>p.bailleur==="Oui",-1,"Travaux à financer"]
];

// CANDIDATS DE DÉMONSTRATION, inventés. pos : un caractère par affirmation
// 0 = pas du tout d'accord … 2 = neutre … 4 = tout à fait d'accord, - = aucune position trouvée
const DEMO=true;
const CANDIDATS=[
{nom:"Candidat A (fictif)",pos:"4404041443144324441433014004013420-44-30-44-40"},
{nom:"Candidat B (fictif)",pos:"3133222333224124434343134312213433144324343234"},
{nom:"Candidat C (fictif)",pos:"0014443132342331233241423131332244133143132231"},
{nom:"Candidat D (fictif)",pos:"0004444014340441031044304140340101401041430140"},
{nom:"Candidat E (fictif)",pos:"2222232223222222222222222222222222222222222222"}
];
