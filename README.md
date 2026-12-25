![Velinoxe, galerie photo et vidéo pour Windows](images/Velinoxe-Banniere.png)

# Velinoxe

Je développe **Velinoxe**, une galerie photo et vidéo pour Windows, et **Velinoxe Studio**, l’application qui sert à préparer et publier son catalogue.

Je travaille sur deux expériences. Côté lecteur, je veux qu’on puisse retrouver un média, composer ses collections et consulter ses catégories hors ligne. Côté édition, je veux pouvoir traiter un lot entier, contrôler ce qui part en publication et retrouver rapidement un média signalé.

**[Les applications](#les-applications) · [Architecture](#architecture) · [État du projet](#état-du-projet) · [Faire un retour](#faire-un-retour)**

## Les applications

| Application | À quoi elle sert |
| --- | --- |
| **Velinoxe** | Parcourir un catalogue organisé, mettre des médias en favoris, créer des collections personnelles et choisir les catégories à télécharger. |
| **Velinoxe Studio** | Importer et classer des lots de photos ou de vidéos, valider les médias, préparer les mises à jour et suivre l’historique des publications. |

### Dans la galerie

- Recherche, filtres et catégories réparties entre un espace général et un espace adulte.
- Favoris et collections personnelles enregistrés sur l’appareil.
- Consultation hors ligne du contenu installé et accès protégé par un PIN local.
- Gestion du stockage par catégorie. Une catégorie peut être retirée de l’appareil puis téléchargée à nouveau.
- Journal des versions, suivi des téléchargements et signalement à partir de l’identifiant stable du média.

### Dans Studio

- Import en lot, détection des doublons et préparation des miniatures.
- Conversion des médias vers des formats de lecture communs et suppression des métadonnées source dans les nouvelles copies publiées.
- Validation, classement et retrait des médias avant ou après publication.
- Préparation des manifestes signés, configuration des miroirs et suivi des versions.
- Gestion du lien de support et des raisons proposées dans le formulaire de signalement.

## Architecture

**C# · .NET 10 · WPF · SQLite · FFmpeg · LibVLC**

Les deux applications ciblent **Windows 10 et 11 sur x64**. Studio prépare les copies à publier. La galerie conserve localement le contenu téléchargé et les préférences de l’utilisateur.

| Manifeste | Rôle |
| --- | --- |
| `catalogue.json` | Décrit la version courante du catalogue, ses médias et les liens vers leurs miroirs. |
| `logiciel.json` | Indique la version du client, les liens vers l’installateur et son empreinte de vérification. |

Les fichiers et les manifestes sont récupérés en HTTPS. Les manifestes sont signés et Velinoxe vérifie l’empreinte des fichiers téléchargés. Un média peut avoir plusieurs sources, essayées dans l’ordre prévu. Si le client saute plusieurs versions, il peut récupérer les fichiers qui lui manquent à partir du dernier catalogue.

## État du projet

Velinoxe est **en développement**. Les deux applications, les installateurs Windows et la chaîne de publication existent. Je travaille sur la mise en place de la distribution et les essais avec un premier catalogue.

Mes priorités sont de valider la disponibilité des miroirs, de tester le parcours de mise à jour sur une installation réelle et d’améliorer l’import des gros lots. Je teste aussi les cas concrets qui peuvent interrompre le parcours, comme un téléchargement coupé ou un miroir devenu indisponible.

## Faire un retour

Pour un bug ou une idée, indique l’application concernée, sa version, ta version de Windows et les étapes pour reproduire le comportement. Pour signaler un média, utilise le support accessible dans Velinoxe et transmets son identifiant. Garde les détails du signalement dans ce canal privé.

---

<a href="images/Velinoxe-Avatar.png"><img src="images/Velinoxe-Avatar.png" alt="Symbole officiel de Velinoxe" width="64"></a>

[Logo carré](images/Velinoxe-Avatar.png) · [Bannière Velinoxe](images/Velinoxe-Banniere.png)
