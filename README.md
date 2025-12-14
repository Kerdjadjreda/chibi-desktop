![Platform](https://img.shields.io/badge/platform-Windows-blue)
![Built with](https://img.shields.io/badge/built%20with-Electron-47848F)
![Status](https://img.shields.io/badge/status-stable-green)
![License](https://img.shields.io/badge/license-MIT-yellow)

# Chibi Desktop

Un petit compagnon **chibi animé** qui se promène librement sur votre bureau  
Il marche, s’arrête, attaque, saute… et vous pouvez changer de personnage à la volée via un panneau dédié.

![chibi](screenshots/Screenshot1.png)
![chibi](screenshots/Screenshot2.png)
![chibi](screenshots/Screenshot3.png)

---

## Fonctionnalités

- Comportement autonome (marche, pause, actions aléatoires)
- Plusieurs personnages disponibles
- Panneau de contrôle détaché et amovible
- Chibi positionné au-dessus de la barre des tâches
- Fenêtres sans bordures, transparentes, always-on-top
- Une seule instance de l’application (impossible de lancer plusieurs fois)

---

## Installation (Windows)

1. Télécharge le **setup.exe** depuis la page *Releases*
2. Lance l’installateur
3. Un raccourci est créé dans le menu démarrer  
   *(le raccourci bureau peut être créé manuellement si besoin)*

> Si l’icône du raccourci bureau ne s’affiche pas correctement :
> supprime-le et recrée-le depuis le menu démarrer.

---

## Lancement

- Lance **Chibi Desktop** depuis :
  - le menu démarrer  
  - ou le raccourci bureau

Le chibi apparaît automatiquement au-dessus de la barre des tâches.

---

## Panneau de contrôle

Le panneau permet de :
- changer de personnage
- minimiser le panneau
- fermer complètement l’application

👉 Le panneau est **déplaçable librement** sur le bureau.

---

## Ajouter un nouveau personnage

1. Crée un dossier dans :
assets/characters/nom_du_perso/

2. Structure obligatoire :
01-Idle_/
02-Run_/
03-Attack_/
04-Jump_/

3. Le format des sprites doit avoir la logique suivante :
EXEMPLE_000.png
EXEMPLE_001.png
etc

4. Ajouter le personnage au panel depuis `panel.html`
ainsi que dans l'objet d'objets d'objets *(inception d'objets lol)* situé dans le renderer.js.

### Prérequis
- Node.js (LTS recommandé)
- npm

### Installation
```
npm install
```

MODE DEV
```
npm start
```
Build l'app
```
npm run build
```

![Downloads](https://img.shields.io/github/downloads/Kerdjadjreda/chibi-desktop/total)