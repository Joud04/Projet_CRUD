# KBO CRUD

Ce projet est une application backend permettant de gérer les données de la Banque-Carrefour des Entreprises (BCE) de Belgique.

## Choix

* Langage : TypeScript (Node.js).
* Base de Données :PostgreSQL.
* ORM :TypeORM.
* Import : Node.js Streams
    * Justification : Les fichiers de la BCE (notamment `activity.csv` > 1.5 Go) ne peuvent pas être chargés entièrement en mémoire RAM. Le script d'importation lit les fichiers ligne par ligne et insère les données par paquets de 2000 lignes, garantissant une utilisation mémoire minimale.

## Modèle de Données

La base de données est structurée autour de 4 entités principales liées par des relations `One-to-Many` :

1.  Enterprise (Table Principale) : Contient le numéro BCE (Clé Primaire), le statut et la forme juridique.
2.  Denomination : Contient les noms de l'entreprise. Une entreprise peut avoir plusieurs dénominations.
3.  Establishment : Contient les unités d'établissement (succursales).
4.  Activity : Contient les codes NACE (activités économiques).

Intégrité Référentielle :
Toutes les relations sont configurées avec `ON DELETE CASCADE`. La suppression d'une entreprise entraîne automatiquement la suppression de ses noms, activités et succursales liés.

## Installation et Lancement

### 1. Prérequis

* Node.js 
* PostgreSQL

### 2. Installation des dépendances

npm install

### 3. Configuration de la Base de Données

Le projet se connecte à une base PostgreSQL locale.

Fichier de configuration : src/data-source.ts

Base de données par défaut : kbo_database

### 4. Importation des Données (ETL)
Le script d'importation gère le chargement des CSV situés dans le dossier data/.

Note: Les fichiers CSV complets de la BCE étant trop volumineux pour le dépôt Git (> 1.5 Go), des fichiers plus petits sont fournis dans le dossier data/.

Pour tester l'importation :

Rendez-vous dans le dossier data/.

Renommez les fichiers sample_*.csv en retirant le préfixe sample_ (ex: sample_enterprise.csv devient enterprise.csv).

Lancez le script :

npx ts-node src/import-script.ts

Utilisation
Option A : Démonstration CRUD (Console)
Un scénario de test automatisé exécute toutes les opérations demandées dans le sujet :

Create : Création d'une entreprise.

Read : Affichage des détails.

Update : Modification du nom.

Delete : Suppression de l'entreprise et vérification de la suppression.

Lancer le scénario :

npx ts-node src/index.ts

Option B : Interface Web 
Une interface utilisateur permet de rechercher et visualiser les entreprises présentes en base.

Lancer le serveur :

npx ts-node src/server.ts
Ouvrir le navigateur sur : http://localhost:3000

Rechercher un numéro (Utilisez 0999.888.777 si vous avez lancé le script de test, ou un numéro présent dans vos CSV).