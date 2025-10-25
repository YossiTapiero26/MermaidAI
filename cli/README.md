# Version CLI - Visual Documentation Generator

Version en ligne de commande qui génère automatiquement de la documentation visuelle (diagrammes Mermaid) à partir de code source ou de descriptions textuelles, alimentée par l'IA GPT-4.

## 🚀 Installation

### Installation automatique
```bash
./install-cli.sh
```

### Installation manuelle
```bash
# Rendre le script exécutable
chmod +x cli-analyzer.js

# Configurer la clé API
export OPENAI_API_KEY="votre-clé-api"
```

## ⚙️ Configuration

### Option 1 : Variable d'environnement
```bash
export OPENAI_API_KEY="votre-clé-api"
```

### Option 2 : Fichier de configuration (recommandé)
```bash
cp config.json.example config.json
# Éditer config.json avec votre clé API
```

### Option 3 : Fichier .env
```bash
cp env.example .env
# Éditer .env avec votre clé API
```

### Option 4 : Fichier simple
```bash
echo 'sk-votre-clé-api-ici' > .openai-key
```

### Configuration automatique
```bash
./setup-config.sh
```

## 📖 Utilisation

### Usage de base
```bash
node cli-analyzer.js <fichier>           # Analyser un fichier
node cli-analyzer.js <fichier> --text    # Forcer l'analyse comme description textuelle
node cli-analyzer.js <fichier> --code    # Forcer l'analyse comme code de fonction
```

### Exemples
```bash
# Analyser une fonction Python
node cli-analyzer.js ../examples/python_examples.py

# Analyser une description textuelle
node cli-analyzer.js ../docs/example_output.md --text

# Analyser du code JavaScript
node cli-analyzer.js my_function.js --code
```

## 🧪 Tests

### Tests automatiques
```bash
./test-cli.sh
```

### Tests manuels
```bash
# Test avec un fichier Python
node cli-analyzer.js ../examples/python_examples.py

# Test avec une description
node cli-analyzer.js ../docs/example_output.md --text
```

## 📁 Structure

```
cli/
├── cli-analyzer.js          # Script principal
├── install-cli.sh           # Installation automatique
├── setup-config.sh          # Configuration interactive
├── test-cli.sh              # Tests automatiques
├── config.json.example      # Exemple configuration JSON
└── env.example              # Exemple fichier .env
```

## 🔧 Fonctionnalités

- **Analyse IA** : Utilise GPT-4 pour analyser le code
- **Diagrammes Mermaid** : Génère des diagrammes de séquence, de flux et de processus
- **Support multi-format** : Code et descriptions textuelles
- **Configuration flexible** : 4 méthodes de configuration
- **Tests automatisés** : Vérification complète du fonctionnement

## 📊 Types de diagrammes générés

- **Diagramme de Séquence** : Interactions entre participants
- **Diagramme de Flux** : Flux logique détaillé
- **Diagramme de Processus** : Transformations de données

## 🐛 Dépannage

### Problèmes courants

1. **"Clé API manquante"** :
   - Vérifier la configuration avec `./setup-config.sh`

2. **"Erreur API OpenAI"** :
   - Vérifier que la clé API est valide
   - Vérifier la connectivité internet

3. **"Fichier non trouvé"** :
   - Vérifier les chemins relatifs (../examples/, ../docs/)

### Logs de débogage
```bash
# Voir les erreurs détaillées
node cli-analyzer.js <fichier> 2>&1 | tee debug.log
```

## 📞 Support

Pour toute question ou problème :
- **Issues GitHub** : Ouvrir une issue
- **Documentation** : Consulter le README principal
- **Exemples** : Tester avec vos propres fichiers

---

**Développé avec 💙 par SynchronIA pour la communauté Cursor**
