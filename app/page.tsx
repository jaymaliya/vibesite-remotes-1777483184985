'use client';

import { useRouter } from 'next/navigation';

const products = [
  {
    id: 'remote-001',
    name: 'Universal AC Remote',
    subtitle: 'Compatible with 2000+ AC models',
    price: 599,
    displayPrice: '₹599',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
    features: ['Universal compatibility', 'LCD backlight display', '12-month warranty'],
  },
  {
    id: 'remote-002',
    name: 'Smart AC Remote Pro',
    subtitle: 'Wi-Fi enabled smart control',
    price: 1199,
    displayPrice: '₹1,199',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
    features: ['App controlled', 'Timer & scheduling', '18-month warranty'],
  },
  {
    id: 'remote-003',
    name: 'Premium AC Remote',
    subtitle: 'For split & window ACs',
    price: 849,
    displayPrice: '₹849',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
    features: ['Auto-detect brand', 'Sleep mode button', '15-month warranty'],
  },
];

export default function HomePage() {
  const router = useRouter();

  const handleBuyNow = (product: typeof products[0]) => {
    const params = new URLSearchParams({
      productId: product.id,
      productName: product.name,
      price: product.price.toString(),
    });
    router.push(`/checkout?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-site px-6 pt-20 pb-24 text-center">
        <p className="section-label mb-4">Air Conditioning Remotes</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-black leading-tight max-w-2xl mx-auto">
          Control your comfort.
          <br />
          <span className="text-gray-400">Simple as that.</span>
        </h1>
        <p className="mt-6 text-base text-gray-500 max-w-md mx-auto leading-relaxed">
          Replacement and universal AC remotes delivered to your door. No fuss, no fluff.
        </p>
        <div className="mt-10">
          <a href="#products" className="btn-primary">
            Shop Now
          </a>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* Products */}
      <section id="products" className="mx-auto max-w-site px-6 py-20">
        <div className="mb-12 text-center">
          <p className="section-label mb-3">Products</p>
          <h2 className="text-2xl font-semibold tracking-tight text-black">Pick your remote</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col border border-gray-100 bg-white hover:border-gray-300 transition-colors"
            >
              <div className="bg-gray-50 overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-black">{product.name}</h3>
                  <p className="mt-1 text-sm text-gray-400">{product.subtitle}</p>
                  <ul className="mt-4 space-y-1.5">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xl font-semibold text-black">{product.displayPrice}</span>
                  <button
                    onClick={() => handleBuyNow(product)}
                    className="btn-outline text-xs px-5 py-2.5"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* About */}
      <section id="about" className="mx-auto max-w-site px-6 py-20">
        <div className="max-w-xl mx-auto text-center">
          <p className="section-label mb-4">About</p>
          <h2 className="text-2xl font-semibold text-black mb-4">Why Remotes?</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            We stock genuine and universal AC remotes for all major brands — Samsung, LG, Daikin, Voltas, and more.
            Order online, get it delivered fast. No middlemen, no markups.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { stat: '2000+', label: 'AC models supported' },
            { stat: '1-day', label: 'Average delivery' },
            { stat: '12 mo.', label: 'Warranty on all remotes' },
          ].map((item) => (
            <div key={item.label} className="py-8 border border-gray-100">
              <p className="text-3xl font-semibold text-black">{item.stat}</p>
              <p className="mt-2 text-xs text-gray-400 uppercase tracking-wider">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
