# FlatLab — Site Web Officiel · Design Spec

**Date** : 2026-04-18  
**Statut** : Validé  
**Phase** : 1 — Frontend avec données mockées (Phase 2 = API Lodgify)

---

## 1. Contexte & Objectifs

FlatLab est une agence de conciergerie / gestion locative courte durée basée à Dubai. Le site a deux missions distinctes :

1. **Acquérir des propriétaires** qui veulent déléguer la gestion de leur bien
2. **Permettre aux voyageurs** de trouver et réserver un appartement

Le site actuel (flat-lab.com, propulsé par Lodgify) est fonctionnel mais manque d'identité premium et de page de conversion propriétaires. Ce nouveau site remplace l'existant.

---

## 2. Identité de marque

- **Couleur principale** : `#1061FF` (bleu électrique)
- **Logo** : PNG blanc sur fond transparent (`/Downloads/7e22e3d7-f043-4fe2-af95-6f6c63b4961c.png`)
- **Ton** : Rassurant, premium, expert, humain et chaleureux
- **Design** : Minimaliste, mobile-first, inspiré Airbnb × Notion

---

## 3. Stack technique

| Élément | Choix |
|---|---|
| Framework | Next.js (App Router) |
| Styles | Tailwind CSS |
| i18n | next-intl |
| Formulaires | React Hook Form |
| Animations | Framer Motion (légères) |
| Déploiement | Vercel |

---

## 4. Internationalisation

- **Phase 1** : FR + EN
- **Phase 2+** : AR (RTL), ES
- Routing par chemin : `/fr/`, `/en/`, `/ar/`, `/es/`
- `next-intl` gère le RTL automatiquement pour l'arabe
- Fichiers de traduction JSON par langue dans `/messages/`

---

## 5. Architecture des pages

```
/[locale]/                        → Homepage
/[locale]/owners                  → Page propriétaires (conversion)
/[locale]/apartments              → Catalogue appartements
/[locale]/apartments/[slug]       → Fiche appartement
/[locale]/about                   → À propos
/[locale]/contact                 → Contact
```

---

## 6. Composants globaux

| Composant | Description |
|---|---|
| `Navbar` | Logo + navigation + `LanguageSwitcher` + CTA "Confier mon bien" |
| `LanguageSwitcher` | Dropdown FR / EN / AR / ES |
| `WhatsAppButton` | Bouton sticky bas-droite, click-to-chat |
| `Footer` | Logo + liens + réseaux sociaux + légal + switch langue |

---

## 7. Pages — Détail des sections

### 7.1 Homepage (`/`)

| # | Section | Contenu |
|---|---|---|
| 1 | **Hero** | Photo immersive plein écran + tagline + barre de recherche (Destination / Dates / Voyageurs) |
| 2 | **Stats Bar** | 4 chiffres clés : apparts gérés, note Google, taux d'occupation, années d'expérience |
| 3 | **Appartements en vedette** | Grille 3-4 cards + bouton "Voir tous les appartements" |
| 4 | **Bloc propriétaires** | Pitch court + 3 bénéfices clés + CTA → /owners |
| 5 | **Comment ça marche** | Timeline 3 étapes pour chaque audience |
| 6 | **Témoignages** | Carousel · étoiles · photo · nom · texte |
| 7 | **Double CTA final** | "Réserver un appartement" + "Confier mon bien" · fond #1061FF |
| — | **Footer** | Standard |

### 7.2 Page Propriétaires (`/owners`)

| # | Section | Contenu |
|---|---|---|
| 1 | **Hero** | Titre fort + promesse + CTA "Estimer mes revenus" |
| 2 | **Simulateur de revenus** | Surface (m²) + type de bien + localisation → estimation mensuelle + CTA "Confirmer avec un expert" |
| 3 | **Nos services** | Grille 6 services : Photos pro · Gestion clés · Nettoyage · Pricing dynamique · Maintenance · Support 24/7 |
| 4 | **Étapes de collaboration** | Timeline 4 étapes : Audit gratuit → Mise en ligne → Gestion complète → Versement mensuel |
| 5 | **Témoignages propriétaires** | 2-3 avis avec photo + nom + ville |
| 6 | **FAQ** | Accordéon 6-8 questions : commission, contrat, visibilité, accès, résiliation |
| 7 | **Formulaire de contact** | Nom · Email · Téléphone · Type de bien · Message + bouton WhatsApp |

### 7.3 Catalogue Appartements (`/apartments`)

- Barre de recherche (Destination / Dates / Voyageurs)
- Filtres : Prix · Chambres · Équipements · Quartier
- Grille de `ApartmentCard` (photo, nom, note, prix/nuit, ville)
- Pagination / "Charger plus"
- **Phase 1** : données mockées en JSON local
- **Phase 2** : données depuis API Lodgify

### 7.4 Fiche Appartement (`/apartments/[slug]`)

- Galerie 5 photos (grille)
- Nom + note + nombre d'avis + localisation
- Détails : capacité, chambres, surface
- Widget de réservation : calendrier check-in/check-out + bouton "Réserver maintenant"
- Section équipements (tags)
- Section avis
- **Phase 1** : mock statique + bouton redirige vers flat-lab.com (Lodgify)
- **Phase 2** : calendrier et paiement via API Lodgify

### 7.5 À propos (`/about`)

- Story de FlatLab + valeurs
- Équipe (photos + noms + rôles)
- "La méthode FlatLab" (3-4 points différenciants)
- Ton humain, chaleureux — crée la connexion et la confiance

### 7.6 Contact (`/contact`)

- Formulaire : Nom · Email · Téléphone · Message
- Numéro WhatsApp direct
- Email de contact
- Lien "Demander un audit gratuit" → /owners

---

## 8. Composants clés

| Composant | Page(s) | Notes |
|---|---|---|
| `SearchBar` | Home hero, /apartments | Destination + Dates + Voyageurs |
| `ApartmentCard` | /apartments, Home | Photo + nom + note + prix |
| `RevenueSimulator` | /owners | Formulaire interactif → estimation |
| `ContactForm` | /owners, /contact | React Hook Form + validation |
| `TestimonialsSection` | Home, /owners | Carousel ou grille |
| `StatsBar` | Home | Chiffres clés animés |
| `ProcessTimeline` | Home, /owners | Étapes visuelles |
| `FAQ` | /owners | Accordéon |

---

## 9. Données mockées (Phase 1)

Fichier `/data/apartments.ts` — tableau d'appartements avec :
- `slug`, `name`, `location`, `price`, `rating`, `reviews`, `images[]`, `amenities[]`, `bedrooms`, `capacity`, `description`

Fichier `/data/testimonials.ts` — avis propriétaires et voyageurs.

---

## 10. Stratégie de conversion

- **WhatsApp sticky** : visible sur toutes les pages
- **Simulateur de revenus** : hook d'engagement principal pour les propriétaires
- **Double CTA** : chaque page se termine avec un appel à l'action clair
- **Formulaire propriétaire** : sur /owners et /contact
- **Preuves sociales** : stats + avis sur Home et /owners

---

## 11. SEO

- Next.js App Router avec `generateMetadata` par page et par locale
- Sitemap multilingue via `next-sitemap`
- Balises Open Graph pour partage réseaux sociaux
- Mots-clés cibles : "gestion location courte durée Dubai", "conciergerie Airbnb Dubai", "location appartement Dubai"

---

## 12. Phasage

### Phase 1 (ce spec)
- Site complet avec toutes les pages
- Données mockées pour les appartements
- Bouton "Réserver" sur /apartments/[slug] redirige vers flat-lab.com
- FR + EN

### Phase 2 (après accès compte Lodgify)
- Branchement API Lodgify sur /apartments et /apartments/[slug]
- Calendrier de disponibilité en temps réel
- Paiement en ligne
- AR + ES

---

## 13. Hors scope

- Back-office / CMS (Lodgify gère les réservations)
- Authentification utilisateur
- Système de paiement en Phase 1
