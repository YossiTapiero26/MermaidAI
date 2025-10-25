/**
 * Exemples de fonctions TypeScript pour tester l'extension Cursor Visual Documentation Generator
 */

interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
    createdAt: Date;
    preferences: Record<string, any>;
}

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    inStock: boolean;
    rating: number;
}

interface OrderItem {
    name: string;
    price: number;
    quantity: number;
}

interface OrderData {
    items: OrderItem[];
    discount?: number;
    tax_rate?: number;
}

interface ProcessResult {
    success: boolean;
    total: number;
    errors: string[];
    processedItems: OrderItem[];
    tax?: number;
}

interface SentimentResult {
    sentiment: 'positive' | 'negative' | 'neutral';
    score: number;
    confidence: number;
    positiveWords: number;
    negativeWords: number;
    totalWords: number;
}

interface ApiResponse {
    success: boolean;
    error?: string;
    message?: string;
    statusCode: number;
}

interface CompoundInterestResult {
    principal: number;
    finalAmount: number;
    interestEarned: number;
    totalReturn: number;
}

class UserService {
    private users: User[] = [];
    private nextId: number = 1;
    
    createUser(name: string, email: string): User {
        const user: User = {
            id: this.nextId,
            name,
            email,
            isActive: true,
            createdAt: new Date(),
            preferences: {}
        };
        this.users.push(user);
        this.nextId++;
        return user;
    }
    
    findUserByEmail(email: string): User | undefined {
        return this.users.find(user => user.email === email);
    }
    
    activateUser(userId: number): boolean {
        const user = this.users.find(u => u.id === userId);
        if (user) {
            user.isActive = true;
            return true;
        }
        return false;
    }
    
    getUsers(): User[] {
        return [...this.users];
    }
}

function calculateUserScore(user: User, weights: Record<string, number>): number {
    /**
     * Calculate a score for a user based on various metrics.
     * 
     * @param user - User object to score
     * @param weights - Dictionary of metric weights
     * @returns Calculated score as float
     */
    let baseScore: number = 0.0;
    
    // Name length factor
    const nameLength: number = user.name.length;
    baseScore += nameLength * (weights.name_length || 0.1);
    
    // Email domain factor
    const domain: string = user.email.split('@')[1] || '';
    if (['gmail.com', 'outlook.com'].includes(domain)) {
        baseScore += (weights.popular_domain || 0.2);
    }
    
    // Activity factor
    if (user.isActive) {
        baseScore += (weights.active_bonus || 0.3);
    }
    
    return Math.min(baseScore, 1.0); // Cap at 1.0
}

function validateEmail(email: string): boolean {
    /**
     * Validate an email address with regex.
     * 
     * @param email - Email address to validate
     * @returns True if email is valid, False otherwise
     */
    if (!email || typeof email !== 'string') {
        return false;
    }
    
    // Regex pattern for email
    const pattern: RegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    // Length check
    if (email.length > 254) {
        return false;
    }
    
    // Pattern check
    if (!pattern.test(email)) {
        return false;
    }
    
    // Forbidden characters check
    const forbiddenChars: string[] = ['..', '@@', ' '];
    for (const char of forbiddenChars) {
        if (email.includes(char)) {
            return false;
        }
    }
    
    return true;
}

function processOrder(orderData: OrderData): ProcessResult {
    /**
     * Process an order and calculate the total.
     * 
     * @param orderData - Order data object
     * @returns Result object with processing details
     */
    const result: ProcessResult = {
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
        
        const items: OrderItem[] = orderData.items;
        let total: number = 0.0;
        
        // Process each item
        for (const item of items) {
            if (!item.price || !item.quantity) {
                result.errors.push(`Invalid item data: ${JSON.stringify(item)}`);
                continue;
            }
            
            const price: number = parseFloat(item.price.toString());
            const quantity: number = parseInt(item.quantity.toString());
            
            if (price <= 0 || quantity <= 0) {
                result.errors.push(`Invalid price or quantity: ${JSON.stringify(item)}`);
                continue;
            }
            
            const itemTotal: number = price * quantity;
            total += itemTotal;
            
            result.processedItems.push({
                name: item.name || 'Unknown',
                price: price,
                quantity: quantity
            });
        }
        
        // Apply discount
        const discount: number = orderData.discount || 0.0;
        if (discount > 0) {
            total *= (1 - discount);
        }
        
        // Calculate tax
        const taxRate: number = orderData.tax_rate || 0.1;
        const tax: number = total * taxRate;
        total += tax;
        
        result.success = true;
        result.total = Math.round(total * 100) / 100;
        result.tax = Math.round(tax * 100) / 100;
        
    } catch (error: any) {
        result.errors.push(`Processing error: ${error.message}`);
    }
    
    return result;
}

function analyzeTextSentiment(text: string): SentimentResult {
    /**
     * Analyze the sentiment of a text (simplified version).
     * 
     * @param text - Text to analyze
     * @returns Sentiment analysis result
     */
    if (!text || typeof text !== 'string') {
        return { 
            sentiment: 'neutral', 
            score: 0.0, 
            confidence: 0.0,
            positiveWords: 0,
            negativeWords: 0,
            totalWords: 0
        };
    }
    
    // Positive and negative words (simplified)
    const positiveWords: string[] = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'like', 'happy', 'joy'];
    const negativeWords: string[] = ['bad', 'terrible', 'awful', 'hate', 'dislike', 'sad', 'angry', 'frustrated', 'disappointed', 'horrible'];
    
    const textLower: string = text.toLowerCase();
    const words: string[] = textLower.split(/\s+/);
    
    let positiveCount: number = 0;
    let negativeCount: number = 0;
    
    // Count positive and negative words
    for (const word of words) {
        if (positiveWords.includes(word)) {
            positiveCount++;
        } else if (negativeWords.includes(word)) {
            negativeCount++;
        }
    }
    
    // Calculate score
    const totalWords: number = words.length;
    if (totalWords === 0) {
        return { 
            sentiment: 'neutral', 
            score: 0.0, 
            confidence: 0.0,
            positiveWords: 0,
            negativeWords: 0,
            totalWords: 0
        };
    }
    
    const positiveRatio: number = positiveCount / totalWords;
    const negativeRatio: number = negativeCount / totalWords;
    
    const score: number = positiveRatio - negativeRatio;
    
    // Determine sentiment
    let sentiment: 'positive' | 'negative' | 'neutral';
    if (score > 0.1) {
        sentiment = 'positive';
    } else if (score < -0.1) {
        sentiment = 'negative';
    } else {
        sentiment = 'neutral';
    }
    
    // Calculate confidence
    const confidence: number = Math.min(Math.abs(score) * 2, 1.0);
    
    return {
        sentiment,
        score: Math.round(score * 1000) / 1000,
        confidence: Math.round(confidence * 1000) / 1000,
        positiveWords: positiveCount,
        negativeWords: negativeCount,
        totalWords: totalWords
    };
}

function fibonacci(n: number): number {
    /**
     * Calculate the nth Fibonacci number.
     * 
     * @param n - Position in Fibonacci sequence
     * @returns The nth Fibonacci number
     */
    if (n < 0) {
        throw new Error("n must be non-negative");
    }
    
    if (n <= 1) {
        return n;
    }
    
    // Iterative calculation to avoid recursion
    let a: number = 0, b: number = 1;
    for (let i: number = 2; i <= n; i++) {
        const temp: number = a + b;
        a = b;
        b = temp;
    }
    
    return b;
}

function sortProductsByRating(products: Product[]): Product[] {
    /**
     * Sort products by rating in descending order.
     * 
     * @param products - Array of products to sort
     * @returns Sorted array of products
     */
    if (!products || !Array.isArray(products)) {
        return [];
    }
    
    // Filter valid products
    const validProducts: Product[] = products.filter(product => {
        return product && 
               typeof product.rating === 'number' && 
               product.rating >= 0 && 
               product.rating <= 5;
    });
    
    // Sort by rating descending
    return validProducts.sort((a, b) => b.rating - a.rating);
}

function deleteUserEndpoint(userId: number, userService: UserService): ApiResponse {
    /**
     * Endpoint to delete a user.
     * 
     * @param userId - ID of user to delete
     * @param userService - User service instance
     * @returns Result object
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
        const userIndex: number = userService.getUsers().findIndex(user => user.id === userId);
        
        if (userIndex === -1) {
            return {
                success: false,
                error: 'User not found',
                statusCode: 404
            };
        }
        
        // Remove user (simplified for example)
        return {
            success: true,
            message: `User ${userId} deleted successfully`,
            statusCode: 200
        };
        
    } catch (error: any) {
        return {
            success: false,
            error: `Internal server error: ${error.message}`,
            statusCode: 500
        };
    }
}

function calculateCompoundInterest(
    principal: number, 
    rate: number, 
    time: number, 
    compoundFrequency: number = 12
): CompoundInterestResult {
    /**
     * Calculate compound interest.
     * 
     * @param principal - Principal amount
     * @param rate - Annual interest rate (decimal, e.g., 0.05 for 5%)
     * @param time - Time in years
     * @param compoundFrequency - Compounding frequency per year (default: 12 for monthly)
     * @returns Result object with final amount and details
     */
    if (principal <= 0 || rate < 0 || time <= 0 || compoundFrequency <= 0) {
        throw new Error("All parameters must be positive");
    }
    
    // Calculate compound interest
    const amount: number = principal * Math.pow(1 + rate / compoundFrequency, compoundFrequency * time);
    const interestEarned: number = amount - principal;
    
    return {
        principal,
        finalAmount: Math.round(amount * 100) / 100,
        interestEarned: Math.round(interestEarned * 100) / 100,
        totalReturn: Math.round((amount / principal - 1) * 10000) / 100
    };
}

function findPrimeNumbers(limit: number): number[] {
    /**
     * Find all prime numbers up to a given limit.
     * 
     * @param limit - Upper limit (exclusive)
     * @returns Array of prime numbers
     */
    if (limit < 2) {
        return [];
    }
    
    // Sieve of Eratosthenes
    const isPrime: boolean[] = new Array(limit).fill(true);
    isPrime[0] = isPrime[1] = false;
    
    for (let i: number = 2; i <= Math.sqrt(limit); i++) {
        if (isPrime[i]) {
            for (let j: number = i * i; j < limit; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    return isPrime.map((prime, index) => prime ? index : null).filter(num => num !== null) as number[];
}

// Example usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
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
