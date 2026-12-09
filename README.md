# belguith_majd_projet_9
projet de matiere programmation web
# Jeu de mémoire — Projet Programmation Web

Application web interactive de type **Jeu de mémoire (Memory Game)** développée en **HTML5**, **CSS3** et **JavaScript (Vanilla JS)**. Le joueur doit retrouver toutes les paires de symboles en un minimum de coups et dans le temps le plus court possible.

## Fonctionnalités
- **Trois niveaux de difficulté** : Facile (4 paires / 8 cartes), Moyen (6 paires / 12 cartes) et Difficile (8 paires / 16 cartes).
- **Chronomètre automatique** : démarre dès le premier clic sur une carte et s'arrête à la fin de la partie.
- **Compteur de coups** : calcule le nombre de tentatives effectuées.
- **Mélange aléatoire des cartes** à chaque nouvelle partie ou changement de niveau.
- **Interface responsive** : adaptée aux écrans larges et mobiles (`@media (max-width: 768px)`).

## Structure du projet
- `index.html` : structure de la page (en-tête, panneau de sélection du niveau, zone de jeu, pied de page).
- `style.css` : mise en page (`Flexbox` et `CSS Grid`), styles des états de cartes (`.carte`, `.ouverte`, `.trouvee`) et adaptation mobile.
- `script.js` : logique du jeu, gestion des événements, chronomètre et vérification des paires.

---

## Questions & Réponses (Révision / Soutenance)

### 1. Comment fonctionne le retournement (« flip ») des cartes ?
Il n'y a pas d'animation 3D CSS (`rotateY`), mais un retournement géré par **JavaScript** et des **classes CSS** lors de l'événement `onclick` :
- Au départ, chaque carte affiche `'🃏'` (carte face cachée).
- Au clic (`div.onclick`), si le jeu n'est pas bloqué (`!bloque`) et que la carte n'est ni `.ouverte` ni `.trouvee`, son contenu devient le symbole (`div.textContent = sym`) et on ajoute la classe `.ouverte`.
- Si les deux cartes choisies sont identiques (`c1.textContent === c2.textContent`), elles passent de `.ouverte` à `.trouvee`.
- Sinon, `bloque = true` empêche d'autres clics pendant `700 ms` (`setTimeout`), puis les deux cartes redeviennent `'🃏'` et perdent la classe `.ouverte`.

### 2. Pourquoi avoir utilisé `'🃏'` au lieu de `'?'` pour les cartes cachées ?
Pour donner un rendu visuel plus proche d'une carte de jeu tout en conservant exactement la même logique : `'🃏'` représente la face cachée, et le clic révèle le symbole associé (`sym`).

### 3. Comment sont générées et mélangées les cartes selon le niveau ?
- La valeur du `<select id="niveau">` (`4`, `6` ou `8`) est convertie en nombre (`paires = Number(niveau.value)`).
- Une boucle `for` ajoute chaque symbole deux fois dans un tableau `cartes`.
- Le tableau est mélangé avec `cartes.sort(() => Math.random() - 0.5)` à chaque appel de `demarrer()`.

### 4. Quand démarre et quand s'arrête le chronomètre ?
- Il démarre **au premier clic valide** sur une carte (`if (!lance)`), via `setInterval` qui incrémente `temps` toutes les `1000 ms` (`1s`).
- Il s'arrête avec `clearInterval(timer)` lorsque toutes les paires sont trouvées (`trouvees === paires`) ou lorsqu'on relance une partie (`demarrer()`).

### 5. À quoi sert la variable `bloque` ?
Elle empêche l'utilisateur de cliquer sur d'autres cartes pendant le délai de `700 ms` où deux cartes incorrectes sont encore visibles avant d'être retournées.

### 6. Comment la mise en page et le responsive sont-ils assurés ?
- `.page` utilise `display: flex` pour placer le panneau de gauche et la zone de jeu.
- `.plateau` utilise `display: grid` avec `grid-template-columns: repeat(4, 78px)` et `gap: 10px`.
- La règle `@media (max-width: 768px)` passe `.page` en colonne (`flex-direction: column`) et masque `.espace-droit`.
