# Hepta-SVT — guide de reprise

Mis à jour pour que n'importe quelle session reprenne le travail sans recommencer à zero.

## Architecture
- Site statique sur GitHub Pages (depot `Hepta-SVT/Hepta-SVT`, branche `main`). Pas de build : une fusion sur `main` publie en ~1 min.
- Backend : Supabase (projet `hepta-svt`, région eu-west-3) pour les comptes, la progression, le classement et le journal d'activité. La clé publique (publishable) est dans `js/auth.js` ; la sécurité repose sur les règles RLS.

## Fichiers
- `index.html`, `css/style.css`
- `js/auth.js` : inscription/connexion (identifiant + code, converti en e-mail fictif `identifiant@hepta.svt`), synchro de la progression, changement de code
- `js/curriculum.js` : niveaux → semestres → unités → leçons (champ `open` = `openSummary('id')`, `locked` = « bientôt »)
- `js/catalog.js` : navigation (accueil, niveau, unité)
- `js/lessons.js` : contenu des résumés interactifs (blocs : points, map, flow, compare, cards, check, schema, abo)
- `js/summary.js` : moteur des résumés + barre de progression (serie de jours, points)
- `js/teacher.js` : page « louhat al-ustadz » (enseignant seulement)
- `js/quiz.js`, `js/game.js`, `js/data.js` : quiz, ju de mots, banques de questions
- `pdfs/` : séries d'exercices et examens régionaux (listés dans `curriculum.js`)

## Base de données (Supabase)
Tables : `profiles` (`progress` jsonb : game, quiz, learn), `scores`, `activity`, `teachers`.
RPC : `get_leaderboard`, `is_teacher`, `teacher_overview`, `teacher_student_activity`, `teacher_student_scores`, `teacher_reset_code`.
Rôle enseignant = ligne dans `teachers` (ajoutée par SQL). Les noms réservés (admin, prof, hepta, abdo...) sont refusés par le trigger `handle_new_user`.

## Méthode de travail
- Toujours : branche → PR → fusion squash. Enregistrer le travail en cours sur une branche (le bac à sable de l'outil de test est réinitialisé entre deux appels).
- Tests : Playwright headless (`pip install playwright` + `playwright install chromium` + bibliothèques apt), viewport 360-390 px. Comptes de test : préfixe `zz`, à supprimer ensuite (scores, activity, puis auth.users).
- Programme scolaire : ne jamais inventer. 3APIC : S1 nutrition (5 leçons), S2 relation + immunité. 2APIC S1 : 5 leçons. 1APIC : à confirmer avec la répartition annuelle de l'enseignant.
- Contenu scientifique rédigé en propres mots (français simple, termes difficiles traduits en arabe), aprs vérification par plusieurs sources.
- Le propriétaire limite la longueur des réponses : réponses courtes.

## Ce qui reste
1. Résumés interactifs de la présente période prioritaire : 3APIC S1 (début : digestion).
2. Deux leçons immunitaires manquantes dans le programme 3APIC S2, puis 2APIC, puis 1APIC.
3. « Question du jour », codes de classe, insignes.
4. PWA hors-ligne, compression des PDF restants, vérification scientifique par l'enseignant (sérum curatif, nerfs créniens/rachidiens, réponse cellulaire).
