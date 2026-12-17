## Bonjour, bienvenu sur deya_recette.
React + JavaScript.

Je vais vous montrer comment fonctionne ce mini projet / test sur ce README.md.

Il y a un prérequis au projet, notamment avoir node v20 ou plus.

Tout d'abord, il vous faudra cloner le projet via Github avec cette commande dans votre terminal IDE:
git clone https://github.com/Hakureiken/test_deyaspace

Dépalcer vous ensuite dans le dossier avec cette commande :
cd test_deyaspace
Vous devrez installer les dépendances, donc vous devrez faire ceci : 
npm i

Voilà, nous sommes paré pour lancer et tester le projet.

# Voyons commencer faire fonctionner ce projet

Tout d'abord, ouvrez votre IDE et sélectionner le projet si vous n'êtes pas déjà dedans (test_deyaspace).

Une fois dedans, vous n'aurez qu'à ouvrir le terminal et taper ceci : 
npm run dev

Cela va lancer le serveur vite, et l'application sera opérationnelle.

Vous allez apparaitre sur http://localhost:5173/ ce sera la page d'accueil.

Cette page d'accueil représentera pour nous la page de présentation des recettes, vous ne devriez pas en voir. (A2)

Pour avoir des recettes, vous devrez mettre votre propre fichier .env avec votre propre URL et KEY à supabase (vous avez le .env.example comme exemple d'URL attendue).

Vous avez aussi une 2ème option, c'est de commenter tout ce qui est en lien à supabase et décommenter ce qui est lié au fichier recettes.json

PS : sur supabase, il se peu que j'ai mal écrit la table comparé à ce qui était demandé, dans mon code c'est 'Recette' et non 'recettes'.

En haut de la page, vous devriez voir un input, c'est... la barre de recherche ! elle n'est que sur les titres mais elle fonctionne bien. (A4)

Dans le test, nous devions afficher le détail d'une recette au clic, je l'ai fait via une balise Link, ce qui change l'url et récupère l'id.

Vous pouvez tester, vous devriez vous retrouver sur cette http://localhost:5173/recettes{id}

Vous devriez voir la recette avec son titre et autres informations la concernant. (A3)

Il reste à parler de l'ajout de recette, sur la page d'accueil, en bas, vous verrez un petit formulaire, je vais expliquer son fonctionnement.

Vous devrez ajouter un titre (sinon une erreur vous sera notifié) sous forme de texte.

La catégorie est aussi sous forme de texte.

Le temps (temps_minutes) sera sous forme de nombre.

Les portions seront aussi en format nombre.

On en vient à la partie intéressante, ingrédients et étapes : 

Elles fonctionnent de la même manière, vous devrez écrire dans l'input l'ingrédient/étape et cliquer sur "ajouter ingrédient/étape".

Ceci aura pour effet de l'ajouter à un tableau qui le gardera en mémoire, et vous aurez votre liste d'affiché en temps réelle.
Mettez les étapes dans l'ordre, il n'y a pas de moyen de tri actuellement.

Cliquez sur Submit pour voir votre recette s'afficher (front et dans la bdd si tout est bien configuré). (B4)

# Conclusion

C'était un projet sympa, vous demandiez comment lancer le projet sur un ordinateur, mon paragraphe au dessus devrait vous y aider, on passe à la suite.

Ce que j'ai réussi à faire : les étapes A & B. 

J'ai aussi fait un peu de design et de responsive basique pour éviter que cela ne pique les yeux.

## Utilisation de l'IA

J'ai eu besoin d'aide de l'IA (ChatGPT) sur certains point, j'avais l'idée mais pas la syntaxe par exemple : 

Fichier Recette.jsx, ligne 17 -> setAllRecettes(prev => [...prev, recette]) je voulais ajouter dans mes recettes à afficher, les recettes qui correspondaient, mais je n'avais pas tout à fait la syntaxe.

Autre point, et plus gros, j'ai eu besoin de l'IA (ChatGPT) pour tout ce qui touchait un minimum à supabase, ne connaissant pas spécialement l'outil j'en ai eu besoin tout du long pour savoir comment l'intégrer à un projet React, comment récupérer ou insérer et surtout comment configurer supabase pour autoriser le SELECT et le INSERT ainsi que les URL / KEY nécessaire à son fonctionnement dans le .env