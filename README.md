# WeShre Landing Pages
Ce repository sert à déployer les différentes landing pages de WeShre SRL, tous projets confondu.
En l'état, ces pages sont toutes statiques et sont donc déployées sur une Github Pages, afin de minimiser les coups et faciliter les update de déploiements tant que cela est possible.

## Technique
Le repository entier tourne sur un [Turbo Mono Repo](https://turborepo.com/). Chaque landing page est ainsi, une "app" du mono repo autonome et indépendante dans les ressources, language de développement, packages qui lui ont nécessaire. Ainsi, bien que d'un point de vue logique cela est déconseillé, d'un point de vue technique il est totalement possible de déployer des landing pages qui ont toutes des languages de développement différents. \
Le language actuel et conseillé est TypeScript + React + Vite.
Par soucis de facilité du travail d'équipe, veuillez compiler avec Yarn afin d'éviter des bugs de conversions de Package Manager.

## Apps
- [WeShre](https://weshre-dev.github.io/landing-pages/weshre/)
- [Studio](https://weshre-dev.github.io/landing-pages/studio/)

## Installation
```
yarn install
yarn dev OR yarn dev --filter=[App]
```

## Deploiement
```
yarn deploy
```
***Ne pas oublier de publier les modifications sur la branch main après deploy, cela n'est pas fait automatiquement lors de cette commande et inversement !***

## Warning
**Ne JAMAIS écrire manuellement sur la branch gh-pages ni, évidement, la supprimer, elle est la branch de déploiement.**

##
&copy; WeShre SRL - Rue des acacias 19, 4000 Liège, Belgique - [WeShre.com](https://weshre.com)