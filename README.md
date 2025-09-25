# Solfège & Piano Interactive Learning

## Description

Cette application web permet d'apprendre le solfège et le piano de manière interactive. Elle est construite avec **React** et une architecture modulaire, facilitant l'ajout de nouvelles fonctionnalités.

Actuellement, le focus est sur la **reconnaissance des notes sur la portée** en clé de sol. Les notes de l'octave supérieure sont affichées avec une barre diagonale, simulant la notation classique.

## Fonctionnalités

- Choix du mode : **Solfège** ou **Piano** (piano à venir)
- Affichage de notes aléatoires sur une portée en clé de sol
- Réponse parmi les syllabes de solfège françaises (`do`, `ré`, `mi`, ...)
- Feedback immédiat pour les réponses correctes ou incorrectes
- Score et suivi du nombre de tours
- Mode Debug : affiche un quadrillage et les coordonnées `y` des notes pour faciliter le positionnement

## Installation

1. Cloner le projet :

```bash
git clone <repository-url>
cd solfege-piano
```

2. Installer les dépendances :

```bash
npm install
```

3. Démarrer le serveur de développement :

```bash
npm run dev
```

4. Ouvrir l'application dans votre navigateur :

```text
http://localhost:5173
```

## Architecture

```
src/
├─ main.jsx         # Point d'entrée React
├─ App.jsx          # Composant principal
├─ styles/index.css # Styles globaux
├─ components/
│  ├─ ModeSelect.jsx # Sélecteur de mode
│  ├─ Staff.jsx      # Composant de la portée
│  ├─ NoteSVG.jsx    # Affichage des notes
│  └─ SolfegeGame/
│      ├─ index.jsx  # Composant principal du jeu
│      └─ data.js    # Données des notes
```

## Utilisation

- Cliquez sur **Solfège** pour commencer le jeu de reconnaissance des notes.
- Cliquez sur la note correspondant à celle affichée sur la portée.
- Activez le mode **Debug** pour voir les coordonnées et un quadrillage afin de corriger le positionnement des notes.
- Utilisez les boutons `Passer` et `Réinitialiser score` pour contrôler la partie.

## Contribuer

Le projet est modulaire et prêt à être étendu :

- Ajouter la lecture audio (WebAudio/MIDI) pour les notes
- Ajouter le mode piano avec clavier interactif
- Ajouter altérations (#/b) et exercices de dictée musicale
- Ajouter clé de fa ou autres clés

## Licence

MIT License

---

Ceci est un projet prototype destiné à l'apprentissage interactif du solfège et du piano.