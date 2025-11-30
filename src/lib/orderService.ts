import { database } from '@/config/firebase';
import { 
  ref, 
  set, 
  get, 
  remove,
} from 'firebase/database';

export interface OrderItem {
  productId: number;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface OrderTotals {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  userId: string;
  createdAt: string;
  status: 'Processing' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  customer: Customer;
  items: OrderItem[];
  totals: OrderTotals;
}

/**
 * Save order to Firebase Realtime Database
 * Orders are stored at: /orders/{userId}/{orderId}
 */
export async function saveOrder(order: Order): Promise<boolean> {
  try {
    const orderRef = ref(database, `orders/${order.userId}/${order.id}`);
    await set(orderRef, order);
    console.log('✅ Order saved to Firebase:', order.id);
    return true;
  } catch (error) {
    console.error('❌ Failed to save order:', error);
    return false;
  }
}

/**
 * Get all orders for a specific user
 * Sorted by creation date (newest first)
 */
export async function getUserOrders(userId: string): Promise<Order[]> {
  try {
    const ordersRef = ref(database, `orders/${userId}`);
    const snapshot = await get(ordersRef);
    
    if (snapshot.exists()) {
      const orders = snapshot.val();
      // Convert object to array and sort by date
      const orderArray = Object.values(orders as Record<string, Order>).sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      console.log('✅ Fetched', orderArray.length, 'orders from Firebase');
      return orderArray;
    }
    console.log('✅ No orders found for user:', userId);
    return [];
  } catch (error) {
    console.error('❌ Failed to fetch orders:', error);
    return [];
  }
}

/**
 * Get a single order by ID
 */
export async function getOrder(userId: string, orderId: string): Promise<Order | null> {
  try {
    const orderRef = ref(database, `orders/${userId}/${orderId}`);
    const snapshot = await get(orderRef);
    
    if (snapshot.exists()) {
      console.log('✅ Fetched order:', orderId);
      return snapshot.val() as Order;
    }
    console.log('⚠️ Order not found:', orderId);
    return null;
  } catch (error) {
    console.error('❌ Failed to fetch order:', error);
    return null;
  }
}

/**
 * Update order status
 */
export async function updateOrderStatus(
  userId: string,
  orderId: string,
  status: Order['status']
): Promise<boolean> {
  try {
    const statusRef = ref(database, `orders/${userId}/${orderId}/status`);
    await set(statusRef, status);
    console.log('✅ Order status updated:', orderId, '→', status);
    return true;
  } catch (error) {
    console.error('❌ Failed to update order status:', error);
    return false;
  }
}

/**
 * Delete an order
 */
export async function deleteOrder(userId: string, orderId: string): Promise<boolean> {
  try {
    const orderRef = ref(database, `orders/${userId}/${orderId}`);
    await remove(orderRef);
    console.log('✅ Order deleted:', orderId);
    return true;
  } catch (error) {
    console.error('❌ Failed to delete order:', error);
    return false;
  }
}

/**
 * Get recent orders for a user (last N orders)
 */
export async function getRecentOrders(userId: string, limit: number = 3): Promise<Order[]> {
  try {
    const allOrders = await getUserOrders(userId);
    return allOrders.slice(0, limit);
  } catch (error) {
    console.error('❌ Failed to fetch recent orders:', error);
    return [];
  }
}

/**
 * Search orders by customer email (admin function)
 */
export async function searchOrdersByEmail(email: string): Promise<Order[]> {
  try {
    const allOrdersRef = ref(database, 'orders');
    const snapshot = await get(allOrdersRef);
    
    if (snapshot.exists()) {
      const allUsers = snapshot.val();
      const results: Order[] = [];
      
      // Search through all users' orders
      for (const userId in allUsers) {
        const userOrders = Object.values(allUsers[userId] as Record<string, Order>);
        results.push(
          ...userOrders.filter(order => order.customer.email === email)
        );
      }
      
      console.log('✅ Found', results.length, 'orders for email:', email);
      return results.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    
    return [];
  } catch (error) {
    console.error('❌ Failed to search orders:', error);
    return [];
  }
}

/**
 * Get order statistics for a user
 */
export async function getOrderStats(userId: string) {
  try {
    const orders = await getUserOrders(userId);
    
    const stats = {
      totalOrders: orders.length,
      totalSpent: orders.reduce((sum, order) => sum + order.totals.total, 0),
      averageOrderValue: orders.length > 0 
        ? orders.reduce((sum, order) => sum + order.totals.total, 0) / orders.length 
        : 0,
      ordersByStatus: {
        processing: orders.filter(o => o.status === 'Processing').length,
        confirmed: orders.filter(o => o.status === 'Confirmed').length,
        shipped: orders.filter(o => o.status === 'Shipped').length,
        delivered: orders.filter(o => o.status === 'Delivered').length,
        cancelled: orders.filter(o => o.status === 'Cancelled').length,
      },
    };
    
    console.log('✅ Order statistics:', stats);
    return stats;
  } catch (error) {
    console.error('❌ Failed to calculate stats:', error);
    return null;
  }
}

/**
 * Sync orders between Firebase and localStorage
 * Useful for offline support and as backup
 */
export async function syncOrdersWithLocalStorage(userId: string): Promise<void> {
  try {
    // Get from Firebase
    const firebaseOrders = await getUserOrders(userId);
    
    // Save to localStorage
    const localOrders = JSON.stringify(firebaseOrders);
    localStorage.setItem(`orders_${userId}`, localOrders);
    localStorage.setItem('orders', localOrders); // Also save to main orders key
    
    console.log('✅ Orders synced to localStorage');
  } catch (error) {
    console.error('❌ Failed to sync orders:', error);
  }
}

/**
 * Get orders from localStorage as fallback
 */
export function getOrdersFromLocalStorage(userId: string): Order[] {
  try {
    // Try user-specific storage first
    const userOrders = localStorage.getItem(`orders_${userId}`);
    if (userOrders) {
      return JSON.parse(userOrders);
    }
    
    // Fall back to general orders key
    const orders = localStorage.getItem('orders');
    if (orders) {
      const parsed = JSON.parse(orders);
      return Array.isArray(parsed)
        ? parsed.filter(o => o.userId === userId)
        : [];
    }
    
    return [];
  } catch (error) {
    console.error('❌ Failed to read orders from localStorage:', error);
    return [];
  }
}

/**
 * Load orders with fallback to localStorage
 * Try Firebase first, if fails use localStorage
 */
export async function loadOrdersWithFallback(userId: string): Promise<Order[]> {
  try {
    // Try Firebase first
    const firebaseOrders = await getUserOrders(userId);
    if (firebaseOrders.length > 0) {
      return firebaseOrders;
    }
    
    // Fall back to localStorage if Firebase is empty
    console.log('⚠️ No orders in Firebase, falling back to localStorage');
    return getOrdersFromLocalStorage(userId);
  } catch (error) {
    console.error('⚠️ Firebase failed, using localStorage fallback');
    return getOrdersFromLocalStorage(userId);
  }
}
