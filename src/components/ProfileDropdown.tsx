import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, Package, Search, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { getRecentOrders, type Order } from '@/lib/orderService';

export function ProfileDropdown() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [trackingId, setTrackingId] = useState('');
  const [trackingResult, setTrackingResult] = useState<Order | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user || !isOpen) return;
    
    const loadRecentOrders = async () => {
      try {
        const recentOrders = await getRecentOrders(user.uid, 3);
        setOrders(recentOrders);
      } catch (err) {
        console.error('Failed loading recent orders', err);
        // Fall back to localStorage
        try {
          const saved = localStorage.getItem('orders');
          const parsed: Order[] = saved ? JSON.parse(saved) : [];
          const userOrders = parsed.filter(order => 
            order.userId === user.uid || (!order.userId && order.customer?.email === user.email)
          );
          setOrders(userOrders.slice(0, 3));
        } catch (e) {
          console.error('Failed reading from localStorage', e);
        }
      }
    };
    
    loadRecentOrders();
  }, [isOpen, user]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleTrackOrder = async () => {
    if (!user) {
      alert('Please login to track orders');
      return;
    }
    
    try {
      // Try Firebase first
      const allOrders = orders;
      const found = allOrders.find(o => o.id === trackingId.trim());
      
      if (found) {
        setTrackingResult(found);
      } else {
        // Fall back to localStorage
        const saved = localStorage.getItem('orders');
        const allStorageOrders = saved ? JSON.parse(saved) as Order[] : [];
        const foundInStorage = allStorageOrders.find(o => 
          o.id === trackingId.trim() && 
          (o.userId === user.uid || (!o.userId && o.customer?.email === user.email))
        );
        
        setTrackingResult(foundInStorage || null);
        if (!foundInStorage) {
          alert('Order not found or does not belong to your account');
        }
      }
    } catch (err) {
      console.error('Error tracking order', err);
      alert('Failed to track order');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTrackOrder();
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Icon Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
        title="Profile & Orders"
      >
        <User className="w-5 h-5" />
      </Button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-3 border-b border-border">
            <p className="font-semibold text-sm">My Profile</p>
            <p className="text-xs text-muted-foreground">Manage orders & track shipments</p>
          </div>

          {/* Track Order Section */}
          <div className="px-4 py-4 border-b border-border space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Track Order</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter order ID"
                className="flex-1 px-3 py-2 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button
                onClick={handleTrackOrder}
                size="sm"
                variant="gradient"
                className="px-3"
              >
                <Search className="w-4 h-4" />
              </Button>
            </div>

            {/* Tracking Result */}
            {trackingResult && (
              <div className="bg-muted/50 rounded-lg p-3 text-sm space-y-1">
                <p className="font-semibold truncate">{trackingResult.id}</p>
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-xs">{trackingResult.status}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(trackingResult.createdAt).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>

          {/* Order History Section */}
          <div className="px-4 py-4 border-b border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">Recent Orders</p>
            
            {orders.length === 0 ? (
              <p className="text-xs text-muted-foreground">No orders yet</p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {orders.map((order) => (
                  <Link
                    key={order.id}
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between p-2 hover:bg-muted rounded-lg transition-colors group"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold truncate group-hover:text-primary">
                        {order.id}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.items.length} item(s) • {formatCurrency(order.totals.total)}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0 ml-2" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="px-4 py-3 bg-muted/30 border-t border-border space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-center text-sm"
              asChild
            >
              <Link to="/profile">
                <Package className="w-4 h-4 mr-2" />
                View All Orders
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-center text-sm text-muted-foreground hover:text-foreground"
              onClick={async () => {
                try {
                  await logout();
                  setIsOpen(false);
                  window.location.href = '/login';
                } catch (err: any) {
                  alert('Logout failed: ' + err.message);
                }
              }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
