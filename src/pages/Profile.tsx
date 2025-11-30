import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Package, Clock, MapPin, Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { loadOrdersWithFallback, type Order } from '@/lib/orderService';

export function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!user) {
      navigate('/login');
      return;
    }

    // Load orders from Firebase with fallback to localStorage
    const loadOrders = async () => {
      try {
        const userOrders = await loadOrdersWithFallback(user.uid);
        setOrders(userOrders);
      } catch (err) {
        console.error('Failed loading orders', err);
        // Try localStorage directly as last resort
        try {
          const saved = localStorage.getItem('orders');
          const parsed: Order[] = saved ? JSON.parse(saved) : [];
          const filtered = parsed.filter(order => 
            order.userId === user.uid || (!order.userId && order.customer?.email === user.email)
          );
          setOrders(filtered);
        } catch (e) {
          console.error('Failed reading from localStorage', e);
        }
      }
    };
    
    loadOrders();
  }, [user, navigate]);

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      try {
        await logout();
        navigate('/login');
      } catch (err: any) {
        alert('Logout failed: ' + err.message);
      }
    }
  };

  if (!user) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - User Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-6 sticky top-20 space-y-6">
            {/* User Avatar & Info */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-heading font-bold text-lg">{user.displayName || 'User'}</h2>
              <p className="text-sm text-muted-foreground break-words">{user.email}</p>
            </div>

            {/* User Stats */}
            <div className="space-y-3 pt-4 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Orders</p>
                <p className="font-bold text-2xl">{orders.length}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
                <p className="font-bold text-xl">
                  {formatCurrency(orders.reduce((sum, o) => sum + o.totals.total, 0))}
                </p>
              </div>
            </div>

            {/* Logout Button */}
            <Button
              variant="destructive"
              size="lg"
              onClick={handleLogout}
              className="w-full"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>

            {/* Account Info */}
            <div className="pt-4 border-t border-border space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span className="break-words">{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Active since {new Date(user.metadata.creationTime || new Date()).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Orders */}
        <div className="lg:col-span-3 space-y-6">
          {/* Orders Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading font-bold text-3xl mb-2">Order History</h1>
              <p className="text-muted-foreground">Manage and track your orders</p>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-12 text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="font-heading font-bold text-xl mb-2">No Orders Yet</h3>
              <p className="text-muted-foreground mb-6">
                You haven't placed any orders yet. Start shopping now!
              </p>
              <Button variant="gradient" asChild>
                <a href="/products">Browse Products</a>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Orders List */}
              <div className="lg:col-span-2 space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedOrder?.id === order.id
                        ? 'bg-primary/5 border-primary'
                        : 'bg-card border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-sm">{order.id}</p>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div>
                        <p>{order.items.length} item(s)</p>
                        <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <p className="font-bold text-foreground">{formatCurrency(order.totals.total)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Details */}
              {selectedOrder && (
                <div className="bg-card border border-border rounded-xl p-6 h-fit sticky top-20">
                  <h3 className="font-heading font-bold text-lg mb-4">Order Details</h3>

                  {/* Order ID & Status */}
                  <div className="space-y-4 mb-6 pb-6 border-b border-border">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Order ID</p>
                      <p className="font-mono font-semibold">{selectedOrder.id}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Status</p>
                      <p className="font-semibold text-blue-600">{selectedOrder.status}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Placed On</p>
                      <p className="font-semibold">
                        {new Date(selectedOrder.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-6 pb-6 border-b border-border">
                    <p className="text-xs text-muted-foreground uppercase mb-3 font-semibold">Items</p>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex gap-3">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 rounded-lg object-cover bg-muted"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate">{item.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Qty: {item.quantity} × {formatCurrency(item.price)}
                            </p>
                          </div>
                          <p className="text-sm font-semibold">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-semibold">{formatCurrency(selectedOrder.totals.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="font-semibold">
                        {selectedOrder.totals.shipping === 0 ? 'FREE' : formatCurrency(selectedOrder.totals.shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (18% GST)</span>
                      <span className="font-semibold">{formatCurrency(selectedOrder.totals.tax)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-3 border-t border-border mt-3">
                      <span>Total</span>
                      <span>{formatCurrency(selectedOrder.totals.total)}</span>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  {selectedOrder.customer && (
                    <div className="mt-6 pt-6 border-t border-border">
                      <p className="text-xs text-muted-foreground uppercase mb-3 font-semibold">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        Shipping Address
                      </p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p className="font-semibold text-foreground">{selectedOrder.customer.name}</p>
                        <p>{selectedOrder.customer.address}</p>
                        <p>
                          {selectedOrder.customer.city}, {selectedOrder.customer.state}{' '}
                          {selectedOrder.customer.pincode}
                        </p>
                        <p className="pt-2">{selectedOrder.customer.phone}</p>
                        <p>{selectedOrder.customer.email}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
