import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Headphones, Cpu, Gauge, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import productsData from '@/data/products.json';
import { Product } from '@/types/product';

// products.json may include optional/variant fields; cast to Product[] for now
const products: Product[] = productsData as unknown as Product[];
const featuredProducts = products.filter(p => p.featured);

const categories = [
  { name: 'Motors', icon: Gauge, count: products.filter(p => p.category === 'Motors').length },
  { name: 'Sensors', icon: Gauge, count: products.filter(p => p.category === 'Sensors').length },
  { name: 'Controllers', icon: Cpu, count: products.filter(p => p.category === 'Controllers').length },
  { name: 'Cameras', icon: Camera, count: products.filter(p => p.category === 'Cameras').length },
  { name: 'Mechanical', icon: Gauge, count: products.filter(p => p.category === 'Mechanical').length },
  { name: 'Batteries', icon: Gauge, count: products.filter(p => p.category === 'Batteries').length },
];

const trustIndicators = [
  { icon: ShieldCheck, title: 'Secure Checkout', description: 'Safe & encrypted payments' },
  { icon: Truck, title: 'Fast Shipping', description: 'Quick delivery across India' },
  { icon: Headphones, title: 'Expert Support', description: '24/7 customer assistance' },
];

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
          }} />
        </div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
              Build the Future with Robotics
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Premium robotics components, development boards, sensors, and kits for makers, educators, and professionals.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="secondary"
                size="lg"
                asChild
              >
                <Link to="/products">
                  Browse Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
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
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="font-heading font-bold text-3xl mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <Icon className="w-10 h-10 mx-auto mb-3 text-primary group-hover:text-accent transition-colors" />
                <h3 className="font-heading font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} items</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading font-bold text-3xl">Featured Products</h2>
          <Button variant="outline" asChild>
            <Link to="/products">View All</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustIndicators.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
