import * as vscode from 'vscode';
import * as https from 'https';

interface AIAnalysis {
    inputType: string;
    functionType: string;
    logicalSteps: string[];
    participants: string[];
    sequenceDiagram: string;
    flowDiagram: string;
    processDiagram: string;
    complexity: number;
    hasConditions: boolean;
    hasLoops: boolean;
    hasCalculations: boolean;
}

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('mermaid-ai.generateAIFromSelection', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showInformationMessage('No active editor found.');
            return;
        }

        const selection = editor.selection;
        const selectedText = editor.document.getText(selection);

        if (!selectedText) {
            vscode.window.showInformationMessage('No text selected.');
            return;
        }

        try {
            // Show progress
            await vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: "Analyse IA en cours...",
                cancellable: false
            }, async (progress) => {
                progress.report({ increment: 0, message: "Analyse de la fonction..." });
                
                const analysis = await analyzeFunctionWithAI(selectedText);
                progress.report({ increment: 50, message: "Génération des diagrammes..." });
                
                const docContent = generateAIMarkdownContent(analysis, selectedText);
                progress.report({ increment: 100, message: "Sauvegarde..." });

                // Create docs directory if it doesn't exist
                const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
                if (!workspaceRoot) {
                    vscode.window.showErrorMessage('No workspace folder found.');
                    return;
                }

                const docsDir = vscode.Uri.joinPath(vscode.Uri.file(workspaceRoot), 'docs');
                try {
                    await vscode.workspace.fs.createDirectory(docsDir);
                } catch (error) {
                    // Directory might already exist, that's fine
                }

                const fileName = `ai_visual_docs_${Date.now()}.md`;
                const filePath = vscode.Uri.joinPath(docsDir, fileName);
                
                // Write file directly to docs directory
                const encoder = new TextEncoder();
                await vscode.workspace.fs.writeFile(filePath, encoder.encode(docContent));
                
                // Open the file
                const doc = await vscode.workspace.openTextDocument(filePath);
                await vscode.window.showTextDocument(doc, vscode.ViewColumn.Beside);
            });

            vscode.window.showInformationMessage('Documentation IA générée avec succès !');
        } catch (error) {
            console.error('Erreur extension Cursor Visual Docs:', error);
            vscode.window.showErrorMessage(`Erreur lors de l'analyse IA: ${error}`);
            
            // Afficher des informations de débogage
            if (error instanceof Error) {
                vscode.window.showErrorMessage(`Détails: ${error.message}`);
            }
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}

async function analyzeFunctionWithAI(functionCode: string): Promise<AIAnalysis> {
    const apiKey = await getAPIKey();
    if (!apiKey) {
        throw new Error('Clé API non configurée. Veuillez configurer votre clé API OpenAI.');
    }

    const prompt = buildPrecisePrompt(functionCode);
    
    try {
        const response = await callOpenAI(apiKey, prompt);
        return parseAIResponse(response);
    } catch (error) {
        throw new Error(`Erreur API OpenAI: ${error}`);
    }
}

function buildPrecisePrompt(inputData: string): string {
    return `OBJECTIF GLOBAL: Analyser l'entrée fournie (code Python ou description textuelle d'un processus) et générer les diagrammes UML les plus PRÉCIS et CLAIRS possible, en n'excluant aucun détail de la logique d'exécution.

ENTRÉE À ANALYSER: \`\`\` ${inputData} \`\`\`

RÈGLE DE DÉTERMINATION DU TYPE D'ENTRÉE:
- Si ${inputData} contient une structure de fonction de programmation (ex: def nom_fonction(...), accolades, syntaxe de langage), alors inputType = "CODE_FUNCTION".
- Sinon, inputType = "TEXT_DESCRIPTION".

EXIGENCES DE PRÉCISION MAXIMALE (pour tous les types d'entrée) :
1. Incrémentations/Décrémentations : TOUJOURS préciser le chiffre exact (ex: i = i + 1 devient "Incrémentation de i par 1").
2. Boucles : Si le nombre ou la condition d'itérations est explicite, TOUJOURS le préciser (ex: "Boucle pour 10 itérations", "Boucle tant que i < 5").
3. Données Complexes : Si une structure (liste/dictionnaire/tableau) contient plus de 10 éléments, NE PAS lister le contenu complet pour ne pas nuire à la lisibilité. Mentionner le type et la taille (ex: "Liste des produits (15 éléments)").
4. Calculs & Conditions : TOUJOURS inclure les VALEURS IMPORTANTES (chiffres, seuils, constantes) et les CONDITIONS exactes dans les diagrammes.
5. Participants (CODE_FUNCTION uniquement) : Les participants doivent être des ENTITÉS LOGIQUES et non des variables (Ex: ScoreCalculator, DataValidator).

RÈGLES OBLIGATOIRES POUR LES DIAGRAMMES SELON LES STANDARDS UML ET MERMAID:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. FLOWCHART / DIAGRAMME DE FLUX (OBLIGATOIRE pour CODE_FUNCTION et TEXT_DESCRIPTION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OBJECTIF : Montrer EXPLICITEMENT toute la logique d'exécution avec calculs, conditions, valeurs numériques et seuils.

RÈGLES UML APPLIQUÉES :
- Les CALCULS doivent être visibles dans les nœuds (ex: [Calcul: total = prix * 1.21])
- Les CONDITIONS doivent inclure les VALEURS EXACTES (ex: {i < 5 ?})
- Les INCRÉMENTS doivent être précis (ex: [i = i + 1])
- Les BOUCLES doivent mentionner les itérations (ex: [Boucle: tant que compteur < 10])
- JAMAIS utiliser de parenthèses dans les labels (ex: sqrt(limit) → sqrt limit)
- JAMAIS utiliser de caractères spéciaux comme (, ), [, ] dans les labels
- TOUJOURS utiliser des labels courts et simples
- ÉVITER les expressions avec crochets dans les labels (ex: is_prime[0] → is_prime 0)
- ÉVITER les assignations complexes dans les labels (ex: a = b = c → a = b puis b = c)
- UTILISER des descriptions simples sans syntaxe de code

SYNTAXE MERMAID OBLIGATOIRE :
- Déclarer la direction : flowchart TD (top-down) ou flowchart LR (left-right)
- Forme des nœuds :
  * [Texte] : Rectangle (processus standard)
  * {Texte} : Losange (décision/condition)
  * (Texte) : Rectangle arrondi (début/fin)
  * [[Texte]] : Rectangle double (sous-processus)
- Connexions :
  * --> : Flèche standard
  * -->|Label| : Flèche avec label (ex: -->|Oui| ou -->|Non|)
  * -.-> : Flèche pointillée
- CHAQUE ÉTAPE sur une LIGNE SÉPARÉE (JAMAIS sur une seule ligne)
- JAMAIS utiliser \\n dans le code

EXEMPLE DE FORMAT CORRECT :
flowchart TD
    A[Début] --> B[Initialiser compteur = 0]
    B --> C{compteur < 10 ?}
    C -->|Oui| D[Traitement des données]
    D --> E[Incrémenter compteur par 1]
    E --> C
    C -->|Non| F[Calculer total = somme * 1.21]
    F --> G[Fin]
    
    Note: Pour les boucles imbriquées, utiliser des sous-graphs ou des nœuds de contrôle séparés
    
EXEMPLE DE BOUCLE IMBRIQUÉE CORRECTE :
flowchart TD
    A[Début] --> B[Initialiser i = 2]
    B --> C{i < sqrt limit ?}
    C -->|Oui| D{is_prime i ?}
    D -->|Oui| E[Initialiser j = i*i]
    E --> F{j < limit ?}
    F -->|Oui| G[Marquer j comme non premier]
    G --> H[j = j + i]
    H --> F
    F -->|Non| I[i = i + 1]
    D -->|Non| I
    I --> C
    C -->|Non| J[Retourner résultats]
    J --> K[Fin]
    
EXEMPLE DE LABELS CORRECTS :
- [Initialiser tableau] au lieu de [Initialiser is_prime = True * limit]
- [Marquer comme non premier] au lieu de [is_prime[j] = False]
- [Définir premier élément] au lieu de [is_prime[0] = False]
- [Définir deuxième élément] au lieu de [is_prime[1] = False]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. PROCESS DIAGRAM / DIAGRAMME DE PROCESSUS (OBLIGATOIRE pour CODE_FUNCTION et TEXT_DESCRIPTION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OBJECTIF : Montrer le flux de données et les transformations principales entre les étapes.

RÈGLES UML APPLIQUÉES :
- Focus sur les TRANSFORMATIONS DE DONNÉES
- Montrer les ENTRÉES et SORTIES
- Indiquer les ÉTAPES de traitement

SYNTAXE MERMAID OBLIGATOIRE :
- Déclarer : graph LR (left-right recommandé) ou graph TD
- Utiliser des nœuds simples pour les étapes
- CHAQUE ÉTAPE sur une LIGNE SÉPARÉE
- JAMAIS utiliser \\n

EXEMPLE DE FORMAT CORRECT :
graph LR
    A[Données brutes] --> B[Validation des entrées]
    B --> C[Nettoyage des données]
    C --> D[Transformation]
    D --> E[Calcul des résultats]
    E --> F[Rapport final]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. SEQUENCE DIAGRAM / DIAGRAMME DE SÉQUENCE (OBLIGATOIRE pour CODE_FUNCTION et TEXT_DESCRIPTION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OBJECTIF : Montrer les interactions entre les participants logiques du processus.

CONDITION D'INCLUSION :
- Pour CODE_FUNCTION : Générer le diagramme de séquence basé sur les participants logiques du code.
- Pour TEXT_DESCRIPTION : Générer le diagramme de séquence basé sur les participants logiques identifiés dans le processus décrit.

RÈGLES UML APPLIQUÉES :
- Focus sur QUI communique avec QUI et QUAND
- Les CHIFFRES ne sont affichés QUE sous forme de :
  * GARDES (conditions) : [balance > 100]
  * FRAGMENTS DE BOUCLE avec limites : loop [i de 0 à 5]
  * INVARIANTS D'ÉTAT : contraintes sur les participants
- NE PAS afficher les calculs internes (ils vont dans le flowchart)
- Utiliser des NOTES pour contextualiser les conditions importantes

SYNTAXE MERMAID OBLIGATOIRE :
- Déclarer : sequenceDiagram
- Déclarer les participants :
  participant NomParticipant as Libellé descriptif
- Types de messages :
  * ->> : Message synchrone (avec flèche pleine)
  * -->> : Message de retour (avec flèche pointillée)
  * -) : Message asynchrone
- Activations :
  * activate NomParticipant (début d'activation)
  * deactivate NomParticipant (fin d'activation)
  * OU utiliser +/- à la fin des flèches : A->>+B (active B), B-->>-A (désactive B)
- Fragments combinés :
  * alt [Condition] ... else ... end : Alternative
  * opt [Condition] ... end : Optionnel
  * loop [Condition ou nombre] ... end : Boucle
  * par ... and ... end : Parallèle
- Notes :
  * Note over Participant: Texte
  * Note left of Participant: Texte
  * Note right of Participant: Texte
- CHAQUE INTERACTION sur une LIGNE SÉPARÉE
- JAMAIS utiliser \\n

EXEMPLE DE FORMAT CORRECT :
sequenceDiagram
    participant U as Utilisateur
    participant S as Système
    participant DB as Base de données
    
    U->>+S: Demander validation (ID: 12345)
    Note over S: Vérification des permissions
    S->>+DB: Récupérer utilisateur [ID = 12345]
    DB-->>-S: Données utilisateur
    
    alt [Role = Admin]
        S->>S: Autoriser l'accès complet
    else [Role = User]
        S->>S: Autoriser l'accès limité
    end
    
    loop [Pour chaque permission]
        S->>S: Vérifier validité
    end
    
    S-->>-U: Résultat de validation

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RÉPONSE ATTENDUE (JSON strict):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{
  "inputType": "CODE_FUNCTION ou TEXT_DESCRIPTION",
  "functionType": "type précis basé sur la logique métier (ex: 'Score Calculation', 'Text Analysis', 'Processus de Validation')",
  "logicalSteps": ["étape1 avec détails", "étape2 avec valeurs", "étape3 avec conditions"],
  "participants": ["Entité_Logique1", "Entité_Logique2"],
  "sequenceDiagram": "sequenceDiagram complet avec vraies nouvelles lignes",
  "flowDiagram": "flowchart TD complet avec étapes détaillées, conditions explicites, calculs et valeurs sur de vraies nouvelles lignes",
  "processDiagram": "graph LR complet avec transformations de données sur de vraies nouvelles lignes",
  "complexity": 5.5,
  "hasConditions": true,
  "hasLoops": false,
  "hasCalculations": true
}

CONTRAINTES CRITIQUES POUR LA RÉPONSE:
✓ JAMAIS de diagrammes sur une seule ligne.
✓ JAMAIS d'utiliser \\n dans les diagrammes - utiliser de VRAIES nouvelles lignes dans le JSON.
✓ TOUJOURS des participants séparés (s'il y a lieu).
✓ TOUJOURS des étapes détaillées, des conditions et des calculs visibles avec leurs valeurs.
✓ JAMAIS functionType = "Function" ou "function". TOUJOURS un type métier spécifique (Ex: "Score Calculation", "Order Processing").
✓ Dans le flowchart : MONTRER les chiffres, calculs, conditions avec valeurs exactes.
✓ Dans le sequence diagram : UTILISER uniquement des gardes [condition], fragments loop/alt/opt, et notes pour contextualiser.

RÈGLES DE SYNTAXE MERMAID STRICTES :
✓ FLOWCHART : Utiliser flowchart TD avec syntaxe correcte, pas d'erreurs de parsing
✓ PROCESS : Utiliser graph LR avec syntaxe correcte, pas d'erreurs de parsing
✓ SEQUENCE : Utiliser sequenceDiagram avec syntaxe correcte, pas d'erreurs de parsing
✓ TOUJOURS tester la syntaxe Mermaid avant de générer
✓ ÉVITER les caractères spéciaux dans les labels
✓ UTILISER des IDs simples (A, B, C) pour les nœuds
✓ POUR LES BOUCLES IMBRIQUÉES : Utiliser des sous-graphs ou des nœuds de contrôle séparés
✓ ÉVITER les connexions circulaires complexes dans les flowcharts
✓ TOUJOURS valider que chaque nœud a une connexion d'entrée et de sortie appropriée
✓ JAMAIS de parenthèses dans les labels (ex: sqrt(limit) → sqrt limit)
✓ JAMAIS de caractères spéciaux comme (, ), [, ] dans les labels
✓ TOUJOURS utiliser des labels courts et simples
✓ POUR LES BOUCLES : Utiliser des nœuds de décision {condition} et des retours explicites
✓ ÉVITER les connexions directes entre des nœuds de boucle sans nœuds intermédiaires
✓ JAMAIS d'expressions avec crochets dans les labels (ex: array[0] → premier élément)
✓ JAMAIS d'assignations multiples dans les labels (ex: a = b = c → séparer en étapes)
✓ UTILISER des descriptions en langage naturel plutôt que du code
✓ ÉVITER la syntaxe de programmation dans les labels des nœuds

RÉPONDS UNIQUEMENT AVEC LE JSON, RIEN D'AUTRE.`;
}

async function getAPIKey(): Promise<string | undefined> {
    const config = vscode.workspace.getConfiguration('mermaid-ai');
    let apiKey = config.get<string>('openaiApiKey');
    
    if (!apiKey) {
        // Try to get from environment
        apiKey = process.env.OPENAI_API_KEY || undefined;
    }
    
    if (!apiKey) {
        // Prompt user to configure
        const action = await vscode.window.showInformationMessage(
            'Clé API OpenAI requise. Voulez-vous la configurer maintenant ?',
            'Configurer',
            'Annuler'
        );
        
        if (action === 'Configurer') {
            const input = await vscode.window.showInputBox({
                prompt: 'Entrez votre clé API OpenAI',
                password: true,
                placeHolder: 'sk-...'
            });
            
            if (input) {
                await config.update('openaiApiKey', input, vscode.ConfigurationTarget.Global);
                apiKey = input;
            }
        }
    }
    
    return apiKey;
}

async function callOpenAI(apiKey: string, prompt: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: 'Tu es un expert en analyse de code et génération de diagrammes Mermaid. Réponds uniquement en JSON.'
                },
                {
                    role: 'user',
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
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(data);
                    if (parsed.choices && parsed.choices[0] && parsed.choices[0].message) {
                        resolve(parsed.choices[0].message.content);
                    } else {
                        reject(new Error(`Réponse API invalide: ${data}`));
                    }
                } catch (error) {
                    reject(new Error(`Erreur parsing réponse: ${error}`));
                }
            });
        });

        req.on('error', (error) => {
            reject(new Error(`Erreur requête: ${error}`));
        });

        req.write(postData);
        req.end();
    });
}

function parseAIResponse(response: string): AIAnalysis {
    try {
        // Clean the response (remove markdown code blocks if present)
        let cleanResponse = response.trim();
        if (cleanResponse.startsWith('```json')) {
            cleanResponse = cleanResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanResponse.startsWith('```')) {
            cleanResponse = cleanResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }

        const parsed = JSON.parse(cleanResponse);
        
        // Validate required fields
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
        throw new Error(`Erreur parsing réponse IA: ${error}. Réponse reçue: ${response.substring(0, 200)}...`);
    }
}

function generateAIMarkdownContent(analysis: AIAnalysis, functionCode: string): string {
    const generatedDate = new Date().toLocaleString('fr-FR', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });

    return `# Documentation Visuelle IA

**Généré le:** ${generatedDate}
**Modèle utilisé :** GPT-4
**Fonction analysée:** ${analysis.functionType}

## 🔍 Analyse

### Type d'Entrée
**${analysis.inputType === 'CODE_FUNCTION' ? 'Code de Fonction' : 'Description Textuelle'}**

### Type de Fonction
**${analysis.functionType}**

### Complexité
**${analysis.complexity}/10**

### Caractéristiques
- **Conditions:** ${analysis.hasConditions ? 'Oui' : 'Non'}
- **Boucles:** ${analysis.hasLoops ? 'Oui' : 'Non'}
- **Calculs:** ${analysis.hasCalculations ? 'Oui' : 'Non'}

${analysis.inputType === 'CODE_FUNCTION' ? `### Participants Logiques
${analysis.participants.map(p => `- **${p}**`).join('\n')}` : ''}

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

\`\`\`mermaid
${analysis.processDiagram}
\`\`\`

## 📝 ${analysis.inputType === 'CODE_FUNCTION' ? 'Code Analysé' : 'Description Analysée'}

\`\`\`${analysis.inputType === 'CODE_FUNCTION' ? 'python' : 'text'}
${functionCode}
\`\`\`

---
*Généré par Cursor Visual Documentation Generator - (GPT-4)*

**Développé par SynchronIA**  
Si vous avez des projets que vous souhaitez développer, contactez-nous :  
📧 contact@synchronia.fr  
🌐 www.synchronia.fr
`;
}
