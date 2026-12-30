# Inventaire — `PROGICIEL_SOPROCACAM_ACHATS_BORD_CHAMP_DEMO.xlsx`

## Feuille `ACCUEIL`

- Dimensions : `A1:I32` (32 lignes × 9 colonnes)
- Cellules fusionnées : 9 plages

### Mises en forme conditionnelles (6)

- `F6` : expression  ['AND(ISNUMBER($F$6),$F$6<0)']
- `H6` : expression  ['AND(ISNUMBER($H$6),$H$6<0)']
- `F11:F18` : expression  ['AND(ISNUMBER($F11),$F11<0)']
- `H11:H18` : expression  ['AND(ISNUMBER($H11),$H11<0)']
- `F19` : expression  ['AND(ISNUMBER($F$19),$F$19<0)']
- `H19` : expression  ['AND(ISNUMBER($H$19),$H$19<0)']

### Formules (22 motifs distincts)

- `B2` ×1 : `=IF(PARAMETRES!D5="","VOTRE ENTREPRISE",PARAMETRES!D5)&CHAR(10)&"ACCUEIL · "&CHOOSE(PARAMETRES!D11,"Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre")&" "&PARAMETRES!D10` → cache `SOPROCACAM COOP-CA
ACCUEIL · Octobre 2026`
- `B3` ×1 : `="  📅 Affichage : "&CHOOSE(PARAMETRES!D11,"Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre")&" "&PARAMETRES!D10&"   ·   pour changer de mois ou d'année : cases jaunes du TABLEAU DE BORD ▸"` → cache `  📅 Affichage : Octobre 2026   ·   pour changer de mois ou d'année : cases jaunes du TABLEAU DE BORD ▸`
- `D5` ×1 : `="⏳ RESTE À PAYER ("&PARAMETRES!$D$12&")"` → cache `⏳ RESTE À PAYER (FCFA)`
- `F5` ×1 : `="🔁 AVANCES À RECOUVRER ("&PARAMETRES!$D$12&")"` → cache `🔁 AVANCES À RECOUVRER (FCFA)`
- `H5` ×1 : `="📈 RÉSULTAT DU MOIS ("&PARAMETRES!$D$12&")"` → cache `📈 RÉSULTAT DU MOIS (FCFA)`
- `B6` ×1 : `='TABLEAU DE BORD'!$C$5` → cache `7672.5`
- `D6` ×2 : `='TABLEAU DE BORD'!$F$6` → cache `4008850`
- `H6` ×1 : `='TABLEAU DE BORD'!$L$5` → cache `974665`
- `B7` ×1 : `="Pesées : "&TEXT('TABLEAU DE BORD'!$C$6,"0")` → cache `Pesées : 13`
- `D7` ×1 : `=IF('TABLEAU DE BORD'!$F$6>0,"À régler aux producteurs","Rien à payer")` → cache `À régler aux producteurs`
- `F7` ×1 : `="Plafond dépassé : "&TEXT('TABLEAU DE BORD'!$P$48,"0")&" producteur(s)"` → cache `Plafond dépassé : 1 producteur(s)`
- `H7` ×1 : `="Stock : "&FIXED('TABLEAU DE BORD'!$I$5,0)&" kg"` → cache `Stock : 729 kg`
- `F10` ×1 : `="FONDS NETS REMIS ("&PARAMETRES!$D$12&")"` → cache `FONDS NETS REMIS (FCFA)`
- `H10` ×1 : `="RESTE À JUSTIFIER ("&PARAMETRES!$D$12&")"` → cache `RESTE À JUSTIFIER (FCFA)`
- `B11` ×8 : `='TABLEAU DE BORD'!$T$21` → cache `TRAORÉ Ibrahim`
- `D11` ×8 : `='TABLEAU DE BORD'!$U$21` → cache `1995.5`
- `F11` ×8 : `=IF('TABLEAU DE BORD'!$T$21="","",'TABLEAU DE BORD'!$V$21-'TABLEAU DE BORD'!$W$21)` → cache `1000000`
- `H11` ×8 : `='TABLEAU DE BORD'!$Z$21` → cache `158615`
- `D19` ×1 : `=SUM(D11:D18)` → cache `7672.5`
- `F19` ×1 : `=SUM(F11:F18)` → cache `4150000`
- `H19` ×1 : `=SUM(H11:H18)` → cache `621615`
- `C22` ×3 : `='TABLEAU DE BORD'!$D$12` → cache `⚠️ 1 pesée(s) payée(s) sous le prix plancher ce mois — Vérifier avant de régler le producteur`

### Premières lignes (échantillon)

- L2: B=`=IF(PARAMETRES!D5="","VOTRE ENTREPRISE",PARAMETRES!D5)&CHAR(10)&"ACCUEIL · "&CHOOSE(PARAMETRES!D11,"Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre")&" "&PARAMETRES!D10`→'SOPROCACAM COOP-CA\nACCUEIL · Octobre 2026'
- L3: B=`="  📅 Affichage : "&CHOOSE(PARAMETRES!D11,"Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre")&" "&PARAMETRES!D10&"   ·   pour changer de mois ou d'année : cases jaunes du TABLEAU DE BORD ▸"`→"  📅 Affichage : Octobre 2026   ·   pour changer de mois ou d'année : cases jaunes du TABLEAU DE BORD ▸"
- L4: B="── L'ESSENTIEL DU MOIS"
- L5: B='⚖️ KG ACHETÉS (MOIS)' · D=`="⏳ RESTE À PAYER ("&PARAMETRES!$D$12&")"`→'⏳ RESTE À PAYER (FCFA)' · F=`="🔁 AVANCES À RECOUVRER ("&PARAMETRES!$D$12&")"`→'🔁 AVANCES À RECOUVRER (FCFA)' · H=`="📈 RÉSULTAT DU MOIS ("&PARAMETRES!$D$12&")"`→'📈 RÉSULTAT DU MOIS (FCFA)'
- L6: B=`='TABLEAU DE BORD'!$C$5`→7672.5 · D=`='TABLEAU DE BORD'!$F$6`→4008850 · F=`='TABLEAU DE BORD'!$F$8`→280000 · H=`='TABLEAU DE BORD'!$L$5`→974665

## Feuille `PARAMETRES`

- Dimensions : `A1:M61` (61 lignes × 13 colonnes)
- Cellules fusionnées : 15 plages

### Validations de données (2)

- `L5:L22` : type=list op=between f1=`"Mobile Money,Espèces,Carte / Banque,Autre"` f2=`0`
- `J43:J58` : type=whole op=between f1=`2000` f2=`2100`

### Formules (8 motifs distincts)

- `F5` ×1 : `="Objectif d'achat du mois (kg)"` → cache `Objectif d'achat du mois (kg)`
- `F6` ×1 : `="Plafond d'avance par producteur ("&PARAMETRES!$D$12&")"` → cache `Plafond d'avance par producteur (FCFA)`
- `F7` ×1 : `="Seuil de reste à justifier par pisteur ("&PARAMETRES!$D$12&")"` → cache `Seuil de reste à justifier par pisteur (FCFA)`
- `D10` ×1 : `=IF(ISNUMBER('TABLEAU DE BORD'!$I$2),'TABLEAU DE BORD'!$I$2,YEAR(TODAY()))` → cache `2026`
- `D11` ×1 : `=IFERROR(MATCH('TABLEAU DE BORD'!$K$2,PARAMETRES!$J$29:$J$40,0),MONTH(TODAY()))` → cache `10`
- `D13` ×1 : `=DATE($D$10,$D$11,1)` → cache `2026-10-01 00:00:00`
- `D14` ×1 : `=EOMONTH($D$13,0)` → cache `2026-10-31 00:00:00`
- `B19` ×1 : `="D — PRODUITS & PRIX PLANCHER ("&PARAMETRES!$D$12&" / kg)"` → cache `D — PRODUITS & PRIX PLANCHER (FCFA / kg)`

### Premières lignes (échantillon)

- L2: B='PARAMÈTRES — ACHATS BORD-CHAMP\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél. : +237 67...'
- L4: B='A — MON ACHAT BORD-CHAMP' · F='B — OBJECTIFS & SEUILS' · J='C — MOYENS DE PAIEMENT'
- L5: B='Nom de la structure' · D='SOPROCACAM COOP-CA' · F=`="Objectif d'achat du mois (kg)"`→"Objectif d'achat du mois (kg)" · H=10000 · J='Espèces' · L='Espèces'
- L6: B='Responsable' · D='La Direction' · F=`="Plafond d'avance par producteur ("&PARAMETRES!$D$12&")"`→"Plafond d'avance par producteur (FCFA)" · H=150000 · J='Orange Money' · L='Mobile Money'
- L7: B='Ville' · D='Douala' · F=`="Seuil de reste à justifier par pisteur ("&PARAMETRES!$D$12&")"`→'Seuil de reste à justifier par pisteur (FCFA)' · H=250000 · J='MTN MoMo' · L='Mobile Money'

## Feuille `PRODUCTEURS`

- Dimensions : `A1:R306` (306 lignes × 18 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Validations de données (1)

- `G7:G306` : type=list op=between f1=`PARAMETRES!$F$11:$F$18` f2=`0`

### Mises en forme conditionnelles (9)

- `L7:L306` : expression  ['AND(ISNUMBER($L7),$L7<0)']
- `N7:N306` : expression  ['AND(ISNUMBER($N7),$N7<0)']
- `O7:O306` : expression  ['AND(ISNUMBER($O7),$O7<0)']
- `L6` : expression  ['AND(ISNUMBER($L$6),$L$6<0)']
- `N6` : expression  ['AND(ISNUMBER($N$6),$N$6<0)']
- `O6` : expression  ['AND(ISNUMBER($O$6),$O$6<0)']
- `P7:P306` : expression  ['OR($P7="Soldé")']
- `P7:P306` : expression  ['OR($P7="À payer",$P7="Avance en cours")']
- `P7:P306` : expression  ['OR($P7="Plafond dépassé",$P7="Trop payé")']
- `Q7:Q306` : expression  ['OR($Q7="OK")']
- `Q7:Q306` : expression  ['OR($Q7="À compléter")']
- `Q7:Q306` : expression  ['OR($Q7="Code en double",$Q7="Montant invalide")']
- `B7:Q306` : expression  ['ISEVEN(ROW())']

### Formules (31 motifs distincts)

- `C3` ×1 : `=IFERROR(COUNTA(B7:B306),0)` → cache `10`
- `D3` ×1 : `="⏳ RESTE À PAYER"` → cache `⏳ RESTE À PAYER`
- `E3` ×1 : `=IFERROR(SUMIFS(O7:O306,O7:O306,">0"),0)` → cache `4008850`
- `G3` ×1 : `=IFERROR(SUMIFS(N7:N306,N7:N306,">0"),0)` → cache `280000`
- `I3` ×1 : `=IFERROR(COUNTIF(P7:P306,"Plafond dépassé"),0)` → cache `1`
- `K3` ×1 : `=IFERROR(COUNTIF($Q$7:$Q$306,"À compléter")+COUNTIF($Q$7:$Q$306,"Code en double")+COUNTIF($Q$7:$Q$306,"Montant invalide")+COUNTIFS($B$7:$B$306,"<>",$Q$7:$Q$306,""),0)` → cache `0`
- `J5` ×1 : `="VALEUR ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `VALEUR ⚙
(FCFA)`
- `K5` ×1 : `="PAYÉ"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `PAYÉ
(FCFA) ⚙`
- `L5` ×1 : `="AVANCES"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `AVANCES
(FCFA) ⚙`
- `M5` ×1 : `="RETENUES"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `RETENUES
(FCFA) ⚙`
- `N5` ×1 : `="AVANCE À"&CHAR(10)&"RECOUVRER ⚙"` → cache `AVANCE À
RECOUVRER ⚙`
- `O5` ×1 : `="RESTE À"&CHAR(10)&"PAYER ⚙"` → cache `RESTE À
PAYER ⚙`
- `B6` ×1 : `="TOTAL"` → cache `TOTAL`
- `C6` ×1 : `=COUNTA($B$7:$B$306)&IF(COUNTA($B$7:$B$306)>1," producteurs"," producteur")` → cache `10 producteurs`
- `D6` ×7 : `=""` → cache `None`
- `I6` ×1 : `=SUM($I$7:$I$306)` → cache `8628.5`
- `J6` ×1 : `=SUM($J$7:$J$306)` → cache `9229235`
- `K6` ×1 : `=SUM($K$7:$K$306)` → cache `5065385`
- `L6` ×1 : `=SUM($L$7:$L$306)` → cache `435000`
- `M6` ×1 : `=SUM($M$7:$M$306)` → cache `155000`
- `N6` ×1 : `=SUM($N$7:$N$306)` → cache `280000`
- `O6` ×1 : `=SUM($O$7:$O$306)` → cache `4008850`
- `I7` ×300 : `=IF($B7="","",IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$D$7:$D$1006,$B7,PESEES!$R$7:$R$1006,"OK"),0))` → cache `1593`
- `J7` ×300 : `=IF($B7="","",IFERROR(SUMIFS(PESEES!$N$7:$N$1006,PESEES!$D$7:$D$1006,$B7,PESEES!$R$7:$R$1006,"OK"),0))` → cache `637200`
- `K7` ×300 : `=IF($B7="","",IFERROR(SUMIFS(PAIEMENTS!$G$7:$G$1006,PAIEMENTS!$E$7:$E$1006,$B7,PAIEMENTS!$M$7:$M$1006,"OK"),0))` → cache `332400`
- `L7` ×300 : `=IF($B7="","",IFERROR(SUMIFS(AVANCES!$F$7:$F$406,AVANCES!$D$7:$D$406,$B7,AVANCES!$K$7:$K$406,"OK"),0))` → cache `50000`
- `M7` ×300 : `=IF($B7="","",IFERROR(SUMIFS(PAIEMENTS!$H$7:$H$1006,PAIEMENTS!$E$7:$E$1006,$B7,PAIEMENTS!$M$7:$M$1006,"OK"),0))` → cache `50000`
- `N7` ×300 : `=IF($B7="","",$L7-$M7)` → cache `0`
- `O7` ×300 : `=IF($B7="","",$J7-$K7-$M7)` → cache `254800`
- `P7` ×300 : `=IF($B7="","",IF(NOT(ISNUMBER($O7)),"",IF($O7<0,"Trop payé",IF(AND(N(PARAMETRES!$H$6)>0,$N7>N(PARAMETRES!$H$6)),"Plafond dépassé",IF($O7>0,"À payer",IF($N7>0,"Avance en cours","Soldé"))))))` → cache `À payer`
- `Q7` ×300 : `=IF(COUNTA($B7,$C7)=0,"",IF(OR($B7="",$C7=""),"À compléter",IF(NOT(ISNUMBER($O7)),"Montant invalide",IF(COUNTIF($B$7:$B$306,$B7)>1,"Code en double","OK"))))` → cache `OK`

### Premières lignes (échantillon)

- L2: B='PRODUCTEURS — FICHE ET COMPTE DE CHAQUE PLANTEUR\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 103...'
- L3: B='👥 PRODUCTEURS' · C=`=IFERROR(COUNTA(B7:B306),0)`→10 · D=`="⏳ RESTE À PAYER"`→'⏳ RESTE À PAYER' · E=`=IFERROR(SUMIFS(O7:O306,O7:O306,">0"),0)`→4008850 · F='🔁 À RECOUVRER' · G=`=IFERROR(SUMIFS(N7:N306,N7:N306,">0"),0)`→280000 · H='⚠️ PLAFOND' · I=`=IFERROR(COUNTIF(P7:P306,"Plafond dépassé"),0)`→1 · J='⚠️ À CORRIGER' · K=`=IFERROR(COUNTIF($Q$7:$Q$306,"À compléter")+COUNTIF($Q$7:$Q$306,"Code en double")+COUNTIF($Q$7:$Q$306,"Montant invalide")+COUNTIFS($B$7:$B$306,"<>",$Q$7:$Q$306,""),0)`→0
- L4: B='  Un producteur = une ligne, code unique (ex. PR-001). Kg, valeur, payé, avances et reste à payer se calculent depuis...'
- L5: B='CODE' · C='NOM & PRÉNOMS' · D='VILLAGE / ZONE' · E='TÉLÉPHONE' · F='N° CARTE / PIÈCE' · G='PISTEUR' · H='GROUPEMENT' · I='KG\nLIVRÉS ⚙' · J=`="VALEUR ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'VALEUR ⚙\n(FCFA)' · K=`="PAYÉ"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'PAYÉ\n(FCFA) ⚙' · L=`="AVANCES"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'AVANCES\n(FCFA) ⚙' · M=`="RETENUES"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'RETENUES\n(FCFA) ⚙' · N=`="AVANCE À"&CHAR(10)&"RECOUVRER ⚙"`→'AVANCE À\nRECOUVRER ⚙' · O=`="RESTE À"&CHAR(10)&"PAYER ⚙"`→'RESTE À\nPAYER ⚙' · P='STATUT ⚙' · Q='CONTRÔLE ⚙'
- L6: B=`="TOTAL"`→'TOTAL' · C=`=COUNTA($B$7:$B$306)&IF(COUNTA($B$7:$B$306)>1," producteurs"," producteur")`→'10 producteurs' · D=`=""`→None · E=`=""`→None · F=`=""`→None · G=`=""`→None · H=`=""`→None · I=`=SUM($I$7:$I$306)`→8628.5 · J=`=SUM($J$7:$J$306)`→9229235 · K=`=SUM($K$7:$K$306)`→5065385 · L=`=SUM($L$7:$L$306)`→435000 · M=`=SUM($M$7:$M$306)`→155000 · N=`=SUM($N$7:$N$306)`→280000 · O=`=SUM($O$7:$O$306)`→4008850 · P=`=""`→None · Q=`=""`→None

## Feuille `PESEES`

- Dimensions : `A1:S1006` (1006 lignes × 19 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Validations de données (3)

- `D7:D1006` : type=list op=between f1=`PRODUCTEURS!$B$7:$B$306` f2=`0`
- `F7:F1006` : type=list op=between f1=`PARAMETRES!$B$20:$B$25` f2=`0`
- `G7:G1006` : type=list op=between f1=`PARAMETRES!$F$11:$F$18` f2=`0`

### Mises en forme conditionnelles (6)

- `M7:M1006` : expression  ['AND(ISNUMBER($M7),$M7<0)']
- `P7:P1006` : expression  ['AND(ISNUMBER($P7),$P7<0)']
- `P6` : expression  ['AND(ISNUMBER($P$6),$P$6<0)']
- `Q7:Q1006` : expression  ['OR($Q7="Payée")']
- `Q7:Q1006` : expression  ['OR($Q7="Partielle",$Q7="À compléter")']
- `Q7:Q1006` : expression  ['OR($Q7="Non payée",$Q7="Trop payée",$Q7="Montant invalide",$Q7="Date invalide")']
- `R7:R1006` : expression  ['OR($R7="OK")']
- `R7:R1006` : expression  ['OR($R7="À compléter")']
- `R7:R1006` : expression  ['OR($R7="Date invalide",$R7="Montant invalide",$R7="Code inconnu",$R7="Produit inconnu")']
- `B7:R1006` : expression  ['ISEVEN(ROW())']

### Formules (28 motifs distincts)

- `C3` ×1 : `=IFERROR(SUMIFS(K7:K1006,R7:R1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)` → cache `7672.5`
- `E3` ×1 : `=IFERROR(COUNTIFS(D7:D1006,"<>",R7:R1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)` → cache `13`
- `G3` ×1 : `=IFERROR(COUNTIFS(M7:M1006,"<0",R7:R1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)` → cache `1`
- `I3` ×1 : `=IFERROR(SUMIFS(P7:P1006,R7:R1006,"OK",P7:P1006,">0"),0)` → cache `4008850`
- `K3` ×1 : `=IFERROR(COUNTIF($R$7:$R$1006,"À compléter")+COUNTIF($R$7:$R$1006,"Montant invalide")+COUNTIF($R$7:$R$1006,"Date invalide")+COUNTIF($R$7:$R$1006,"Code inconnu")+COUNTIF($R$7:$R$1006,"Produit inconnu")+COUNTIFS($D$7:$D$1006,"<>",$R$7:$R$1006,""),0)` → cache `0`
- `L5` ×1 : `="PRIX PAYÉ"&CHAR(10)&"("&PARAMETRES!$D$12&" / kg)"` → cache `PRIX PAYÉ
(FCFA / kg)`
- `N5` ×1 : `="MONTANT DÛ"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `MONTANT DÛ
(FCFA) ⚙`
- `O5` ×1 : `="RÉGLÉ"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `RÉGLÉ
(FCFA) ⚙`
- `P5` ×1 : `="RESTE À PAYER"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `RESTE À PAYER
(FCFA) ⚙`
- `B6` ×1 : `="TOTAL"` → cache `TOTAL`
- `C6` ×1 : `=COUNTA($D$7:$D$1006)&IF(COUNTA($D$7:$D$1006)>1," pesées"," pesée")` → cache `14 pesées`
- `D6` ×8 : `=""` → cache `None`
- `H6` ×1 : `=SUM($H$7:$H$1006)` → cache `108`
- `I6` ×1 : `=SUM($I$7:$I$1006)` → cache `8682.5`
- `J6` ×1 : `=SUM($J$7:$J$1006)` → cache `54`
- `K6` ×1 : `=SUMIFS($K$7:$K$1006,$R$7:$R$1006,"OK")` → cache `8628.5`
- `N6` ×1 : `=SUMIFS($N$7:$N$1006,$R$7:$R$1006,"OK")` → cache `9229235`
- `O6` ×1 : `=SUMIFS($O$7:$O$1006,$R$7:$R$1006,"OK")` → cache `5220385`
- `P6` ×1 : `=SUMIFS($P$7:$P$1006,$R$7:$R$1006,"OK")` → cache `4008850`
- `B7` ×1000 : `=IF($D7="","","PE-"&TEXT(ROW()-6,"0000"))` → cache `PE-0001`
- `E7` ×1000 : `=IF($D7="","",IFERROR(INDEX(PRODUCTEURS!$C$7:$C$306,MATCH($D7,PRODUCTEURS!$B$7:$B$306,0)),"Code inconnu"))` → cache `KONÉ Mamadou`
- `K7` ×1000 : `=IF($D7="","",IF(AND(ISNUMBER($I7),OR($J7="",ISNUMBER($J7))),$I7-N($J7),""))` → cache `956`
- `M7` ×1000 : `=IF($D7="","",IFERROR(IF(AND(ISNUMBER($L7),ISNUMBER(INDEX(PARAMETRES!$D$20:$D$25,MATCH($F7,PARAMETRES!$B$20:$B$25,0))),INDEX(PARAMETRES!$D$20:$D$25,MATCH($F7,PARAMETRES!$B$20:$B$25,0))>0),$L7-INDEX(PARAMETRES!$D$20:$D$25,MATCH($F7,PARAMETRES!$B$20:$B$25,0)),""),""))` → cache `0`
- `N7` ×1000 : `=IF($D7="","",IF(AND(ISNUMBER($K7),ISNUMBER($L7)),ROUND($K7*$L7,0),""))` → cache `382400`
- `O7` ×1000 : `=IF($D7="","",SUMIFS(PAIEMENTS!$G$7:$G$1006,PAIEMENTS!$D$7:$D$1006,$B7,PAIEMENTS!$M$7:$M$1006,"OK")+SUMIFS(PAIEMENTS!$H$7:$H$1006,PAIEMENTS!$D$7:$D$1006,$B7,PAIEMENTS!$M$7:$M$1006,"OK"))` → cache `382400`
- `P7` ×1000 : `=IF($D7="","",IF(ISNUMBER($N7),$N7-$O7,""))` → cache `0`
- `Q7` ×1000 : `=IF($D7="","",IF(NOT(ISNUMBER($N7)),$R7,IF($P7<0,"Trop payée",IF($P7=0,"Payée",IF($O7>0,"Partielle","Non payée")))))` → cache `Payée`
- `R7` ×1000 : `=IF(COUNTA($C7,$D7,$F7,$I7,$L7)=0,"",IF(OR($C7="",$D7="",$F7="",$I7="",$L7=""),"À compléter",IF(NOT(ISNUMBER($C7)),"Date invalide",IF(OR(NOT(ISNUMBER($I7)),NOT(ISNUMBER($L7)),AND($J7<>"",NOT(ISNUMBER($J7))),AND($H7<>"",NOT(ISNUMBER($H7)))),"Montant invalide",IF(N($J7)>$I7,"Montant invalide",IF($E7="Code inconnu","Code inconnu",IF(ISERROR(MATCH($F7,PARAMETRES!$B$20:$B$25,0)),"Produit inconnu","OK")))))))` → cache `OK`

### Premières lignes (échantillon)

- L2: B='PESÉES — ACHATS AUX PRODUCTEURS (BORD-CHAMP)\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · ...'
- L3: B='⚖️ KG MOIS' · C=`=IFERROR(SUMIFS(K7:K1006,R7:R1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)`→7672.5 · D='🧾 PESÉES' · E=`=IFERROR(COUNTIFS(D7:D1006,"<>",R7:R1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)`→13 · F='⚠️ < PLANCHER' · G=`=IFERROR(COUNTIFS(M7:M1006,"<0",R7:R1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)`→1 · H='⏳ À PAYER' · I=`=IFERROR(SUMIFS(P7:P1006,R7:R1006,"OK",P7:P1006,">0"),0)`→4008850 · J='⚠️ À CORRIGER' · K=`=IFERROR(COUNTIF($R$7:$R$1006,"À compléter")+COUNTIF($R$7:$R$1006,"Montant invalide")+COUNTIF($R$7:$R$1006,"Date invalide")+COUNTIF($R$7:$R$1006,"Code inconnu")+COUNTIF($R$7:$R$1006,"Produit inconnu")+COUNTIFS($D$7:$D$1006,"<>",$R$7:$R$1006,""),0)`→0
- L4: B='  Une pesée = une ligne : choisis le code producteur, le produit, le poids brut, la tare et le prix payé au kg. Net, ...'
- L5: B='N° PESÉE ⚙' · C='DATE' · D='CODE\nPRODUCTEUR' · E='PRODUCTEUR ⚙' · F='PRODUIT' · G='PISTEUR' · H='SACS' · I='POIDS\nBRUT (kg)' · J='TARE\n(kg)' · K='POIDS\nNET (kg) ⚙' · L=`="PRIX PAYÉ"&CHAR(10)&"("&PARAMETRES!$D$12&" / kg)"`→'PRIX PAYÉ\n(FCFA / kg)' · M='ÉCART/kg\nPLANCHER ⚙' · N=`="MONTANT DÛ"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'MONTANT DÛ\n(FCFA) ⚙' · O=`="RÉGLÉ"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'RÉGLÉ\n(FCFA) ⚙' · P=`="RESTE À PAYER"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'RESTE À PAYER\n(FCFA) ⚙' · Q='STATUT ⚙' · R='CONTRÔLE ⚙'
- L6: B=`="TOTAL"`→'TOTAL' · C=`=COUNTA($D$7:$D$1006)&IF(COUNTA($D$7:$D$1006)>1," pesées"," pesée")`→'14 pesées' · D=`=""`→None · E=`=""`→None · F=`=""`→None · G=`=""`→None · H=`=SUM($H$7:$H$1006)`→108 · I=`=SUM($I$7:$I$1006)`→8682.5 · J=`=SUM($J$7:$J$1006)`→54 · K=`=SUMIFS($K$7:$K$1006,$R$7:$R$1006,"OK")`→8628.5 · L=`=""`→None · M=`=""`→None · N=`=SUMIFS($N$7:$N$1006,$R$7:$R$1006,"OK")`→9229235 · O=`=SUMIFS($O$7:$O$1006,$R$7:$R$1006,"OK")`→5220385 · P=`=SUMIFS($P$7:$P$1006,$R$7:$R$1006,"OK")`→4008850 · Q=`=""`→None · R=`=""`→None

## Feuille `PAIEMENTS`

- Dimensions : `A1:N1006` (1006 lignes × 14 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Validations de données (3)

- `D7:D1006` : type=list op=between f1=`PESEES!$B$7:$B$1006` f2=`0`
- `I7:I1006` : type=list op=between f1=`PARAMETRES!$J$5:$J$22` f2=`0`
- `K7:K1006` : type=list op=between f1=`PARAMETRES!$F$11:$F$18` f2=`0`

### Mises en forme conditionnelles (2)

- `M7:M1006` : expression  ['OR($M7="OK")']
- `M7:M1006` : expression  ['OR($M7="À compléter")']
- `M7:M1006` : expression  ['OR($M7="Date invalide",$M7="Montant invalide",$M7="Pesée inconnue")']
- `B7:M1006` : expression  ['ISEVEN(ROW())']

### Formules (16 motifs distincts)

- `C3` ×1 : `=IFERROR(SUMIFS(G7:G1006,M7:M1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)` → cache `4732985`
- `E3` ×1 : `=IFERROR(SUMIFS(H7:H1006,M7:M1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)` → cache `105000`
- `G3` ×1 : `=IFERROR(SUMIFS('TABLEAU DE BORD'!R21:R38,'TABLEAU DE BORD'!Q21:Q38,"Mobile Money"),0)` → cache `7`
- `I3` ×1 : `=IFERROR(COUNTIF($M$7:$M$1006,"À compléter")+COUNTIF($M$7:$M$1006,"Montant invalide")+COUNTIF($M$7:$M$1006,"Date invalide")+COUNTIF($M$7:$M$1006,"Pesée inconnue")+COUNTIFS($D$7:$D$1006,"<>",$M$7:$M$1006,""),0)` → cache `0`
- `G5` ×1 : `="MONTANT PAYÉ"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `MONTANT PAYÉ
(FCFA)`
- `H5` ×1 : `="RETENUE AVANCE"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `RETENUE AVANCE
(FCFA)`
- `B6` ×1 : `="TOTAL"` → cache `TOTAL`
- `C6` ×1 : `=COUNTA($D$7:$D$1006)&IF(COUNTA($D$7:$D$1006)>1," règlements"," règlement")` → cache `11 règlements`
- `D6` ×8 : `=""` → cache `None`
- `G6` ×1 : `=SUMIFS($G$7:$G$1006,$M$7:$M$1006,"OK")` → cache `5065385`
- `H6` ×1 : `=SUMIFS($H$7:$H$1006,$M$7:$M$1006,"OK")` → cache `155000`
- `B7` ×1000 : `=IF($D7="","","RG-"&TEXT(ROW()-6,"0000"))` → cache `RG-0001`
- `E7` ×1000 : `=IF($D7="","",IFERROR(INDEX(PESEES!$D$7:$D$1006,MATCH($D7,PESEES!$B$7:$B$1006,0)),"Pesée inconnue"))` → cache `PR-004`
- `F7` ×1000 : `=IF($D7="","",IFERROR(INDEX(PESEES!$E$7:$E$1006,MATCH($D7,PESEES!$B$7:$B$1006,0)),"Pesée inconnue"))` → cache `YAO Konan`
- `L7` ×1000 : `=IF($D7="","",$D7&"/"&COUNTIF($D$7:$D7,$D7))` → cache `PE-0002/1`
- `M7` ×1000 : `=IF(COUNTA($C7,$D7,$G7,$H7)=0,"",IF(OR($C7="",$D7="",AND($G7="",$H7=""),AND(N($G7)<>0,$I7="")),"À compléter",IF(NOT(ISNUMBER($C7)),"Date invalide",IF(OR(AND($G7<>"",NOT(ISNUMBER($G7))),AND($H7<>"",NOT(ISNUMBER($H7)))),"Montant invalide",IF($F7="Pesée inconnue","Pesée inconnue","OK")))))` → cache `OK`

### Premières lignes (échantillon)

- L2: B='PAIEMENTS — RÈGLEMENTS AUX PRODUCTEURS\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél. :...'
- L3: B='💸 PAYÉ MOIS' · C=`=IFERROR(SUMIFS(G7:G1006,M7:M1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)`→4732985 · D='🔁 RETENUES' · E=`=IFERROR(SUMIFS(H7:H1006,M7:M1006,"OK",C7:C1006,">="&PARAMETRES!$D$13,C7:C1006,"<="&PARAMETRES!$D$14),0)`→105000 · F='📱 MOBILE (nb)' · G=`=IFERROR(SUMIFS('TABLEAU DE BORD'!R21:R38,'TABLEAU DE BORD'!Q21:Q38,"Mobile Money"),0)`→7 · H='⚠️ À CORRIGER' · I=`=IFERROR(COUNTIF($M$7:$M$1006,"À compléter")+COUNTIF($M$7:$M$1006,"Montant invalide")+COUNTIF($M$7:$M$1006,"Date invalide")+COUNTIF($M$7:$M$1006,"Pesée inconnue")+COUNTIFS($D$7:$D$1006,"<>",$M$7:$M$1006,""),0)`→0
- L4: B="  Un règlement = une ligne rattachée à une pesée. « Retenue avance » = part de l'avance récupérée sur cette pesée. No..."
- L5: B='N° RÈGLEMENT ⚙' · C='DATE' · D='N° PESÉE' · E='CODE ⚙' · F='PRODUCTEUR ⚙' · G=`="MONTANT PAYÉ"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'MONTANT PAYÉ\n(FCFA)' · H=`="RETENUE AVANCE"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'RETENUE AVANCE\n(FCFA)' · I='MODE DE\nPAIEMENT' · J='N° TRANSACTION' · K='PAYÉ PAR\n(pisteur)' · L='CLÉ ⚙' · M='CONTRÔLE ⚙'
- L6: B=`="TOTAL"`→'TOTAL' · C=`=COUNTA($D$7:$D$1006)&IF(COUNTA($D$7:$D$1006)>1," règlements"," règlement")`→'11 règlements' · D=`=""`→None · E=`=""`→None · F=`=""`→None · G=`=SUMIFS($G$7:$G$1006,$M$7:$M$1006,"OK")`→5065385 · H=`=SUMIFS($H$7:$H$1006,$M$7:$M$1006,"OK")`→155000 · I=`=""`→None · J=`=""`→None · K=`=""`→None · L=`=""`→None · M=`=""`→None

## Feuille `AVANCES`

- Dimensions : `A1:L406` (406 lignes × 12 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Validations de données (4)

- `D7:D406` : type=list op=between f1=`PRODUCTEURS!$B$7:$B$306` f2=`0`
- `G7:G406` : type=list op=between f1=`PARAMETRES!$J$5:$J$22` f2=`0`
- `I7:I406` : type=list op=between f1=`PARAMETRES!$F$21:$F$28` f2=`0`
- `J7:J406` : type=list op=between f1=`PARAMETRES!$F$11:$F$18` f2=`0`

### Mises en forme conditionnelles (5)

- `E3` : expression  ['AND(ISNUMBER($E$3),$E$3<0)']
- `F7:F406` : expression  ['AND(ISNUMBER($F7),$F7<0)']
- `F6` : expression  ['AND(ISNUMBER($F$6),$F$6<0)']
- `K7:K406` : expression  ['OR($K7="OK")']
- `K7:K406` : expression  ['OR($K7="À compléter")']
- `K7:K406` : expression  ['OR($K7="Date invalide",$K7="Montant invalide",$K7="Code inconnu")']
- `B7:K406` : expression  ['ISEVEN(ROW())']

### Formules (11 motifs distincts)

- `C3` ×1 : `=IFERROR(SUMIFS(F7:F406,K7:K406,"OK",F7:F406,">0",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)` → cache `385000`
- `E3` ×1 : `=IFERROR(SUMIFS(F7:F406,K7:K406,"OK")-SUMIFS(PAIEMENTS!$H$7:$H$1006,PAIEMENTS!$M$7:$M$1006,"OK"),0)` → cache `280000`
- `G3` ×1 : `=IFERROR(COUNTIF($K$7:$K$406,"À compléter")+COUNTIF($K$7:$K$406,"Montant invalide")+COUNTIF($K$7:$K$406,"Date invalide")+COUNTIF($K$7:$K$406,"Code inconnu")+COUNTIFS($D$7:$D$406,"<>",$K$7:$K$406,""),0)` → cache `0`
- `F5` ×1 : `="MONTANT"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `MONTANT
(FCFA)`
- `B6` ×1 : `="TOTAL"` → cache `TOTAL`
- `C6` ×1 : `=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," avances"," avance")` → cache `5 avances`
- `D6` ×7 : `=""` → cache `None`
- `F6` ×1 : `=SUMIFS($F$7:$F$406,$K$7:$K$406,"OK")` → cache `435000`
- `B7` ×400 : `=IF($D7="","","AV-"&TEXT(ROW()-6,"0000"))` → cache `AV-0001`
- `E7` ×400 : `=IF($D7="","",IFERROR(INDEX(PRODUCTEURS!$C$7:$C$306,MATCH($D7,PRODUCTEURS!$B$7:$B$306,0)),"Code inconnu"))` → cache `KONÉ Mamadou`
- `K7` ×400 : `=IF(COUNTA($C7,$D7,$F7)=0,"",IF(OR($C7="",$D7="",$F7="",$G7=""),"À compléter",IF(NOT(ISNUMBER($C7)),"Date invalide",IF(NOT(ISNUMBER($F7)),"Montant invalide",IF($E7="Code inconnu","Code inconnu","OK")))))` → cache `OK`

### Premières lignes (échantillon)

- L2: B='AVANCES — PRÉFINANCEMENT DES PRODUCTEURS\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél....'
- L3: B='📤 AVANCES MOIS' · C=`=IFERROR(SUMIFS(F7:F406,K7:K406,"OK",F7:F406,">0",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)`→385000 · D='🔁 À RECOUVRER' · E=`=IFERROR(SUMIFS(F7:F406,K7:K406,"OK")-SUMIFS(PAIEMENTS!$H$7:$H$1006,PAIEMENTS!$M$7:$M$1006,"OK"),0)`→280000 · F='⚠️ À CORRIGER' · G=`=IFERROR(COUNTIF($K$7:$K$406,"À compléter")+COUNTIF($K$7:$K$406,"Montant invalide")+COUNTIF($K$7:$K$406,"Date invalide")+COUNTIF($K$7:$K$406,"Code inconnu")+COUNTIFS($D$7:$D$406,"<>",$K$7:$K$406,""),0)`→0
- L4: B="  Une avance = une ligne. Elle se récupère par la « retenue avance » d'un règlement (PAIEMENTS). Remboursement direct..."
- L5: B='N° AVANCE ⚙' · C='DATE' · D='CODE\nPRODUCTEUR' · E='PRODUCTEUR ⚙' · F=`="MONTANT"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'MONTANT\n(FCFA)' · G='MODE DE\nPAIEMENT' · H='N° TRANSACTION' · I='MOTIF' · J='PISTEUR\n(qui remet)' · K='CONTRÔLE ⚙'
- L6: B=`="TOTAL"`→'TOTAL' · C=`=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," avances"," avance")`→'5 avances' · D=`=""`→None · E=`=""`→None · F=`=SUMIFS($F$7:$F$406,$K$7:$K$406,"OK")`→435000 · G=`=""`→None · H=`=""`→None · I=`=""`→None · J=`=""`→None · K=`=""`→None

## Feuille `FONDS PISTEURS`

- Dimensions : `A1:J406` (406 lignes × 10 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Validations de données (3)

- `D7:D406` : type=list op=between f1=`PARAMETRES!$F$11:$F$18` f2=`0`
- `E7:E406` : type=list op=between f1=`"Fonds remis,Fonds restitué"` f2=`0`
- `G7:G406` : type=list op=between f1=`PARAMETRES!$J$5:$J$22` f2=`0`

### Mises en forme conditionnelles (3)

- `F6` : expression  ['AND(ISNUMBER($F$6),$F$6<0)']
- `I7:I406` : expression  ['OR($I7="OK")']
- `I7:I406` : expression  ['OR($I7="À compléter")']
- `I7:I406` : expression  ['OR($I7="Date invalide",$I7="Montant invalide")']
- `B7:I406` : expression  ['ISEVEN(ROW())']

### Formules (10 motifs distincts)

- `C3` ×1 : `=IFERROR(SUMIFS(F7:F406,E7:E406,"Fonds remis",I7:I406,"OK"),0)` → cache `4200000`
- `E3` ×1 : `=IFERROR(SUMIFS(F7:F406,E7:E406,"Fonds restitué",I7:I406,"OK"),0)` → cache `50000`
- `G3` ×1 : `=IFERROR(COUNTIF($I$7:$I$406,"À compléter")+COUNTIF($I$7:$I$406,"Montant invalide")+COUNTIF($I$7:$I$406,"Date invalide")+COUNTIFS($D$7:$D$406,"<>",$I$7:$I$406,""),0)` → cache `0`
- `F5` ×1 : `="MONTANT"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `MONTANT
(FCFA)`
- `B6` ×1 : `="TOTAL"` → cache `TOTAL`
- `C6` ×1 : `=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," remises"," remise")` → cache `6 remises`
- `D6` ×5 : `=""` → cache `None`
- `F6` ×1 : `=SUMIFS($F$7:$F$406,$E$7:$E$406,"Fonds remis",$I$7:$I$406,"OK")-SUMIFS($F$7:$F$406,$E$7:$E$406,"Fonds restitué",$I$7:$I$406,"OK")` → cache `4150000`
- `B7` ×400 : `=IF($D7="","","FP-"&TEXT(ROW()-6,"0000"))` → cache `FP-0001`
- `I7` ×400 : `=IF(COUNTA($C7,$D7,$F7)=0,"",IF(OR($C7="",$D7="",$E7="",$F7="",$G7=""),"À compléter",IF(NOT(ISNUMBER($C7)),"Date invalide",IF(NOT(ISNUMBER($F7)),"Montant invalide","OK"))))` → cache `OK`

### Premières lignes (échantillon)

- L2: B='FONDS PISTEURS — ARGENT REMIS POUR ACHETER\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Té...'
- L3: B='📤 REMIS' · C=`=IFERROR(SUMIFS(F7:F406,E7:E406,"Fonds remis",I7:I406,"OK"),0)`→4200000 · D='↩️ RESTITUÉ' · E=`=IFERROR(SUMIFS(F7:F406,E7:E406,"Fonds restitué",I7:I406,"OK"),0)`→50000 · F='⚠️ À CORRIGER' · G=`=IFERROR(COUNTIF($I$7:$I$406,"À compléter")+COUNTIF($I$7:$I$406,"Montant invalide")+COUNTIF($I$7:$I$406,"Date invalide")+COUNTIFS($D$7:$D$406,"<>",$I$7:$I$406,""),0)`→0
- L4: B="  Une remise d'argent à un pisteur = une ligne. TOTAL = remis − restitué. Reste à justifier : voir le TABLEAU DE BORD."
- L5: B='N° ⚙' · C='DATE' · D='PISTEUR' · E='TYPE' · F=`="MONTANT"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'MONTANT\n(FCFA)' · G='MODE DE\nPAIEMENT' · H='N° TRANSACTION' · I='CONTRÔLE ⚙'
- L6: B=`="TOTAL"`→'TOTAL' · C=`=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," remises"," remise")`→'6 remises' · D=`=""`→None · E=`=""`→None · F=`=SUMIFS($F$7:$F$406,$E$7:$E$406,"Fonds remis",$I$7:$I$406,"OK")-SUMIFS($F$7:$F$406,$E$7:$E$406,"Fonds restitué",$I$7:$I$406,"OK")`→4150000 · G=`=""`→None · H=`=""`→None · I=`=""`→None

## Feuille `VENTES`

- Dimensions : `A1:O406` (406 lignes × 15 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Validations de données (3)

- `D7:D406` : type=list op=between f1=`PARAMETRES!$B$20:$B$25` f2=`0`
- `L7:L406` : type=list op=between f1=`PARAMETRES!$J$5:$J$22` f2=`0`
- `M7:M406` : type=list op=between f1=`"Payée,En attente,Annulée"` f2=`0`

### Mises en forme conditionnelles (3)

- `M7:M406` : expression  ['OR($M7="Payée")']
- `M7:M406` : expression  ['OR($M7="En attente")']
- `M7:M406` : expression  ['OR($M7="Annulée")']
- `N7:N406` : expression  ['OR($N7="OK")']
- `N7:N406` : expression  ['OR($N7="À compléter")']
- `N7:N406` : expression  ['OR($N7="Date invalide",$N7="Montant invalide",$N7="Produit inconnu")']
- `B7:N406` : expression  ['ISEVEN(ROW())']

### Formules (21 motifs distincts)

- `C3` ×1 : `=IFERROR(SUMIFS(G7:G406,N7:N406,"OK",M7:M406,"<>Annulée",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)` → cache `7900`
- `E3` ×1 : `=IFERROR(SUMIFS(I7:I406,N7:N406,"OK",M7:M406,"<>Annulée",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)` → cache `10668500`
- `G3` ×1 : `=IFERROR(SUMIFS(I7:I406,N7:N406,"OK",M7:M406,"En attente"),0)` → cache `166500`
- `I3` ×1 : `=IFERROR(COUNTIF($N$7:$N$406,"À compléter")+COUNTIF($N$7:$N$406,"Montant invalide")+COUNTIF($N$7:$N$406,"Date invalide")+COUNTIF($N$7:$N$406,"Produit inconnu")+COUNTIFS($D$7:$D$406,"<>",$N$7:$N$406,""),0)` → cache `0`
- `H5` ×1 : `="PRIX"&CHAR(10)&"("&PARAMETRES!$D$12&" / kg)"` → cache `PRIX
(FCFA / kg)`
- `I5` ×1 : `="MONTANT HT"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `MONTANT HT
(FCFA) ⚙`
- `J5` ×1 : `="TVA"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `TVA
(FCFA) ⚙`
- `K5` ×1 : `="MONTANT TTC"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"` → cache `MONTANT TTC
(FCFA) ⚙`
- `B6` ×1 : `="TOTAL"` → cache `TOTAL`
- `C6` ×1 : `=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," livraisons"," livraison")` → cache `7 livraisons`
- `D6` ×6 : `=""` → cache `None`
- `F6` ×1 : `=SUMIFS($F$7:$F$406,N7:N406,"OK",M7:M406,"<>Annulée")` → cache `101`
- `G6` ×1 : `=SUMIFS($G$7:$G$406,N7:N406,"OK",M7:M406,"<>Annulée")` → cache `7900`
- `I6` ×1 : `=SUMIFS($I$7:$I$406,N7:N406,"OK",M7:M406,"<>Annulée")` → cache `10668500`
- `J6` ×1 : `=SUMIFS($J$7:$J$406,N7:N406,"OK",M7:M406,"<>Annulée")` → cache `0`
- `K6` ×1 : `=SUMIFS($K$7:$K$406,N7:N406,"OK",M7:M406,"<>Annulée")` → cache `10668500`
- `B7` ×400 : `=IF($D7="","","LV-"&TEXT(ROW()-6,"0000"))` → cache `LV-0001`
- `I7` ×400 : `=IF($D7="","",IF(AND(ISNUMBER($G7),ISNUMBER($H7)),ROUND($G7*$H7,0),""))` → cache `1232000`
- `J7` ×400 : `=IF(NOT(ISNUMBER($I7)),"",IF(ISNUMBER(PARAMETRES!$H$9),ROUND($I7*PARAMETRES!$H$9,0),0))` → cache `0`
- `K7` ×400 : `=IF(NOT(ISNUMBER($I7)),"",$I7+N($J7))` → cache `1232000`
- `N7` ×400 : `=IF(COUNTA($C7,$D7,$G7,$H7)=0,"",IF(OR($C7="",$D7="",$E7="",$G7="",$H7="",$M7="",AND($M7="Payée",$L7="")),"À compléter",IF(NOT(ISNUMBER($C7)),"Date invalide",IF(OR(NOT(ISNUMBER($G7)),NOT(ISNUMBER($H7)),AND($F7<>"",NOT(ISNUMBER($F7)))),"Montant invalide",IF(ISERROR(MATCH($D7,PARAMETRES!$B$20:$B$25,0)),"Produit inconnu","OK")))))` → cache `OK`

### Premières lignes (échantillon)

- L2: B='VENTES — LIVRAISONS AUX ACHETEURS (SUIVI DES VENTES)\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP...'
- L3: B='🚚 KG MOIS' · C=`=IFERROR(SUMIFS(G7:G406,N7:N406,"OK",M7:M406,"<>Annulée",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)`→7900 · D='💵 VENTES MOIS' · E=`=IFERROR(SUMIFS(I7:I406,N7:N406,"OK",M7:M406,"<>Annulée",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)`→10668500 · F='⏳ ATTENTE' · G=`=IFERROR(SUMIFS(I7:I406,N7:N406,"OK",M7:M406,"En attente"),0)`→166500 · H='⚠️ À CORRIGER' · I=`=IFERROR(COUNTIF($N$7:$N$406,"À compléter")+COUNTIF($N$7:$N$406,"Montant invalide")+COUNTIF($N$7:$N$406,"Date invalide")+COUNTIF($N$7:$N$406,"Produit inconnu")+COUNTIFS($D$7:$D$406,"<>",$N$7:$N$406,""),0)`→0
- L4: B='  Une livraison = une ligne : produit, poids et prix au kg. Totaux hors ventes annulées. TVA : calculée seulement si ...'
- L5: B='N° LIVRAISON ⚙' · C='DATE' · D='PRODUIT' · E='ACHETEUR' · F='SACS' · G='POIDS\nLIVRÉ (kg)' · H=`="PRIX"&CHAR(10)&"("&PARAMETRES!$D$12&" / kg)"`→'PRIX\n(FCFA / kg)' · I=`="MONTANT HT"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'MONTANT HT\n(FCFA) ⚙' · J=`="TVA"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'TVA\n(FCFA) ⚙' · K=`="MONTANT TTC"&CHAR(10)&"("&PARAMETRES!$D$12&") ⚙"`→'MONTANT TTC\n(FCFA) ⚙' · L='MODE DE\nPAIEMENT' · M='STATUT' · N='CONTRÔLE ⚙'
- L6: B=`="TOTAL"`→'TOTAL' · C=`=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," livraisons"," livraison")`→'7 livraisons' · D=`=""`→None · E=`=""`→None · F=`=SUMIFS($F$7:$F$406,N7:N406,"OK",M7:M406,"<>Annulée")`→101 · G=`=SUMIFS($G$7:$G$406,N7:N406,"OK",M7:M406,"<>Annulée")`→7900 · H=`=""`→None · I=`=SUMIFS($I$7:$I$406,N7:N406,"OK",M7:M406,"<>Annulée")`→10668500 · J=`=SUMIFS($J$7:$J$406,N7:N406,"OK",M7:M406,"<>Annulée")`→0 · K=`=SUMIFS($K$7:$K$406,N7:N406,"OK",M7:M406,"<>Annulée")`→10668500 · L=`=""`→None · M=`=""`→None · N=`=""`→None

## Feuille `CHARGES`

- Dimensions : `A1:J406` (406 lignes × 10 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Validations de données (3)

- `D7:D406` : type=list op=between f1=`PARAMETRES!$F$31:$F$44` f2=`0`
- `G7:G406` : type=list op=between f1=`PARAMETRES!$J$5:$J$22` f2=`0`
- `H7:H406` : type=list op=between f1=`"Ponctuel,Hebdomadaire,Mensuel,Annuel"` f2=`0`

### Mises en forme conditionnelles (2)

- `I7:I406` : expression  ['OR($I7="OK")']
- `I7:I406` : expression  ['OR($I7="À compléter")']
- `I7:I406` : expression  ['OR($I7="Date invalide",$I7="Montant invalide")']
- `B7:I406` : expression  ['ISEVEN(ROW())']

### Formules (10 motifs distincts)

- `C3` ×1 : `=IFERROR(COUNTIFS(D7:D406,"<>",I7:I406,"OK",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)` → cache `9`
- `E3` ×1 : `=IFERROR(SUMIFS(F7:F406,I7:I406,"OK",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)` → cache `680500`
- `G3` ×1 : `=IFERROR(COUNTIF($I$7:$I$406,"À compléter")+COUNTIF($I$7:$I$406,"Montant invalide")+COUNTIF($I$7:$I$406,"Date invalide")+COUNTIFS($D$7:$D$406,"<>",$I$7:$I$406,""),0)` → cache `0`
- `F5` ×1 : `="MONTANT"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `MONTANT
(FCFA)`
- `B6` ×1 : `="TOTAL"` → cache `TOTAL`
- `C6` ×1 : `=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," dépenses"," dépense")` → cache `9 dépenses`
- `D6` ×5 : `=""` → cache `None`
- `F6` ×1 : `=SUMIFS($F$7:$F$406,$I$7:$I$406,"OK")` → cache `680500`
- `B7` ×400 : `=IF($D7="","","CH-"&TEXT(ROW()-6,"0000"))` → cache `CH-0001`
- `I7` ×400 : `=IF(COUNTA($C7,$D7,$F7)=0,"",IF(OR($C7="",$D7="",$F7=""),"À compléter",IF(NOT(ISNUMBER($C7)),"Date invalide",IF(NOT(ISNUMBER($F7)),"Montant invalide","OK"))))` → cache `OK`

### Premières lignes (échantillon)

- L2: B="CHARGES — SACS, TRANSPORT, GROUPE, MAIN-D'ŒUVRE\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030..."
- L3: B='🧾 CHARGES' · C=`=IFERROR(COUNTIFS(D7:D406,"<>",I7:I406,"OK",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)`→9 · D='💸 MOIS' · E=`=IFERROR(SUMIFS(F7:F406,I7:I406,"OK",C7:C406,">="&PARAMETRES!$D$13,C7:C406,"<="&PARAMETRES!$D$14),0)`→680500 · F='⚠️ À CORRIGER' · G=`=IFERROR(COUNTIF($I$7:$I$406,"À compléter")+COUNTIF($I$7:$I$406,"Montant invalide")+COUNTIF($I$7:$I$406,"Date invalide")+COUNTIFS($D$7:$D$406,"<>",$I$7:$I$406,""),0)`→0
- L4: B='  Une dépense = une ligne. Pense au groupe électrogène, aux sacs, au transport, aux journaliers, aux frais de retrait...'
- L5: B='N° ⚙' · C='DATE' · D='CATÉGORIE' · E='LIBELLÉ' · F=`="MONTANT"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'MONTANT\n(FCFA)' · G='MODE DE\nPAIEMENT' · H='PÉRIODICITÉ' · I='CONTRÔLE ⚙'
- L6: B=`="TOTAL"`→'TOTAL' · C=`=COUNTA($D$7:$D$406)&IF(COUNTA($D$7:$D$406)>1," dépenses"," dépense")`→'9 dépenses' · D=`=""`→None · E=`=""`→None · F=`=SUMIFS($F$7:$F$406,$I$7:$I$406,"OK")`→680500 · G=`=""`→None · H=`=""`→None · I=`=""`→None

## Feuille `RECU PRODUCTEUR`

- Dimensions : `A1:I62` (62 lignes × 9 colonnes)
- Cellules fusionnées : 53 plages

### Validations de données (1)

- `C3` : type=list op=between f1=`PESEES!$B$7:$B$1006` f2=`0`

### Mises en forme conditionnelles (4)

- `G19` : expression  ['AND(ISNUMBER($G$19),$G$19<0)']
- `G27` : expression  ['AND(ISNUMBER($G$27),$G$27<0)']
- `G48` : expression  ['AND(ISNUMBER($G$48),$G$48<0)']
- `G56` : expression  ['AND(ISNUMBER($G$56),$G$56<0)']

### Formules (51 motifs distincts)

- `B2` ×1 : `=IF(PARAMETRES!$D$5="","VOTRE STRUCTURE",PARAMETRES!$D$5)&CHAR(10)&"REÇU PRODUCTEUR · choisis un n° de pesée puis imprime"` → cache `SOPROCACAM COOP-CA
REÇU PRODUCTEUR · choisis un n° de pesée puis imprime`
- `E3` ×1 : `=IF($C$3="","⚠️ Choisis un n° de pesée",IF($H$3=0,"⚠️ Pesée introuvable dans PESEES",IF(INDEX(PESEES!$R$7:$R$1006,$H$3)<>"OK","⚠️ Pesée à corriger (voir PESEES)","✅ Reçu prêt : imprime avec Ctrl + P")))` → cache `✅ Reçu prêt : imprime avec Ctrl + P`
- `H3` ×1 : `=IF($C$3="",0,IFERROR(MATCH($C$3,PESEES!$B$7:$B$1006,0),0))` → cache `5`
- `B6` ×1 : `=IF(PARAMETRES!$D$5="","VOTRE STRUCTURE",PARAMETRES!$D$5)&CHAR(10)&"REÇU D'ACHAT AU PRODUCTEUR — EXEMPLAIRE PRODUCTEUR"` → cache `SOPROCACAM COOP-CA
REÇU D'ACHAT AU PRODUCTEUR — EXEMPLAIRE PRODUCTEUR`
- `B7` ×2 : `=PARAMETRES!$D$7&IF(PARAMETRES!$D$8<>"","  ·  Tél. "&PARAMETRES!$D$8,"")` → cache `Douala  ·  Tél. +237 673 33 01 01 / 696 88 63 30`
- `B8` ×2 : `=TRIM(IF(PARAMETRES!$D$9<>"","RCCM : "&PARAMETRES!$D$9&"    ","")&IF(PARAMETRES!$D$15<>"","Agrément : "&PARAMETRES!$D$15&"    ","")&IF(PARAMETRES!$D$16<>"","NIF : "&PARAMETRES!$D$16,""))` → cache `RCCM : 25/066/CMR/CE/10/051/CCA/032004/032004000 NIF : M052517855075A`
- `B10` ×1 : `="REÇU N° "&IF($H$3=0,"—",$C$3)` → cache `REÇU N° PE-0005`
- `F10` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$C$7:$C$1006,$H$3))` → cache `2026-10-06 00:00:00`
- `B12` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$E$7:$E$1006,$H$3))` → cache `KOUAMÉ Affoué`
- `E12` ×1 : `=IF($H$3=0,"","Code : "&IF($H$3=0,"",INDEX(PESEES!$D$7:$D$1006,$H$3)))` → cache `Code : PR-006`
- `B13` ×1 : `=IF($H$3=0,"",IFERROR("Village : "&INDEX(PRODUCTEURS!$D$7:$D$306,MATCH(INDEX(PESEES!$D$7:$D$1006,$H$3),PRODUCTEURS!$B$7:$B$306,0))&IFERROR("  ·  Tél. "&INDEX(PRODUCTEURS!$E$7:$E$306,MATCH(INDEX(PESEES!$D$7:$D$1006,$H$3),PRODUCTEURS!$B$7:$B$306,0)),""),""))` → cache `Village : Soubré  ·  Tél. +225 07 08 55 91 36`
- `E13` ×1 : `=IF($H$3=0,"",IF(IF($H$3=0,"",INDEX(PESEES!$G$7:$G$1006,$H$3))="","","Pisteur : "&IF($H$3=0,"",INDEX(PESEES!$G$7:$G$1006,$H$3))))` → cache `Pisteur : KOFFI Adjoua`
- `G15` ×2 : `="PRIX ("&PARAMETRES!$D$12&" / kg)"` → cache `PRIX (FCFA / kg)`
- `B16` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$F$7:$F$1006,$H$3))` → cache `Cacao`
- `C16` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$H$7:$H$1006,$H$3))` → cache `6`
- `D16` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$I$7:$I$1006,$H$3))` → cache `488`
- `E16` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$J$7:$J$1006,$H$3))` → cache `3`
- `F16` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$K$7:$K$1006,$H$3))` → cache `485`
- `G16` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$L$7:$L$1006,$H$3))` → cache `2050`
- `B17` ×2 : `="MONTANT DE LA PESÉE ("&PARAMETRES!$D$12&")"` → cache `MONTANT DE LA PESÉE (FCFA)`
- `G17` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$N$7:$N$1006,$H$3))` → cache `994250`
- `B18` ×2 : `="DÉJÀ RÉGLÉ ("&PARAMETRES!$D$12&") : payé + retenue d'avance"` → cache `DÉJÀ RÉGLÉ (FCFA) : payé + retenue d'avance`
- `G18` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$O$7:$O$1006,$H$3))` → cache `675000`
- `B19` ×2 : `="RESTE À PAYER ("&PARAMETRES!$D$12&")"` → cache `RESTE À PAYER (FCFA)`
- `G19` ×1 : `=IF($H$3=0,"",INDEX(PESEES!$P$7:$P$1006,$H$3))` → cache `319250`
- `B23` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$I$7:$I$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `MTN MoMo`
- `C23` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$C$7:$C$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `2026-10-06 00:00:00`
- `D23` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$J$7:$J$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0)),""),"")&""` → cache `1561234890`
- `F23` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$G$7:$G$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `600000`
- `G23` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$H$7:$H$1006,MATCH($C$3&"/1",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `75000`
- `B24` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$I$7:$I$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `C24` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$C$7:$C$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `D24` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$J$7:$J$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0)),""),"")&""` → cache `None`
- `F24` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$G$7:$G$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `G24` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$H$7:$H$1006,MATCH($C$3&"/2",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `B25` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$I$7:$I$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `C25` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$C$7:$C$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `D25` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$J$7:$J$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0)),""),"")&""` → cache `None`
- `F25` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$G$7:$G$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `G25` ×1 : `=IFERROR(IF(INDEX(PAIEMENTS!$M$7:$M$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0))="OK",INDEX(PAIEMENTS!$H$7:$H$1006,MATCH($C$3&"/3",PAIEMENTS!$L$7:$L$1006,0)),""),"")` → cache `None`
- `B26` ×1 : `=IF(COUNTIF(PAIEMENTS!$D$7:$D$1006,$C$3)>4,"… et "&(COUNTIF(PAIEMENTS!$D$7:$D$1006,$C$3)-4)&" autre(s) règlement(s) : voir l'onglet PAIEMENTS","")` → cache `None`
- `B27` ×2 : `="AVANCE RESTANT À RECOUVRER SUR CE PRODUCTEUR ("&PARAMETRES!$D$12&")"` → cache `AVANCE RESTANT À RECOUVRER SUR CE PRODUCTEUR (FCFA)`
- `G27` ×1 : `=IF($H$3=0,"",IFERROR(INDEX(PRODUCTEURS!$N$7:$N$306,MATCH(INDEX(PESEES!$D$7:$D$1006,$H$3),PRODUCTEURS!$B$7:$B$306,0)),""))` → cache `0`
- `B33` ×2 : `=PARAMETRES!$D$17` → cache `Reçu interne, ne vaut pas facture — SOPROCACAM COOP-CA · BP 1030 Akwa, Douala · info@soprocacam.com`
- `B35` ×1 : `=IF(PARAMETRES!$D$5="","VOTRE STRUCTURE",PARAMETRES!$D$5)&CHAR(10)&"REÇU D'ACHAT AU PRODUCTEUR — EXEMPLAIRE MAGASIN"` → cache `SOPROCACAM COOP-CA
REÇU D'ACHAT AU PRODUCTEUR — EXEMPLAIRE MAGASIN`
- `B39` ×8 : `=B10` → cache `REÇU N° PE-0005`
- `F39` ×5 : `=F10` → cache `2026-10-06 00:00:00`
- `E41` ×3 : `=E12` → cache `Code : PR-006`
- `C45` ×4 : `=C16` → cache `6`
- `D45` ×4 : `=D16` → cache `488`
- `G45` ×8 : `=G16` → cache `2050`

### Premières lignes (échantillon)

- L2: B=`=IF(PARAMETRES!$D$5="","VOTRE STRUCTURE",PARAMETRES!$D$5)&CHAR(10)&"REÇU PRODUCTEUR · choisis un n° de pesée puis imprime"`→'SOPROCACAM COOP-CA\nREÇU PRODUCTEUR · choisis un n° de pesée puis imprime'
- L3: B='  N° de pesée ▸' · C='PE-0005' · E=`=IF($C$3="","⚠️ Choisis un n° de pesée",IF($H$3=0,"⚠️ Pesée introuvable dans PESEES",IF(INDEX(PESEES!$R$7:$R$1006,$H$3)<>"OK","⚠️ Pesée à corriger (voir PESEES)","✅ Reçu prêt : imprime avec Ctrl + P")))`→'✅ Reçu prêt : imprime avec Ctrl + P' · H=`=IF($C$3="",0,IFERROR(MATCH($C$3,PESEES!$B$7:$B$1006,0),0))`→5 · I="◀ Cette ligne (n° de pesée) ne s'imprime pas."
- L4: B="  Le reçu s'imprime en deux exemplaires sur une page : un pour le producteur, un pour le magasin. Découpe sur le trait."
- L6: B=`=IF(PARAMETRES!$D$5="","VOTRE STRUCTURE",PARAMETRES!$D$5)&CHAR(10)&"REÇU D'ACHAT AU PRODUCTEUR — EXEMPLAIRE PRODUCTEUR"`→"SOPROCACAM COOP-CA\nREÇU D'ACHAT AU PRODUCTEUR — EXEMPLAIRE PRODUCTEUR"
- L7: B=`=PARAMETRES!$D$7&IF(PARAMETRES!$D$8<>"","  ·  Tél. "&PARAMETRES!$D$8,"")`→'Douala  ·  Tél. +237 673 33 01 01 / 696 88 63 30'

## Feuille `ANNEES`

- Dimensions : `A1:K22` (22 lignes × 11 colonnes)
- Volets figés : `C6`
- Cellules fusionnées : 3 plages

### Mises en forme conditionnelles (4)

- `G3` : expression  ['AND(ISNUMBER($G$3),$G$3<0)']
- `B6:J21` : expression  ['$I6<>""']
- `B6:J21` : expression  ['ISEVEN(ROW())']
- `H6:H21` : expression  ['AND(ISNUMBER($H6),$H6<0)']
- `H22` : expression  ['AND(ISNUMBER($H$22),$H$22<0)']

### Formules (23 motifs distincts)

- `C3` ×1 : `=IFERROR(COUNTIF($C$6:$C$21,">0"),0)` → cache `1`
- `E3` ×1 : `=IFERROR(D22,0)` → cache `8628.5`
- `F3` ×1 : `="📈 RÉSULTAT ("&PARAMETRES!$D$12&")"` → cache `📈 RÉSULTAT (FCFA)`
- `G3` ×1 : `=IFERROR(H22,0)` → cache `592265`
- `E5` ×1 : `="ACHATS ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `ACHATS ⚙
(FCFA)`
- `F5` ×1 : `="VENTES ENCAISSÉES ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `VENTES ENCAISSÉES ⚙
(FCFA)`
- `G5` ×1 : `="CHARGES ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `CHARGES ⚙
(FCFA)`
- `H5` ×1 : `="RÉSULTAT ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"` → cache `RÉSULTAT ⚙
(FCFA)`
- `B6` ×16 : `=IF(PARAMETRES!$J$43="","",PARAMETRES!$J$43)` → cache `2025`
- `C6` ×16 : `=IF(ISNUMBER($B6),COUNTIFS(PESEES!$D$7:$D$1006,"<>",PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE($B6,1,1),PESEES!$C$7:$C$1006,"<="&DATE($B6,12,31)),"")` → cache `0`
- `D6` ×16 : `=IF(ISNUMBER($B6),SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE($B6,1,1),PESEES!$C$7:$C$1006,"<="&DATE($B6,12,31)),"")` → cache `0`
- `E6` ×16 : `=IF(ISNUMBER($B6),SUMIFS(PESEES!$N$7:$N$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE($B6,1,1),PESEES!$C$7:$C$1006,"<="&DATE($B6,12,31)),"")` → cache `0`
- `F6` ×16 : `=IF(ISNUMBER($B6),SUMIFS(VENTES!$I$7:$I$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"Payée",VENTES!$C$7:$C$406,">="&DATE($B6,1,1),VENTES!$C$7:$C$406,"<="&DATE($B6,12,31)),"")` → cache `0`
- `G6` ×16 : `=IF(ISNUMBER($B6),SUMIFS(CHARGES!$F$7:$F$406,CHARGES!$I$7:$I$406,"OK",CHARGES!$C$7:$C$406,">="&DATE($B6,1,1),CHARGES!$C$7:$C$406,"<="&DATE($B6,12,31)),"")` → cache `0`
- `H6` ×16 : `=IF(ISNUMBER($B6),$F6-$E6-$G6,"")` → cache `0`
- `I6` ×16 : `=IF($B6=PARAMETRES!$D$10,"◀ affichée","")` → cache `None`
- `C22` ×1 : `=SUM(C6:C21)` → cache `14`
- `D22` ×1 : `=SUM(D6:D21)` → cache `8628.5`
- `E22` ×1 : `=SUM(E6:E21)` → cache `9229235`
- `F22` ×1 : `=SUM(F6:F21)` → cache `10502000`
- `G22` ×1 : `=SUM(G6:G21)` → cache `680500`
- `H22` ×1 : `=SUM(H6:H21)` → cache `592265`
- `I22` ×2 : `=""` → cache `None`

### Premières lignes (échantillon)

- L2: B='ANNÉES — TOUTES TES CAMPAGNES EN UNE VUE\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél....'
- L3: B='📅 ANNÉES' · C=`=IFERROR(COUNTIF($C$6:$C$21,">0"),0)`→1 · D='⚖️ KG ACHETÉS' · E=`=IFERROR(D22,0)`→8628.5 · F=`="📈 RÉSULTAT ("&PARAMETRES!$D$12&")"`→'📈 RÉSULTAT (FCFA)' · G=`=IFERROR(H22,0)`→592265
- L4: B="  Une ligne par année. Résultat = ventes encaissées − achats − charges (le stock invendu n'est pas valorisé). Ajoute ..."
- L5: B='ANNÉE ⚙' · C='PESÉES ⚙' · D='KG\nACHETÉS ⚙' · E=`="ACHATS ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'ACHATS ⚙\n(FCFA)' · F=`="VENTES ENCAISSÉES ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'VENTES ENCAISSÉES ⚙\n(FCFA)' · G=`="CHARGES ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'CHARGES ⚙\n(FCFA)' · H=`="RÉSULTAT ⚙"&CHAR(10)&"("&PARAMETRES!$D$12&")"`→'RÉSULTAT ⚙\n(FCFA)' · I='AFFICHÉE ⚙' · J='NOTE'
- L6: B=`=IF(PARAMETRES!$J$43="","",PARAMETRES!$J$43)`→2025 · C=`=IF(ISNUMBER($B6),COUNTIFS(PESEES!$D$7:$D$1006,"<>",PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE($B6,1,1),PESEES!$C$7:$C$1006,"<="&DATE($B6,12,31)),"")`→0 · D=`=IF(ISNUMBER($B6),SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE($B6,1,1),PESEES!$C$7:$C$1006,"<="&DATE($B6,12,31)),"")`→0 · E=`=IF(ISNUMBER($B6),SUMIFS(PESEES!$N$7:$N$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE($B6,1,1),PESEES!$C$7:$C$1006,"<="&DATE($B6,12,31)),"")`→0 · F=`=IF(ISNUMBER($B6),SUMIFS(VENTES!$I$7:$I$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"Payée",VENTES!$C$7:$C$406,">="&DATE($B6,1,1),VENTES!$C$7:$C$406,"<="&DATE($B6,12,31)),"")`→0 · G=`=IF(ISNUMBER($B6),SUMIFS(CHARGES!$F$7:$F$406,CHARGES!$I$7:$I$406,"OK",CHARGES!$C$7:$C$406,">="&DATE($B6,1,1),CHARGES!$C$7:$C$406,"<="&DATE($B6,12,31)),"")`→0 · H=`=IF(ISNUMBER($B6),$F6-$E6-$G6,"")`→0 · I=`=IF($B6=PARAMETRES!$D$10,"◀ affichée","")`→None · J='Exemple : année de départ'

## Feuille `TABLEAU DE BORD`

- Dimensions : `A1:AH50` (50 lignes × 34 colonnes)
- Cellules fusionnées : 16 plages

### Validations de données (2)

- `I2` : type=list op=between f1=`PARAMETRES!$J$43:$J$58` f2=`0`
- `K2` : type=list op=between f1=`PARAMETRES!$J$29:$J$40` f2=`0`

### Mises en forme conditionnelles (5)

- `F8` : expression  ['AND(ISNUMBER($F$8),$F$8<0)']
- `L5` : expression  ['AND(ISNUMBER($L$5),$L$5<0)']
- `AF21:AF26` : expression  ['AND(ISNUMBER($AF21),$AF21<0)']
- `Y21:Y28` : expression  ['AND(ISNUMBER($Y21),$Y21<0)']
- `Z21:Z28` : expression  ['AND(ISNUMBER($Z21),$Z21<0)']

### Formules (71 motifs distincts)

- `B2` ×1 : `=IF(PARAMETRES!D5="","VOTRE ENTREPRISE",PARAMETRES!D5)&CHAR(10)&"TABLEAU DE BORD · "&CHOOSE(PARAMETRES!D11,"Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre")&" "&PARAMETRES!D10` → cache `SOPROCACAM COOP-CA
TABLEAU DE BORD · Octobre 2026`
- `C5` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)` → cache `7672.5`
- `E5` ×1 : `="✅ Payé aux producteurs ("&PARAMETRES!$D$12&")"` → cache `✅ Payé aux producteurs (FCFA)`
- `F5` ×1 : `=IFERROR(SUMIFS(PAIEMENTS!$G$7:$G$1006,PAIEMENTS!$M$7:$M$1006,"OK",PAIEMENTS!$C$7:$C$1006,">="&PARAMETRES!$D$13,PAIEMENTS!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)` → cache `4732985`
- `I5` ×1 : `=IFERROR(SUM($AF$21:$AF$26),0)` → cache `728.5`
- `K5` ×1 : `="📈 Résultat du mois ("&PARAMETRES!$D$12&")"` → cache `📈 Résultat du mois (FCFA)`
- `L5` ×1 : `=IFERROR($L$6-$C$7-$L$7,0)` → cache `974665`
- `U5` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,1,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,1,1),0)),0)` → cache `0`
- `C6` ×1 : `=IFERROR(COUNTIFS(PESEES!$D$7:$D$1006,"<>",PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)` → cache `13`
- `E6` ×1 : `="⏳ Reste à payer ("&PARAMETRES!$D$12&")"` → cache `⏳ Reste à payer (FCFA)`
- `F6` ×1 : `=IFERROR(SUMIFS(PESEES!$P$7:$P$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$P$7:$P$1006,">0"),0)` → cache `4008850`
- `H6` ×1 : `="💼 Valeur du stock ("&PARAMETRES!$D$12&")"` → cache `💼 Valeur du stock (FCFA)`
- `I6` ×1 : `=IFERROR(SUM($AH$21:$AH$26),0)` → cache `619276.797311305`
- `K6` ×1 : `="✅ Ventes encaissées ("&PARAMETRES!$D$12&")"` → cache `✅ Ventes encaissées (FCFA)`
- `L6` ×1 : `=IFERROR(SUMIFS(VENTES!$I$7:$I$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"Payée",VENTES!$C$7:$C$406,">="&PARAMETRES!$D$13,VENTES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)` → cache `10502000`
- `U6` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,2,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,2,1),0)),0)` → cache `0`
- `B7` ×1 : `="💰 Valeur achetée ("&PARAMETRES!$D$12&")"` → cache `💰 Valeur achetée (FCFA)`
- `C7` ×1 : `=IFERROR(SUMIFS(PESEES!$N$7:$N$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)` → cache `8846835`
- `E7` ×1 : `="📤 Avances données ("&PARAMETRES!$D$12&")"` → cache `📤 Avances données (FCFA)`
- `F7` ×1 : `=IFERROR(SUMIFS(AVANCES!$F$7:$F$406,AVANCES!$K$7:$K$406,"OK",AVANCES!$F$7:$F$406,">0",AVANCES!$C$7:$C$406,">="&PARAMETRES!$D$13,AVANCES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)` → cache `385000`
- `I7` ×1 : `=IFERROR(SUMIFS(VENTES!$G$7:$G$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"<>Annulée",VENTES!$C$7:$C$406,">="&PARAMETRES!$D$13,VENTES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)` → cache `7900`
- `K7` ×1 : `="🧾 Charges du mois ("&PARAMETRES!$D$12&")"` → cache `🧾 Charges du mois (FCFA)`
- `L7` ×1 : `=IFERROR(SUMIFS(CHARGES!$F$7:$F$406,CHARGES!$I$7:$I$406,"OK",CHARGES!$C$7:$C$406,">="&PARAMETRES!$D$13,CHARGES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)` → cache `680500`
- `U7` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,3,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,3,1),0)),0)` → cache `0`
- `C8` ×1 : `=IFERROR(IF($C$6>0,$C$5/$C$6,0),0)` → cache `590.192307692308`
- `E8` ×1 : `="🔁 Avances à recouvrer ("&PARAMETRES!$D$12&")"` → cache `🔁 Avances à recouvrer (FCFA)`
- `F8` ×1 : `=IFERROR(SUMIFS(AVANCES!$F$7:$F$406,AVANCES!$K$7:$K$406,"OK")-SUMIFS(PAIEMENTS!$H$7:$H$1006,PAIEMENTS!$M$7:$M$1006,"OK"),0)` → cache `280000`
- `H8` ×1 : `="💵 Ventes du mois ("&PARAMETRES!$D$12&")"` → cache `💵 Ventes du mois (FCFA)`
- `I8` ×1 : `=IFERROR(SUMIFS(VENTES!$I$7:$I$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"<>Annulée",VENTES!$C$7:$C$406,">="&PARAMETRES!$D$13,VENTES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)` → cache `10668500`
- `L8` ×1 : `=IFERROR($C$5/MAX(1,PARAMETRES!$H$5),0)` → cache `0.76725`
- `U8` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,4,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,4,1),0)),0)` → cache `0`
- `C9` ×1 : `=IFERROR(COUNTIFS(PESEES!$M$7:$M$1006,"<0",PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)` → cache `1`
- `F9` ×1 : `=IFERROR(SUMIFS($P$21:$P$38,$Q$21:$Q$38,"Mobile Money")/MAX(1,SUMIFS(PAIEMENTS!$G$7:$G$1006,PAIEMENTS!$M$7:$M$1006,"OK",PAIEMENTS!$C$7:$C$1006,">="&PARAMETRES!$D$13,PAIEMENTS!$C$7:$C$1006,"<="&PARAMETRES!$D$14)),0)` → cache `0.845977749771022`
- `H9` ×1 : `="⏳ Ventes à recevoir ("&PARAMETRES!$D$12&")"` → cache `⏳ Ventes à recevoir (FCFA)`
- `I9` ×1 : `=IFERROR(SUMIFS(VENTES!$I$7:$I$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"En attente"),0)` → cache `166500`
- `L9` ×1 : `=TODAY()` → cache `2026-12-25 00:00:00`
- `U9` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,5,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,5,1),0)),0)` → cache `0`
- `U10` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,6,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,6,1),0)),0)` → cache `0`
- `U11` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,7,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,7,1),0)),0)` → cache `0`
- `D12` ×1 : `=IF($C$9>0,"⚠️ "&TEXT($C$9,"0")&" pesée(s) payée(s) sous le prix plancher ce mois — Vérifier avant de régler le producteur","✅ Aucune pesée sous le prix plancher ce mois")` → cache `⚠️ 1 pesée(s) payée(s) sous le prix plancher ce mois — Vérifier avant de régler le producteur`
- `U12` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,8,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,8,1),0)),0)` → cache `0`
- `D13` ×1 : `=IF($F$6>0,"🔴 "&FIXED($F$6,0)&" "&PARAMETRES!$D$12&" restent à payer aux producteurs — Régler avant la prochaine tournée","✅ Tous les producteurs sont payés")` → cache `🔴 4,008,850 FCFA restent à payer aux producteurs — Régler avant la prochaine tournée`
- `U13` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,9,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,9,1),0)),0)` → cache `956`
- `D14` ×1 : `=IF($P$48>0,"⚠️ "&TEXT($P$48,"0")&" producteur(s) au-dessus du plafond d'avance — Récupérer sur les prochaines pesées avant d'avancer","✅ Aucun producteur au-dessus du plafond d'avance")` → cache `⚠️ 1 producteur(s) au-dessus du plafond d'avance — Récupérer sur les prochaines pesées avant d'avancer`
- `U14` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,10,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,10,1),0)),0)` → cache `7672.5`
- `D15` ×1 : `=IF($P$49>0,"🔴 "&TEXT($P$49,"0")&" pisteur(s) au-dessus du seuil de reste à justifier — Faire le point sur les fonds remis","✅ Fonds des pisteurs justifiés sous le seuil")` → cache `🔴 1 pisteur(s) au-dessus du seuil de reste à justifier — Faire le point sur les fonds remis`
- `U15` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,11,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,11,1),0)),0)` → cache `0`
- `D16` ×1 : `=IF(IFERROR($P$50,0)>0,"⚠️ "&TEXT($P$50,"0")&" ligne(s) à corriger — Voir la colonne CONTRÔLE ou STATUT (un statut vide sur une ligne remplie = formule effacée)","✅ Toutes les saisies sont complètes")` → cache `✅ Toutes les saisies sont complètes`
- `U16` ×1 : `=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,12,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,12,1),0)),0)` → cache `0`
- `O21` ×18 : `=IF(PARAMETRES!J5="","",PARAMETRES!J5)` → cache `Espèces`
- `P21` ×18 : `=IF(O21="","",SUMIFS(PAIEMENTS!$G$7:$G$1006,PAIEMENTS!$I$7:$I$1006,O21,PAIEMENTS!$M$7:$M$1006,"OK",PAIEMENTS!$C$7:$C$1006,">="&PARAMETRES!$D$13,PAIEMENTS!$C$7:$C$1006,"<="&PARAMETRES!$D$14))` → cache `728985`
- `Q21` ×18 : `=IF(O21="","",PARAMETRES!L5)` → cache `Espèces`
- `R21` ×18 : `=IF(O21="","",COUNTIFS(PAIEMENTS!$I$7:$I$1006,O21,PAIEMENTS!$M$7:$M$1006,"OK",PAIEMENTS!$C$7:$C$1006,">="&PARAMETRES!$D$13,PAIEMENTS!$C$7:$C$1006,"<="&PARAMETRES!$D$14))` → cache `3`
- `T21` ×8 : `=IF(PARAMETRES!$F$11="","",PARAMETRES!$F$11)` → cache `TRAORÉ Ibrahim`
- `U21` ×8 : `=IF($T21="","",IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$G$7:$G$1006,$T21,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0))` → cache `1995.5`
- `V21` ×8 : `=IF($T21="","",IFERROR(SUMIFS('FONDS PISTEURS'!$F$7:$F$406,'FONDS PISTEURS'!$D$7:$D$406,$T21,'FONDS PISTEURS'!$E$7:$E$406,"Fonds remis",'FONDS PISTEURS'!$I$7:$I$406,"OK"),0))` → cache `1000000`
- `W21` ×8 : `=IF($T21="","",IFERROR(SUMIFS('FONDS PISTEURS'!$F$7:$F$406,'FONDS PISTEURS'!$D$7:$D$406,$T21,'FONDS PISTEURS'!$E$7:$E$406,"Fonds restitué",'FONDS PISTEURS'!$I$7:$I$406,"OK"),0))` → cache `0`
- `X21` ×8 : `=IF($T21="","",IFERROR(SUMIFS(PAIEMENTS!$G$7:$G$1006,PAIEMENTS!$K$7:$K$1006,$T21,PAIEMENTS!$M$7:$M$1006,"OK"),0))` → cache `761385`
- `Y21` ×8 : `=IF($T21="","",IFERROR(SUMIFS(AVANCES!$F$7:$F$406,AVANCES!$J$7:$J$406,$T21,AVANCES!$K$7:$K$406,"OK"),0))` → cache `80000`
- `Z21` ×8 : `=IF($T21="","",$V21-$W21-$X21-$Y21)` → cache `158615`
- `AB21` ×6 : `=IF(PARAMETRES!$B$20="","",PARAMETRES!$B$20)` → cache `Anacarde`
- `AC21` ×6 : `=IF($AB21="","",IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$F$7:$F$1006,$AB21,PESEES!$R$7:$R$1006,"OK"),0))` → cache `5023.5`
- `AD21` ×6 : `=IF($AB21="","",IFERROR(SUMIFS(PESEES!$N$7:$N$1006,PESEES!$F$7:$F$1006,$AB21,PESEES!$R$7:$R$1006,"OK"),0))` → cache `1994985`
- `AE21` ×6 : `=IF($AB21="","",IFERROR(SUMIFS(VENTES!$G$7:$G$406,VENTES!$D$7:$D$406,$AB21,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"<>Annulée"),0))` → cache `4500`
- `AF21` ×6 : `=IF($AB21="","",$AC21-$AE21)` → cache `523.5`
- `AG21` ×6 : `=IF($AB21="","",IFERROR(IF($AC21>0,$AD21/$AC21,0),0))` → cache `397.130486712452`
- `AH21` ×6 : `=IF($AB21="","",MAX(0,$AF21)*$AG21)` → cache `207897.809793968`
- `P41` ×4 : `=IFERROR(SUMIFS($P$21:$P$38,$Q$21:$Q$38,O41),0)` → cache `4004000`
- `P48` ×1 : `=IFERROR(COUNTIF(PRODUCTEURS!$P$7:$P$306,"Plafond dépassé"),0)` → cache `1`
- `P49` ×1 : `=IFERROR(IF(N(PARAMETRES!$H$7)>0,COUNTIF($Z$21:$Z$28,">"&PARAMETRES!$H$7),0),0)` → cache `1`
- `P50` ×1 : `=IFERROR(COUNTIF(PESEES!$R$7:$R$1006,"À compléter")+COUNTIF(PESEES!$R$7:$R$1006,"Montant invalide")+COUNTIF(PESEES!$R$7:$R$1006,"Date invalide")+COUNTIF(PESEES!$R$7:$R$1006,"Code inconnu")+COUNTIF(PESEES!$R$7:$R$1006,"Produit inconnu")+COUNTIFS(PESEES!$D$7:$D$1006,"<>",PESEES!$R$7:$R$1006,"")+COUNTIF(PRODUCTEURS!$Q$7:$Q$306,"À compléter")+COUNTIF(PRODUCTEURS!$Q$7:$Q$306,"Code en double")+COUNTIF(PRODUCTEURS!$Q$7:$Q$306,"Montant invalide")+COUNTIFS(PRODUCTEURS!$B$7:$B$306,"<>",PRODUCTEURS!$Q$7:$Q$306,"")+COUNTIF(PAIEMENTS!$M$7:$M$1006,"À compléter")+COUNTIF(PAIEMENTS!$M$7:$M$1006,"Montant invalide")+COUNTIF(PAIEMENTS!$M$7:$M$1006,"Date invalide")+COUNTIF(PAIEMENTS!$M$7:$M$1006,"Pesée inconnue")+COUNTIFS(PAIEMENTS!$D$7:$D$1006,"<>",PAIEMENTS!$M$7:$M$1006,"")+COUNTIF(AVANCES!$K$7:$K$406,"À compléter")+COUNTIF(AVANCES!$K$7:$K$406,"Montant invalide")+COUNTIF(AVANCES!$K$7:$K$406,"Date invalide")+COUNTIF(AVANCES!$K$7:$K$406,"Code inconnu")+COUNTIFS(AVANCES!$D$7:$D$406,"<>",AVANCES!$K$7:$K$406,"")+COUNTIF('FONDS PISTEURS'!$I$7:$I$406,"À compléter")+COUNTIF('FONDS PISTEURS'!$I$7:$I$406,"Montant invalide")+COUNTIF('FONDS PISTEURS'!$I$7:$I$406,"Date invalide")+COUNTIFS('FONDS PISTEURS'!$D$7:$D$406,"<>",'FONDS PISTEURS'!$I$7:$I$406,"")+COUNTIF(VENTES!$N$7:$N$406,"À compléter")+COUNTIF(VENTES!$N$7:$N$406,"Montant invalide")+COUNTIF(VENTES!$N$7:$N$406,"Date invalide")+COUNTIF(VENTES!$N$7:$N$406,"Produit inconnu")+COUNTIFS(VENTES!$D$7:$D$406,"<>",VENTES!$N$7:$N$406,"")+COUNTIF(CHARGES!$I$7:$I$406,"À compléter")+COUNTIF(CHARGES!$I$7:$I$406,"Montant invalide")+COUNTIF(CHARGES!$I$7:$I$406,"Date invalide")+COUNTIFS(CHARGES!$D$7:$D$406,"<>",CHARGES!$I$7:$I$406,""),0)` → cache `0`

### Premières lignes (échantillon)

- L2: B=`=IF(PARAMETRES!D5="","VOTRE ENTREPRISE",PARAMETRES!D5)&CHAR(10)&"TABLEAU DE BORD · "&CHOOSE(PARAMETRES!D11,"Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre")&" "&PARAMETRES!D10`→'SOPROCACAM COOP-CA\nTABLEAU DE BORD · Octobre 2026' · I=2026 · K='Octobre' · O="ZONE TECHNIQUE — alimente les graphiques, l'ACCUEIL et les alertes, ne pas supprimer"
- L4: B='── ACHATS' · E='── PAIEMENTS & AVANCES' · H='── STOCK & VENTES' · K='── RÉSULTAT' · T='Mois' · U='Kg achetés'
- L5: B='⚖️ Kg achetés (mois)' · C=`=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)`→7672.5 · E=`="✅ Payé aux producteurs ("&PARAMETRES!$D$12&")"`→'✅ Payé aux producteurs (FCFA)' · F=`=IFERROR(SUMIFS(PAIEMENTS!$G$7:$G$1006,PAIEMENTS!$M$7:$M$1006,"OK",PAIEMENTS!$C$7:$C$1006,">="&PARAMETRES!$D$13,PAIEMENTS!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)`→4732985 · H='📦 Stock en magasin (kg)' · I=`=IFERROR(SUM($AF$21:$AF$26),0)`→728.5 · K=`="📈 Résultat du mois ("&PARAMETRES!$D$12&")"`→'📈 Résultat du mois (FCFA)' · L=`=IFERROR($L$6-$C$7-$L$7,0)`→974665 · T='Jan' · U=`=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,1,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,1,1),0)),0)`→0
- L6: B='🧾 Nombre de pesées' · C=`=IFERROR(COUNTIFS(PESEES!$D$7:$D$1006,"<>",PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)`→13 · E=`="⏳ Reste à payer ("&PARAMETRES!$D$12&")"`→'⏳ Reste à payer (FCFA)' · F=`=IFERROR(SUMIFS(PESEES!$P$7:$P$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$P$7:$P$1006,">0"),0)`→4008850 · H=`="💼 Valeur du stock ("&PARAMETRES!$D$12&")"`→'💼 Valeur du stock (FCFA)' · I=`=IFERROR(SUM($AH$21:$AH$26),0)`→619276.797311305 · K=`="✅ Ventes encaissées ("&PARAMETRES!$D$12&")"`→'✅ Ventes encaissées (FCFA)' · L=`=IFERROR(SUMIFS(VENTES!$I$7:$I$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"Payée",VENTES!$C$7:$C$406,">="&PARAMETRES!$D$13,VENTES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)`→10502000 · T='Fév' · U=`=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,2,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,2,1),0)),0)`→0
- L7: B=`="💰 Valeur achetée ("&PARAMETRES!$D$12&")"`→'💰 Valeur achetée (FCFA)' · C=`=IFERROR(SUMIFS(PESEES!$N$7:$N$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&PARAMETRES!$D$13,PESEES!$C$7:$C$1006,"<="&PARAMETRES!$D$14),0)`→8846835 · E=`="📤 Avances données ("&PARAMETRES!$D$12&")"`→'📤 Avances données (FCFA)' · F=`=IFERROR(SUMIFS(AVANCES!$F$7:$F$406,AVANCES!$K$7:$K$406,"OK",AVANCES!$F$7:$F$406,">0",AVANCES!$C$7:$C$406,">="&PARAMETRES!$D$13,AVANCES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)`→385000 · H='🚚 Kg livrés (mois)' · I=`=IFERROR(SUMIFS(VENTES!$G$7:$G$406,VENTES!$N$7:$N$406,"OK",VENTES!$M$7:$M$406,"<>Annulée",VENTES!$C$7:$C$406,">="&PARAMETRES!$D$13,VENTES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)`→7900 · K=`="🧾 Charges du mois ("&PARAMETRES!$D$12&")"`→'🧾 Charges du mois (FCFA)' · L=`=IFERROR(SUMIFS(CHARGES!$F$7:$F$406,CHARGES!$I$7:$I$406,"OK",CHARGES!$C$7:$C$406,">="&PARAMETRES!$D$13,CHARGES!$C$7:$C$406,"<="&PARAMETRES!$D$14),0)`→680500 · T='Mar' · U=`=IFERROR(SUMIFS(PESEES!$K$7:$K$1006,PESEES!$R$7:$R$1006,"OK",PESEES!$C$7:$C$1006,">="&DATE(PARAMETRES!$D$10,3,1),PESEES!$C$7:$C$1006,"<="&EOMONTH(DATE(PARAMETRES!$D$10,3,1),0)),0)`→0

## Feuille `GUIDE`

- Dimensions : `A1:F47` (47 lignes × 6 colonnes)
- Cellules fusionnées : 2 plages

### Premières lignes (échantillon)

- L2: B='GUIDE — ACHATS BORD-CHAMP\nSOPROCACAM COOP-CA · Boulevard de la Liberté, Akwa – Douala · BP 1030 · Tél. : +237 673 33 ...'
- L4: B='  ARCHITECTURE & DÉMARRAGE'
- L5: B='▸ Hors connexion' · D="Avant la tournée, rends le fichier disponible hors connexion : dans l'application Google Sheets, active l'option « Di..."
- L6: B='▸ 13 feuilles' · D='ACCUEIL · PARAMETRES · PRODUCTEURS · PESEES · PAIEMENTS · AVANCES · FONDS PISTEURS · VENTES · CHARGES · RECU PRODUCTE...'
- L7: B='▸ Flux de données' · D='PARAMETRES → PRODUCTEURS → PESEES → PAIEMENTS → AVANCES → RECU PRODUCTEUR ; FONDS PISTEURS ; VENTES ; CHARGES → ANNEE...'
