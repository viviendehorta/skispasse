N'ajoute pas de commentaire lorsque tu ajoutes du code : le code doit être suffisamment clair pour comprendre et si ce n'est pas le cas, il faut demander une validation.

Les templates des composants Angular sont toujours dans un fichier .html séparé (templateUrl), jamais directement dans le fichier .ts.

Les styles des composants Angular sont toujours dans un fichier .scss séparé (styleUrl, avec :host pour les styles de l'élément hôte), jamais directement dans le fichier .ts (ni styles, ni host style).

Pas de mixins SCSS ni de fichiers SCSS partagés (tokens, surcharges, thème) : les styles d'un composant sont entièrement dans son propre fichier .scss, quitte à dupliquer.

## Design system

Seuls les composants de src/app/design-system/ utilisent PrimeNg. Les autres composants n'y font aucune référence (ni import, ni sélecteur, ni variable CSS --p-*) et utilisent uniquement les composants ds-*.

Les composants du design system sont des composants (<ds-xxx>), pas des directives, et exposent des inputs explicites plutôt qu'un contenu libre (pas de ng-content quand des inputs suffisent).

Les types des inputs des composants du design system sont restreints aux valeurs réellement utilisées dans l'application ; on les élargit au besoin.

Les composants de formulaire du design system reçoivent le FormControl via un input [control] plutôt que d'implémenter ControlValueAccessor.

Un composant du design system n'utilise PrimeNg que si PrimeNg apporte un vrai bénéfice ; sinon il utilise un élément HTML natif (par exemple ds-select et ds-input-text).
