N'ajoute pas de commentaire lorsque tu ajoutes du code : le code doit être suffisamment clair pour comprendre et si ce n'est pas le cas, il faut demander une validation.

Les templates des composants Angular sont toujours dans un fichier .html séparé (templateUrl), jamais directement dans le fichier .ts.

Les templates ne contiennent pas de logique JavaScript. Sont autorisés uniquement les expressions simples : un appel de fonction ou de méthode (`toggle(option.value, checkbox.checked)`, `closed.emit()`, `checkedValues().includes(option.value)`), une comparaison, une négation (`!label()`) et une valeur par défaut avec `??` (`value() ?? ''`). Tout le reste (combinaison d'opérateurs comme `||` ou `&&`, ternaire, calcul, affectation, transformation de valeur avant un emit…) va dans une méthode ou un computed du composant. En cas de doute, demande une validation.

Les styles des composants Angular sont toujours dans un fichier .scss séparé (styleUrl, avec :host pour les styles de l'élément hôte), jamais directement dans le fichier .ts (ni styles, ni host style).

Les composants de formulaire de l'application évitent d'implémenter ControlValueAccessor. Si c'est vraiment nécessaire, demande confirmation.

Pas de types génériques (composants, modèles, fonctions) : leur utilisation est une exception, demande confirmation avant d'en introduire un.

Ne relance les tests (et le build) que pour les modifications qui le nécessitent vraiment : pas pour un renommage ou une suppression de champ qui n'impacte qu'un seul fichier, par exemple.

## Styles

Ces règles s'appliquent à tout CSS/SCSS écrit ou modifié, pas seulement à la création d'un composant.

Pas de mixins SCSS ni de fichiers SCSS partagés (tokens, surcharges, thème) : les styles d'un composant sont entièrement dans son propre fichier .scss, quitte à dupliquer. Seules exceptions :
- la palette de couleurs src/style/colors.scss, importée dans un composant avec `@use 'colors';` ;
- les mixins de src/style/mixins.scss (par exemple `small-shadow`), importés avec `@use 'mixins';` et appelés avec `@include mixins.xxx;`. On n'y ajoute un mixin qu'après validation ;
- les variables de src/style/variables.scss, pour les valeurs partagées par plusieurs composants (par exemple `$floating-panel-max-height`), importées avec `@use 'variables';` et utilisées avec `variables.$xxx`. On n'y ajoute une variable qu'après validation.

- Positionnement : `display: block` par défaut, `display: flex` seulement s'il faut espacer ou aligner les blocs enfants. Le positionnement absolu est une exception : demander validation avant de l'utiliser.
- Espacements : en priorité `gap` (flex), puis `padding`, puis `margin`, en `rem` avec une décimale toujours paire (0.2rem, 0.4rem, 1.6rem…), sauf cas exceptionnel.
- Police et couleurs : toujours réutiliser les variables de base du projet. En cas de doute, ne pas en définir.
- Variables Sass dans les composants uniquement si c'est vraiment pertinent.
- Sélecteurs : s'appuyer au maximum sur les classes du projet, jamais sur les classes d'une librairie graphique (PrimeNg : `.p-*`, etc.).
- Tailles : ne jamais surcharger les tailles par défaut (height, width, min-*, max-*…) sans demander validation.
- Décoration : aucune décoration (box-shadow, border, border-radius, outline, background, transition, etc.) sauf demande explicite.
- Titres : h2, h3 et h4 ont `font-weight: normal` par défaut dans toute l'application (défini globalement dans src/style/styles.scss) pour ne pas hériter du gras du navigateur.
- Pour les noms de classe css, applique ces règles :
  - utilise "btn" plutôt que "button" 

## Design system

Seuls les composants de src/app/design-system/ utilisent PrimeNg. Les autres composants n'y font aucune référence (ni import, ni sélecteur, ni variable CSS --p-*) et utilisent uniquement les composants ds-*.

Les composants du design system sont des composants (<ds-xxx>), pas des directives, et exposent des inputs explicites plutôt qu'un contenu libre (pas de ng-content quand des inputs suffisent).

Les types des inputs des composants du design system sont restreints aux valeurs réellement utilisées dans l'application ; on les élargit au besoin.

Un composant du design system n'utilise PrimeNg que si PrimeNg apporte un vrai bénéfice ; sinon il utilise un élément HTML natif (par exemple ds-select et ds-input-text).

Les composants suivent l'atomic design, sans arborescence par niveau : ils sont classés dans src/app/atomic-design-levels.ts (atoms, molecules, organisms), par le chemin de leur dossier depuis src/app (par exemple `design-system/button`, `component/filters`). Tout nouveau composant du design system y est ajouté, et son niveau est validé avant ; un composant de src/app/component/ peut y être classé comme organisme. Les tests d'architecture (src/arch/atomic-design.arch.spec.ts) vérifient que :
- un atome n'utilise aucun autre composant ;
- une molécule n'utilise que des atomes ;
- un organisme n'utilise que des atomes et des molécules.

Les composants composés pour l'application (organismes métier, conteneurs comme sk-floating-panel ou sk-modal) vont dans src/app/component/ et non dans le design system.
