#!/usr/bin/env python3
"""
Exemples de fonctions Python pour tester l'extension Cursor Visual Documentation Generator
"""

from typing import Dict, List, Optional, Union
from dataclasses import dataclass
from datetime import datetime
import json
import re
import math

@dataclass
class User:
    """Représente un utilisateur du système"""
    id: int
    name: str
    email: str
    is_active: bool
    created_at: datetime
    preferences: Dict[str, any]

@dataclass
class Product:
    """Représente un produit dans le catalogue"""
    id: int
    name: str
    price: float
    category: str
    in_stock: bool
    rating: float

class UserService:
    """Service pour gérer les utilisateurs"""
    
    def __init__(self):
        self.users: List[User] = []
        self.next_id = 1
    
    def create_user(self, name: str, email: str) -> User:
        """Crée un nouvel utilisateur"""
        user = User(
            id=self.next_id,
            name=name,
            email=email,
            is_active=True,
            created_at=datetime.now(),
            preferences={}
        )
        self.users.append(user)
        self.next_id += 1
        return user
    
    def find_user_by_email(self, email: str) -> Optional[User]:
        """Trouve un utilisateur par son email"""
        for user in self.users:
            if user.email == email:
                return user
        return None
    
    def activate_user(self, user_id: int) -> bool:
        """Active un utilisateur"""
        for user in self.users:
            if user.id == user_id:
                user.is_active = True
                return True
        return False

def calculate_user_score(user: User, weights: Dict[str, float]) -> float:
    """
    Calculate a score for a user based on various metrics.
    
    Args:
        user: User object to score
        weights: Dictionary of metric weights
        
    Returns:
        Calculated score as float
    """
    base_score = 0.0
    
    # Name length factor
    name_length = len(user.name)
    base_score += name_length * weights.get('name_length', 0.1)
    
    # Email domain factor
    domain = user.email.split('@')[1] if '@' in user.email else ''
    if domain in ['gmail.com', 'outlook.com']:
        base_score += weights.get('popular_domain', 0.2)
    
    # Activity factor
    if user.is_active:
        base_score += weights.get('active_bonus', 0.3)
    
    return min(base_score, 1.0)  # Cap at 1.0

def validate_email(email: str) -> bool:
    """
    Valide une adresse email avec regex.
    
    Args:
        email: Adresse email à valider
        
    Returns:
        True si l'email est valide, False sinon
    """
    if not email or not isinstance(email, str):
        return False
    
    # Pattern regex pour email
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    
    # Vérification de la longueur
    if len(email) > 254:
        return False
    
    # Vérification du pattern
    if not re.match(pattern, email):
        return False
    
    # Vérification des caractères interdits
    forbidden_chars = ['..', '@@', ' ']
    for char in forbidden_chars:
        if char in email:
            return False
    
    return True

def process_order(order_data: Dict[str, any]) -> Dict[str, any]:
    """
    Traite une commande et calcule le total.
    
    Args:
        order_data: Dictionnaire contenant les données de la commande
        
    Returns:
        Dictionnaire avec le résultat du traitement
    """
    result = {
        'success': False,
        'total': 0.0,
        'errors': [],
        'processed_items': []
    }
    
    try:
        # Validation des données
        if not order_data.get('items'):
            result['errors'].append('No items in order')
            return result
        
        items = order_data['items']
        total = 0.0
        
        # Traitement de chaque article
        for item in items:
            if not item.get('price') or not item.get('quantity'):
                result['errors'].append(f'Invalid item data: {item}')
                continue
            
            price = float(item['price'])
            quantity = int(item['quantity'])
            
            if price <= 0 or quantity <= 0:
                result['errors'].append(f'Invalid price or quantity: {item}')
                continue
            
            item_total = price * quantity
            total += item_total
            
            result['processed_items'].append({
                'name': item.get('name', 'Unknown'),
                'price': price,
                'quantity': quantity,
                'total': item_total
            })
        
        # Application de la remise
        discount = order_data.get('discount', 0.0)
        if discount > 0:
            total *= (1 - discount)
        
        # Calcul de la taxe
        tax_rate = order_data.get('tax_rate', 0.1)
        tax = total * tax_rate
        total += tax
        
        result['success'] = True
        result['total'] = round(total, 2)
        result['tax'] = round(tax, 2)
        
    except Exception as e:
        result['errors'].append(f'Processing error: {str(e)}')
    
    return result

def analyze_text_sentiment(text: str) -> Dict[str, any]:
    """
    Analyse le sentiment d'un texte (version simplifiée).
    
    Args:
        text: Texte à analyser
        
    Returns:
        Dictionnaire avec l'analyse du sentiment
    """
    if not text or not isinstance(text, str):
        return {'sentiment': 'neutral', 'score': 0.0, 'confidence': 0.0}
    
    # Mots positifs et négatifs (version simplifiée)
    positive_words = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'like', 'happy', 'joy']
    negative_words = ['bad', 'terrible', 'awful', 'hate', 'dislike', 'sad', 'angry', 'frustrated', 'disappointed', 'horrible']
    
    text_lower = text.lower()
    words = text_lower.split()
    
    positive_count = 0
    negative_count = 0
    
    # Comptage des mots positifs et négatifs
    for word in words:
        if word in positive_words:
            positive_count += 1
        elif word in negative_words:
            negative_count += 1
    
    # Calcul du score
    total_words = len(words)
    if total_words == 0:
        return {'sentiment': 'neutral', 'score': 0.0, 'confidence': 0.0}
    
    positive_ratio = positive_count / total_words
    negative_ratio = negative_count / total_words
    
    score = positive_ratio - negative_ratio
    
    # Détermination du sentiment
    if score > 0.1:
        sentiment = 'positive'
    elif score < -0.1:
        sentiment = 'negative'
    else:
        sentiment = 'neutral'
    
    # Calcul de la confiance
    confidence = min(abs(score) * 2, 1.0)
    
    return {
        'sentiment': sentiment,
        'score': round(score, 3),
        'confidence': round(confidence, 3),
        'positive_words': positive_count,
        'negative_words': negative_count,
        'total_words': total_words
    }

def fibonacci(n: int) -> int:
    """
    Calcule le n-ième nombre de Fibonacci.
    
    Args:
        n: Position dans la suite de Fibonacci
        
    Returns:
        Le n-ième nombre de Fibonacci
    """
    if n < 0:
        raise ValueError("n must be non-negative")
    
    if n <= 1:
        return n
    
    # Calcul itératif pour éviter la récursion
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    
    return b

def sort_products_by_rating(products: List[Product]) -> List[Product]:
    """
    Trie les produits par note décroissante.
    
    Args:
        products: Liste des produits à trier
        
    Returns:
        Liste des produits triés par note
    """
    if not products:
        return []
    
    # Filtrage des produits valides
    valid_products = []
    for product in products:
        if isinstance(product, Product) and hasattr(product, 'rating'):
            if isinstance(product.rating, (int, float)) and 0 <= product.rating <= 5:
                valid_products.append(product)
    
    # Tri par note décroissante
    sorted_products = sorted(valid_products, key=lambda p: p.rating, reverse=True)
    
    return sorted_products

def delete_user_endpoint(user_id: int, user_service: UserService) -> Dict[str, any]:
    """
    Endpoint pour supprimer un utilisateur.
    
    Args:
        user_id: ID de l'utilisateur à supprimer
        user_service: Service de gestion des utilisateurs
        
    Returns:
        Dictionnaire avec le résultat de l'opération
    """
    try:
        # Validation de l'ID
        if not isinstance(user_id, int) or user_id <= 0:
            return {
                'success': False,
                'error': 'Invalid user ID',
                'status_code': 400
            }
        
        # Recherche de l'utilisateur
        user_found = False
        for user in user_service.users:
            if user.id == user_id:
                user_found = True
                break
        
        if not user_found:
            return {
                'success': False,
                'error': 'User not found',
                'status_code': 404
            }
        
        # Suppression de l'utilisateur
        user_service.users = [u for u in user_service.users if u.id != user_id]
        
        return {
            'success': True,
            'message': f'User {user_id} deleted successfully',
            'status_code': 200
        }
        
    except Exception as e:
        return {
            'success': False,
            'error': f'Internal server error: {str(e)}',
            'status_code': 500
        }

def calculate_compound_interest(principal: float, rate: float, time: int, compound_frequency: int = 12) -> Dict[str, float]:
    """
    Calcule les intérêts composés.
    
    Args:
        principal: Montant principal
        rate: Taux d'intérêt annuel (en décimal, ex: 0.05 pour 5%)
        time: Durée en années
        compound_frequency: Fréquence de capitalisation par an (défaut: 12 pour mensuel)
        
    Returns:
        Dictionnaire avec le montant final et les détails
    """
    if principal <= 0 or rate < 0 or time <= 0 or compound_frequency <= 0:
        raise ValueError("All parameters must be positive")
    
    # Calcul des intérêts composés
    amount = principal * (1 + rate / compound_frequency) ** (compound_frequency * time)
    interest_earned = amount - principal
    
    return {
        'principal': principal,
        'final_amount': round(amount, 2),
        'interest_earned': round(interest_earned, 2),
        'total_return': round((amount / principal - 1) * 100, 2)
    }

def find_prime_numbers(limit: int) -> List[int]:
    """
    Trouve tous les nombres premiers jusqu'à une limite donnée.
    
    Args:
        limit: Limite supérieure (exclusive)
        
    Returns:
        Liste des nombres premiers
    """
    if limit < 2:
        return []
    
    # Crible d'Ératosthène
    is_prime = [True] * limit
    is_prime[0] = is_prime[1] = False
    
    for i in range(2, int(math.sqrt(limit)) + 1):
        if is_prime[i]:
            for j in range(i * i, limit, i):
                is_prime[j] = False
    
    return [i for i in range(2, limit) if is_prime[i]]

# Exemple d'utilisation
if __name__ == "__main__":
    # Test des fonctions
    user_service = UserService()
    
    # Création d'un utilisateur
    user = user_service.create_user("John Doe", "john@example.com")
    print(f"User created: {user}")
    
    # Calcul du score
    weights = {'name_length': 0.1, 'popular_domain': 0.2, 'active_bonus': 0.3}
    score = calculate_user_score(user, weights)
    print(f"User score: {score}")
    
    # Validation d'email
    is_valid = validate_email("test@example.com")
    print(f"Email valid: {is_valid}")
    
    # Analyse de sentiment
    sentiment = analyze_text_sentiment("I love this product! It's amazing!")
    print(f"Sentiment: {sentiment}")
    
    # Fibonacci
    fib_result = fibonacci(10)
    print(f"Fibonacci(10): {fib_result}")
    
    # Intérêts composés
    interest = calculate_compound_interest(1000, 0.05, 5, 12)
    print(f"Compound interest: {interest}")
    
    # Nombres premiers
    primes = find_prime_numbers(50)
    print(f"Prime numbers under 50: {primes}")
