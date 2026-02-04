# Configuration Tailwind CSS v4 pour Nx Workspace

## Fichiers de configuration

### 1. `.postcssrc.json` (racine du projet)
```json
{
  "plugins": {
    "@tailwindcss/postcss": {},
    "autoprefixer": {}
  }
}
```

### 2. `apps/app-shell/src/styles.css`
```css
@import "tailwindcss" source("./app");
@source "../../../libs/shared/layout";
```

### 3. Packages installés
- `tailwindcss@4.1.18`
- `@tailwindcss/postcss@4.1.18`
- `postcss@8.5.6`
- `autoprefixer@10.4.24`

## Problème identifié

Avec une configuration webpack personnalisée pour Module Federation (`withModuleFederation`), Angular/Webpack peut ne pas détecter correctement le fichier `.postcssrc.json`.

## Solution recommandée

Si Tailwind CSS ne fonctionne toujours pas après redémarrage du serveur, essayez :

1. **Redémarrer complètement le serveur** :
   ```bash
   npm start
   ```

2. **Vérifier les logs du build** pour voir si PostCSS est chargé

3. **Tester avec une classe Tailwind simple** :
   ```html
   <h1 class="text-3xl font-bold text-blue-500">Test</h1>
   ```

4. **Si cela ne fonctionne toujours pas**, il faudra peut-être configurer PostCSS explicitement dans `webpack.config.js`
