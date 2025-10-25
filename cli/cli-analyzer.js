#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');

// Configuration
const CONFIG = {
    openaiApiKey: process.env.OPENAI_API_KEY || getApiKeyFromFile(),
    outputDir: '../docs',
    model: 'gpt-4'
};

// Fonction pour lire la clé API depuis un fichier
function getApiKeyFromFile() {
    const configFiles = [
        '.env',
        '.openai-key',
        'config.json',
        'api-key.txt'
    ];
    
    for (const file of configFiles) {
        try {
            if (fs.existsSync(file)) {
                const content = fs.readFileSync(file, 'utf8').trim();
                
                // Si c'est un fichier .env, chercher OPENAI_API_KEY
                if (file === '.env') {
                    const lines = content.split('\n');
                    for (const line of lines) {
                        if (line.startsWith('OPENAI_API_KEY=')) {
                            return line.split('=')[1].trim().replace(/['"]/g, '');
                        }
                    }
                }
                // Si c'est un fichier JSON, chercher la clé
                else if (file === 'config.json') {
                    try {
                        const config = JSON.parse(content);
                        return config.openaiApiKey || config.OPENAI_API_KEY;
                    } catch (e) {
                        // Ignorer les erreurs de parsing JSON
                    }
                }
                // Sinon, utiliser le contenu directement
                else {
                    return content;
                }
            }
        } catch (error) {
            // Ignorer les erreurs de lecture de fichier
        }
    }
    
    return null;
}

// Interface pour l'analyse IA
const AIAnalysis = {
    inputType: '',
    functionType: '',
    logicalSteps: [],
    participants: [],
    sequenceDiagram: '',
    flowDiagram: '',
    processDiagram: '',
    complexity: 0,
    hasConditions: false,
    hasLoops: false,
    hasCalculations: false
};

// Fonction pour construire le prompt précis
function buildPrecisePrompt(input, inputType) {
    const isCode = inputType === 'CODE_FUNCTION';
    const inputLabel = isCode ? 'FONCTION' : 'DESCRIPTION TEXTUELLE';
    
    return `Analyse ${isCode ? 'cette fonction' : 'cette description'} et génère des diagrammes UML Mermaid précis.

${inputLabel} À ANALYSER :
${input}

RÈGLES CRITIQUES :
1. JAMAIS de \\n littéraux, TOUJOURS de vraies nouvelles lignes
2. INCLURE tous les chiffres, seuils, constantes, listes, conditions
3. Participants = entités métier logiques, pas des variables
4. functionType = type métier précis (ex: 'Score Calculation', 'Text Analysis')

FORMAT JSON STRICT :
{
  "inputType": "${inputType}",
  "functionType": "type métier précis",
  "logicalSteps": ["étape1 avec valeurs", "étape2 avec conditions"],
  "participants": ["Entité1", "Entité2"],
  "sequenceDiagram": "sequenceDiagram avec vraies nouvelles lignes",
  "flowDiagram": "flowchart TD avec vraies nouvelles lignes",
  "processDiagram": "graph LR avec vraies nouvelles lignes",
  "complexity": 5.5,
  "hasConditions": true,
  "hasLoops": false,
  "hasCalculations": true
}

Génère l'analyse complète :`;
}

// Fonction pour appeler l'API OpenAI
function callOpenAI(prompt) {
    return new Promise((resolve, reject) => {
        if (!CONFIG.openaiApiKey) {
            reject(new Error('Clé API OpenAI manquante. Définissez OPENAI_API_KEY dans votre environnement.'));
            return;
        }

        const data = JSON.stringify({
            model: CONFIG.model,
            messages: [
                {
                    role: "system",
                    content: "Tu es un expert en analyse de code et génération de diagrammes UML Mermaid. Tu génères des diagrammes précis et détaillés avec toutes les valeurs exactes du code."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.1,
            max_tokens: 2000
        });

        const options = {
            hostname: 'api.openai.com',
            port: 443,
            path: '/v1/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${CONFIG.openaiApiKey}`,
                'Content-Length': Buffer.byteLength(data, 'utf8')
            }
        };

        const req = https.request(options, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(responseData);
                    if (response.choices && response.choices[0] && response.choices[0].message) {
                        resolve(response.choices[0].message.content);
                    } else {
                        reject(new Error(`Erreur API OpenAI: ${JSON.stringify(response)}`));
                    }
                } catch (error) {
                    reject(new Error(`Erreur parsing réponse API: ${error.message}`));
                }
            });
        });

        req.on('error', (error) => {
            reject(new Error(`Erreur requête API: ${error.message}`));
        });

        req.write(data);
        req.end();
    });
}

// Fonction pour parser la réponse IA
function parseAIResponse(response) {
    try {
        // Nettoyer la réponse (supprimer les blocs markdown si présents)
        let cleanResponse = response.trim();
        
        // Supprimer le texte avant le JSON
        const jsonStart = cleanResponse.indexOf('{');
        if (jsonStart > 0) {
            cleanResponse = cleanResponse.substring(jsonStart);
        }
        
        // Supprimer le texte après le JSON
        const jsonEnd = cleanResponse.lastIndexOf('}');
        if (jsonEnd > 0 && jsonEnd < cleanResponse.length - 1) {
            cleanResponse = cleanResponse.substring(0, jsonEnd + 1);
        }
        
        if (cleanResponse.startsWith('```json')) {
            cleanResponse = cleanResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanResponse.startsWith('```')) {
            cleanResponse = cleanResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }

        const parsed = JSON.parse(cleanResponse);

        // Valider les champs requis
        const requiredFields = ['inputType', 'functionType', 'logicalSteps', 'participants', 'sequenceDiagram', 'flowDiagram', 'processDiagram'];
        for (const field of requiredFields) {
            if (!parsed[field]) {
                throw new Error(`Champ manquant: ${field}`);
            }
        }

        return {
            inputType: parsed.inputType,
            functionType: parsed.functionType,
            logicalSteps: Array.isArray(parsed.logicalSteps) ? parsed.logicalSteps : [],
            participants: Array.isArray(parsed.participants) ? parsed.participants : [],
            sequenceDiagram: parsed.sequenceDiagram,
            flowDiagram: parsed.flowDiagram,
            processDiagram: parsed.processDiagram,
            complexity: parsed.complexity || 0,
            hasConditions: parsed.hasConditions || false,
            hasLoops: parsed.hasLoops || false,
            hasCalculations: parsed.hasCalculations || false
        };
    } catch (error) {
        throw new Error(`Erreur parsing réponse IA: ${error.message}. Réponse reçue: ${response.substring(0, 200)}...`);
    }
}

// Fonction pour générer le contenu Markdown
function generateAIMarkdownContent(analysis, input, inputType) {
    const timestamp = Date.now();
    const inputLabel = inputType === 'CODE_FUNCTION' ? 'Fonction' : 'Description textuelle';
    
    return `# 📊 Documentation Visuelle IA - ${inputLabel}

**Généré le** : ${new Date().toLocaleString('fr-FR')}  
**Modèle utilisé** : GPT-4  
**Type d'entrée** : ${inputType === 'CODE_FUNCTION' ? 'Code de fonction' : 'Description textuelle'}

## 🔍 Analyse de la ${inputLabel}

### Type de ${inputLabel === 'Fonction' ? 'fonction' : 'processus'}
${analysis.functionType}

### Complexité
**Score** : ${analysis.complexity}/10  
**Conditions** : ${analysis.hasConditions ? '✅ Oui' : '❌ Non'}  
**Boucles** : ${analysis.hasLoops ? '✅ Oui' : '❌ Non'}  
**Calculs** : ${analysis.hasCalculations ? '✅ Oui' : '❌ Non'}

### Participants Logiques
${analysis.participants.map(p => `- **${p}**`).join('\n')}

### Étapes Logiques
${analysis.logicalSteps.map((step, i) => `${i + 1}. ${step}`).join('\n')}

## 📈 Diagrammes Générés

### Diagramme de Séquence

\`\`\`mermaid
${analysis.sequenceDiagram}
\`\`\`

### Diagramme de Flux

\`\`\`mermaid
${analysis.flowDiagram}
\`\`\`

### Diagramme de Processus

\`\`\mermaid
${analysis.processDiagram}
\`\`\`

## 📝 ${inputLabel === 'Fonction' ? 'Code source' : 'Description'}

\`\`\`${inputType === 'CODE_FUNCTION' ? 'python' : 'text'}
${input}
\`\`\`

---

**Développé avec 💙 par SynchronIA pour la communauté Cursor**

📧 **Contact** : contact@synchronia.fr  
🌐 **Site web** : www.synchronia.fr`;
}

// Fonction principale d'analyse
async function analyzeWithAI(input, inputType = 'CODE_FUNCTION') {
    try {
        console.log('🤖 Analyse IA en cours...');
        
        const prompt = buildPrecisePrompt(input, inputType);
        const response = await callOpenAI(prompt);
        const analysis = parseAIResponse(response);
        
        // Créer le dossier de sortie s'il n'existe pas
        if (!fs.existsSync(CONFIG.outputDir)) {
            fs.mkdirSync(CONFIG.outputDir, { recursive: true });
        }
        
        // Générer le contenu Markdown
        const markdownContent = generateAIMarkdownContent(analysis, input, inputType);
        
        // Sauvegarder le fichier
        const timestamp = Date.now();
        const filename = `ai_visual_docs_${timestamp}.md`;
        const filepath = path.join(CONFIG.outputDir, filename);
        
        fs.writeFileSync(filepath, markdownContent, 'utf8');
        
        console.log(`✅ Documentation générée : ${filepath}`);
        console.log(`📊 Type : ${analysis.functionType}`);
        console.log(`🎯 Complexité : ${analysis.complexity}/10`);
        console.log(`👥 Participants : ${analysis.participants.length}`);
        
        return filepath;
        
    } catch (error) {
        console.error('❌ Erreur lors de l\'analyse IA:', error.message);
        process.exit(1);
    }
}

// Fonction pour lire un fichier
function readFile(filepath) {
    try {
        return fs.readFileSync(filepath, 'utf8');
    } catch (error) {
        console.error(`❌ Erreur lecture fichier ${filepath}:`, error.message);
        process.exit(1);
    }
}

// Fonction pour détecter le type d'entrée
function detectInputType(input) {
    // Détection basique : si ça ressemble à du code (contient des mots-clés de programmation)
    const codeKeywords = ['def ', 'function ', 'class ', 'if ', 'for ', 'while ', 'return ', 'const ', 'let ', 'var '];
    const hasCodeKeywords = codeKeywords.some(keyword => input.includes(keyword));
    
    return hasCodeKeywords ? 'CODE_FUNCTION' : 'TEXT_DESCRIPTION';
}

// Fonction principale
async function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.log(`
🚀 Cursor Visual Documentation Generator - Version CLI

Usage:
  node cli-analyzer.js <fichier>           # Analyser un fichier
  node cli-analyzer.js <fichier> --text    # Forcer l'analyse comme description textuelle
  node cli-analyzer.js <fichier> --code    # Forcer l'analyse comme code de fonction

Exemples:
  node cli-analyzer.js examples/python_examples.py
  node cli-analyzer.js docs/example_output.md --text
  node cli-analyzer.js my_function.py --code

Configuration:
  Définissez OPENAI_API_KEY dans votre environnement :
  export OPENAI_API_KEY="votre-clé-api"

Sortie:
  Les fichiers .md sont générés dans le dossier ./docs/
        `);
        process.exit(0);
    }
    
    const filepath = args[0];
    let inputType = null;
    
    // Vérifier les options
    if (args.includes('--text')) {
        inputType = 'TEXT_DESCRIPTION';
    } else if (args.includes('--code')) {
        inputType = 'CODE_FUNCTION';
    }
    
    // Lire le fichier
    const input = readFile(filepath);
    
    // Détecter le type si non spécifié
    if (!inputType) {
        inputType = detectInputType(input);
        console.log(`🔍 Type détecté : ${inputType}`);
    }
    
    // Analyser
    await analyzeWithAI(input, inputType);
}

// Exécuter si appelé directement
if (require.main === module) {
    main().catch(console.error);
}

module.exports = { analyzeWithAI, buildPrecisePrompt, callOpenAI, parseAIResponse };
