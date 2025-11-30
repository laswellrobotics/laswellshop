import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Edit2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { saveOrder } from '@/lib/orderService';
import { database } from '@/config/firebase';
import { ref, get, set } from 'firebase/database';
// Icons are used in the JSX for address management

export interface SavedAddress {
  id: string;
  label: string; // Home, Work, Other
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export function Checkout() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { items, getCartTotal, clearCart } = useCart();
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  // Load user data and saved addresses
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true, state: { from: '/checkout' } });
    } else if (user) {
      // Auto-fill user email and name
      setFormData(prev => ({
        ...prev,
        name: user.displayName || '',
        email: user.email || '',
      }));
      
      // Load saved addresses from Firebase
      loadSavedAddresses(user.uid);
    }
  }, [user, loading, navigate]);

  const loadSavedAddresses = async (userId: string) => {
    try {
      const addressesRef = ref(database, `users/${userId}/addresses`);
      const snapshot = await get(addressesRef);
      
      if (snapshot.exists()) {
        const addresses = snapshot.val();
        const addressArray = Object.values(addresses as Record<string, SavedAddress>);
        setSavedAddresses(addressArray);
        
        // Auto-fill form with default address
        const defaultAddr = addressArray.find(a => a.isDefault);
        if (defaultAddr) {
          setFormData(prev => ({
            ...prev,
            phone: defaultAddr.phone,
            address: defaultAddr.address,
            city: defaultAddr.city,
            state: defaultAddr.state,
            pincode: defaultAddr.pincode,
          }));
        }
      }
    } catch (error) {
      console.error('Failed to load addresses:', error);
    }
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 5000 ? 0 : 150;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  // Show loading while auth is initializing or while redirecting
  if (loading || !user) {
    return (
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">
            {loading ? 'Loading...' : 'Redirecting to login...'}
          </p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    try {
      const addressId = editingAddressId || `addr_${Date.now()}`;
      const newAddress: SavedAddress = {
        id: addressId,
        label: editingAddressId ? 
          (savedAddresses.find(a => a.id === editingAddressId)?.label || 'Other') : 
          'Home',
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        isDefault: editingAddressId ? 
          (savedAddresses.find(a => a.id === editingAddressId)?.isDefault || false) : 
          savedAddresses.length === 0,
      };

      // Save to Firebase
      const addressRef = ref(database, `users/${user.uid}/addresses/${addressId}`);
      await set(addressRef, newAddress);

      // Update local state
      if (editingAddressId) {
        setSavedAddresses(prev => 
          prev.map(a => a.id === editingAddressId ? newAddress : a)
        );
      } else {
        setSavedAddresses(prev => [...prev, newAddress]);
      }

      setEditingAddressId(null);
      setShowAddressForm(false);
      alert('✅ Address saved successfully!');
    } catch (error) {
      console.error('Failed to save address:', error);
      alert('❌ Failed to save address');
    }
  };

  const handleSelectAddress = (address: SavedAddress) => {
    setFormData({
      name: address.name,
      email: formData.email,
      phone: address.phone,
      address: address.address,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });
  };

  const handleDeleteAddress = async (addressId: string) => {
    if (!window.confirm('Delete this address?')) return;
    
    if (!user) return;

    try {
      const addressRef = ref(database, `users/${user.uid}/addresses/${addressId}`);
      await set(addressRef, null);
      
      setSavedAddresses(prev => prev.filter(a => a.id !== addressId));
      alert('✅ Address deleted');
    } catch (error) {
      console.error('Failed to delete address:', error);
      alert('❌ Failed to delete address');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/login');
      return;
    }

    // Create an order object tied to user account
    const orderId = `ORD-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
    const order = {
      id: orderId,
      userId: user.uid,
      createdAt: new Date().toISOString(),
      status: 'Processing' as const,
      customer: formData,
      items: items.map(item => ({
        productId: Number(item.product.id),
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.images?.[0] || '',
      })),
      totals: { subtotal, shipping, tax, total },
    };

    try {
      // Save to Firebase
      const success = await saveOrder(order);
      
      if (success) {
        // Also save to localStorage as backup
        try {
          const saved = localStorage.getItem('orders');
          const orders = saved ? JSON.parse(saved) : [];
          orders.unshift(order);
          localStorage.setItem('orders', JSON.stringify(orders));
        } catch (err) {
          console.warn('localStorage backup failed', err);
        }
        
        clearCart();
        alert(`✅ Order placed successfully!\nOrder ID: ${orderId}`);
        navigate('/profile');
      } else {
        alert('❌ Failed to place order. Please try again.');
      }
    } catch (error: any) {
      alert('❌ Error: ' + error.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-heading font-bold text-3xl mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information - Auto-filled */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-heading font-bold text-xl mb-4">Contact Information</h2>
              <p className="text-sm text-muted-foreground mb-4">✅ Auto-filled from your account</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled
                    className="w-full px-4 py-2 border border-input rounded-lg bg-muted focus:outline-none opacity-75 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled
                    className="w-full px-4 py-2 border border-input rounded-lg bg-muted focus:outline-none opacity-75 cursor-not-allowed"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">
                    Phone <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>

            {/* Saved Addresses */}
            {savedAddresses.length > 0 && (
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-heading font-bold text-xl mb-4">Saved Addresses</h2>
                <div className="space-y-3">
                  {savedAddresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-4 border border-border rounded-lg hover:border-primary cursor-pointer transition-all"
                      onClick={() => handleSelectAddress(addr)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary mt-1" />
                          <div>
                            <p className="font-semibold">{addr.label}</p>
                            <p className="text-sm text-muted-foreground">{addr.name}</p>
                          </div>
                        </div>
                        {addr.isDefault && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground ml-6">
                        {addr.address}, {addr.city}, {addr.state} {addr.pincode}
                      </p>
                      <div className="flex gap-2 mt-3 ml-6">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingAddressId(addr.id);
                            setShowAddressForm(true);
                          }}
                          className="text-xs text-primary hover:underline flex items-center gap-1"
                        >
                          <Edit2 className="w-3 h-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteAddress(addr.id);
                          }}
                          className="text-xs text-destructive hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingAddressId(null);
                    setShowAddressForm(true);
                  }}
                  className="w-full mt-4"
                >
                  + Add New Address
                </Button>
              </div>
            )}

            {/* Shipping Address Form */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-heading font-bold text-xl mb-4">
                {savedAddresses.length === 0 ? 'Add Shipping Address' : 'Delivery Address'}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Address <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      City <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      State <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      PIN Code <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      required
                      pattern="[0-9]{6}"
                      className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
              </div>
              {savedAddresses.length > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  className="w-full mt-4"
                >
                  {showAddressForm ? 'Cancel' : '+ Save This Address'}
                </Button>
              )}
              {showAddressForm && (
                <Button
                  type="button"
                  variant="gradient"
                  size="sm"
                  onClick={handleSaveAddress}
                  className="w-full mt-2 flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" /> Save Address
                </Button>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-20">
              <h2 className="font-heading font-bold text-xl mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3 pb-3 border-b border-border last:border-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-lg object-cover bg-muted"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Qty: {item.quantity} × {formatCurrency(item.product.price)}
                      </p>
                    </div>
                    <p className="font-semibold text-sm">
                      {formatCurrency(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pt-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (18% GST)</span>
                  <span className="font-semibold">{formatCurrency(tax)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg">{formatCurrency(total)}</span>
                </div>
              </div>

              <Button type="submit" variant="gradient" size="lg" className="w-full">
                Place Order
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                This is a demo. No actual order will be processed.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
