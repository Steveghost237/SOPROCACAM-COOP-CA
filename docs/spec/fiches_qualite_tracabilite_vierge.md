# Inventaire — `SOPROCACAM_FICHES_QUALITE_TRACABILITE_VIERGE.xlsx`

## Plages nommées

- `seuil_qualifie` → `PARAMETRES!$C$18`
- `seuil_complete` → `PARAMETRES!$C$19`
- `hum_cacao` → `PARAMETRES!$C$20`
- `hum_cafe` → `PARAMETRES!$C$21`
- `seuil_marge` → `PARAMETRES!$C$22`

## Feuille `ACCUEIL`

- Dimensions : `B2:I21` (21 lignes × 9 colonnes)
- Cellules fusionnées : 35 plages

### Formules (13 motifs distincts)

- `B6` ×1 : `=COUNTA(PRODUCTEURS!B6:B305)` → cache `0`
- `D6` ×1 : `=SUM(LIVRAISONS!J6:J1005)` → cache `0`
- `F6` ×1 : `='TABLEAU DE BORD'!B10` → cache `0`
- `H6` ×1 : `=MARGES!M6` → cache `0`
- `B9` ×1 : `=HYPERLINK("#'PARAMETRES'!A1","► PARAMETRES")` → cache `► PARAMETRES`
- `D9` ×1 : `=HYPERLINK("#'PRODUCTEURS'!A1","► PRODUCTEURS")` → cache `► PRODUCTEURS`
- `F9` ×1 : `=HYPERLINK("#'PARCELLES'!A1","► PARCELLES")` → cache `► PARCELLES`
- `H9` ×1 : `=HYPERLINK("#'JOURNAL'!A1","► JOURNAL")` → cache `► JOURNAL`
- `B11` ×1 : `=HYPERLINK("#'LIVRAISONS'!A1","► LIVRAISONS")` → cache `► LIVRAISONS`
- `D11` ×1 : `=HYPERLINK("#'COUTS'!A1","► COUTS")` → cache `► COUTS`
- `F11` ×1 : `=HYPERLINK("#'MARGES'!A1","► MARGES")` → cache `► MARGES`
- `H11` ×1 : `=HYPERLINK("#'TABLEAU DE BORD'!A1","► TABLEAU DE BORD")` → cache `► TABLEAU DE BORD`
- `B13` ×1 : `=HYPERLINK("#'GUIDE'!A1","► GUIDE")` → cache `► GUIDE`

### Premières lignes (échantillon)

- L2: B='ACCUEIL — FICHES QUALITÉ & TRAÇABILITÉ\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél. :...'
- L4: B="── L'ESSENTIEL"
- L5: B='PRODUCTEURS' · D='KG NETS LIVRÉS' · F='TAUX DE REFUS DES LOTS' · H='MARGE GLOBALE (FCFA)'
- L6: B=`=COUNTA(PRODUCTEURS!B6:B305)`→0 · D=`=SUM(LIVRAISONS!J6:J1005)`→0 · F=`='TABLEAU DE BORD'!B10`→0 · H=`=MARGES!M6`→0
- L8: B='── OÙ ALLER'

## Feuille `PARAMETRES`

- Dimensions : `B2:N36` (36 lignes × 14 colonnes)
- Cellules fusionnées : 6 plages

### Premières lignes (échantillon)

- L2: B='PARAMÈTRES — FICHES QUALITÉ & TRAÇABILITÉ\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél...'
- L4: B='A — MA STRUCTURE' · E='CULTURES' · F='ZONES / VILLAGES' · G='STATUT FONCIER' · H='ACTIVITÉS DU JOURNAL' · I='UNITÉS' · J='GRADES' · K='CATÉGORIES DE COÛTS' · L='CERTIFICATIONS' · M='OUI / NON'
- L5: B='Nom de la structure' · C='SOPROCACAM COOP-CA' · E='Cacao' · G='Propriétaire' · H='Désherbage' · I='kg' · J='Grade I' · K='Transport' · L='Aucune' · M='Oui'
- L6: B='Responsable' · C='La Direction' · E='Café Robusta' · G='Héritage familial' · H='Taille' · I='L' · J='Grade II' · K='Sacs et emballages' · L='Rainforest Alliance' · M='Non'
- L7: B='Ville' · C='Douala' · E='Café Arabica' · G='Location' · H='Fertilisation' · I='sac' · J='Hors standard' · K="Main-d'œuvre" · L='UTZ'

## Feuille `PRODUCTEURS`

- Dimensions : `B2:Y305` (305 lignes × 25 colonnes)
- Volets figés : `D6`
- Cellules fusionnées : 2 plages

### Validations de données (6)

- `D6:D305` : type=list op=None f1=`"M,F"` f2=`None`
- `E6:E305` : type=list op=None f1=`=PARAMETRES!$F$5:$F$34` f2=`None`
- `I6:I305` : type=list op=None f1=`=PARAMETRES!$E$5:$E$34` f2=`None`
- `J6:J305` : type=list op=None f1=`=PARAMETRES!$L$5:$L$34` f2=`None`
- `K6:R305` : type=list op=None f1=`"Oui,Non"` f2=`None`
- `B6:B305` : type=custom op=None f1=`COUNTIF($B$6:$B$305,B6)=1` f2=`None`

### Mises en forme conditionnelles (2)

- `T6:T305` : expression  ['T6="Qualifié"']
- `T6:T305` : expression  ['T6="À compléter"']
- `T6:T305` : expression  ['T6="Non qualifié"']
- `K6:R305` : expression  ['K6="Non"']

### Formules (9 motifs distincts)

- `D3` ×1 : `=COUNTA(B6:B305)` → cache `0`
- `G3` ×1 : `=COUNTIF(T6:T305,"Qualifié")` → cache `0`
- `J3` ×1 : `=COUNTIF(T6:T305,"À compléter")` → cache `0`
- `M3` ×1 : `=COUNTIF(T6:T305,"Non qualifié")` → cache `0`
- `S6` ×300 : `=IF(B6="","",COUNTIF(K6:R6,"Oui")/8)` → cache `None`
- `T6` ×300 : `=IF(B6="","",IF(S6>=seuil_qualifie,"Qualifié",IF(S6>=seuil_complete,"À compléter","Non qualifié")))` → cache `None`
- `U6` ×300 : `=IF(B6="","",COUNTIF(PARCELLES!$C$6:$C$605,B6))` → cache `None`
- `V6` ×300 : `=IF(B6="","",SUMIF(PARCELLES!$C$6:$C$605,B6,PARCELLES!$F$6:$F$605))` → cache `None`
- `W6` ×300 : `=IF(B6="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B6,LIVRAISONS!$J$6:$J$1005))` → cache `None`

### Premières lignes (échantillon)

- L2: B='PRODUCTEURS — FICHE ET QUALIFICATION DE CHAQUE PLANTEUR\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala ·...'
- L3: B='PRODUCTEURS' · D=`=COUNTA(B6:B305)`→0 · E='QUALIFIÉS' · G=`=COUNTIF(T6:T305,"Qualifié")`→0 · H='À COMPLÉTER' · J=`=COUNTIF(T6:T305,"À compléter")`→0 · K='NON QUALIFIÉS' · M=`=COUNTIF(T6:T305,"Non qualifié")`→0
- L4: B='Une ligne = un producteur (code unique, ex. PR-001). Cocher « Oui / Non » sur les 8 critères : le score, le statut, l...'
- L5: B='CODE' · C='NOM & PRÉNOMS' · D='SEXE' · E='VILLAGE / ZONE' · F='TÉLÉPHONE' · G='N° CNI' · H='GROUPEMENT / GIC' · I='CULTURE PRINCIPALE' · J='CERTIFICATION' · K='IDENTITÉ VÉRIFIÉE' · L='PARCELLES GÉOLOCALISÉES' · M='ZÉRO DÉFORESTATION' · N="PAS DE TRAVAIL D'ENFANTS" · O='POST-RÉCOLTE CONFORME' · P='CONTRAT / ADHÉSION SIGNÉ' · Q='FORMATION REÇUE' · R='LIVRAISONS TRACÉES' · S='SCORE' · T='STATUT' · U='NB PARCELLES'
- L6: S=`=IF(B6="","",COUNTIF(K6:R6,"Oui")/8)`→None · T=`=IF(B6="","",IF(S6>=seuil_qualifie,"Qualifié",IF(S6>=seuil_complete,"À compléter","Non qualifié")))`→None · U=`=IF(B6="","",COUNTIF(PARCELLES!$C$6:$C$605,B6))`→None · V=`=IF(B6="","",SUMIF(PARCELLES!$C$6:$C$605,B6,PARCELLES!$F$6:$F$605))`→None · W=`=IF(B6="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B6,LIVRAISONS!$J$6:$J$1005))`→None

## Feuille `PARCELLES`

- Dimensions : `B2:O605` (605 lignes × 15 colonnes)
- Volets figés : `D6`
- Cellules fusionnées : 2 plages

### Validations de données (4)

- `C6:C605` : type=list op=None f1=`=PRODUCTEURS!$B$6:$B$305` f2=`None`
- `E6:E605` : type=list op=None f1=`=PARAMETRES!$E$5:$E$34` f2=`None`
- `L6:L605` : type=list op=None f1=`=PARAMETRES!$G$5:$G$34` f2=`None`
- `M6:M605` : type=list op=None f1=`"Oui,Non"` f2=`None`

### Mises en forme conditionnelles (2)

- `I6:I605` : expression  ['I6="OK"']
- `I6:I605` : expression  ['I6="À géolocaliser"']
- `I6:I605` : expression  ['I6="Hors Cameroun"']
- `M6:M605` : expression  ['M6="Oui"']

### Formules (7 motifs distincts)

- `D3` ×1 : `=COUNTA(B6:B605)` → cache `0`
- `G3` ×1 : `=SUM(F6:F605)` → cache `0`
- `J3` ×1 : `=COUNTIF(I6:I605,"OK")` → cache `0`
- `M3` ×1 : `=COUNTIF(I6:I605,"À géolocaliser")` → cache `0`
- `D6` ×600 : `=IF(C6="","",IFERROR(INDEX(PRODUCTEURS!$C$6:$C$305,MATCH(C6,PRODUCTEURS!$B$6:$B$305,0)),"Code inconnu"))` → cache `None`
- `I6` ×600 : `=IF(B6="","",IF(OR(G6="",H6=""),"À géolocaliser",IF(AND(G6>=1.6,G6<=13.1,H6>=8.4,H6<=16.2),"OK","Hors Cameroun")))` → cache `None`
- `J6` ×600 : `=IF(I6="OK",HYPERLINK("https://www.google.com/maps?q="&SUBSTITUTE(G6,",",".")&","&SUBSTITUTE(H6,",","."),"Voir sur la carte"),"")` → cache `None`

### Premières lignes (échantillon)

- L2: B='PARCELLES — CARTOGRAPHIE ET GÉOLOCALISATION\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · T...'
- L3: B='PARCELLES' · D=`=COUNTA(B6:B605)`→0 · E='SUPERFICIE (ha)' · G=`=SUM(F6:F605)`→0 · H='GÉOLOCALISÉES' · J=`=COUNTIF(I6:I605,"OK")`→0 · K='À GÉOLOCALISER' · M=`=COUNTIF(I6:I605,"À géolocaliser")`→0
- L4: B='Une ligne = une parcelle. Saisir les coordonnées GPS en degrés décimaux (ex. 3.52000 / 11.50000). Le contrôle GPS vér...'
- L5: B='CODE PARCELLE' · C='CODE PRODUCTEUR' · D='PRODUCTEUR' · E='CULTURE' · F='SUPERFICIE (ha)' · G='LATITUDE (°)' · H='LONGITUDE (°)' · I='CONTRÔLE GPS' · J='CARTE' · K='ANNÉE PLANTATION' · L='STATUT FONCIER' · M='FORÊT CLASSÉE / ZONE PROTÉGÉE ?' · N='DATE DU LEVÉ GPS' · O='OBSERVATIONS'
- L6: D=`=IF(C6="","",IFERROR(INDEX(PRODUCTEURS!$C$6:$C$305,MATCH(C6,PRODUCTEURS!$B$6:$B$305,0)),"Code inconnu"))`→None · I=`=IF(B6="","",IF(OR(G6="",H6=""),"À géolocaliser",IF(AND(G6>=1.6,G6<=13.1,H6>=8.4,H6<=16.2),"OK","Hors Cameroun")))`→None · J=`=IF(I6="OK",HYPERLINK("https://www.google.com/maps?q="&SUBSTITUTE(G6,",",".")&","&SUBSTITUTE(H6,",","."),"Voir sur la carte"),"")`→None

## Feuille `JOURNAL`

- Dimensions : `B2:M1005` (1005 lignes × 13 colonnes)
- Volets figés : `D6`
- Cellules fusionnées : 2 plages

### Validations de données (4)

- `D6:D1005` : type=list op=None f1=`=PRODUCTEURS!$B$6:$B$305` f2=`None`
- `E6:E1005` : type=list op=None f1=`=PARCELLES!$B$6:$B$605` f2=`None`
- `F6:F1005` : type=list op=None f1=`=PARAMETRES!$H$5:$H$34` f2=`None`
- `I6:I1005` : type=list op=None f1=`=PARAMETRES!$I$5:$I$34` f2=`None`

### Mises en forme conditionnelles (1)

- `L6:L1005` : expression  ['L6="OK"']
- `L6:L1005` : expression  ['L6="Parcelle inconnue"']
- `L6:L1005` : expression  ['L6="Parcelle ≠ producteur"']

### Formules (5 motifs distincts)

- `D3` ×1 : `=COUNT(C6:C1005)` → cache `0`
- `G3` ×1 : `=COUNTIF(L6:L1005,"Parcelle*")` → cache `0`
- `J3` ×1 : `=IF(COUNT(C6:C1005)=0,"",MAX(C6:C1005))` → cache `None`
- `B6` ×1000 : `=IF(C6="","","JC-"&TEXT(ROW()-5,"0000"))` → cache `None`
- `L6` ×1000 : `=IF(C6="","",IF(COUNTIF(PARCELLES!$B$6:$B$605,E6)=0,"Parcelle inconnue",IF(INDEX(PARCELLES!$C$6:$C$605,MATCH(E6,PARCELLES!$B$6:$B$605,0))<>D6,"Parcelle ≠ producteur","OK")))` → cache `None`

### Premières lignes (échantillon)

- L2: B='JOURNAL DU CHAMP — TRAVAUX ET INTERVENTIONS PAR PARCELLE\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala ...'
- L3: B='INTERVENTIONS' · D=`=COUNT(C6:C1005)`→0 · E='À CONTRÔLER' · G=`=COUNTIF(L6:L1005,"Parcelle*")`→0 · H='DERNIÈRE SAISIE' · J=`=IF(COUNT(C6:C1005)=0,"",MAX(C6:C1005))`→None
- L4: B='Une ligne = une intervention (travail, traitement, récolte, visite). La date est obligatoire : elle crée le numéro et...'
- L5: B='N°' · C='DATE' · D='CODE PRODUCTEUR' · E='CODE PARCELLE' · F='ACTIVITÉ' · G='INTRANT / PRODUIT' · H='QUANTITÉ' · I='UNITÉ' · J="MAIN-D'ŒUVRE (pers.)" · K='OBSERVATIONS' · L='AGENT' · M='CONTRÔLE'
- L6: B=`=IF(C6="","","JC-"&TEXT(ROW()-5,"0000"))`→None · L=`=IF(C6="","",IF(COUNTIF(PARCELLES!$B$6:$B$605,E6)=0,"Parcelle inconnue",IF(INDEX(PARCELLES!$C$6:$C$605,MATCH(E6,PARCELLES!$B$6:$B$605,0))<>D6,"Parcelle ≠ producteur","OK")))`→None

## Feuille `LIVRAISONS`

- Dimensions : `B2:S1005` (1005 lignes × 19 colonnes)
- Volets figés : `D6`
- Cellules fusionnées : 2 plages

### Validations de données (4)

- `D6:D1005` : type=list op=None f1=`=PRODUCTEURS!$B$6:$B$305` f2=`None`
- `F6:F1005` : type=list op=None f1=`=PARCELLES!$B$6:$B$605` f2=`None`
- `G6:G1005` : type=list op=None f1=`=PARAMETRES!$E$5:$E$34` f2=`None`
- `L6:L1005` : type=list op=None f1=`=PARAMETRES!$J$5:$J$34` f2=`None`

### Mises en forme conditionnelles (2)

- `N6:N1005` : expression  ['N6="Accepté"']
- `N6:N1005` : expression  ['N6="À contrôler"']
- `N6:N1005` : expression  ['N6="Refus / à reconditionner"']
- `N6:N1005` : expression  ['N6="Refus"']
- `R6:R1005` : expression  ['R6="Qualifié"']
- `R6:R1005` : expression  ['R6="À compléter"']
- `R6:R1005` : expression  ['R6="Non qualifié"']
- `R6:R1005` : expression  ['R6="Producteur inconnu"']

### Formules (10 motifs distincts)

- `D3` ×1 : `=COUNTA(B6:B1005)` → cache `0`
- `G3` ×1 : `=SUM(J6:J1005)` → cache `0`
- `J3` ×1 : `=COUNTIF(N6:N1005,"Refus*")` → cache `0`
- `M3` ×1 : `=COUNTIF(N6:N1005,"À contrôler")` → cache `0`
- `E6` ×1000 : `=IF(D6="","",IFERROR(INDEX(PRODUCTEURS!$C$6:$C$305,MATCH(D6,PRODUCTEURS!$B$6:$B$305,0)),"Code inconnu"))` → cache `None`
- `J6` ×1000 : `=IF(OR(H6="",I6=""),"",H6-I6)` → cache `None`
- `M6` ×1000 : `=IF(G6="","",IF(LEFT(G6,4)="Café",hum_cafe,hum_cacao))` → cache `None`
- `N6` ×1000 : `=IF(B6="","",IF(K6="","À contrôler",IF(K6>M6,"Refus / à reconditionner",IF(L6="Hors standard","Refus","Accepté"))))` → cache `None`
- `Q6` ×1000 : `=IF(OR(J6="",P6=""),"",J6*P6)` → cache `None`
- `R6` ×1000 : `=IF(D6="","",IFERROR(INDEX(PRODUCTEURS!$T$6:$T$305,MATCH(D6,PRODUCTEURS!$B$6:$B$305,0)),"Producteur inconnu"))` → cache `None`

### Premières lignes (échantillon)

- L2: B="LIVRAISONS — REGISTRE DES LOTS ET CONTRÔLE À L'ENTRÉE\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · B..."
- L3: B='LOTS' · D=`=COUNTA(B6:B1005)`→0 · E='KG NETS' · G=`=SUM(J6:J1005)`→0 · H='REFUSÉS' · J=`=COUNTIF(N6:N1005,"Refus*")`→0 · K='À CONTRÔLER' · M=`=COUNTIF(N6:N1005,"À contrôler")`→0
- L4: B="Une ligne = un lot reçu. Le poids net, le seuil d'humidité, la décision à l'entrée, le montant et le statut du produc..."
- L5: B='N° LOT' · C='DATE' · D='CODE PRODUCTEUR' · E='PRODUCTEUR' · F="PARCELLE D'ORIGINE" · G='PRODUIT' · H='POIDS BRUT (kg)' · I='TARE (kg)' · J='POIDS NET (kg)' · K='HUMIDITÉ (%)' · L='GRADE' · M='SEUIL HUMIDITÉ (%)' · N="DÉCISION À L'ENTRÉE" · O='MOTIF / OBSERVATION' · P="PRIX D'ACHAT (FCFA/kg)" · Q='MONTANT (FCFA)' · R='STATUT PRODUCTEUR' · S='SAISI PAR'
- L6: E=`=IF(D6="","",IFERROR(INDEX(PRODUCTEURS!$C$6:$C$305,MATCH(D6,PRODUCTEURS!$B$6:$B$305,0)),"Code inconnu"))`→None · J=`=IF(OR(H6="",I6=""),"",H6-I6)`→None · M=`=IF(G6="","",IF(LEFT(G6,4)="Café",hum_cafe,hum_cacao))`→None · N=`=IF(B6="","",IF(K6="","À contrôler",IF(K6>M6,"Refus / à reconditionner",IF(L6="Hors standard","Refus","Accepté"))))`→None · Q=`=IF(OR(J6="",P6=""),"",J6*P6)`→None · R=`=IF(D6="","",IFERROR(INDEX(PRODUCTEURS!$T$6:$T$305,MATCH(D6,PRODUCTEURS!$B$6:$B$305,0)),"Producteur inconnu"))`→None

## Feuille `COUTS`

- Dimensions : `B2:H505` (505 lignes × 8 colonnes)
- Volets figés : `D6`
- Cellules fusionnées : 2 plages

### Validations de données (2)

- `D6:D505` : type=list op=None f1=`=PRODUCTEURS!$B$6:$B$305` f2=`None`
- `E6:E505` : type=list op=None f1=`=PARAMETRES!$K$5:$K$34` f2=`None`

### Formules (3 motifs distincts)

- `D3` ×1 : `=COUNT(C6:C505)` → cache `0`
- `G3` ×1 : `=SUM(G6:G505)` → cache `0`
- `B6` ×500 : `=IF(C6="","","CO-"&TEXT(ROW()-5,"0000"))` → cache `None`

### Premières lignes (échantillon)

- L2: B="COÛTS — FRAIS RATTACHÉS AUX PRODUCTEURS (SACS, TRANSPORT, MAIN-D'ŒUVRE…)\nSOPROCACAM COOP-CA · Boulevard de la Liberté..."
- L3: B='LIGNES' · D=`=COUNT(C6:C505)`→0 · E='TOTAL (FCFA)' · G=`=SUM(G6:G505)`→0
- L4: B='Un coût rattaché à un producteur entre dans son coût de revient (feuille MARGES). Laisser le code vide pour un coût g...'
- L5: B='N°' · C='DATE' · D='CODE PRODUCTEUR (vide = coût général)' · E='CATÉGORIE' · F='LIBELLÉ' · G='MONTANT (FCFA)' · H='SAISI PAR'
- L6: B=`=IF(C6="","","CO-"&TEXT(ROW()-5,"0000"))`→None

## Feuille `MARGES`

- Dimensions : `B2:O306` (306 lignes × 15 colonnes)
- Volets figés : `D7`
- Cellules fusionnées : 2 plages

### Mises en forme conditionnelles (1)

- `O7:O306` : expression  ['O7="Rentable"']
- `O7:O306` : expression  ['O7="Marge faible"']
- `O7:O306` : expression  ['O7="Marge négative"']
- `O7:O306` : expression  ['O7="Aucune livraison"']

### Formules (23 motifs distincts)

- `E6` ×1 : `=SUM(E7:E306)` → cache `0`
- `F6` ×1 : `=SUM(F7:F306)` → cache `0`
- `G6` ×1 : `=SUM(G7:G306)` → cache `0`
- `H6` ×1 : `=SUM(H7:H306)` → cache `0`
- `I6` ×1 : `=IF(E6>0,F6/E6,"")` → cache `None`
- `J6` ×1 : `=IF(E6>0,H6/E6,"")` → cache `None`
- `L6` ×1 : `=SUM(L7:L306)` → cache `0`
- `M6` ×1 : `=SUM(M7:M306)` → cache `0`
- `N6` ×1 : `=IF(L6>0,M6/L6,"")` → cache `None`
- `B7` ×300 : `=IF(PRODUCTEURS!B6="","",PRODUCTEURS!B6)` → cache `None`
- `C7` ×300 : `=IF(B7="","",PRODUCTEURS!C6)` → cache `None`
- `D7` ×300 : `=IF(B7="","",PRODUCTEURS!I6&"")` → cache `None`
- `E7` ×300 : `=IF(B7="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B7,LIVRAISONS!$J$6:$J$1005))` → cache `None`
- `F7` ×300 : `=IF(B7="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B7,LIVRAISONS!$Q$6:$Q$1005))` → cache `None`
- `G7` ×300 : `=IF(B7="","",SUMIF(COUTS!$D$6:$D$505,B7,COUTS!$G$6:$G$505))` → cache `None`
- `H7` ×300 : `=IF(B7="","",F7+G7)` → cache `None`
- `I7` ×300 : `=IF(B7="","",IF(E7>0,F7/E7,""))` → cache `None`
- `J7` ×300 : `=IF(B7="","",IF(E7>0,H7/E7,""))` → cache `None`
- `K7` ×300 : `=IF(B7="","",IFERROR(INDEX(PARAMETRES!$C$26:$C$28,MATCH(D7,PARAMETRES!$B$26:$B$28,0)),0))` → cache `None`
- `L7` ×300 : `=IF(B7="","",E7*K7)` → cache `None`
- `M7` ×300 : `=IF(B7="","",L7-H7)` → cache `None`
- `N7` ×300 : `=IF(B7="","",IF(L7>0,M7/L7,""))` → cache `None`
- `O7` ×300 : `=IF(B7="","",IF(E7=0,"Aucune livraison",IF(M7<0,"Marge négative",IF(N7<seuil_marge,"Marge faible","Rentable"))))` → cache `None`

### Premières lignes (échantillon)

- L2: B='MARGES ET COÛT MOYEN PONDÉRÉ (CMP) PAR PRODUCTEUR\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 10...'
- L4: B='Feuille 100 % calculée : ne rien saisir. CMP = achats ÷ kg nets livrés. Coût de revient = achats + coûts rattachés. M...'
- L6: B='TOTAL' · C='PRODUCTEUR' · D='PRODUIT PRINCIPAL' · E=`=SUM(E7:E306)`→0 · F=`=SUM(F7:F306)`→0 · G=`=SUM(G7:G306)`→0 · H=`=SUM(H7:H306)`→0 · I=`=IF(E6>0,F6/E6,"")`→None · J=`=IF(E6>0,H6/E6,"")`→None · K='PRIX DE VENTE RÉF. (FCFA/kg)' · L=`=SUM(L7:L306)`→0 · M=`=SUM(M7:M306)`→0 · N=`=IF(L6>0,M6/L6,"")`→None · O='APPRÉCIATION'
- L7: B=`=IF(PRODUCTEURS!B6="","",PRODUCTEURS!B6)`→None · C=`=IF(B7="","",PRODUCTEURS!C6)`→None · D=`=IF(B7="","",PRODUCTEURS!I6&"")`→None · E=`=IF(B7="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B7,LIVRAISONS!$J$6:$J$1005))`→None · F=`=IF(B7="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B7,LIVRAISONS!$Q$6:$Q$1005))`→None · G=`=IF(B7="","",SUMIF(COUTS!$D$6:$D$505,B7,COUTS!$G$6:$G$505))`→None · H=`=IF(B7="","",F7+G7)`→None · I=`=IF(B7="","",IF(E7>0,F7/E7,""))`→None · J=`=IF(B7="","",IF(E7>0,H7/E7,""))`→None · K=`=IF(B7="","",IFERROR(INDEX(PARAMETRES!$C$26:$C$28,MATCH(D7,PARAMETRES!$B$26:$B$28,0)),0))`→None · L=`=IF(B7="","",E7*K7)`→None · M=`=IF(B7="","",L7-H7)`→None · N=`=IF(B7="","",IF(L7>0,M7/L7,""))`→None · O=`=IF(B7="","",IF(E7=0,"Aucune livraison",IF(M7<0,"Marge négative",IF(N7<seuil_marge,"Marge faible","Rentable"))))`→None
- L8: B=`=IF(PRODUCTEURS!B7="","",PRODUCTEURS!B7)`→None · C=`=IF(B8="","",PRODUCTEURS!C7)`→None · D=`=IF(B8="","",PRODUCTEURS!I7&"")`→None · E=`=IF(B8="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B8,LIVRAISONS!$J$6:$J$1005))`→None · F=`=IF(B8="","",SUMIF(LIVRAISONS!$D$6:$D$1005,B8,LIVRAISONS!$Q$6:$Q$1005))`→None · G=`=IF(B8="","",SUMIF(COUTS!$D$6:$D$505,B8,COUTS!$G$6:$G$505))`→None · H=`=IF(B8="","",F8+G8)`→None · I=`=IF(B8="","",IF(E8>0,F8/E8,""))`→None · J=`=IF(B8="","",IF(E8>0,H8/E8,""))`→None · K=`=IF(B8="","",IFERROR(INDEX(PARAMETRES!$C$26:$C$28,MATCH(D8,PARAMETRES!$B$26:$B$28,0)),0))`→None · L=`=IF(B8="","",E8*K8)`→None · M=`=IF(B8="","",L8-H8)`→None · N=`=IF(B8="","",IF(L8>0,M8/L8,""))`→None · O=`=IF(B8="","",IF(E8=0,"Aucune livraison",IF(M8<0,"Marge négative",IF(N8<seuil_marge,"Marge faible","Rentable"))))`→None

## Feuille `TABLEAU DE BORD`

- Dimensions : `B2:M50` (50 lignes × 13 colonnes)
- Cellules fusionnées : 33 plages

### Formules (24 motifs distincts)

- `B6` ×1 : `=COUNTA(PRODUCTEURS!B6:B305)` → cache `0`
- `E6` ×1 : `=SUM(PARCELLES!F6:F605)` → cache `0`
- `H6` ×1 : `=SUM(LIVRAISONS!J6:J1005)` → cache `0`
- `K6` ×1 : `=IF(MARGES!E6>0,MARGES!F6/MARGES!E6,0)` → cache `0`
- `B7` ×1 : `=COUNTIF(PRODUCTEURS!T6:T305,"Qualifié")&" qualifié(s) · "&IF(COUNTA(PRODUCTEURS!B6:B305)=0,0,ROUND(100*COUNTIF(PRODUCTEURS!T6:T305,"Qualifié")/COUNTA(PRODUCTEURS!B6:B305),0))&" %"` → cache `0 qualifié(s) · 0 %`
- `E7` ×1 : `=COUNTA(PARCELLES!B6:B605)&" parcelle(s) · "&COUNTIF(PARCELLES!I6:I605,"OK")&" géolocalisée(s)"` → cache `0 parcelle(s) · 0 géolocalisée(s)`
- `H7` ×1 : `=COUNTA(LIVRAISONS!B6:B1005)&" lot(s) reçu(s)"` → cache `0 lot(s) reçu(s)`
- `K7` ×1 : `="Coût de revient : "&TEXT(IF(MARGES!E6>0,MARGES!H6/MARGES!E6,0),"#,##0")&" FCFA/kg"` → cache `Coût de revient : 0 FCFA/kg`
- `B10` ×1 : `=IF(COUNTA(LIVRAISONS!B6:B1005)=0,0,COUNTIF(LIVRAISONS!N6:N1005,"Refus*")/COUNTA(LIVRAISONS!B6:B1005))` → cache `0`
- `E10` ×1 : `=MARGES!M6` → cache `0`
- `H10` ×1 : `=COUNT(JOURNAL!C6:C1005)` → cache `0`
- `K10` ×1 : `=COUNTIF(PRODUCTEURS!T6:T305,"À compléter")+COUNTIF(PRODUCTEURS!T6:T305,"Non qualifié")` → cache `0`
- `B11` ×1 : `=COUNTIF(LIVRAISONS!N6:N1005,"Refus*")&" refusé(s) sur "&COUNTA(LIVRAISONS!B6:B1005)` → cache `0 refusé(s) sur 0`
- `E11` ×1 : `="Taux de marge : "&TEXT(IF(MARGES!L6>0,MARGES!M6/MARGES!L6,0),"0.0%")` → cache `Taux de marge : 0.0%`
- `H11` ×1 : `=IF(COUNT(JOURNAL!C6:C1005)=0,"Aucune saisie","Dernière : "&TEXT(MAX(JOURNAL!C6:C1005),"dd/mm/yyyy"))` → cache `Aucune saisie`
- `K11` ×1 : `=COUNTIF(PRODUCTEURS!T6:T305,"Non qualifié")&" non qualifié(s)"` → cache `0 non qualifié(s)`
- `D14` ×1 : `=IF(COUNTIF(PRODUCTEURS!T6:T305,"Non qualifié")=0,"✔ Aucun producteur non qualifié",COUNTIF(PRODUCTEURS!T6:T305,"Non qualifié")&" producteur(s) non qualifié(s) — Compléter les fiches avant d'acheter")` → cache `✔ Aucun producteur non qualifié`
- `D15` ×1 : `=IF(COUNTIF(PARCELLES!I6:I605,"À géolocaliser")+COUNTIF(PARCELLES!I6:I605,"Hors Cameroun")=0,"✔ Toutes les parcelles sont géolocalisées",COUNTIF(PARCELLES!I6:I605,"À géolocaliser")+COUNTIF(PARCELLES!I6:I605,"Hors Cameroun")&" parcelle(s) sans GPS valide — Relever les coordonnées")` → cache `✔ Toutes les parcelles sont géolocalisées`
- `D16` ×1 : `=IF(COUNTIF(LIVRAISONS!N6:N1005,"Refus*")+COUNTIF(LIVRAISONS!N6:N1005,"À contrôler")=0,"✔ Aucun lot refusé ni à contrôler",COUNTIF(LIVRAISONS!N6:N1005,"Refus*")&" lot(s) refusé(s) · "&COUNTIF(LIVRAISONS!N6:N1005,"À contrôler")&" à contrôler — Traiter avant l'expédition")` → cache `✔ Aucun lot refusé ni à contrôler`
- `D17` ×1 : `=IF(COUNTIF(MARGES!O7:O306,"Marge négative")=0,"✔ Aucune marge négative",COUNTIF(MARGES!O7:O306,"Marge négative")&" producteur(s) à marge négative — Revoir prix d'achat et coûts")` → cache `✔ Aucune marge négative`
- `D18` ×1 : `=IF(JOURNAL!G3=0,"✔ Toutes les interventions sont cohérentes",JOURNAL!G3&" intervention(s) à vérifier (parcelle inconnue ou différente du producteur)")` → cache `✔ Toutes les interventions sont cohérentes`
- `C47` ×3 : `=COUNTIF(PRODUCTEURS!$T$6:$T$305,B47)` → cache `0`
- `F47` ×4 : `=COUNTIF(LIVRAISONS!$N$6:$N$1005,E47)` → cache `0`
- `I47` ×3 : `=SUMIF(LIVRAISONS!$G$6:$G$1005,H47,LIVRAISONS!$J$6:$J$1005)` → cache `0`

### Premières lignes (échantillon)

- L2: B='TABLEAU DE BORD — CAMPAGNE EN COURS\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél. : +2...'
- L4: B="── L'ESSENTIEL DE LA CAMPAGNE"
- L5: B='PRODUCTEURS ENREGISTRÉS' · E='SUPERFICIE CARTOGRAPHIÉE (ha)' · H='KG NETS LIVRÉS' · K="CMP D'ACHAT (FCFA / kg)"
- L6: B=`=COUNTA(PRODUCTEURS!B6:B305)`→0 · E=`=SUM(PARCELLES!F6:F605)`→0 · H=`=SUM(LIVRAISONS!J6:J1005)`→0 · K=`=IF(MARGES!E6>0,MARGES!F6/MARGES!E6,0)`→0
- L7: B=`=COUNTIF(PRODUCTEURS!T6:T305,"Qualifié")&" qualifié(s) · "&IF(COUNTA(PRODUCTEURS!B6:B305)=0,0,ROUND(100*COUNTIF(PRODUCTEURS!T6:T305,"Qualifié")/COUNTA(PRODUCTEURS!B6:B305),0))&" %"`→'0 qualifié(s) · 0 %' · E=`=COUNTA(PARCELLES!B6:B605)&" parcelle(s) · "&COUNTIF(PARCELLES!I6:I605,"OK")&" géolocalisée(s)"`→'0 parcelle(s) · 0 géolocalisée(s)' · H=`=COUNTA(LIVRAISONS!B6:B1005)&" lot(s) reçu(s)"`→'0 lot(s) reçu(s)' · K=`="Coût de revient : "&TEXT(IF(MARGES!E6>0,MARGES!H6/MARGES!E6,0),"#,##0")&" FCFA/kg"`→'Coût de revient : 0 FCFA/kg'

## Feuille `GUIDE`

- Dimensions : `B2:C31` (31 lignes × 3 colonnes)
- Cellules fusionnées : 6 plages

### Premières lignes (échantillon)

- L2: B='GUIDE — FICHES QUALITÉ & TRAÇABILITÉ\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél. : +...'
- L4: B='LES SOLUTIONS NUMÉRIQUES DE SOPROCACAM'
- L5: B='Application de fiches (ce classeur)' · C='Qualification des producteurs, cartographie des parcelles, journal du champ, registre des lots, coûts et marges. Aucu...'
- L6: B='Tableau de bord (BI)' · C='Feuille TABLEAU DE BORD : chiffres clés, alertes et graphiques de campagne, mis à jour automatiquement.'
- L7: B='Logiciel de gestion' · C='Le Progiciel de gestion des achats bord-champ SOPROCACAM gère les pesées, paiements, avances, fonds pisteurs, ventes ...'
