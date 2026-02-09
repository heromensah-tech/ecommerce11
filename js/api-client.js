// ===== API CLIENT =====
// This file handles all API communication with the backend

const API_BASE_URL = 'http://localhost:5000/api';

class OhemaaAPI {
    // Get all products
    static async getProducts() {
        try {
            const response = await fetch(`${API_BASE_URL}/products`);
            if (!response.ok) throw new Error('Failed to fetch products');
            return await response.json();
        } catch (error) {
            console.error('Error fetching products:', error);
            return [];
        }
    }

    // Get single product
    static async getProduct(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/products/${id}`);
            if (!response.ok) throw new Error('Failed to fetch product');
            return await response.json();
        } catch (error) {
            console.error('Error fetching product:', error);
            return null;
        }
    }

    // Get reviews for product
    static async getProductReviews(productId) {
        try {
            const response = await fetch(`${API_BASE_URL}/products/${productId}/reviews`);
            if (!response.ok) throw new Error('Failed to fetch reviews');
            return await response.json();
        } catch (error) {
            console.error('Error fetching reviews:', error);
            return [];
        }
    }

    // Create order
    static async createOrder(orderData) {
        try {
            const response = await fetch(`${API_BASE_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });
            if (!response.ok) throw new Error('Failed to create order');
            return await response.json();
        } catch (error) {
            console.error('Error creating order:', error);
            return null;
        }
    }

    // Get orders
    static async getOrders() {
        try {
            const response = await fetch(`${API_BASE_URL}/orders`);
            if (!response.ok) throw new Error('Failed to fetch orders');
            return await response.json();
        } catch (error) {
            console.error('Error fetching orders:', error);
            return [];
        }
    }

    // Create review
    static async createReview(reviewData) {
        try {
            const response = await fetch(`${API_BASE_URL}/reviews`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(reviewData)
            });
            if (!response.ok) throw new Error('Failed to create review');
            return await response.json();
        } catch (error) {
            console.error('Error creating review:', error);
            return null;
        }
    }

    // Get wishlist
    static async getWishlist(customerId) {
        try {
            const response = await fetch(`${API_BASE_URL}/wishlist/${customerId}`);
            if (!response.ok) throw new Error('Failed to fetch wishlist');
            return await response.json();
        } catch (error) {
            console.error('Error fetching wishlist:', error);
            return [];
        }
    }

    // Add to wishlist
    static async addToWishlist(customerId, productId) {
        try {
            const response = await fetch(`${API_BASE_URL}/wishlist`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ customer_id: customerId, product_id: productId })
            });
            if (!response.ok) throw new Error('Failed to add to wishlist');
            return await response.json();
        } catch (error) {
            console.error('Error adding to wishlist:', error);
            return null;
        }
    }

    // Remove from wishlist
    static async removeFromWishlist(wishlistItemId) {
        try {
            const response = await fetch(`${API_BASE_URL}/wishlist/${wishlistItemId}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to remove from wishlist');
            return await response.json();
        } catch (error) {
            console.error('Error removing from wishlist:', error);
            return null;
        }
    }

    // Health check
    static async healthCheck() {
        try {
            const response = await fetch(`${API_BASE_URL}/health`);
            if (!response.ok) throw new Error('Server not responding');
            return await response.json();
        } catch (error) {
            console.error('Error checking server health:', error);
            return null;
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OhemaaAPI;
}
