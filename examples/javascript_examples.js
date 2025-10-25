/**
 * Exemples de fonctions JavaScript pour tester l'extension Cursor Visual Documentation Generator
 */

class User {
    constructor(id, name, email, isActive = true) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.isActive = isActive;
        this.createdAt = new Date();
        this.preferences = {};
    }
}

class Product {
    constructor(id, name, price, category, inStock = true, rating = 0) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.inStock = inStock;
        this.rating = rating;
    }
}

class UserService {
    constructor() {
        this.users = [];
        this.nextId = 1;
    }
    
    createUser(name, email) {
        const user = new User(this.nextId, name, email);
        this.users.push(user);
        this.nextId++;
        return user;
    }
    
    findUserByEmail(email) {
        return this.users.find(user => user.email === email);
    }
    
    activateUser(userId) {
        const user = this.users.find(u => u.id === userId);
        if (user) {
            user.isActive = true;
            return true;
        }
        return false;
    }
}

function calculateUserScore(user, weights) {
    /**
     * Calculate a score for a user based on various metrics.
     * 
     * @param {User} user - User object to score
     * @param {Object} weights - Dictionary of metric weights
     * @returns {number} Calculated score as float
     */
    let baseScore = 0.0;
    
    // Name length factor
    const nameLength = user.name.length;
    baseScore += nameLength * (weights.name_length || 0.1);
    
    // Email domain factor
    const domain = user.email.split('@')[1] || '';
    if (['gmail.com', 'outlook.com'].includes(domain)) {
        baseScore += (weights.popular_domain || 0.2);
    }
    
    // Activity factor
    if (user.isActive) {
        baseScore += (weights.active_bonus || 0.3);
    }
    
    return Math.min(baseScore, 1.0); // Cap at 1.0
}

function validateEmail(email) {
    /**
     * Validate an email address with regex.
     * 
     * @param {string} email - Email address to validate
     * @returns {boolean} True if email is valid, False otherwise
     */
    if (!email || typeof email !== 'string') {
        return false;
    }
    
    // Regex pattern for email
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    // Length check
    if (email.length > 254) {
        return false;
    }
    
    // Pattern check
    if (!pattern.test(email)) {
        return false;
    }
    
    // Forbidden characters check
    const forbiddenChars = ['..', '@@', ' '];
    for (const char of forbiddenChars) {
        if (email.includes(char)) {
            return false;
        }
    }
    
    return true;
}

function processOrder(orderData) {
    /**
     * Process an order and calculate the total.
     * 
     * @param {Object} orderData - Order data object
     * @returns {Object} Result object with processing details
     */
    const result = {
        success: false,
        total: 0.0,
        errors: [],
        processedItems: []
    };
    
    try {
        // Data validation
        if (!orderData.items || !Array.isArray(orderData.items)) {
            result.errors.push('No items in order');
            return result;
        }
        
        const items = orderData.items;
        let total = 0.0;
        
        // Process each item
        for (const item of items) {
            if (!item.price || !item.quantity) {
                result.errors.push(`Invalid item data: ${JSON.stringify(item)}`);
                continue;
            }
            
            const price = parseFloat(item.price);
            const quantity = parseInt(item.quantity);
            
            if (price <= 0 || quantity <= 0) {
                result.errors.push(`Invalid price or quantity: ${JSON.stringify(item)}`);
                continue;
            }
            
            const itemTotal = price * quantity;
            total += itemTotal;
            
            result.processedItems.push({
                name: item.name || 'Unknown',
                price: price,
                quantity: quantity,
                total: itemTotal
            });
        }
        
        // Apply discount
        const discount = orderData.discount || 0.0;
        if (discount > 0) {
            total *= (1 - discount);
        }
        
        // Calculate tax
        const taxRate = orderData.tax_rate || 0.1;
        const tax = total * taxRate;
        total += tax;
        
        result.success = true;
        result.total = Math.round(total * 100) / 100;
        result.tax = Math.round(tax * 100) / 100;
        
    } catch (error) {
        result.errors.push(`Processing error: ${error.message}`);
    }
    
    return result;
}

function analyzeTextSentiment(text) {
    /**
     * Analyze the sentiment of a text (simplified version).
     * 
     * @param {string} text - Text to analyze
     * @returns {Object} Sentiment analysis result
     */
    if (!text || typeof text !== 'string') {
        return { sentiment: 'neutral', score: 0.0, confidence: 0.0 };
    }
    
    // Positive and negative words (simplified)
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'like', 'happy', 'joy'];
    const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'dislike', 'sad', 'angry', 'frustrated', 'disappointed', 'horrible'];
    
    const textLower = text.toLowerCase();
    const words = textLower.split(/\s+/);
    
    let positiveCount = 0;
    let negativeCount = 0;
    
    // Count positive and negative words
    for (const word of words) {
        if (positiveWords.includes(word)) {
            positiveCount++;
        } else if (negativeWords.includes(word)) {
            negativeCount++;
        }
    }
    
    // Calculate score
    const totalWords = words.length;
    if (totalWords === 0) {
        return { sentiment: 'neutral', score: 0.0, confidence: 0.0 };
    }
    
    const positiveRatio = positiveCount / totalWords;
    const negativeRatio = negativeCount / totalWords;
    
    const score = positiveRatio - negativeRatio;
    
    // Determine sentiment
    let sentiment;
    if (score > 0.1) {
        sentiment = 'positive';
    } else if (score < -0.1) {
        sentiment = 'negative';
    } else {
        sentiment = 'neutral';
    }
    
    // Calculate confidence
    const confidence = Math.min(Math.abs(score) * 2, 1.0);
    
    return {
        sentiment: sentiment,
        score: Math.round(score * 1000) / 1000,
        confidence: Math.round(confidence * 1000) / 1000,
        positiveWords: positiveCount,
        negativeWords: negativeCount,
        totalWords: totalWords
    };
}

function fibonacci(n) {
    /**
     * Calculate the nth Fibonacci number.
     * 
     * @param {number} n - Position in Fibonacci sequence
     * @returns {number} The nth Fibonacci number
     */
    if (n < 0) {
        throw new Error("n must be non-negative");
    }
    
    if (n <= 1) {
        return n;
    }
    
    // Iterative calculation to avoid recursion
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        const temp = a + b;
        a = b;
        b = temp;
    }
    
    return b;
}

function sortProductsByRating(products) {
    /**
     * Sort products by rating in descending order.
     * 
     * @param {Product[]} products - Array of products to sort
     * @returns {Product[]} Sorted array of products
     */
    if (!products || !Array.isArray(products)) {
        return [];
    }
    
    // Filter valid products
    const validProducts = products.filter(product => {
        return product && 
               typeof product.rating === 'number' && 
               product.rating >= 0 && 
               product.rating <= 5;
    });
    
    // Sort by rating descending
    return validProducts.sort((a, b) => b.rating - a.rating);
}

function deleteUserEndpoint(userId, userService) {
    /**
     * Endpoint to delete a user.
     * 
     * @param {number} userId - ID of user to delete
     * @param {UserService} userService - User service instance
     * @returns {Object} Result object
     */
    try {
        // Validate ID
        if (!Number.isInteger(userId) || userId <= 0) {
            return {
                success: false,
                error: 'Invalid user ID',
                statusCode: 400
            };
        }
        
        // Find user
        const userIndex = userService.users.findIndex(user => user.id === userId);
        
        if (userIndex === -1) {
            return {
                success: false,
                error: 'User not found',
                statusCode: 404
            };
        }
        
        // Remove user
        userService.users.splice(userIndex, 1);
        
        return {
            success: true,
            message: `User ${userId} deleted successfully`,
            statusCode: 200
        };
        
    } catch (error) {
        return {
            success: false,
            error: `Internal server error: ${error.message}`,
            statusCode: 500
        };
    }
}

function calculateCompoundInterest(principal, rate, time, compoundFrequency = 12) {
    /**
     * Calculate compound interest.
     * 
     * @param {number} principal - Principal amount
     * @param {number} rate - Annual interest rate (decimal, e.g., 0.05 for 5%)
     * @param {number} time - Time in years
     * @param {number} compoundFrequency - Compounding frequency per year (default: 12 for monthly)
     * @returns {Object} Result object with final amount and details
     */
    if (principal <= 0 || rate < 0 || time <= 0 || compoundFrequency <= 0) {
        throw new Error("All parameters must be positive");
    }
    
    // Calculate compound interest
    const amount = principal * Math.pow(1 + rate / compoundFrequency, compoundFrequency * time);
    const interestEarned = amount - principal;
    
    return {
        principal: principal,
        finalAmount: Math.round(amount * 100) / 100,
        interestEarned: Math.round(interestEarned * 100) / 100,
        totalReturn: Math.round((amount / principal - 1) * 10000) / 100
    };
}

function findPrimeNumbers(limit) {
    /**
     * Find all prime numbers up to a given limit.
     * 
     * @param {number} limit - Upper limit (exclusive)
     * @returns {number[]} Array of prime numbers
     */
    if (limit < 2) {
        return [];
    }
    
    // Sieve of Eratosthenes
    const isPrime = new Array(limit).fill(true);
    isPrime[0] = isPrime[1] = false;
    
    for (let i = 2; i <= Math.sqrt(limit); i++) {
        if (isPrime[i]) {
            for (let j = i * i; j < limit; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    return isPrime.map((prime, index) => prime ? index : null).filter(num => num !== null);
}

// Example usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        User,
        Product,
        UserService,
        calculateUserScore,
        validateEmail,
        processOrder,
        analyzeTextSentiment,
        fibonacci,
        sortProductsByRating,
        deleteUserEndpoint,
        calculateCompoundInterest,
        findPrimeNumbers
    };
}
