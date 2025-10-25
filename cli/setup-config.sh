#!/bin/bash

echo "🔧 Configuration de la clé API OpenAI"
echo "====================================="

echo ""
echo "Choisissez votre méthode de configuration :"
echo ""
echo "1. Fichier de configuration JSON (recommandé)"
echo "2. Fichier .env"
echo "3. Fichier simple .openai-key"
echo "4. Variable d'environnement"
echo ""

read -p "Votre choix (1-4) : " choice

case $choice in
    1)
        echo "📝 Configuration via config.json"
        cp config.json.example config.json
        echo "✅ Fichier config.json créé"
        echo "📝 Éditez config.json avec votre clé API :"
        echo "   nano config.json"
        echo ""
        echo "🔧 Structure du fichier :"
        echo "{"
        echo "  \"openaiApiKey\": \"sk-votre-clé-api-ici\","
        echo "  \"model\": \"gpt-4\","
        echo "  \"outputDir\": \"./docs\""
        echo "}"
        ;;
    2)
        echo "📝 Configuration via .env"
        cp env.example .env
        echo "✅ Fichier .env créé"
        echo "📝 Éditez .env avec votre clé API :"
        echo "   nano .env"
        echo ""
        echo "🔧 Structure du fichier :"
        echo "OPENAI_API_KEY=sk-votre-clé-api-ici"
        echo "MODEL=gpt-4"
        echo "OUTPUT_DIR=./docs"
        ;;
    3)
        echo "📝 Configuration via .openai-key"
        read -p "Entrez votre clé API : " api_key
        echo "$api_key" > .openai-key
        echo "✅ Fichier .openai-key créé"
        ;;
    4)
        echo "📝 Configuration via variable d'environnement"
        read -p "Entrez votre clé API : " api_key
        echo "export OPENAI_API_KEY=\"$api_key\"" >> ~/.zshrc
        echo "✅ Variable d'environnement ajoutée à ~/.zshrc"
        echo "🔄 Redémarrez votre terminal ou exécutez :"
        echo "   source ~/.zshrc"
        ;;
    *)
        echo "❌ Choix invalide"
        exit 1
        ;;
esac

echo ""
echo "🎉 Configuration terminée !"
echo ""
echo "🧪 Testez votre configuration :"
echo "   ./test-cli.sh"
echo ""
echo "🚀 Utilisez l'outil :"
echo "   node cli-analyzer.js examples/python_examples.py"
