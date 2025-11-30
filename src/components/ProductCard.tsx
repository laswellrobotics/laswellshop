import { Link } from 'react-router-dom';
import { ShoppingCart, Tag } from 'lucide-react';
import { Product } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Rating } from '@/components/ui/rating';
import { formatCurrency } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">Out of Stock</span>
          </div>
        )}
        {product.featured && (
          <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
            <Tag className="w-3 h-3" />
            Featured
          </div>
        )}
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            {product.category}
          </p>
          <h3 className="font-heading font-semibold text-base mt-1 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center justify-between">
          <Rating rating={product.rating} size="sm" showValue />
          <span className="text-xs text-muted-foreground">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>

        {product.shortSpecs.length > 0 && (
          <ul className="text-xs text-muted-foreground space-y-0.5">
            {product.shortSpecs.slice(0, 2).map((spec, i) => (
              <li key={i} className="truncate">• {spec}</li>
            ))}
          </ul>
        )}

        <div className="flex items-end justify-between pt-2 border-t border-border">
          <div>
            <p className="text-2xl font-bold text-foreground font-heading">
              {formatCurrency(product.price)}
            </p>
          </div>
          
          <Button
            size="sm"
            variant="gradient"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="gap-1"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </Button>
        </div>
      </div>
    </Link>
  );
}
