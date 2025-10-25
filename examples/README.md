# 📝 Exemples de Code pour Tester l'Extension

Ce dossier contient des exemples de code dans différents langages pour tester l'extension Cursor Visual Documentation Generator.

## 🐍 Python Examples (`python_examples.py`)

### Fonctions disponibles :
- **`calculate_user_score`** : Calcul de score utilisateur avec valeurs (0.1, 0.2, 0.3, 1.0)
- **`validate_email`** : Validation d'email avec regex et contraintes (254, pattern, forbidden chars)
- **`process_order`** : Traitement de commande avec calculs (discount, tax_rate, validation)
- **`analyze_text_sentiment`** : Analyse de sentiment avec mots positifs/négatifs
- **`fibonacci`** : Calcul de Fibonacci avec validation (n >= 0)
- **`sort_products_by_rating`** : Tri de produits avec validation (0-5 rating)
- **`delete_user_endpoint`** : API endpoint avec codes de statut (400, 404, 500)
- **`calculate_compound_interest`** : Intérêts composés avec paramètres (principal, rate, time)
- **`find_prime_numbers`** : Crible d'Ératosthène pour nombres premiers

### Valeurs importantes à extraire :
- **Constantes** : 0.1, 0.2, 0.3, 1.0, 254, 0.0, 0.1
- **Listes** : ['gmail.com', 'outlook.com'], ['..', '@@', ' ']
- **Regex** : `r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'`
- **Conditions** : `if domain in ['gmail.com', 'outlook.com']`, `if user.is_active`
- **Calculs** : `name_length * 0.1`, `min(base_score, 1.0)`

## 🟨 JavaScript Examples (`javascript_examples.js`)

### Fonctions disponibles :
- **`calculateUserScore`** : Calcul de score utilisateur
- **`validateEmail`** : Validation d'email avec regex
- **`processOrder`** : Traitement de commande
- **`analyzeTextSentiment`** : Analyse de sentiment
- **`fibonacci`** : Calcul de Fibonacci
- **`sortProductsByRating`** : Tri de produits
- **`deleteUserEndpoint`** : API endpoint
- **`calculateCompoundInterest`** : Intérêts composés
- **`findPrimeNumbers`** : Nombres premiers

### Valeurs importantes à extraire :
- **Constantes** : 0.1, 0.2, 0.3, 1.0, 254, 0.0
- **Listes** : ['gmail.com', 'outlook.com'], ['..', '@@', ' ']
- **Regex** : `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`
- **Conditions** : `['gmail.com', 'outlook.com'].includes(domain)`
- **Calculs** : `Math.min(baseScore, 1.0)`, `Math.round(total * 100) / 100`

## 🔷 TypeScript Examples (`typescript_examples.ts`)

### Fonctions disponibles :
- **`calculateUserScore`** : Calcul de score utilisateur avec types
- **`validateEmail`** : Validation d'email avec types
- **`processOrder`** : Traitement de commande avec interfaces
- **`analyzeTextSentiment`** : Analyse de sentiment avec types
- **`fibonacci`** : Calcul de Fibonacci avec validation
- **`sortProductsByRating`** : Tri de produits avec types
- **`deleteUserEndpoint`** : API endpoint avec types
- **`calculateCompoundInterest`** : Intérêts composés avec types
- **`findPrimeNumbers`** : Nombres premiers avec types

### Valeurs importantes à extraire :
- **Constantes** : 0.1, 0.2, 0.3, 1.0, 254, 0.0
- **Listes** : ['gmail.com', 'outlook.com'], ['..', '@@', ' ']
- **Regex** : `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`
- **Types** : `Record<string, number>`, `'positive' | 'negative' | 'neutral'`
- **Interfaces** : `User`, `Product`, `OrderData`, `ProcessResult`

## 🧪 Comment Tester

### 1. Sélectionner une fonction
- Ouvrir un fichier d'exemple
- Sélectionner une fonction complète (de `def` à `return`)

### 2. Générer la documentation
- **Clic droit** → "Generate AI Visual Documentation"
- Attendre l'analyse IA (quelques secondes)

### 3. Vérifier les résultats
- Ouvrir le fichier `.md` généré dans `docs/`
- Vérifier que les valeurs importantes sont incluses
- Vérifier que les diagrammes sont détaillés

### 4. Tester différentes fonctions
- Essayer avec des fonctions simples (fibonacci)
- Essayer avec des fonctions complexes (process_order)
- Vérifier l'adaptabilité de l'IA

## 📊 Résultats Attendus

### Diagrammes de Séquence
- **Participants logiques** : ScoreCalculator, NameAnalyzer, etc.
- **Interactions détaillées** : Avec valeurs exactes
- **Notes explicatives** : Calculs et contraintes

### Diagrammes de Flux
- **Étapes détaillées** : Chaque opération du code
- **Conditions explicites** : Avec valeurs exactes
- **Branches logiques** : If/else, boucles, exceptions

### Diagrammes de Processus
- **Transformations** : Données d'entrée → sortie
- **Calculs visibles** : Formules avec valeurs
- **Contraintes** : Limites et validations

## 🔍 Points de Vérification

### Valeurs numériques
- ✅ Constantes (0.1, 0.2, 0.3, 1.0)
- ✅ Seuils (254, 0.0, 0.1)
- ✅ Multiplicateurs et calculs

### Valeurs textuelles
- ✅ Listes (['gmail.com', 'outlook.com'])
- ✅ Regex patterns
- ✅ Chaînes de caractères importantes

### Conditions et logique
- ✅ If/else avec valeurs exactes
- ✅ Boucles avec conditions
- ✅ Validation et contraintes

### Types et interfaces (TypeScript)
- ✅ Types primitifs (number, string, boolean)
- ✅ Types complexes (Record, Array)
- ✅ Interfaces et enums

## 🚀 Fonctions Recommandées pour Tester

### Simples
- `fibonacci(n)` : Logique claire, validation simple
- `validateEmail(email)` : Regex, contraintes, validation

### Complexes
- `calculate_user_score(user, weights)` : Multiples calculs, conditions
- `process_order(order_data)` : Validation, boucles, calculs
- `analyze_text_sentiment(text)` : Analyse, comptage, classification

### Avec types (TypeScript)
- `calculateUserScore(user, weights)` : Types stricts
- `processOrder(orderData)` : Interfaces complexes
- `analyzeTextSentiment(text)` : Types de retour détaillés

---

**Développé par SynchronIA**  
Si vous avez des projets que vous souhaitez développer, contactez-nous :  
📧 contact@synchronia.fr  
🌐 www.synchronia.fr

**Utilisez ces exemples pour tester et valider le bon fonctionnement de l'extension ! 🎯**
