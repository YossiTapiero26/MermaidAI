#!/bin/bash

echo "🚀 Installation de Cursor Visual Documentation Generator - Version CLI"
echo "=================================================================="

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé."
    echo "📥 Installation de Node.js via Homebrew..."
    
    # Vérifier si Homebrew est installé
    if ! command -v brew &> /dev/null; then
        echo "📥 Installation de Homebrew..."
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        
        # Ajouter Homebrew au PATH
        echo 'export PATH="/opt/homebrew/bin:$PATH"' >> ~/.zshrc
        source ~/.zshrc
    fi
    
    # Installer Node.js
    brew install node
    echo "✅ Node.js installé avec succès"
else
    echo "✅ Node.js est déjà installé"
fi

# Rendre le script CLI exécutable
chmod +x cli-analyzer.js

echo ""
echo "🎉 Installation terminée !"
echo ""
echo "📋 Configuration requise :"
echo ""
echo "Option 1 : Variable d'environnement"
echo "   export OPENAI_API_KEY=\"votre-clé-api\""
echo "   echo 'export OPENAI_API_KEY=\"votre-clé-api\"' >> ~/.zshrc"
echo ""
echo "Option 2 : Fichier de configuration (recommandé)"
echo "   cp config.json.example config.json"
echo "   # Éditez config.json avec votre clé API"
echo ""
echo "Option 3 : Fichier .env"
echo "   cp env.example .env"
echo "   # Éditez .env avec votre clé API"
echo ""
echo "Option 4 : Fichier simple"
echo "   echo 'sk-votre-clé-api-ici' > .openai-key"
echo ""
echo "🔧 Configuration automatique :"
echo "   ./setup-config.sh"
echo ""
echo "🚀 Utilisation :"
echo "   node cli-analyzer.js <fichier>           # Analyser un fichier"
echo "   node cli-analyzer.js <fichier> --text    # Forcer l'analyse comme description textuelle"
echo "   node cli-analyzer.js <fichier> --code    # Forcer l'analyse comme code de fonction"
echo ""
echo "🧪 Tests :"
echo "   ./test-cli.sh"
echo ""
echo "📁 Les fichiers .md sont générés dans le dossier ./docs/"
echo ""
echo "🔧 Exemples :"
echo "   node cli-analyzer.js examples/python_examples.py"
echo "   node cli-analyzer.js docs/example_output.md --text"
