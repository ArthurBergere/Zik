# Zik 🎶

**Accédez à l'application :** [https://zik-delta.vercel.app](https://zik-delta.vercel.app)

## Description

**Zik** est une application web conçue pour l'apprentissage interactif du solfège et du piano. Construite avec **React** et une architecture modulaire, elle facilite l'ajout de nouvelles fonctionnalités pour enrichir l'expérience d'apprentissage.

L'application propose deux modes principaux : un pour la **reconnaissance des notes sur une portée** en clé de sol et un autre pour s'exercer sur un **clavier de piano interactif**.



## Fonctionnalités

- **Choix du mode** : Entraînez-vous avec le mode **Solfège** ou le mode **Piano**.
- **Affichage aléatoire** : Des notes sont générées de manière aléatoire sur une portée en clé de sol.
- **Réponses interactives** :
    - En mode Solfège, choisissez parmi les syllabes (`do`, `ré`, `mi`, ...).
    - En mode Piano, jouez la note sur un clavier virtuel.
- **Feedback instantané** : L'application vous indique immédiatement si votre réponse est correcte ou incorrecte.
- **Suivi des performances** : Un score et un compteur de tours vous permettent de suivre votre progression.
- **Mode Debug** : Affiche un quadrillage et les coordonnées `y` des notes pour faciliter le positionnement et le développement.

## Utilisation

1.  Ouvrez l'application via le lien : [https://zik-delta.vercel.app](https://zik-delta.vercel.app).
2.  Cliquez sur **Solfège** pour commencer le jeu de reconnaissance des notes sur la portée.
3.  Cliquez sur **Piano** pour vous exercer à identifier les notes sur un clavier.
4.  Activez le mode **Debug** si vous souhaitez voir les coordonnées et le quadrillage.
5.  Utilisez les boutons `Passer` et `Réinitialiser score` pour contrôler la partie.

## Installation (pour les développeurs)

1.  Clonez le projet :
    ```bash
    git clone <repository-url>
    cd zik
    ```

2.  Installez les dépendances :
    ```bash
    npm install
    ```

3.  Démarrez le serveur de développement :
    ```bash
    npm run dev
    ```

4.  Ouvrez l'application dans votre navigateur :
    ```text
    http://localhost:5173
    ```

## Architecture