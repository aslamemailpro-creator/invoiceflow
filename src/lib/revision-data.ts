// Banque de contenu pédagogique pour l'app de révision de code.
// 100 % statique et côté client : aucune dépendance réseau, parfait pour une
// pause de stage sans configuration.

export type Difficulty = "facile" | "moyen" | "difficile";

export interface Category {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  difficulty: Difficulty;
  question: string;
  /** Extrait de code optionnel affiché en monospace. */
  code?: string;
  choices: string[];
  /** Index de la bonne réponse dans `choices`. */
  answer: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  category: string;
  front: string;
  back: string;
  code?: string;
}

export const categories: Category[] = [
  {
    id: "javascript",
    label: "JavaScript",
    emoji: "🟨",
    description: "Le langage du web : types, closures, asynchrone…",
  },
  {
    id: "typescript",
    label: "TypeScript",
    emoji: "🔷",
    description: "Typage statique, génériques, utilitaires de type.",
  },
  {
    id: "react",
    label: "React",
    emoji: "⚛️",
    description: "Composants, hooks, rendu et bonnes pratiques.",
  },
  {
    id: "css",
    label: "CSS",
    emoji: "🎨",
    description: "Flexbox, Grid, spécificité et mise en page.",
  },
  {
    id: "git",
    label: "Git",
    emoji: "🌿",
    description: "Commandes, branches et résolution de conflits.",
  },
  {
    id: "algo",
    label: "Algorithmes",
    emoji: "🧠",
    description: "Complexité, structures de données, logique.",
  },
];

export const quizQuestions: QuizQuestion[] = [
  // ---------- JavaScript ----------
  {
    id: "js-1",
    category: "javascript",
    difficulty: "facile",
    question: "Que renvoie cette expression ?",
    code: `typeof null`,
    choices: ['"null"', '"object"', '"undefined"', "une erreur"],
    answer: 1,
    explanation:
      "C'est un bug historique de JavaScript conservé pour compatibilité : `typeof null` renvoie `\"object\"`. Pour tester null, comparez directement avec `=== null`.",
  },
  {
    id: "js-2",
    category: "javascript",
    difficulty: "facile",
    question: "Quelle est la différence principale entre `let` et `const` ?",
    choices: [
      "`const` interdit la réaffectation de la variable",
      "`const` rend l'objet totalement immuable",
      "`let` a une portée globale, `const` une portée locale",
      "Aucune différence, ce sont des alias",
    ],
    answer: 0,
    explanation:
      "`const` empêche de réaffecter la liaison, mais le contenu d'un objet ou tableau déclaré avec `const` reste modifiable (`push`, mutation de propriétés…).",
  },
  {
    id: "js-3",
    category: "javascript",
    difficulty: "moyen",
    question: "Qu'affiche ce code ?",
    code: `console.log(0.1 + 0.2 === 0.3);`,
    choices: ["true", "false", "NaN", "une erreur"],
    answer: 1,
    explanation:
      "Les nombres flottants IEEE 754 ne représentent pas exactement 0.1 et 0.2. `0.1 + 0.2` vaut 0.30000000000000004. On compare plutôt avec une tolérance (`Math.abs(a - b) < Number.EPSILON`).",
  },
  {
    id: "js-4",
    category: "javascript",
    difficulty: "moyen",
    question: "Que vaut `result` ?",
    code: `const result = [1, 2, 3].map(n => n * 2).filter(n => n > 2);`,
    choices: ["[2, 4, 6]", "[4, 6]", "[2, 4]", "[1, 2, 3]"],
    answer: 1,
    explanation:
      "`map` double chaque valeur → [2, 4, 6], puis `filter` ne garde que les valeurs > 2 → [4, 6].",
  },
  {
    id: "js-5",
    category: "javascript",
    difficulty: "difficile",
    question: "Qu'affiche cette boucle une fois exécutée ?",
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    choices: ["0 1 2", "3 3 3", "0 0 0", "1 2 3"],
    answer: 1,
    explanation:
      "`var` a une portée de fonction : les 3 callbacks partagent la même variable `i`, qui vaut 3 à la fin de la boucle. Avec `let`, chaque itération crée une nouvelle liaison et on obtiendrait 0 1 2.",
  },
  {
    id: "js-6",
    category: "javascript",
    difficulty: "facile",
    question: "Quelle méthode transforme un tableau en une seule valeur cumulée ?",
    choices: ["map", "reduce", "forEach", "filter"],
    answer: 1,
    explanation:
      "`reduce((acc, el) => …, valeurInitiale)` accumule les éléments en une seule valeur (somme, objet, etc.).",
  },
  {
    id: "js-7",
    category: "javascript",
    difficulty: "moyen",
    question: "Que renvoie `Boolean('')`, `Boolean('0')`, `Boolean([])` respectivement ?",
    choices: [
      "false, false, false",
      "false, true, true",
      "true, true, true",
      "false, true, false",
    ],
    answer: 1,
    explanation:
      "`''` est falsy → false. Mais `'0'` est une chaîne non vide → true, et `[]` est un objet → toujours truthy → true. Les tableaux et objets vides sont truthy en JS.",
  },
  // ---------- TypeScript ----------
  {
    id: "ts-1",
    category: "typescript",
    difficulty: "facile",
    question: "Quel type décrit une valeur qui peut être une chaîne OU un nombre ?",
    choices: ["string & number", "string | number", "any", "string, number"],
    answer: 1,
    explanation:
      "Le type union utilise `|`. `string & number` est une intersection (impossible ici). Éviter `any` qui désactive le typage.",
  },
  {
    id: "ts-2",
    category: "typescript",
    difficulty: "moyen",
    question: "Que fait l'utilitaire `Partial<T>` ?",
    choices: [
      "Rend toutes les propriétés de T optionnelles",
      "Rend toutes les propriétés de T obligatoires",
      "Supprime une propriété de T",
      "Rend T en lecture seule",
    ],
    answer: 0,
    explanation:
      "`Partial<T>` transforme chaque propriété en optionnelle. À l'inverse `Required<T>` les rend obligatoires, `Readonly<T>` les met en lecture seule.",
  },
  {
    id: "ts-3",
    category: "typescript",
    difficulty: "moyen",
    question: "Quelle est la différence entre `interface` et `type` ?",
    choices: [
      "Aucune, strictement identiques",
      "`interface` peut être fusionnée/étendue, `type` gère unions et types calculés",
      "`type` ne peut décrire que des primitives",
      "`interface` ne peut pas être exportée",
    ],
    answer: 1,
    explanation:
      "Les `interface` supportent la fusion de déclarations et sont pratiques pour les objets/classes. `type` est plus flexible : unions, intersections, mapped types, tuples.",
  },
  {
    id: "ts-4",
    category: "typescript",
    difficulty: "difficile",
    question: "Que vaut le type de `x` ?",
    code: `const x = ['a', 1, true] as const;`,
    choices: [
      "(string | number | boolean)[]",
      "readonly ['a', 1, true]",
      "any[]",
      "['a', 1, true]",
    ],
    answer: 1,
    explanation:
      "`as const` fige la valeur : le tableau devient un tuple `readonly` avec des types littéraux exacts (`'a'`, `1`, `true`) plutôt que des types larges.",
  },
  {
    id: "ts-5",
    category: "typescript",
    difficulty: "facile",
    question: "Comment marquer une propriété optionnelle dans une interface ?",
    code: `interface User {
  name: string;
  age___ number;
}`,
    choices: ["age! :", "age? :", "age* :", "age~ :"],
    answer: 1,
    explanation:
      "Le `?` après le nom rend la propriété optionnelle : `age?: number`. Son type devient alors `number | undefined`.",
  },
  // ---------- React ----------
  {
    id: "react-1",
    category: "react",
    difficulty: "facile",
    question: "Quel hook gère un état local dans un composant fonction ?",
    choices: ["useEffect", "useState", "useMemo", "useRef"],
    answer: 1,
    explanation:
      "`useState` retourne `[valeur, setValeur]`. `useEffect` gère les effets de bord, `useMemo` mémorise un calcul, `useRef` une référence persistante.",
  },
  {
    id: "react-2",
    category: "react",
    difficulty: "moyen",
    question: "Quand s'exécute l'effet ci-dessous ?",
    code: `useEffect(() => {
  console.log("hello");
}, []);`,
    choices: [
      "À chaque rendu",
      "Uniquement au montage du composant",
      "À chaque changement d'état",
      "Jamais",
    ],
    answer: 1,
    explanation:
      "Un tableau de dépendances vide `[]` fait exécuter l'effet une seule fois, après le premier rendu (montage). Sans tableau, il s'exécute à chaque rendu.",
  },
  {
    id: "react-3",
    category: "react",
    difficulty: "moyen",
    question: "Pourquoi faut-il une prop `key` unique dans une liste ?",
    choices: [
      "Pour le style CSS",
      "Pour aider React à identifier les éléments modifiés et optimiser le rendu",
      "C'est purement décoratif",
      "Pour trier automatiquement la liste",
    ],
    answer: 1,
    explanation:
      "La `key` permet à React de réconcilier efficacement la liste : savoir quels éléments ont été ajoutés, supprimés ou déplacés. Éviter d'utiliser l'index si l'ordre change.",
  },
  {
    id: "react-4",
    category: "react",
    difficulty: "difficile",
    question: "Quel est le problème de ce code ?",
    code: `function Counter() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  return <button onClick={() => {
    increment(); increment();
  }}>{count}</button>;
}`,
    choices: [
      "Rien, il incrémente de 2",
      "Il n'incrémente que de 1 car `count` est figé dans la closure",
      "Il provoque une boucle infinie",
      "`useState` doit être dans un useEffect",
    ],
    answer: 1,
    explanation:
      "Les deux appels lisent la même valeur `count` (closure du rendu courant), donc font `0 + 1` deux fois. Utiliser la forme fonctionnelle `setCount(c => c + 1)` pour incrémenter de 2.",
  },
  {
    id: "react-5",
    category: "react",
    difficulty: "facile",
    question: "Comment passe-t-on des données d'un parent à un enfant ?",
    choices: ["Via les props", "Via useEffect", "Via le state global obligatoire", "Via le DOM"],
    answer: 0,
    explanation:
      "Les props transmettent des données de haut en bas (parent → enfant). Pour remonter de l'information, on passe des fonctions de rappel (callbacks) en props.",
  },
  // ---------- CSS ----------
  {
    id: "css-1",
    category: "css",
    difficulty: "facile",
    question: "Quelle propriété active un conteneur Flexbox ?",
    choices: ["display: grid", "display: flex", "position: flex", "float: flex"],
    answer: 1,
    explanation:
      "`display: flex` active le modèle Flexbox sur un conteneur. Ses enfants deviennent des items flex alignables avec `justify-content` et `align-items`.",
  },
  {
    id: "css-2",
    category: "css",
    difficulty: "moyen",
    question: "Quel sélecteur a la plus forte spécificité ?",
    choices: [".menu a", "#header", "div p span", "a:hover"],
    answer: 1,
    explanation:
      "Un ID (`#header`) l'emporte sur les classes et les éléments. Ordre de spécificité : styles inline > ID > classes/attributs/pseudo-classes > éléments.",
  },
  {
    id: "css-3",
    category: "css",
    difficulty: "moyen",
    question: "Que fait `justify-content: space-between` en Flexbox (ligne) ?",
    choices: [
      "Centre les items horizontalement",
      "Colle tous les items à gauche",
      "Répartit les items avec l'espace entre eux, premiers/derniers aux bords",
      "Empile les items verticalement",
    ],
    answer: 2,
    explanation:
      "`space-between` place le premier item au début, le dernier à la fin, et répartit l'espace restant équitablement entre les items.",
  },
  {
    id: "css-4",
    category: "css",
    difficulty: "difficile",
    question: "Quelle unité est relative à la taille de police de l'élément RACINE ?",
    choices: ["em", "rem", "px", "%"],
    answer: 1,
    explanation:
      "`rem` = « root em », relative au `font-size` de `<html>`. `em` est relative à la taille de police de l'élément parent (et peut donc se cumuler).",
  },
  {
    id: "css-5",
    category: "css",
    difficulty: "facile",
    question: "Quel modèle de boîte inclut padding et border DANS la largeur définie ?",
    choices: ["content-box", "border-box", "margin-box", "flex-box"],
    answer: 1,
    explanation:
      "`box-sizing: border-box` fait que `width` englobe le contenu + padding + bordure — bien plus prévisible pour les mises en page.",
  },
  // ---------- Git ----------
  {
    id: "git-1",
    category: "git",
    difficulty: "facile",
    question: "Quelle commande crée une nouvelle branche ET bascule dessus ?",
    choices: [
      "git branch nom",
      "git checkout -b nom",
      "git switch nom",
      "git merge nom",
    ],
    answer: 1,
    explanation:
      "`git checkout -b nom` crée et bascule en une seule commande (équivalent moderne : `git switch -c nom`). `git branch nom` crée sans basculer.",
  },
  {
    id: "git-2",
    category: "git",
    difficulty: "moyen",
    question: "Quelle est la différence entre `git merge` et `git rebase` ?",
    choices: [
      "Aucune",
      "`merge` crée un commit de fusion, `rebase` réécrit l'historique linéairement",
      "`rebase` supprime la branche courante",
      "`merge` ne fonctionne que sur main",
    ],
    answer: 1,
    explanation:
      "`merge` conserve l'historique et ajoute un commit de fusion. `rebase` rejoue vos commits par-dessus une autre base, produisant un historique linéaire (à éviter sur des branches partagées).",
  },
  {
    id: "git-3",
    category: "git",
    difficulty: "facile",
    question: "Comment annuler les modifications non commitées d'un fichier suivi ?",
    choices: [
      "git delete fichier",
      "git restore fichier",
      "git remove fichier",
      "git reset --hard --all",
    ],
    answer: 1,
    explanation:
      "`git restore fichier` restaure le fichier à son dernier état commité. (Ancienne syntaxe équivalente : `git checkout -- fichier`.)",
  },
  {
    id: "git-4",
    category: "git",
    difficulty: "difficile",
    question: "Que fait `git reset --soft HEAD~1` ?",
    choices: [
      "Supprime définitivement le dernier commit et ses changements",
      "Annule le dernier commit mais garde les changements en zone de staging",
      "Crée une nouvelle branche",
      "Fusionne les deux derniers commits sur le serveur",
    ],
    answer: 1,
    explanation:
      "`--soft` déplace HEAD d'un commit en arrière mais conserve les modifications indexées (staged). `--mixed` (défaut) les dé-indexe, `--hard` les supprime.",
  },
  // ---------- Algorithmes ----------
  {
    id: "algo-1",
    category: "algo",
    difficulty: "moyen",
    question: "Quelle est la complexité temporelle d'une recherche dichotomique ?",
    choices: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    answer: 1,
    explanation:
      "La recherche dichotomique (binaire) divise l'espace de recherche par deux à chaque étape sur un tableau trié → O(log n).",
  },
  {
    id: "algo-2",
    category: "algo",
    difficulty: "facile",
    question: "Quelle structure suit le principe LIFO (dernier entré, premier sorti) ?",
    choices: ["File (Queue)", "Pile (Stack)", "Liste chaînée", "Arbre"],
    answer: 1,
    explanation:
      "La pile (stack) est LIFO : le dernier élément empilé (`push`) est le premier dépilé (`pop`). La file (queue) est FIFO.",
  },
  {
    id: "algo-3",
    category: "algo",
    difficulty: "moyen",
    question: "Quelle est la complexité d'accès à un élément d'un tableau par son index ?",
    choices: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: 0,
    explanation:
      "L'accès par index dans un tableau est en temps constant O(1) : l'adresse mémoire est calculée directement. La recherche d'une valeur, elle, est O(n).",
  },
  {
    id: "algo-4",
    category: "algo",
    difficulty: "difficile",
    question: "Un HashMap offre en moyenne quelle complexité pour l'insertion/recherche ?",
    choices: ["O(1) en moyenne", "O(log n)", "O(n) toujours", "O(n log n)"],
    answer: 0,
    explanation:
      "Grâce au hachage, insertion et recherche sont en O(1) en moyenne. En cas de nombreuses collisions, le pire cas peut dégénérer vers O(n).",
  },
];

export const flashcards: Flashcard[] = [
  {
    id: "fc-js-1",
    category: "javascript",
    front: "Différence entre `==` et `===` ?",
    back: "`==` compare après conversion de type (coercition), `===` compare valeur ET type sans conversion. Toujours préférer `===`.",
  },
  {
    id: "fc-js-2",
    category: "javascript",
    front: "Qu'est-ce qu'une closure (fermeture) ?",
    back: "Une fonction qui « capture » les variables de son contexte de définition et y garde accès même après que la fonction externe a fini de s'exécuter.",
    code: `function compteur() {
  let n = 0;
  return () => ++n; // capture n
}`,
  },
  {
    id: "fc-js-3",
    category: "javascript",
    front: "À quoi sert `async / await` ?",
    back: "Sucre syntaxique sur les Promesses : `await` met en pause l'exécution jusqu'à résolution de la promesse, rendant le code asynchrone lisible comme du synchrone. Toujours dans une fonction `async`.",
  },
  {
    id: "fc-ts-1",
    category: "typescript",
    front: "Que sont les génériques (generics) ?",
    back: "Des types paramétrés qui rendent le code réutilisable tout en gardant le typage fort.",
    code: `function identite<T>(x: T): T {
  return x;
}`,
  },
  {
    id: "fc-ts-2",
    category: "typescript",
    front: "Différence entre `unknown` et `any` ?",
    back: "`any` désactive toute vérification. `unknown` accepte n'importe quelle valeur mais force à vérifier/affiner le type avant de l'utiliser — bien plus sûr.",
  },
  {
    id: "fc-react-1",
    category: "react",
    front: "Qu'est-ce que le state « lifting » ?",
    back: "Remonter un état dans un ancêtre commun quand plusieurs composants doivent partager ou synchroniser la même donnée.",
  },
  {
    id: "fc-react-2",
    category: "react",
    front: "Rôle du tableau de dépendances de `useEffect` ?",
    back: "Il indique quand relancer l'effet : `[]` = une fois au montage, `[a, b]` = quand a ou b change, absent = à chaque rendu.",
  },
  {
    id: "fc-react-3",
    category: "react",
    front: "Différence entre `useMemo` et `useCallback` ?",
    back: "`useMemo` mémorise une VALEUR calculée. `useCallback` mémorise une FONCTION. Les deux évitent des recalculs/re-rendus inutiles selon leurs dépendances.",
  },
  {
    id: "fc-css-1",
    category: "css",
    front: "Différence entre `position: absolute` et `relative` ?",
    back: "`relative` positionne l'élément par rapport à sa position normale (et sert d'ancre). `absolute` le sort du flux et le positionne par rapport au premier ancêtre positionné.",
  },
  {
    id: "fc-css-2",
    category: "css",
    front: "Quand utiliser CSS Grid plutôt que Flexbox ?",
    back: "Grid pour des mises en page à 2 dimensions (lignes ET colonnes). Flexbox pour l'alignement sur 1 dimension (une rangée ou une colonne).",
  },
  {
    id: "fc-git-1",
    category: "git",
    front: "À quoi sert `git stash` ?",
    back: "Met de côté temporairement les modifications non commitées pour retrouver un espace de travail propre, puis les récupérer avec `git stash pop`.",
  },
  {
    id: "fc-git-2",
    category: "git",
    front: "Différence entre `git fetch` et `git pull` ?",
    back: "`fetch` récupère les changements distants sans les appliquer. `pull` = `fetch` + `merge` (ou rebase) : il récupère ET intègre dans ta branche courante.",
  },
  {
    id: "fc-algo-1",
    category: "algo",
    front: "Que signifie la notation Big O ?",
    back: "Elle décrit comment le temps (ou la mémoire) d'un algorithme évolue en fonction de la taille de l'entrée, dans le pire cas. Ex : O(n), O(log n), O(n²).",
  },
  {
    id: "fc-algo-2",
    category: "algo",
    front: "Récursivité : quels sont les 2 éléments indispensables ?",
    back: "1) Un cas de base (condition d'arrêt) et 2) un appel récursif qui se rapproche du cas de base. Sans cas de base → débordement de pile (stack overflow).",
  },
];
