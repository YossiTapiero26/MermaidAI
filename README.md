# MermaidAI

Générateur de documentation visuelle qui crée automatiquement des diagrammes Mermaid à partir de code source ou de descriptions textuelles, alimenté par l'IA GPT-4.

## 🎯 **Deux Solutions Disponibles**

### 🔌 **Extension Cursor** (Recommandé pour le développement)
- **Intégration native** dans Cursor avec menu contextuel
- **Interface graphique** pour sélectionner le code
- **Workflow intégré** directement dans l'éditeur
- **Idéal pour** : Développement quotidien, analyse de code en temps réel

### 💻 **Version CLI** (Recommandé pour l'automatisation)
- **Ligne de commande** autonome sans dépendance à Cursor
- **Scriptable** pour intégration dans des pipelines CI/CD
- **Batch processing** pour traiter plusieurs fichiers
- **Idéal pour** : Automatisation, scripts, serveurs, documentation de projet

## 🚀 **Démarrage Rapide**

**Pour le développement quotidien** → [Extension Cursor](#-option-1--extension-cursor-recommandé-pour-le-développement)
**Pour l'automatisation** → [Version CLI](#-option-2--version-cli-recommandé-pour-lautomatisation)

## ✨ Fonctionnalités

- **Analyse IA avancée** : Utilise GPT-4 pour analyser le code et générer des diagrammes précis
- **Diagrammes Mermaid** : Génère des diagrammes de séquence, de flux et de processus
- **Extraction de valeurs** : Identifie et inclut automatiquement toutes les valeurs importantes du code
- **Support multi-langages** : Python, JavaScript, TypeScript, Java, C#, Go, Rust
- **Deux versions** : Extension Cursor + Version CLI autonome


## 🚀 Installation

### Prérequis

- **Node.js** (version 18+)
- **Clé API OpenAI**
- **Cursor Editor** (pour l'extension uniquement)

### Installation de Node.js (macOS)

```bash
# Option 1: Via Homebrew (recommandé)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node

# Option 2: Téléchargement direct
# Visitez https://nodejs.org et téléchargez la version LTS
```

## 🔌 **Option 1 : Extension Cursor** (Recommandé pour le développement)

1. **Cloner le projet** :
```bash
git clone <repository-url>
cd cursor-visual-docs
```

2. **Aller dans le dossier cursor** :
```bash
cd cursor/extension
```

3. **Installer les dépendances** :
```bash
npm install
```

4. **Compiler l'extension** :
```bash
npm run compile
```

5. **Packager l'extension** :
```bash
npm run package
```

6. **Installer dans Cursor** :
```bash
npm run install
```

## 💻 **Option 2 : Version CLI** (Recommandé pour l'automatisation)

**Option 1 : Installation automatique**
```bash
cd cli
./install-cli.sh
```

**Option 2 : Installation manuelle**
```bash
cd cli
# Rendre le script exécutable
chmod +x cli-analyzer.js

# Configurer la clé API
export OPENAI_API_KEY="votre-clé-api"
```

## ⚙️ Configuration

### Clé API OpenAI

1. **Ouvrir les paramètres Cursor** : `Cmd + ,`
2. **Rechercher** : "Cursor Visual Docs AI"
3. **Configurer** : `cursor-visual-docs.openaiApiKey`
4. **Entrer votre clé API OpenAI**

### Configuration alternative

Vous pouvez aussi définir la clé API via variable d'environnement :
```bash
export OPENAI_API_KEY="votre-clé-api"
```

## 📖 Utilisation

### 🔌 **Extension Cursor**

**Méthode 1 : Menu contextuel**
1. **Sélectionner** une fonction dans votre code
2. **Clic droit** → "Generate AI Visual Documentation"
3. **Attendre** l'analyse IA (quelques secondes)
4. **Visualiser** le fichier `.md` généré dans le dossier `docs/`

**Méthode 2 : Palette de commandes**
1. **Ouvrir** la palette de commandes (`Cmd + Shift + P`)
2. **Taper** : "Generate AI Visual Documentation"
3. **Sélectionner** le code à analyser
4. **Attendre** la génération

### 💻 **Version CLI**

**Usage de base :**
```bash
node cli-analyzer.js <fichier>           # Analyser un fichier
node cli-analyzer.js <fichier> --text    # Forcer l'analyse comme description textuelle
node cli-analyzer.js <fichier> --code    # Forcer l'analyse comme code de fonction
```

**Exemples :**
```bash
# Analyser une fonction Python
node cli-analyzer.js ../examples/python_examples.py

# Analyser une description textuelle
node cli-analyzer.js ../docs/example_output.md --text

# Analyser du code JavaScript
node cli-analyzer.js my_function.js --code
```

**Configuration :**

**Option 1 : Variable d'environnement**
```bash
# Temporaire
export OPENAI_API_KEY="votre-clé-api"

# Persistant
echo 'export OPENAI_API_KEY="votre-clé-api"' >> ~/.zshrc
```

**Option 2 : Fichier de configuration (recommandé)**
```bash
# Copier l'exemple
cp config.json.example config.json

# Éditer avec votre clé API
nano config.json
```

**Option 3 : Fichier .env**
```bash
# Copier l'exemple
cp env.example .env

# Éditer avec votre clé API
nano .env
```

**Option 4 : Fichier simple**
```bash
# Créer un fichier avec juste la clé API
echo 'sk-votre-clé-api-ici' > .openai-key
```

**Configuration automatique :**
```bash
cd cli
# Script interactif de configuration
./setup-config.sh
```


## 📊 Types de diagrammes générés

### Diagramme de Séquence
- **Participants logiques** : Entités métier (ScoreCalculator, NameAnalyzer, etc.)
- **Interactions détaillées** : Avec valeurs exactes et conditions
- **Notes explicatives** : Calculs et contraintes

### Diagramme de Flux
- **Étapes détaillées** : Chaque opération du code
- **Conditions explicites** : Avec valeurs exactes
- **Branches logiques** : If/else, boucles, exceptions

### Diagramme de Processus
- **Transformations** : Données d'entrée → sortie
- **Calculs visibles** : Formules avec valeurs
- **Contraintes** : Limites et validations

## 🎯 Exemples de fonctions supportées

### Python
```python
def calculate_user_score(user: User, weights: Dict[str, float]) -> float:
    base_score = 0.0
    name_length = len(user.name)
    base_score += name_length * weights.get('name_length', 0.1)
    
    domain = user.email.split('@')[1] if '@' in user.email else ''
    if domain in ['gmail.com', 'outlook.com']:
        base_score += weights.get('popular_domain', 0.2)
    
    if user.is_active:
        base_score += weights.get('active_bonus', 0.3)
    
    return min(base_score, 1.0)
```

### JavaScript
```javascript
function processOrder(orderData) {
    const result = { success: false, total: 0.0, errors: [] };
    
    if (!orderData.items) {
        result.errors.push('No items in order');
        return result;
    }
    
    let total = 0.0;
    for (const item of orderData.items) {
        if (item.price <= 0 || item.quantity <= 0) {
            result.errors.push(`Invalid item: ${item}`);
            continue;
        }
        total += item.price * item.quantity;
    }
    
    const discount = orderData.discount || 0.0;
    total *= (1 - discount);
    
    return { ...result, success: true, total: Math.round(total, 2) };
}
```

## 🔧 Développement

### Structure du projet
```
├── cursor/                      # Solution Cursor
│   ├── extension/               # Extension Cursor
│   │   ├── src/
│   │   │   └── extension-ai.ts  # Code source
│   │   ├── out/                 # Code compilé
│   │   ├── package.json         # Configuration
│   │   └── tsconfig.json        # TypeScript config
│   ├── .eslintrc.json           # Configuration ESLint
│   ├── .cursorconfig.json       # Configuration Cursor
│   └── README.md                # Documentation Cursor
├── cli/                         # Solution CLI
│   ├── cli-analyzer.js          # Script principal
│   ├── install-cli.sh           # Installation
│   ├── setup-config.sh          # Configuration
│   ├── test-cli.sh              # Tests
│   ├── config.json.example      # Exemple config
│   ├── env.example              # Exemple .env
│   └── README.md                # Documentation CLI
├── docs/                        # Documentation générée
├── examples/                    # Exemples de code
├── LICENSE                      # Licence
├── .gitignore                  # Configuration Git
└── README.md                    # Documentation principale
```

### Scripts disponibles

**Extension Cursor :**
```bash
cd cursor/extension
npm run compile    # Compiler l'extension
npm run package    # Créer le package .vsix
npm run install    # Installer dans Cursor
```

**Version CLI :**
```bash
cd cli
./install-cli.sh   # Installation automatique
./setup-config.sh  # Configuration interactive
./test-cli.sh      # Tests automatiques
```

### Tests

**Version CLI :**
```bash
cd cli
# Tester la version CLI
./test-cli.sh

# Ou tester manuellement
node cli-analyzer.js ../examples/python_examples.py
```

**Version Extension :**
- Utilisez le menu contextuel dans Cursor
- Vérifiez les fichiers générés dans `docs/`

### Désinstallation

**Extension Cursor :**
```bash
cursor --uninstall-extension cursor-ai.cursor-visual-docs-ai
```

**Version CLI :**
```bash
# Supprimer le dossier CLI
rm -rf cli/
```

## 🐛 Dépannage

### Problèmes courants

1. **"npm not found"** :
   - Installer Node.js via Homebrew ou téléchargement direct

2. **"brew not found"** :
   - Installer Homebrew : `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
   - Ajouter au PATH : `echo 'export PATH="/opt/homebrew/bin:$PATH"' >> ~/.zshrc`

3. **"Extension not found"** :
   - Vérifier que l'extension est installée : `cursor --list-extensions`
   - Réinstaller : `npm run install`

4. **"API Key not found"** :
   - Configurer la clé API dans les paramètres Cursor
   - Ou définir la variable d'environnement `OPENAI_API_KEY`

### Logs de débogage

Pour voir les logs de l'extension :
1. **Ouvrir** : `Help` → `Toggle Developer Tools`
2. **Console** : Voir les messages de l'extension

## 📝 Licence

MIT License - Voir le fichier `LICENSE` pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Ouvrir une issue pour signaler un bug
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation

## 📞 Support

Pour toute question ou problème :
- **Issues GitHub** : Ouvrir une issue
- **Documentation** : Consulter ce README
- **Exemples** : Tester avec vos propres fonctions

## 🎯 **Résumé des Solutions**

| Solution | Utilisation | Installation | Avantages |
|----------|-------------|---------------|-----------|
| **🔌 Extension Cursor** | Développement quotidien | `cd cursor/extension && npm install` | Interface graphique, intégration native |
| **💻 Version CLI** | Automatisation, scripts | `cd cli && ./install-cli.sh` | Autonome, scriptable, batch processing |

## 🏢 Contact SynchronIA

**Développé par SynchronIA**

Si vous avez des projets que vous souhaitez développer, contactez-nous :

---

**MermaidAI** - Transformez votre code en diagrammes visuels avec l'IA 🎨

📧 **Email** : contact@synchronia.fr  
🌐 **Site web** : www.synchronia.fr

---

**Développé avec 💙 par SynchronIA pour la communauté Cursor**