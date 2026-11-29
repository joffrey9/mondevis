---
name: profil-mondevis
description: Profil du projet MonDevis — SaaS de devis et factures pour artisans, projet prioritaire de Jo.
---

# Profil projet : MonDevis

## Règles d'utilisation

- Ce profil contient uniquement des informations confirmées par Jo.
- Ne jamais enregistrer de mots de passe, clés API, tokens, données bancaires ou autres données sensibles.
- Le profil est évolutif : une préférence ou une décision peut être modifiée ou supprimée à la demande de Jo.
- Ce projet est indépendant de Fortemps, DevisFlash, BOT ETF et Vidéos UGC. Ne pas mélanger leurs contextes, fichiers ou décisions.
- Projet commercial : Jo souhaite recevoir de l'aide pour le développer et générer des revenus.

## Identité

- **Nom** : MonDevis
- **Rôle** : vendre un service de devis et factures aux artisans de tous métiers.
- **Dossier** : `/Users/macwdbsequoia/Desktop/dossier Freebuff/mondevis/`
- **Priorité** : projet prioritaire actuel de Jo.

## Stack technique

- **Next.js 16** (App Router) + React 19 + TypeScript strict
- **Prisma 6** — base PostgreSQL (Neon)
- **NextAuth v5** (Google OAuth + Magic Link Resend + Credentials)
- **Resend** — emails transactionnels
- **jsPDF** — génération PDF (devis & factures)
- **Stripe** — abonnements (Checkout, Webhook, Customer Portal)
- **Peppol** (e-invoice.be) — facturation électronique B2B belge
- **Vitest** — tests unitaires

## Objectif

Application web SaaS permettant aux artisans de créer, signer et envoyer des devis et factures professionnels. Modèle de revenus : abonnement (Stripe).

## Statut

- **Version utilisable** — fonctionnelle, déployée sur Vercel.
- Authentification, création de devis/factures, envoi email, Stripe opérationnels.
- En recherche active de clients.
- **Comptes IG/FB MonDevis récents (confirmé par Jo le 04/09/2026)** : créés
  récemment, **aucune audience seedée** — Jo n'a pas partagé les posts avec ses
  amis/connaissances. Conséquence : portée organique ~0 au départ, inbound
  quasi nul les premières semaines → ne pas interpréter un triage vide comme un
  échec ; travailler la portée (follows ciblés, engagement, éventuel boost) avant
  d'attendre des réponses.

- **Cap TikTok (décision Jo 13/10/2026)** — voir Décisions importantes.
- **Production saine (29/11/2026)** — `mondedevis.eu` sert le Pro à **9,99 €/mois**
  (accueil, `/pricing`, `/cgv`) et le Checkout utilise le prix **live** 9,99 €.
  Accueil aligné sur la charte des autres pages ; footer avec Facebook, Instagram,
  LinkedIn, TikTok et YouTube officiels. Checkout 9,99 € testé de bout en bout par
  Jo. Détail et vérifications : `REPRISE-2026-11-29.md`.

## Priorités

> **Réorientation du 29/11/2026** : Jo constate que le social organique ne donne
> rien (≈2 500 vues cumulées, 0 contact) et que le B2B à froid est trop long et
> trop difficile à cibler. Ces deux canaux sont **en pause**. La priorité est de
> **choisir un canal d'acquisition alternatif et le tester**, pas de produire
> plus de contenu. Détail et pistes : `REPRISE-2026-11-29.md` (§ Relance).

1. **Trouver et tester un canal d'acquisition alternatif** (décision 29/11/2026).
2. **Google Ads « facture Peppol »** — plan prêt, jamais lancé (`TEST-GOOGLE-ADS.md`, 70 € / 7 jours) : la piste la plus rapide pour mesurer l'intention réelle.
3. **SEO « facture électronique Peppol »** — page d'atterrissage dédiée + JSON-LD FAQPage (coût 0, effet lent).
4. Améliorer la rétention et la conversion (prix, tunnel, onboarding).
5. Relances WhatsApp : uniquement en conversion (jamais à froid).
6. Social organique et B2B à froid : **ne pas relancer** sans décision explicite de Jo.

## Prochaines étapes

- [ ] Campagne d'acquisition (posts réseaux, WhatsApp, Meta Ads).
- [ ] Suivi des testeurs et retours utilisateurs.
- [ ] Optimisation du tunnel de conversion (landing → inscription → abonnement).
- [ ] **Données structurées FAQPage (demandé par Jo le 29/11/2026, à faire plus tard)** :
  JSON-LD `FAQPage` sur l'accueil avec les 6 questions de `#faq`, pour le SEO.
- [ ] **RAPPEL DEMANDÉ PAR JO (02/11/2026)** : mettre la page Stripe Checkout en
  français (`locale: "fr"` dans `createCheckoutSession`, `src/app/actions/checkout.ts`).
  À faire plus tard, Jo a dit de laisser en l'état pour l'instant.

## Contraintes

- **Migrations Prisma obligatoires** : toute modification de `prisma/schema.prisma` doit générer une migration (`prisma migrate dev`), jamais de `db push`.
- Prisma CLI lit `.env` (pas `.env.local`) : sourcer les variables avant chaque commande.
- Le build Vercel exécute `prisma migrate deploy` automatiquement.
- Respecter les conventions Next.js du dossier `node_modules/next/dist/docs/`.

## Décisions importantes

- **Relance de l'acquisition (décision Jo 29/11/2026)** : le social organique
  (~2 500 vues, **0 contact**) et le B2B sortant (fiduciaires, groupes FB) sont
  jugés **trop longs et trop difficiles à cibler**. Jo met ces deux canaux en
  pause et demande une **solution alternative** pour relancer le projet. Ne pas
  reproposer « plus de posts », « plus de vidéos » ou « plus de prospection à
  froid » comme réponse : proposer un canal mesurable, avec un budget, une durée
  et une règle de décision. Pistes classées dans `REPRISE-2026-11-29.md`.
  **Prochaine question attendue** : le lancement du test Google Ads Peppol (ou sa
  variante SEO à budget 0) — prompt prêt à coller dans `REPRISE-2026-11-29.md`
  (§ Prochaine question probable). Ne pas relancer le sujet de soi-même avant.
- **Tarif Pro 9,99 €/mois en prod (29/11/2026)** : prix Stripe **live**
  `price_1UfvP7RvirNv9z5klf9JOfnI` (l'ancienne valeur du `.env.local` n'existait
  qu'en mode test → `No such price` au Checkout). `NEXT_PUBLIC_STRIPE_PRICE_ID_PRO`
  mis à jour dans `.env.local` **et** dans Vercel Production, puis redéployé.
  Business 49 € inchangé (`price_1U1fSHRvirNv9z5kG7HMn7ZU`), **tarif confirmé par Jo le
  29/11/2026** : ne pas le modifier sans demande. L'ancien prix Pro
  19 € (`price_1U1fSGRvirNv9z5kcxZyPNK7`) a été **archivé le 29/11/2026** à la
  demande de Jo (`active=false`) : plus proposé au checkout, les abonnés existants
  gardent leur montant.
- **Secret webhook Stripe renouvelé (29/11/2026)** : l'ancien `STRIPE_WEBHOOK_SECRET`
  avait fuité lors d'un `netlify env:import`. Nouvel endpoint
  `we_1UhBJRRvirNv9z5kyrizx1ib` (`https://mondedevis.eu/api/webhooks/stripe`, mêmes
  4 événements), secret stocké en **Secret** sur Vercel, ancien endpoint supprimé.
  `GROQ_API_KEY` a aussi été **remplacée le 29/11/2026** (clé validée contre
  `/openai/v1/models`, posée en Secret sur Preview + Production, route
  `/api/generate-description` testée en prod). L'ancienne clé a été **révoquée par Jo
  le 29/11/2026** : rotation close, ne pas relancer le sujet.
- **Navbar et FAQ (29/11/2026)** : la Navbar est montée sur les pages publiques
  (accueil, `/pricing`, `/cgv`, mentions légales, confidentialité, rétractation) et
  **jamais** sur `/dashboard` ni `/auth` (ils ont leur propre en-tête). Elle est en
  `sticky`, pas `fixed` : ne pas réintroduire `overflow-hidden` sur un conteneur
  parent, cela casserait le sticky. Ses liens pointent vers `/#features`,
  `/#how-it-works`, `/#pricing`, `/#faq` pour fonctionner depuis n'importe quelle
  page, et l'accueil contient la section FAQ correspondante.
  Mobile vérifié au navigateur (320/390 px) : le tableau comparatif de `/pricing`
  est masqué sous `md` au profit de cartes empilées (il débordait), le menu s'ouvre
  en surimpression (`absolute top-full`, sans étirer la Navbar) et le fond de la
  Navbar est à 0.94 d'opacité pour rester lisible sans `backdrop-filter`.
- **Réseaux officiels dans le footer (29/11/2026)** : Facebook et Instagram
  `@mondedevis`, LinkedIn `in/joffrey-fortemps-b56664a7`, TikTok
  `@mondedevis.eu`, YouTube `@joffreyfortemps5372`.
- **« Déploiement impossible » = commits non poussés (29/11/2026)** : deux commits
  traînaient en local (`aaaedfa..6ffce43`), Vercel servait un build vieux de 9 jours.
  Vérifier `git log origin/master..HEAD` avant d'accuser Vercel.
- **Charte de l'accueil (29/11/2026)** : Jo veut les **mêmes couleurs que les autres
  pages**. L'accueil utilise donc le fond `#fafbff`, les halos flous violet/rose, les
  cartes glass et les boutons indigo→violet de `/pricing`. Ne pas réintroduire de hero
  indigo foncé ni de footer noir. Les CTA sont des `<Link>` (jamais des `<button>` sans
  handler) et le footer pointe vers Facebook/Instagram `@mondedevis` et TikTok
  `@mondedevis.eu`.
- **Cap TikTok (décision Jo 13/10/2026)** : IG, LinkedIn, YouTube et FB organiques
  = ~0 retour confirmé → **test structuré de 4 semaines sur TikTok** (haut de
  tunnel : visibilité + DM, pas vente directe). Angle : « menuisier qui aide les
  autres artisans » — Jo = vrai artisan = crédibilité. Plan : `PLAN-TIKTOK-2026.md` ·
  lancement + scripts : `TIKTOK-LANCEMENT.md` · 3 clips 9:16 déjà générés depuis la
  démo (`demo-video/tiktok/`, script `build-tiktok.sh` reproductible). Cadence
  3 vidéos/semaine (mar/jeu/sam 18-20 h) + re-post Reels/Shorts. **Décision finale
  09/11/2026** : continuer si 1 vidéo > 1 000 vues ou ≥ 2 DM qualifiés, sinon le
  temps bascule sur le B2B fiduciaires. ⚠️ L'installation ffmpeg locale n'a PAS de
  filter `drawtext` → titres générés en PNG via PIL (`make-titles.py`), filter_complex
  sur une seule ligne (multi-lignes = binding error sur ffmpeg 8.1.1).
- **Démarchage WhatsApp à froid : EN PAUSE (décision 04/09/2026)** — 0 réponse sur ~15 contacts froids
  (5 FR 17-19/08 + 10 BE 30/08). Focus déplacé sur l'**inbound** : posts programmés jusqu'au 02/10
  (vague 1 = 10/10 en place) + triage rapide des réponses IG/FB. WhatsApp reste un canal de
  **conversion** pour les gens déjà intéressés (ceux qui répondent « DEVIS »), pas un canal de
  prospection à froid. Ne pas relancer de vague WhatsApp sans nouvelle décision de Jo.
- **Base de données** : PostgreSQL via Neon (serverless).
- **Authentification** : NextAuth v5 avec Google OAuth + Magic Link + Credentials.
- **Emails** : Resend pour tous les envois (auth + devis/factures).
- **Paiements** : Stripe Checkout + Webhooks + Customer Portal.
- **Facturation B2B** : Peppol via e-invoice.be pour la Belgique.
- **France ≠ Peppol (vérifié le 30/09/2026)** : la réforme française passe par les
  Plateformes Agréées + PPF — réception obligatoire depuis le 01/09/2026, émission
  TPE/PME au 01/09/2027. Le bouton Peppol reste volontairement limité aux factures BE.
  UBL (générateur `src/lib/ubl.ts`) fait partie des 3 formats FR autorisés (UBL/CII/Factur-X).
  Mentions marketing corrigées le 30/09 (FAQ + accueil : précision BE uniquement + calendrier FR).
- **Pas de duplication PDF** : builders partagés client/serveur dans `src/lib/pdf/`.
- **Bilan stats 30/09/2026 (retour de vacances)** : IG 28 j = 267 vues (+92 %), 3 interactions, 0 follower ; FB = 92 vues, 15 contenus partagés, 0 follower. Cause : rituel sortant tourné 2 j/28 + audience de départ nulle (attendu, pas un échec).
- **Nouveau cap acquisition (décision 30/09/2026)** : l'organique pur jugé trop lent → priorité aux **groupes FB artisans** (demandes qualifiées) et aux **partenariats B2B** (fiduciaires = dizaines d'artisans d'un coup, argument Peppol obligatoire depuis 01/2026). Boost Meta Ads et rituel IG : non retenus pour l'instant. Objectif B2B : 1-2 partenaires actifs fin octobre.
- **Accès fondateur gratuit (décision 30/09/2026)** : Jo utilise MonDevis gratuitement —
  compte `joffreyfortemps@gmail.com` passé en `role: "admin"` en base ; `isSubscribed()`
  (`src/lib/subscription.ts`) traite le rôle admin comme abonné (quota devis illimité,
  futures fonctions Pro incluses), sans abonnement Stripe. Script de vérification :
  `scripts/verify-users.ts` (lecture seule). Prend effet en prod au prochain déploiement Vercel.
- **Aucune commission d'affiliation promise sans validation de Jo** (phrase « on discute » uniquement).
- **Canal « propre comptable » ÉCARTÉ (décision Jo 30/09/2026)** : ne jamais suggérer
  de solliciter le comptable de Jo pour le B2B — relation pro à préserver, projet séparé
  de la menuiserie. Remplacement : post LinkedIn d'annonce + confrères en opportuniste.
- **Déploiement du 30/09/2026** : corrections Peppol marketing + accès admin déployés en prod
  via `vercel --prod` (alias mondedevis.eu vérifié). Reconnexion Vercel CLI refaite (token expiré).
- **Compte démo B2B (30/09/2026)** : `demo@mondevis.eu` (mot de passe transmis à Jo, non stocké ici),
  profil Menuiserie Fortemps — Démo, devis DEV-2026-0001 (cuisine, TVA 21 % BE) et facture B2B
  FAC-2026-0001 (client pro TVA BE → bouton Peppol visible). Recréable via `scripts/seed-demo.ts`.
- **Cibles B2B nominatives (30/09)** : Pascale Collée (**BCC Consult**, Rixensart —
  a quitté fiduciaire-collee.be, canal info@fiduciaire-bcc.be, même tél = même personne),
  Didier Vander Auwera (Profidgest, dvda@fidgest.be), Alessandro Spadaro (Consultop) —
  voir tableau `PLAN-B2B-2026.md`.
- **Mots de passe dans le Trousseau d'accès macOS (30/09)** : service « MonDevis »,
  comptes joffreyfortemps@gmail.com et demo@mondevis.eu. Jamais dans les fichiers du
  projet (règle confirmée). Lecture : `security find-generic-password -s "MonDevis" -a <email> -w`.
- **Bouton Peppol : affichage vérifié en prod (30/09 soir)** — visible uniquement sur
  factures BE avec client pro (n° TVA). Jo a validé l'étape 1 du plan du soir : connexion
  perso + démo OK, bouton vu sur FAC-2026-0001 (Rénov'Bat SPRL, compte démo).
  Ne jamais cliquer « Envoyer via Peppol » sur la démo (client fictif).
- **Pas d'appels imposés aux fiduciaires (décision Jo 30/09 soir)** : Jo n'est pas à
  l'aise avec les échanges de vive voix — le kit B2B propose désormais une **démo vidéo
  de 3 min** envoyée sur simple demande (tournée une fois, réutilisable), un appel
  restant possible uniquement si le partenaire le demande. Guide :
  `DEMO-VIDEO-GUIDE.md`. Tous les templates ajustés (3 mails, relance J+3, réponse
  intéressé, post LinkedIn).
- **1er contact B2B envoyé (30/09 soir)** : Mail 1 → Pascale Collée (BCC Consult,
  info@fiduciaire-bcc.be). Relance J+3 le lun 05/10 si silence. Prévu : post LinkedIn
  jeu 01/10 matin (lien en 1er commentaire), Mail 2 Vander Auwera jeudi, Mail 3 Spadaro
  vendredi, tournage démo vidéo jeudi/vendredi.
- **Post LinkedIn publié (01/10 matin)** + **Mail 2 Vander Auwera envoyé (01/10)** —
  relances J+3 des deux le **lun 05/10** (template n°2). Mail 3 Spadaro prévu ven 02/10.
- **Démo vidéo terminée et validée par Jo (01/10)** : méthode « 2 passes » (voix au
  Dictaphone bloc par bloc + écran muet QuickTime, montage ffmpeg) —
  `demo-video/demo-mondevis-3min.mp4` (2:07, 1080p, 10 Mo). Voix -13,5 LUFS
  (compression + limiteur) + musique de fond libre de droits synthétisée localement.
  Structure : carte intro → devis **DEV-BE-2026-0001** (client pro fictif Charpentes &
  Associés SPRL, TVA BE 0876.543.210 fictive) → PDF en zoom lent → accepter →
  « Transformer en facture » (FAC-BE-2026-0002) → bouton Peppol montré SANS cliquer
  (~1:10-1:27) → carte de fin. ⚠️ Reste à faire : upload YouTube « non répertoriée » +
  test du lien en navigation privée. Téléprompteur : `TELEPROMPTEUR-DEMO-VIDEO.md`.
  Assemblage réutilisable : `demo-video/assemble-demo.mjs` (⚠️ toujours `-y` sur les
  écritures ffmpeg : sans lui, ffmpeg refuse d'écraser avec code de sortie 0 →
  fichiers périmés silencieux, bug corrigé le 01/10). Compte fal.ai verrouillé (TOP_UP).