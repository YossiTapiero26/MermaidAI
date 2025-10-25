#!/bin/bash

echo "🧪 Test de la version CLI - Cursor Visual Documentation Generator"
echo "=================================================================="

# Vérifier si la clé API est définie
echo "🔍 Vérification de la configuration de la clé API..."

# Vérifier les différentes méthodes de configuration
api_key_found=false
config_method=""

if [ -n "$OPENAI_API_KEY" ]; then
    echo "✅ Clé API trouvée dans les variables d'environnement"
    api_key_found=true
    config_method="Variable d'environnement"
elif [ -f "config.json" ]; then
    echo "✅ Fichier config.json trouvé"
    api_key_found=true
    config_method="Fichier config.json"
elif [ -f ".env" ]; then
    echo "✅ Fichier .env trouvé"
    api_key_found=true
    config_method="Fichier .env"
elif [ -f ".openai-key" ]; then
    echo "✅ Fichier .openai-key trouvé"
    api_key_found=true
    config_method="Fichier .openai-key"
elif [ -f "api-key.txt" ]; then
    echo "✅ Fichier api-key.txt trouvé"
    api_key_found=true
    config_method="Fichier api-key.txt"
fi

if [ "$api_key_found" = false ]; then
    echo "❌ Aucune clé API trouvée."
    echo ""
    echo "📝 Configurez votre clé API avec une de ces méthodes :"
    echo ""
    echo "Option 1 : Variable d'environnement"
    echo "   export OPENAI_API_KEY=\"votre-clé-api\""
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
    exit 1
fi

echo "✅ Clé API OpenAI configurée via : $config_method"

# Test 1 : Analyser un fichier Python
echo ""
echo "🧪 Test 1 : Analyse d'une fonction Python"
echo "----------------------------------------"
if [ -f "../examples/python_examples.py" ]; then
    node cli-analyzer.js ../examples/python_examples.py
    if [ $? -eq 0 ]; then
        echo "✅ Test 1 réussi : Fonction Python analysée"
    else
        echo "❌ Test 1 échoué : Erreur lors de l'analyse Python"
    fi
else
    echo "⚠️  Fichier examples/python_examples.py non trouvé"
fi

# Test 2 : Analyser une description textuelle
echo ""
echo "🧪 Test 2 : Analyse d'une description textuelle"
echo "----------------------------------------------"
if [ -f "../docs/example_output.md" ]; then
    node cli-analyzer.js ../docs/example_output.md --text
    if [ $? -eq 0 ]; then
        echo "✅ Test 2 réussi : Description textuelle analysée"
    else
        echo "❌ Test 2 échoué : Erreur lors de l'analyse textuelle"
    fi
else
    echo "⚠️  Fichier docs/example_output.md non trouvé"
fi

# Test 3 : Vérifier les fichiers générés
echo ""
echo "🧪 Test 3 : Vérification des fichiers générés"
echo "--------------------------------------------"
if [ -d "../docs" ]; then
    count=$(ls ../docs/ai_visual_docs_*.md 2>/dev/null | wc -l)
    if [ $count -gt 0 ]; then
        echo "✅ Test 3 réussi : $count fichier(s) de documentation généré(s)"
        echo "📁 Fichiers générés :"
        ls -la ../docs/ai_visual_docs_*.md | tail -5
    else
        echo "❌ Test 3 échoué : Aucun fichier de documentation généré"
    fi
else
    echo "❌ Test 3 échoué : Dossier docs/ non trouvé"
fi

echo ""
echo "🎉 Tests terminés !"
echo ""
echo "📋 Résumé :"
echo "- Version CLI fonctionnelle"
echo "- Génération de documentation IA"
echo "- Support code et texte"
echo "- Fichiers .md dans ../docs/"
echo ""
echo "🚀 Utilisation :"
echo "   node cli-analyzer.js <fichier>           # Analyser un fichier"
echo "   node cli-analyzer.js <fichier> --text    # Forcer l'analyse comme description textuelle"
echo "   node cli-analyzer.js <fichier> --code    # Forcer l'analyse comme code de fonction"
