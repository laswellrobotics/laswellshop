import { useState, useMemo } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import productsData from '@/data/products.json';
import { Product } from '@/types/product';

const products: Product[] = productsData as unknown as Product[];

export function Search() {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];

    const lowerQuery = query.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.shortSpecs.some(spec => spec.toLowerCase().includes(lowerQuery))
    );
  }, [query]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto mb-12">
        <h1 className="font-heading font-bold text-3xl mb-6 text-center">Search Products</h1>
        
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for motors, sensors, controllers..."
            className="w-full pl-12 pr-4 py-4 border border-input rounded-xl bg-background text-lg focus:outline-none focus:ring-2 focus:ring-ring"
            autoFocus
          />
        </div>
      </div>

      {!query.trim() ? (
        <div className="text-center text-muted-foreground py-16">
          <SearchIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg">Start typing to search for products...</p>
        </div>
      ) : searchResults.length === 0 ? (
        <div className="text-center text-muted-foreground py-16">
          <p className="text-lg">No products found for "{query}"</p>
          <p className="text-sm mt-2">Try different keywords or browse our categories</p>
        </div>
      ) : (
        <div>
          <p className="text-muted-foreground mb-6">
            Found {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'} for "{query}"
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchResults.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
