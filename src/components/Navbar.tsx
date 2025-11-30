import { Link } from 'react-router-dom';
import { ShoppingCart, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { ProfileDropdown } from '@/components/ProfileDropdown';

export function Navbar() {
  const { getCartCount } = useCart();
  const { user } = useAuth();
  const cartCount = getCartCount();

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Laswell Robotics" className="h-8 w-auto" onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }} />
            <span className="hidden font-heading font-bold text-xl">Laswell Robotics Store</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Products
            </Link>
            <Link
              to="/search"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              <Search className="w-5 h-5" />
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Profile or Login */}
            {user ? (
              <ProfileDropdown />
            ) : (
              <Button variant="outline" size="sm" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
            )}

            <Link to="/cart" className="relative">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>

            <Button
              variant="gradient"
              size="sm"
              asChild
            >
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeQLnEpZc5Dl_jaQuXUkT0MthngXRUnx1Ewo1kc8ZYjbO9wzg/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
              >
                Request Quote
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
