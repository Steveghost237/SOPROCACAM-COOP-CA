# Anomalies et points à valider — outils internes SOPROCACAM

Documenté conformément à la règle : « toute règle métier illisible, ambiguë ou absente est documentée, jamais inventée silencieusement ».

## Anomalies des classeurs sources (reproduites ou corrigées, et documentées)

### A1. JOURNAL (outil Qualité) — formule de contrôle dans la mauvaise colonne
Dans le classeur Excel, la formule de contrôle (« Parcelle inconnue », « Parcelle ≠ producteur », « OK ») est écrite dans la colonne **L**, dont l'en-tête est **AGENT**. La colonne **M — CONTRÔLE** est vide. C'est visiblement une inversion de colonnes dans le fichier source.
**Décision** : la version web place le contrôle dans la colonne CONTRÔLE et laisse AGENT comme champ de saisie libre. Le comportement de contrôle est conservé à l'identique.

### A2. Numérotation positionnelle dans Excel
Dans les classeurs, les numéros (PE-0001, RG-0001, JC-0001…) sont calculés par `ROW()` : supprimer une ligne renumérote toutes les suivantes, ce qui casse la traçabilité (un reçu imprimé ne correspond plus à rien).
**Décision** : la version web attribue des numéros **stables et définitifs** à la création, jamais réutilisés même après suppression. C'est l'intention métier évidente (traçabilité), mais c'est un changement de comportement par rapport au classeur — validé par la logique du cahier des charges, à confirmer par la Direction.

### A3. Données de démonstration référençant un autre pays
Le classeur DEMO de l'outil Achats contient des données clairement ivoiriennes : villages (Boundiali), indicatif +225, pièces « CI-… », acheteur « Exportateur, Abidjan Vridi », produit « Anacarde », noms ouest-africains. SOPROCACAM est camerounaise.
**Décision** : les données démo sont reproduites telles quelles (elles servent à la conformité des calculs), mais **à valider par la Direction** : faut-il un jeu de démonstration camerounais (villages du Centre/Littoral, +237, cacao/café) ?

### A4. « Trop payé » possible par construction
Le statut « Trop payé » existe dans les classeurs. La version web le conserve : les règlements ne sont pas plafonnés au reste à payer, car le classeur ne le fait pas non plus. À valider : faut-il bloquer ou seulement signaler ? (Actuellement : signalé.)

### A5. Champ « N° d'agrément acheteur » vide dans les paramètres
Le champ existe mais n'est jamais rempli dans les deux versions des classeurs. La version web le conserve, vide par défaut. À valider : la coopérative possède-t-elle un agrément à afficher sur les reçus ?

### A6. Taux de TVA vide
PARAMETRES!H9 est vide dans le classeur démo → TVA calculée = 0. La version web reproduit : TVA = 0 tant que le taux n'est pas renseigné.

## Écarts conscients entre Excel et la version web

- **Les lignes non « OK » ne comptent pas dans les totaux** : reproduit fidèlement (les SUMIFS des classeurs filtrent sur contrôle = "OK").
- **Seuil d'humidité** : la règle Excel est « le nom du produit commence par "Café" → seuil café, sinon seuil cacao ». Reproduite à l'identique, y compris ses limites (un produit « Thé » utiliserait le seuil cacao).
- **Coordonnées GPS Cameroun** : la plage de contrôle (lat 1,6–13,1 ; lon 8,4–16,2) est reproduite exactement.
- **Arrondis** : montants en FCFA arrondis à l'entier (`ROUND(x,0)`), sans décimales, conformément au cahier des charges et aux classeurs.
