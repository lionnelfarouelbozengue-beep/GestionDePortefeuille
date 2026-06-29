# 📱 BadWallet Web Dashboard

## Gestion de Portefeuille Électronique - Application Angular

---

## 📋 Description du Projet

**BadWallet Web Dashboard** est une application Angular Single Page Application (SPA) permettant la gestion de portefeuilles électroniques et l'exécution de transactions financières (dépôts, retraits, transferts, paiements de factures).

### 🎯 Objectifs

- Gestion des portefeuilles pour les clients et agents
- Opérations financières en temps réel
- Interface utilisateur intuitive et réactive
- Sécurisation des accès par rôles

---

## 🏗️ Architecture du Projet
GestionDePortefeuille/
├── src/
│ ├── app/
│ │ ├── core/ # Fonctionnalités centrales
│ │ │ ├── guards/ # Guards de routage
│ │ │ │ ├── client.guard.ts # Protection routes client
│ │ │ │ └── agent.guard.ts # Protection routes agent
│ │ │ ├── interceptors/ # Intercepteurs HTTP
│ │ │ │ └── error.interceptor.ts # Gestion globale des erreurs
│ │ │ └── services/ # Services centraux
│ │ │ └── balance-store.service.ts # Gestion du solde en temps réel
│ │ │
│ │ ├── shared/ # Éléments partagés
│ │ │ ├── pipes/ # Pipes personnalisés
│ │ │ │ ├── xof.pipe.ts # Formatage devise XOF
│ │ │ │ └── phone.pipe.ts # Formatage numéro de téléphone
│ │ │ └── components/ # Composants réutilisables
│ │ │ ├── toast/ # Notifications toast
│ │ │ │ └── toast.component.ts
│ │ │ └── loader/ # Indicateur de chargement
│ │ │ └── loader.component.ts
│ │ │
│ │ ├── features/ # Fonctionnalités principales
│ │ │ ├── dashboard/ # Tableau de bord
│ │ │ │ └── dashboard.component.ts
│ │ │ ├── transfer/ # Transfert d'argent
│ │ │ │ └── transfer.component.ts
│ │ │ ├── transactions/ # Historique des transactions
│ │ │ │ └── transactions.component.ts
│ │ │ ├── bills/ # Gestion des factures
│ │ │ │ ├── bills-current.component.ts # Factures impayées
│ │ │ │ └── bills-history.component.ts # Historique paiements
│ │ │ └── admin/ # Espace agent/admin
│ │ │ ├── wallets-list.component.ts # Liste des portefeuilles
│ │ │ ├── wallet-create.component.ts # Création de portefeuille
│ │ │ ├── deposit.component.ts # Opération de dépôt
│ │ │ └── withdraw.component.ts # Opération de retrait
│ │ │
│ │ ├── services/ # Services API
│ │ │ ├── wallet-api.service.ts # API portefeuilles
│ │ │ └── billing-api.service.ts # API factures
│ │ │
│ │ ├── app.routes.ts # Configuration des routes
│ │ └── app.component.ts # Composant racine
│ │
│ ├── assets/ # Ressources statiques
│ ├── environments/ # Environnements
│ ├── index.html # Page d'accueil
│ ├── main.ts # Point d'entrée
│ └── styles.css # Styles globaux
│
├── proxy.conf.json # Configuration proxy
├── package.json # Dépendances
├── angular.json # Configuration Angular
├── tsconfig.json # Configuration TypeScript
└── README.md # Documentation

text

---

## 🚀 Technologies Utilisées

| Technologie | Version | Utilisation |
|-------------|---------|-------------|
| **Angular** | 16+ | Framework principal |
| **RxJS** | 7.8+ | Programmation réactive |
| **TypeScript** | 5.0+ | Langage de programmation |
| **Angular CLI** | 16+ | Outil de développement |
| **Tailwind CSS** | - | Framework CSS |

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (v18.0.0 ou supérieur)
- **npm** (v9.0.0 ou supérieur)
- **Angular CLI** (v16.0.0 ou supérieur)

```bash
# Vérifier les versions
node --version
npm --version
ng version
🔧 Installation
1. Cloner le dépôt
bash
git clone https://github.com/votre-repo/GestionDePortefeuille.git
cd GestionDePortefeuille
2. Installer les dépendances
bash
npm install
3. Configuration du proxy (Backend API)
Créez un fichier proxy.conf.json à la racine :

json
{
  "/api": {
    "target": "http://localhost:8080",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
4. Démarrer l'application
bash
npm start
# ou
ng serve --proxy-config proxy.conf.json
L'application sera accessible sur : http://localhost:4200

🗺️ Routes de l'Application
Route	Description	Rôle
/dashboard	Tableau de bord avec solde et raccourcis	Client
/transfer	Transfert d'argent	Client
/transactions	Historique des transactions	Client
/bills/current	Factures impayées du mois	Client
/bills/history	Historique des paiements	Client
/admin/wallets	Liste des portefeuilles	Agent
/admin/wallet/create	Création d'un portefeuille	Agent
/admin/wallet/:id/deposit	Dépôt d'argent	Agent
/admin/wallet/withdraw	Retrait d'argent	Agent
🎯 Fonctionnalités Détailées
👤 Espace Client
Tableau de bord
Affichage du solde en temps réel

Accès rapide aux fonctionnalités

Graphiques des dépenses/revenus

Transfert d'argent
Envoi d'argent vers un autre numéro

Validation du numéro destinataire

Description optionnelle

Historique des transactions
Liste complète des mouvements

Filtres par date et type

Pagination et tri

Paiement de factures
Consultation des factures impayées

Filtrage par fournisseur

Paiement multiple en un clic

👨‍💼 Espace Agent
Gestion des portefeuilles
Liste paginée des portefeuilles

Recherche par numéro de téléphone

Création de nouveaux clients

Opérations financières
Dépôt d'argent

Retrait d'argent

Suivi des opérations

🔌 API Backend
L'application communique avec le backend BadWallet API sur http://localhost:8080.

Endpoints Utilisés
typescript
// Portefeuilles
GET    /api/wallets?page=0&size=10
POST   /api/wallets
GET    /api/wallets/{phone}
GET    /api/wallets/{phone}/balance
GET    /api/wallets/{phone}/transactions
POST   /api/wallets/{id}/deposit
POST   /api/wallets/withdraw
POST   /api/wallets/transfer
POST   /api/wallets/pay-factures

// Factures
GET    /api/external/factures
GET    /api/external/factures/history/{phone}
💻 Commandes Utiles
Développement
bash
# Démarrer le serveur de développement
ng serve

# Démarrer avec proxy
ng serve --proxy-config proxy.conf.json

# Générer un nouveau composant
ng generate component features/nom-composant --standalone

# Générer un service
ng generate service services/nom-service
Build & Test
bash
# Build de production
ng build

# Exécuter les tests
ng test

# Linter
ng lint
Nettoyage
bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install

# Nettoyer le cache Angular
ng cache clean
🛡️ Sécurité
Guards de Routes
ClientGuard : Protège les routes réservées aux clients

AgentGuard : Protège les routes réservées aux agents

Intercepteurs HTTP
ErrorInterceptor : Gestion centralisée des erreurs API

Affichage des notifications toast

Redirection automatique en cas d'erreur

🧪 Tests
bash
# Tests unitaires
ng test

# Tests avec couverture
ng test --code-coverage

# Tests end-to-end
ng e2e
🚢 Déploiement
Build de Production
bash
# Build
ng build --prod

# Les fichiers sont générés dans dist/
Déploiement sur Serveur
bash
# Copier les fichiers
scp -r dist/* user@server:/var/www/html/

# Ou utiliser un outil comme Nginx
🐛 Résolution des Problèmes
Erreur "Impossible d'obtenir /"
bash
# Vérifier app.routes.ts
# S'assurer qu'il y a une route par défaut
{
  path: '',
  redirectTo: '/dashboard',
  pathMatch: 'full'
}
Erreur CORS
bash
# Vérifier proxy.conf.json
# S'assurer que le target est correct
{
  "/api": {
    "target": "http://localhost:8080"
  }
}
Vulnérabilités npm
bash
# Corriger automatiquement
npm audit fix

# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
📚 Ressources
Documentation Angular

RxJS Documentation

Tailwind CSS

BadWallet API Documentation

👥 Équipe
Développeur : [Votre Nom]

📄 Licence
Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

🤝 Contribution
Les contributions sont les bienvenues ! Veuillez suivre ces étapes :

Fork le projet

Créer une branche (git checkout -b feature/AmazingFeature)

Commit les changements (git commit -m 'Add some AmazingFeature')

Push sur la branche (git push origin feature/AmazingFeature)

Ouvrir une Pull Request

📞 Contact
Pour toute question ou suggestion, n'hésitez pas à contacter l'équipe de développement.

Bon développement ! 🚀

text
