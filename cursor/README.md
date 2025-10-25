# MermaidAI - Extension

Extension Cursor qui génère automatiquement de la documentation visuelle (diagrammes Mermaid) à partir de code source, alimentée par l'IA GPT-4.

## 🚀 Installation

1. **Aller dans le dossier extension** :
```bash
cd extension
```

2. **Installer les dépendances** :
```bash
npm install
```

3. **Compiler l'extension** :
```bash
npm run compile
```

4. **Packager l'extension** :
```bash
npm run package
```

5. **Installer dans Cursor** :
```bash
npm run install
```

## ⚙️ Configuration

1. **Ouvrir les paramètres Cursor** : `Cmd + ,`
2. **Rechercher** : "MermaidAI"
3. **Configurer** : `mermaid-ai.openaiApiKey`
4. **Entrer votre clé API OpenAI**

## 📖 Utilisation

### Méthode 1 : Menu contextuel
1. **Sélectionner** une fonction dans votre code
2. **Clic droit** → "Generate AI Visual Documentation"
3. **Attendre** l'analyse IA (quelques secondes)
4. **Visualiser** le fichier `.md` généré dans le dossier `../docs/`

### Méthode 2 : Palette de commandes
1. **Ouvrir** la palette de commandes (`Cmd + Shift + P`)
2. **Taper** : "Generate AI Visual Documentation"
3. **Sélectionner** le code à analyser
4. **Attendre** la génération

## 🔧 Développement

### Structure
```
cursor/
├── extension/               # Extension Cursor
│   ├── src/
│   │   └── extension-ai.ts  # Code source
│   ├── out/                 # Code compilé
│   ├── package.json         # Configuration
│   └── tsconfig.json        # TypeScript config
├── .eslintrc.json           # Configuration ESLint
└── .cursorconfig.json       # Configuration Cursor
```

### Scripts
```bash
cd extension
npm run compile    # Compiler l'extension
npm run package     # Créer le package .vsix
npm run install     # Installer dans Cursor
```

### Désinstallation
```bash
cursor --uninstall-extension cursor-ai.cursor-visual-docs-ai
```

## 📊 Types de diagrammes générés

- **Diagramme de Séquence** : Interactions entre participants logiques
- **Diagramme de Flux** : Flux logique détaillé avec conditions
- **Diagramme de Processus** : Transformations de données

## 🐛 Dépannage

### Problèmes courants

1. **"Extension not found"** :
   - Vérifier que l'extension est installée : `cursor --list-extensions`
   - Réinstaller : `npm run install`

2. **"API Key not found"** :
   - Configurer la clé API dans les paramètres Cursor (MermaidAI)
   - Ou définir la variable d'environnement `OPENAI_API_KEY`

3. **"Compilation failed"** :
   - Vérifier Node.js : `node --version`
   - Réinstaller les dépendances : `npm install`

### Logs de débogage
```bash
# Voir les logs de l'extension
Help → Toggle Developer Tools → Console
```

## 📞 Support

Pour toute question ou problème :
- **Issues GitHub** : Ouvrir une issue
- **Documentation** : Consulter le README principal
- **Exemples** : Tester avec vos propres fonctions

---

**MermaidAI** - Développé avec 💙 par SynchronIA pour la communauté Cursor
