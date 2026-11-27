# FitClub Manager — Application de Gestion de Salle de Sport

**FitClub Manager** est une application web full-stack de gestion d'une salle de sport, développée dans le cadre du module Développement Web. Elle permet de gérer de manière centralisée les **adhérents**, les **formules d'abonnement**, le **planning des cours collectifs** ainsi que les **réservations** des membres.

---

## Auteur

* **Ahmed Alimi** — Étudiant en 4ème année Génie Informatique (IGL3)

---

## Fonctionnalités principales

* **Gestion des Adhérents (`/adherents`) :** Inscription, consultation, modification et suppression des membres, avec association à une formule d'abonnement active.
* **Gestion des Abonnements (`/abonnements`) :** Création et suivi des formules tarifaires (durée, prix, description, statut).
* **Gestion des Cours (`/cours`) :** Planification des séances collectives (intitulé, coach, date/heure, capacité maximale).
* **Gestion des Réservations (`/reservations`) :** Inscription des adhérents aux cours disponibles, suivi des places restantes et annulation.
* **Tableau de bord & Navigation :** Interface réactive développée avec Angular, intégrant le routage côté client et la communication asynchrone avec l'API REST.

---

## Architecture & Technologies

Le projet repose sur une architecture 3-tiers conteneurisée via Docker Compose :

| Couche | Technologie | Rôle |
| :--- | :--- | :--- |
| **Frontend** | Angular, TypeScript, HTML5/CSS3, Nginx | Interface utilisateur SPA servie via un serveur web Nginx avec redirection des routes (`try_files`). |
| **Backend** | Java 17, Spring Boot, Spring Data JPA / Hibernate, SpringDoc OpenAPI | API REST exposant les endpoints métier et la documentation interactive Swagger. |
| **Base de données** | MySQL 8.0 | Persistance relationnelle des données (volume Docker nommé `dbdata`). |
| **Conteneurisation** | Docker & Docker Compose | Orchestration complète des trois services (`db`, `api`, `frontend`) en une seule commande. |

### Structure du dépôt

    Alimi-Ahmed-projet-angular/
    ├── Backend/
    │   └── fitclub-api/          # Code source Spring Boot, pom.xml et Dockerfile backend
    ├── frontend/                 # Code source Angular, tests unitaires (.spec.ts), nginx.conf et Dockerfile
    ├── docs/                     # Captures d'écran (Swagger UI) et schémas d'architecture / UML
    ├── rapport/                  # Rapport final du projet au format PDF
    ├── presentation/             # Support de présentation pour la soutenance
    ├── docker-compose.yml        # Orchestration complète (MySQL + API + Frontend)
    ├── docker-compose.dev.yml    # Base de données seule pour le développement local
    ├── .env.example              # Modèle des variables d'environnement
    └── README.md                 # Documentation principale du projet

---

## Prérequis

Pour exécuter l'application complète sans avoir à installer Java, Maven, Node.js ou MySQL sur votre machine, vous devez uniquement disposer de :

* **Git**
* **Docker Desktop** (incluant Docker Engine et Docker Compose v2+)

---

## Installation et Lancement (Docker)

1. **Cloner le dépôt :**

       git clone https://github.com/Angluar-ICE4/Alimi-Ahmed-projet-angular.git
       cd Alimi-Ahmed-projet-angular

2. **Configurer les variables d'environnement :**
   Copiez le fichier modèle `.env.example` vers `.env` à la racine du projet :
   * **Sous Linux / macOS / Git Bash :** `cp .env.example .env`
   * **Sous Windows PowerShell :** `Copy-Item .env.example .env`

3. **Construire et démarrer l'ensemble des services :**

       docker compose up --build

   *(Le premier démarrage peut prendre quelques minutes le temps de télécharger les images Docker et de compiler le backend et le frontend. Attendez l'apparition du message `Started FitclubApiApplication` dans les logs.)*

4. **Arrêter l'application :**
   * Pour arrêter les conteneurs tout en conservant les données en base : `docker compose down`
   * Pour arrêter les conteneurs et réinitialiser complètement la base de données : `docker compose down -v`

---

## URLs d'accès

Une fois les conteneurs démarrés, les différents services sont accessibles aux adresses suivantes :

* **Application Web (Frontend Angular) :** http://localhost:4200
* **Documentation API (Swagger UI) :** http://localhost:8081/swagger
* **Spécification OpenAPI (JSON) :** http://localhost:8081/api-docs

---

## Documentation API (Swagger UI)

L'API REST du backend est entièrement documentée et testable directement depuis l'interface Swagger UI :

![Endpoints Réservations Swagger UI](docs/swagger.png)

### Exemple de test d'endpoint (`POST /api/reservations`) et gestion de conflit (HTTP 409)

![Requête POST /api/reservations](docs/swagger-post-request.png)

![Réponse HTTP 409 et schémas OpenAPI](docs/swagger-post-response.png)

---

## Tests Unitaires (Frontend)

Les tests unitaires Angular couvrent le service HTTP (`AbonnementService` via `HttpTestingController`) ainsi que le composant d'affichage (`AbonnementListComponent`). Pour les exécuter localement depuis le dossier `frontend/` :

    cd frontend
    npm install
    ng test

---

## Sources externes et références

* **Intelligence Artificielle (Assistance au développement) :**
  * [Claude (Anthropic)](https://claude.ai/) — Utilisé comme assistant de développement pour l'accompagnement sur l'architecture Angular/Spring Boot, la configuration Docker et la rédaction des tests unitaires.
* **Documentations techniques officielles :**
  * [SpringDoc OpenAPI](https://springdoc.org/) — Génération automatique de la documentation Swagger UI.
  * [Documentation officielle Docker & Docker Compose](https://docs.docker.com/compose/) — Conteneurisation multi-étapes (multi-stage builds) pour Maven/JDK et Node/Nginx.