# 📍 Application de Géolocalisation avec Carto

Une application React moderne de géolocalisation utilisant Deck.gl et l'API Carto.

## 🚀 Fonctionnalités

- **Géolocalisation en temps réel** : Détecte automatiquement votre position
- **Tracking GPS** : Suivi en temps réel de vos déplacements
- **Marqueurs interactifs** : Cliquez sur la carte pour ajouter des marqueurs
- **Carte Carto** : Utilise les cartes de base Carto (style Positron)
- **Interface intuitive** : Panneau de contrôle avec informations de position
- **Responsive** : S'adapte à toutes les tailles d'écran

## 🔑 Configuration

L'application utilise une clé API Carto pré-configurée dans le fichier `src/componante/GeoMap.tsx`.

## 📦 Installation et Lancement

```bash
# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Builder pour la production
npm run build
```

## 🎯 Utilisation

1. **Autoriser la géolocalisation** : Votre navigateur vous demandera l'autorisation d'accéder à votre position
2. **Voir votre position** : Un marqueur rouge indique votre position actuelle
3. **Ajouter des marqueurs** : Cliquez n'importe où sur la carte pour ajouter un marqueur bleu
4. **Centrer la carte** : Cliquez sur le bouton "📍 Centrer" pour revenir à votre position
5. **Activer le suivi** : Cliquez sur "▶ Suivre" pour activer le tracking en temps réel
6. **Effacer les marqueurs** : Utilisez le bouton "🗑️ Effacer les marqueurs" pour nettoyer la carte

## 🛠️ Technologies Utilisées

- **React 19** : Framework UI
- **TypeScript** : Typage statique
- **Deck.gl** : Visualisation de données géospatiales
- **Carto** : Fournisseur de cartes et API
- **Vite** : Build tool rapide

## 📍 API de Géolocalisation

L'application utilise l'API de géolocalisation du navigateur :

- `navigator.geolocation.getCurrentPosition()` : Position unique
- `navigator.geolocation.watchPosition()` : Suivi en temps réel

## 🎨 Personnalisation

### Changer le style de carte

Dans `GeoMap.tsx`, modifiez l'URL du style :

```typescript
// Styles disponibles de Carto :
// - positron-gl-style (clair)
// - dark-matter-gl-style (sombre)
// - voyager-gl-style (coloré)

mapStyle = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
```

### Modifier les couleurs des marqueurs

Dans `GeoMap.tsx`, ajustez les couleurs RGBA :

```typescript
// Marqueur utilisateur (rouge)
getFillColor: [255, 0, 0, 220];

// Marqueurs ajoutés (bleu)
getFillColor: [0, 123, 255, 180];
```

## 🔒 Sécurité

- La clé API est exposée côté client (normal pour les apps frontend)
- Pour la production, configurez les restrictions de domaine dans votre compte Carto
- N'utilisez jamais de clés API secrètes côté client

## 📱 Compatibilité

- Chrome 50+
- Firefox 45+
- Safari 10+
- Edge 14+

## 🐛 Dépannage

### La géolocalisation ne fonctionne pas ?

- Vérifiez que vous avez autorisé l'accès à la position dans votre navigateur
- Utilisez HTTPS (la géolocalisation ne fonctionne pas en HTTP)
- Sur localhost, HTTP est autorisé pour les tests

### La carte ne s'affiche pas ?

- Vérifiez la console pour les erreurs
- Assurez-vous que la clé API est valide
- Vérifiez votre connexion internet

## 📄 License

MIT

## 👨‍💻 Auteur

Créé avec ❤️ et Carto
