# 🧠 Memory Game – JavaScript

Un jeu de **Memory (jeu de paires)** développé en **JavaScript vanilla**, dans le but de pratiquer la logique, la gestion de l’état, les closures et la manipulation du DOM.

Ce projet a été réalisé comme **projet d’apprentissage**, avec une attention particulière portée à la clarté de la logique plutôt qu’au design.

---

## 🚀 Fonctionnalités

- 🃏 Cartes mélangées aléatoirement à chaque partie
- ⛔ Blocage des clics pendant la comparaison (`canClick`)
- ⏱️ Délai visuel lors des comparaisons (UX améliorée)
- 🔒 Utilisation de **closures** pour :
  - le score
  - le nombre d’essais restants
- 🏆 Détection de victoire
- 💀 Détection de défaite (plus d’essais)
- 🔁 Redémarrage propre de la partie
- 🧪 Fonctions de debug pour tester la victoire sans finir le jeu

---

## 🛠️ Technologies utilisées

- HTML5
- CSS3
- JavaScript (ES6+)

Aucune librairie externe.

---

## 📂 Structure du projet

```
📦 memory-game
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┣ 📜 script.js
 ┣ 📜 README.md
 ┗ 📁 assets
     ┗ 📁 images
         ┣ game-start.png
         ┣ game-over.png
         ┗ win-screen.png
```

---

## 🧩 Concepts JavaScript mis en pratique

### ✔️ Gestion d’état

- `canClick` pour empêcher les clics multiples
- Suivi des cartes sélectionnées

### ✔️ Closures

Utilisées pour conserver un état privé :
- score
- nombre d’essais restants

Exemple :
```js
function score() {
  let value = 0;
  return {
    increment() { value++; },
    reset() { value = 0; },
    get() { return value; }
  };
}
```

### ✔️ Manipulation du DOM

- `querySelector`
- `addEventListener`
- `classList`
- `dataset`

---

## 📸 Aperçu

### Début du jeu
![Début du jeu](assets/images/game-start.png)

### Game Over
![Game Over](assets/images/game-over.png)

### Victoire 🎉
![Victoire](assets/images/win-screen.png)

---

## 🧪 Mode Debug

Pour tester rapidement la logique sans jouer toute la partie, certaines fonctions sont exposées dans `window` :

```js
window.winDebug = win;
window.gameOverDebug = gameOver;
```

Cela permet de déclencher manuellement la victoire ou la défaite depuis la console.

---

## 🎯 Objectifs pédagogiques

- Comprendre la logique d’un jeu interactif
- Maîtriser les closures
- Gérer des états sans framework
- Préparer la transition vers **React.js**

---

## 🔮 Améliorations possibles

- Refonte avec React (state, components)
- Ajout d’animations
- Sauvegarde du score (localStorage)
- Choix du niveau de difficulté
- Responsive mobile

---

## 👤 Auteur

**Ibrahim**  
Étudiant en développement web & mobile

---

## 📄 Licence

Projet à but éducatif – libre d’utilisation pour l’apprentissage.

