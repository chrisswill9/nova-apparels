import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronRight, MapPin, Phone, Mail, Heart, ShoppingCart } from 'lucide-react';
import { MapView } from '@/components/Map';
import { AdvancedBookingCalendar } from '@/components/AdvancedBookingCalendar';
import { LuxuryImageZoom } from '@/components/LuxuryImageZoom';
import { EnhancedCartDrawer } from '@/components/EnhancedCartDrawer';
import { useCart } from '@/contexts/EnhancedCartContext';
import { LeatherJourneysSection } from '@/components/LeatherJourneysSection';
import { LuxuryShowroomShowcase } from '@/components/LuxuryShowroomShowcase';
import { ProductColorSwatch } from '@/components/ProductColorSwatch';
import { SignatureTailoredTrousers } from '@/components/SignatureTailoredTrousers';
import { StripeCheckoutEmbed } from '@/components/StripeCheckoutEmbed';
import { getProductColors, type ColorVariant } from '@shared/productColorVariants';
import { useScrollRevealContainer } from '@/hooks/useScrollReveal';
import { toast } from 'sonner';

/**
 * NOVA APPARELS - Luxury Menswear E-Commerce Website
 * Design Philosophy: European Minimalist Luxury
 * Color Palette: Deep black, soft cream, warm taupe
 * Typography: EB Garamond (headlines), Inter (body)
 * Layout: Asymmetric, left-aligned with generous right margins
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();
  const { getTotalItems } = useCart();

  const [selectedCollection, setSelectedCollection] = useState('all');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProductImages, setSelectedProductImages] = useState<Record<number, string>>({});
  const collectionRef = useScrollRevealContainer();

  // Product data
  const collections = {
    clothing: [
      { id: 1, name: 'Premium Cream Trousers', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp', price: '$450' },
      { id: 2, name: 'Navy Oversized Blazer', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp', price: '$650' },
      { id: 3, name: 'Camel Long Overcoat', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp', price: '$1,200' },
      { id: 10, name: 'Charcoal Wool Turtleneck', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp', price: '$320' },
      { id: 11, name: 'Noir District', image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AeYdVKAORsaWMQPN.png?Expires=1804846464&Signature=ZRHZtGt7NBFurtzxn1nuGL--4s7HeMfDV9pKYYDKqzMZk6F7tQ3t-0-srKXLBeFCNW42uXm~Vkcm-ES298h2ZTh9BjRUsPBLeReikCIdeEE2ZhRGBIXq106ZEMqFkhQnLNfdcnBmFVJRMUchIKU085952gj8ELwoJxg9YlTInPUHKm0-YWwuXcOnVJHLOVTbcdTNkahzJyQvoStOZzkftLkQ~31gBWJXLIlwaJcgyN83U0N4rK8o-SwgfXVVTwdHARogSa7XlPFD3Fm2nXgc2soBvAg1yXEVgjo0EQPoDm~ufzuVVID4QVPkCpqkKbjdkl~LqKqx~6P-O6dY7hizIg__&Key-Pair-Id=K2HSFNDJXOU9YS', price: '$520' },
      { id: 12, name: 'Obsidian Tailor Set', image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/SWOqQjfglFWzOLes.png?Expires=1804848725&Signature=t6FRBFkNIRBeciW2Uk58zGaSWZ-nRbJ6fPQF5um~FImT~dYswKQ-MaEut2EXdGtXMATq9XlTEh5qjFEwE0DFXKTC14o~u4AiVbX1PRnESqK~9Zlg7W2zHANxeXs7NERj1GtactcbvJ3IckyPe2aEZvfp0iVr3IajsmuwLJwJbyB5ewqyCmxwEjB8FY1cIv34PHA4PETM7rUtV9GEwouZdvoleXItTAwulWKtHtJAVqsn9pU6u~zRAUj5wWuJoTux6dDl272Jd8Q6QCSZpSH~TngS3KhpgmZcCeiGNI63e2g2HPfICkfgXnbWzSN0FSGcw4b3SyNuP~n-7XjRBESTDA__&Key-Pair-Id=K2HSFNDJXOU9YS', price: '$380' },
      { id: 13, name: 'Grey Wool Cardigan', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp', price: '$380' },
      { id: 14, name: 'Riviera Drift Set', image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AXWPuOKbzJjxJuTu.png?Expires=1804845893&Signature=SeNqxJOUVqb2zQ4N3uBc51FkOnLrTE4SQ2j8Jx-lMDwzGFFi4PI5k-1fkcl6ewpU6qH3lGDWUuj0580cmA7jMQFd~okL4iQTw4Qqs4702l5HKyKqHe5-WWLJiUHofC86zZpeeEC5xkD7XsWpvPY~SQ8BcqbJBdKq2ejCbhLDYqzt-MvlorPHkCARVxSw6XfMHcZDs84eAxzKj6SycYMkcPLCNi~tVLxtQ1LQVawS~nxLDDKS0-wxspagZm-JJhnDO33gMCljEQI3MDcpVapns~2msWWCNc8cDwV9lnBpQ6-rKuGrOrkcwoMLsjkAh25M0u-s9Iv6p~U7onsnJm13TQ__&Key-Pair-Id=K2HSFNDJXOU9YS', price: '$950' },
      { id: 15, name: 'Cream Linen Shirt', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp', price: '$220' },
      { id: 16, name: 'Premium Cotton Trousers', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp', price: '$380', colors: [
        { name: 'Navy', hex: '#1A3A52', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp' },
        { name: 'Charcoal', hex: '#36454F', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp' },
        { name: 'Cream', hex: '#F5E6D3', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp' },
        { name: 'Khaki', hex: '#C3B091', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp' },
        { name: 'Black', hex: '#000000', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp' },
      ] },
    ],
    footwear: [
      { id: 4, name: 'Black Oxford Dress Shoes', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/black-oxford-shoes-cMKM4uFhuMeA4zEZXzqCzg.webp', price: '$280' },
      { id: 5, name: 'Brown Suede Chelsea Boots', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/brown-suede-boots-4LCvX2gPKP9Pr84CTUaDUi.webp', price: '$400' },
      { id: 6, name: 'Leather Loafers', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp', price: '$500' },
    ],
    accessories: [
      { id: 7, name: 'Premium Leather Accessories', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/leather-accessories-flatlay-cQmuDxbPZSKtCkiAWiHtKw.webp', price: '$350' },
      { id: 8, name: 'Designer Accessories', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/designer-accessories-StUfQoHqgy9D8fUfgB5JAb.webp', price: '$400' },
      { id: 9, name: 'Structured Handbag', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp', price: '$550' },
    ],
  };

  const handleMapReady = (map: google.maps.Map) => {
    setMapReady(true);
    // Add marker for Sango, Ogun State
    new google.maps.Marker({
      position: { lat: 6.6753, lng: 3.3928 },
      map: map,
      title: 'NOVA APPARELS - Sango, Ogun State',
    });
  };

  // Note: addToCart is now handled in OptimizedProductPage and other product pages
  // using the EnhancedCartContext's addItem function

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between h-20">
          <h1 className="text-2xl font-bold tracking-tight">NOVA APPARELS</h1>
          <div className="flex items-center gap-8">
            <a href="#collections" className="text-sm hover:text-primary transition-colors">Collections</a>
            <a href="#tailoring" className="text-sm hover:text-primary transition-colors">Tailoring</a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">Contact</a>
            <Button onClick={() => setCartOpen(!cartOpen)} variant="outline" size="sm" className="relative gap-2">
              <ShoppingCart className="w-4 h-4" />
              Cart ({getTotalItems()})
            </Button>
            <Button onClick={() => setBookingOpen(true)} variant="outline" size="sm">
              Book Appointment
            </Button>
          </div>
        </div>
      </nav>

      {/* Enhanced Shopping Cart Drawer */}
      <EnhancedCartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />



      {/* Hero Section - Luxury Showroom */}
      <section className="relative min-h-screen pt-32 pb-20 overflow-hidden" style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/luxury-showroom-enhanced-enkpt2n7rSpAArJJE4SApy.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        {/* Cinematic zoom background layer */}
        <div className="absolute inset-0 animate-cinematic-zoom" style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/luxury-showroom-enhanced-enkpt2n7rSpAArJJE4SApy.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          pointerEvents: 'none',
          zIndex: 1
        }}></div>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Enhanced warm ambient light overlay for showroom lighting */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/8 via-transparent to-transparent pointer-events-none"></div>
        
        {/* Subtle spotlight highlight on center floor area */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 800px 600px at 50% 70%, rgba(255,255,255,0.05) 0%, transparent 70%)'
        }}></div>
        
        {/* Floating light particles container */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
          {[...Array(8)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 40 + 20}%`,
                animation: `float-particle ${8 + Math.random() * 4}s ease-in-out ${i * 0.5}s infinite`,
                opacity: 0.1 + Math.random() * 0.15,
                boxShadow: '0 0 8px rgba(255,255,255,0.4)'
              }}
            />
          ))}
        </div>
        
        <div className="container relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end min-h-[600px]">
            {/* Left side - Glassmorphism text overlay */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl">
              <p className="text-sm font-semibold text-white/90 mb-4 tracking-widest" style={{
                animation: 'text-fade-in 0.8s ease-out 0.8s forwards',
                opacity: 0
              }}>SIGNATURE COLLECTION</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-white" style={{
                animation: 'text-fade-in 0.8s ease-out 1s forwards',
                opacity: 0
              }}>
                Elegant Brown Leather Weekender
              </h2>
              <p className="text-base text-white/80 mb-6 leading-relaxed" style={{
                animation: 'text-fade-in 0.8s ease-out 1.2s forwards',
                opacity: 0
              }}>
                Crafted from premium cognac leather with structured design, this weekender bag epitomizes sophisticated business travel. Large capacity, detachable strap, and architectural tailoring make it the perfect companion for the discerning traveler.
              </p>
              <p className="text-sm text-white/70 font-semibold mb-6 italic" style={{
                animation: 'text-fade-in 0.8s ease-out 1.4s forwards',
                opacity: 0
              }}>
                ✦ Crafted with 15 years of luxury menswear expertise
              </p>
              <div className="space-y-3 mb-8" style={{
                animation: 'text-fade-in 0.8s ease-out 1.6s forwards',
                opacity: 0
              }}>
                <div className="flex items-center gap-3">
                  <span className="text-white/90 font-semibold">✓</span>
                  <span className="text-white/80">Premium leather with visible grain texture</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/90 font-semibold">✓</span>
                  <span className="text-white/80">Large travel capacity with organized compartments</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/90 font-semibold">✓</span>
                  <span className="text-white/80">Detachable shoulder strap for versatility</span>
                </div>
              </div>
              <div className="flex gap-4" style={{
                animation: 'text-fade-in 0.8s ease-out 1.8s forwards',
                opacity: 0
              }}>
                <Button size="lg" className="gap-2 bg-white text-black hover:bg-white/90" onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Details
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" onClick={() => toast.success('Added to Wishlist!', { duration: 2000 })}>
                  Add to Wishlist
                </Button>
              </div>
            </div>
            
            {/* Right side - Product image on showroom floor */}
            <div className="relative h-96 md:h-full min-h-[400px] flex items-end justify-center pb-12">
              <div className="relative w-full max-w-sm animate-product-entrance" style={{
                animationDelay: '0.3s'
              }}>
                {/* Warm ambient light overlay for realistic lighting */}
                <div className="absolute inset-0 bg-gradient-to-b from-yellow-100/20 via-transparent to-amber-100/10 rounded-lg pointer-events-none z-10"></div>
                
                {/* Main product image with enhanced lighting */}
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/weekender-bag-hero-kXAyh3C9WrQfGyp6mp85WG.webp"
                  alt="Premium Brown Leather Weekender Bag"
                  className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 relative z-20"
                  style={{
                    filter: 'brightness(1.05) contrast(1.02) saturate(1.08) hue-rotate(-5deg)'
                  }}
                />
                
                {/* Enhanced floor shadow with natural diffusion */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-16 bg-gradient-to-b from-black/30 to-black/5 rounded-full blur-3xl" style={{
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.2), 0 8px 16px rgba(0,0,0,0.15)'
                }}></div>
                
                {/* Subtle floor contact shadow for depth */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-5/6 h-2 bg-black/20 rounded-full blur-xl opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collections" className="py-20 bg-card">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Featured Collection</h2>
            <p className="text-muted-foreground max-w-2xl">
              Discover our core fashion pieces, meticulously curated for the modern man who appreciates luxury and refinement.
            </p>
          </div>
          <div ref={collectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.clothing.map((item) => {
              const isOptimized = ['Premium Cream Trousers', 'Navy Oversized Blazer', 'Camel Long Overcoat'].includes(item.name);
              const colors = getProductColors(item.id);
              const displayImage = selectedProductImages[item.id] || item.image;
              return (
              <Card key={item.id} className="scroll-reveal overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
                <div className="relative h-80 overflow-hidden bg-muted">
                  <LuxuryImageZoom
                    src={displayImage}
                    alt={item.name}
                    thumbnailSrc={displayImage}
                    highResSrc={displayImage}
                    className="product-image-hover w-full h-full"
                  />
                  <button className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover:bg-background transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                  <p className="text-primary font-semibold mb-4">{item.price}</p>
                  {colors.length > 0 && (
                    <div className="mb-4">
                      <ProductColorSwatch
                        colors={colors}
                        onColorSelect={(color: ColorVariant) => {
                          setSelectedProductImages(prev => ({
                            ...prev,
                            [item.id]: color.image
                          }));
                        }}
                      />
                    </div>
                  )}
                  <Button size="sm" className="w-full" onClick={() => window.location.href = '/product'}>View Product</Button>
                </div>
              </Card>
            );
            })}
          </div>
        </div>
      </section>

      {/* Luxury Showroom Showcase Section */}
      <LuxuryShowroomShowcase />

      {/* Signature Tailored Trousers Subsection */}
      <SignatureTailoredTrousers />

      {/* Footwear Collection */}
      <section className="py-20">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Luxury Footwear</h2>
            <p className="text-muted-foreground max-w-2xl">
              Premium leather footwear crafted with precision and elegance. From loafers to boots, each pair represents the pinnacle of craftsmanship.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8">
            {collections.footwear.map((item) => {
              const colors = getProductColors(item.id);
              const displayImage = selectedProductImages[item.id] || item.image;
              return (
              <Card key={item.id} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
                <div className="relative h-80 overflow-hidden bg-muted">
                  <LuxuryImageZoom
                    src={displayImage}
                    alt={item.name}
                    thumbnailSrc={displayImage}
                    highResSrc={displayImage}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                  <p className="text-primary font-semibold mb-4">{item.price}</p>
                  {colors.length > 0 && (
                    <div className="mb-4">
                      <ProductColorSwatch
                        colors={colors}
                        onColorSelect={(color: ColorVariant) => {
                          setSelectedProductImages(prev => ({
                            ...prev,
                            [item.id]: color.image
                          }));
                        }}
                      />
                    </div>
                  )}
                  <Button size="sm" className="w-full" onClick={() => window.location.href = '/product'}>View Product</Button>
                </div>
              </Card>
            );
            })}
          </div>
        </div>
      </section>

      {/* Accessories Collection */}
      <section className="py-20 bg-card">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-5xl font-bold mb-4">Accessories</h2>
            <p className="text-muted-foreground max-w-2xl">
              Curated accessories that complete the luxury menswear experience. Structured bags, refined eyewear, and premium leather goods.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8">
            {collections.accessories.map((item) => {
              const colors = getProductColors(item.id);
              const displayImage = selectedProductImages[item.id] || item.image;
              return (
              <Card key={item.id} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
                <div className="relative h-80 overflow-hidden bg-muted">
                  <LuxuryImageZoom
                    src={displayImage}
                    alt={item.name}
                    thumbnailSrc={displayImage}
                    highResSrc={displayImage}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                  <p className="text-primary font-semibold mb-4">{item.price}</p>
                  {colors.length > 0 && (
                    <div className="mb-4">
                      <ProductColorSwatch
                        colors={colors}
                        onColorSelect={(color: ColorVariant) => {
                          setSelectedProductImages(prev => ({
                            ...prev,
                            [item.id]: color.image
                          }));
                        }}
                      />
                    </div>
                  )}
                  <Button size="sm" className="w-full" onClick={() => window.location.href = '/product'}>View Product</Button>
                </div>
              </Card>
            );
            })}
          </div>
        </div>
      </section>

      {/* Leather Journeys Section */}
      <LeatherJourneysSection />

      {/* 15 Years Experience Section */}
      <section className="py-20 bg-card">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-80 h-96 rounded-lg overflow-hidden shadow-2xl border-4 border-primary/20">
                <LuxuryImageZoom
                  src="https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/hJPlzbEmzkAwJeVI.png?Expires=1804635246&Signature=gJWyqpVl-UW23gRihfuclObUaIHWYgZYT1pnEPKezrmgfrP4mwmKviUq3x80kIBoflBZ7Rku0qNu7cFcVT-YfeZTzgOSt8oVOLP7ABhHRyb77f5yfE-eSvYeaR8LMtc8yNOCG2FCb2teMdc1fEQvg1p9AdY866VVjeRwtzsKIqk-qfZwtGOaUYyYGeRAYCUuzK3jvuV3OhV3RtZeL4obdknds5H5zszNsXs5SR6NC4QhZrbnFbtDfBwff~55Z37hlHCykIvaOYP6Wp3tTyLJ~1vm-cIINVojZK~rHnJEMi48OJsUUM3qMjCiKyDBuAIZjFZqIGeLgGS8j-dRPhFcXw__&Key-Pair-Id=K2HSFNDJXOU9YS"
                  alt="NOVA APPARELS Founder"
                  className="w-full h-full"
                />
              </div>
              <p className="mt-6 text-center text-sm text-muted-foreground italic">Founder & Creative Director</p>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-primary mb-4 tracking-widest">OUR LEGACY</p>
              <h2 className="text-5xl font-bold mb-6">15 Years of Excellence</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Since 2011, NOVA APPARELS has been the trusted destination for discerning men who demand the finest in luxury menswear. Our commitment to exceptional craftsmanship, premium materials, and personalized service has established us as leaders in the industry.
              </p>
              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-3xl font-bold text-primary mb-1">15+</p>
                  <p className="text-muted-foreground">Years of Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary mb-1">5000+</p>
                  <p className="text-muted-foreground">Satisfied Clients</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary mb-1">100%</p>
                  <p className="text-muted-foreground">Satisfaction Guarantee</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                Every piece we create reflects our dedication to quality, precision, and your personal style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tailoring Section */}
      <section id="tailoring" className="py-20">
        <div className="container grid grid-cols-2 gap-12 items-center">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/tailoring-collection-m9FqrWF3XiVZSZKSoyUHDJ.webp"
              alt="Tailoring"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-5xl font-bold">Bespoke Tailoring</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Experience the art of custom tailoring. Our master tailors craft bespoke suits, three-piece ensembles, and tailored trousers that perfectly fit your body and style.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Personal Consultation</h3>
                  <p className="text-sm text-muted-foreground">Discuss your style preferences and measurements</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Fabric Selection</h3>
                  <p className="text-sm text-muted-foreground">Choose from premium Italian and European fabrics</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Expert Tailoring</h3>
                  <p className="text-sm text-muted-foreground">Precision craftsmanship with multiple fittings</p>
                </div>
              </div>
            </div>
            <Button size="lg" className="gap-2" onClick={() => window.location.href = 'mailto:novaapparel10@gmail.com?subject=Schedule%20Consultation%20Request&body=Hello%20NOVA%20APPARELS,%0A%0AI%20would%20like%20to%20schedule%20a%20consultation.%20Please%20let%20me%20know%20your%20availability.%0A%0AThank%20you'}>
              Schedule Consultation <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Lifestyle Editorial */}
      <section className="py-20 bg-card">
        <div className="container">
          <h2 className="text-5xl font-bold mb-12">Lifestyle Editorial</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/lifestyle-editorial-dgNHXhS5GHC5SNQdzSigeV.webp"
                alt="Lifestyle"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src="https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/pvcHZyhYhDbCrvpr.png?Expires=1804682696&Signature=I0PZtussFJpaxKZ9~~gam2CunBdE~ZF3Zofa5Yxtkohld3u1F0cgkOrSdhzgWNx8VL0xSBy77pLGu-3nV4HOvfieazGDJJZ1PcvYfLl5YUwf2dj4BorxsXFJ0cTYPo94nM2pXpvyXI~MVIOuIewHF~zDM6nzwJ2Jn6ZTjvwqBgedqrhzhlM10-~g~z3Rl6w45E8PxQ~Rbtgu0JF2YwYyPajglN1~p-V6xeoDvv8M9J-Zh9yrWD1ths735FluA7USnLKY78MdtEW3VTc1BTG1NwQ8uiGPYc2DsatOAAqDt-iqj5f4OIyTT4BsNwPym0kKeCGvfxdJdS5IDbF12AbS6g__&Key-Pair-Id=K2HSFNDJXOU9YS"
                alt="Luxury Menswear Editorial"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <h2 className="text-5xl font-bold mb-8">Our Philosophy</h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              NOVA APPARELS represents the intersection of modern masculine elegance and timeless tailoring. We believe that luxury fashion is not about excess, but about precision, quality, and the perfect fit.
            </p>
            <p>
              Each piece in our collection is designed with architectural silhouettes and contemporary sensibilities. We celebrate the refined lifestyle of the modern man who understands that true luxury is in the details.
            </p>
            <p>
              From classic tailoring to contemporary menswear culture, NOVA APPARELS delivers an exclusive boutique experience that competes with the world's finest fashion houses.
            </p>
          </div>
        </div>
      </section>

      {/* Appointment Booking */}
      <section className="py-20 bg-card">
        <div className="container max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Book Your Appointment</h2>
          <p className="text-muted-foreground mb-8">
            Select your preferred service type, date, and time. Our team will send you a confirmation email with all the details.
          </p>
          <AdvancedBookingCalendar />
        </div>
      </section>

      {/* Stripe Checkout Section */}
      <StripeCheckoutEmbed />

      {/* Location & Contact */}
      <section id="contact" className="py-20">
        <div className="container">
          <h2 className="text-5xl font-bold mb-12">Visit Our Boutique</h2>
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Location</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-muted-foreground">NOVA APPARELS Boutique</p>
                      <p className="text-muted-foreground">99 Wall Street, Suite 1200</p>
                      <p className="text-muted-foreground">New York, NY 10005</p>
                      <p className="text-muted-foreground">United States</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Contact</h3>
                <div className="space-y-3">
                  <div className="flex gap-4">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <p className="text-muted-foreground">+234 (0) XXX XXX XXXX</p>
                  </div>
                  <div className="flex gap-4">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <a href="mailto:novaapparel10@gmail.com" className="text-primary hover:underline font-medium">novaapparel10@gmail.com</a>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Hours</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>Monday - Friday: 10:00 AM - 7:00 PM</p>
                  <p>Saturday: 11:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden border border-border">
              <MapView
                initialCenter={{ lat: 40.7074, lng: -74.0113 }}
                initialZoom={15}
                onMapReady={handleMapReady}
                className="h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Google Calendar Embed */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-4 text-center">Book Your Appointment</h2>
          <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
            View our availability and book your consultation directly from our calendar.
          </p>
          <div className="relative w-full rounded-lg overflow-hidden border border-border" style={{ height: '600px' }}>
            <iframe
              src="https://calendar.app.google/9CjEibaKXBiJMmed8"
              style={{ border: 0, width: '100%', height: '100%' }}
              frameBorder="0"
              scrolling="auto"
              title="NOVA APPARELS Booking Calendar"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-card">
        <div className="container max-w-2xl text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-4">
            Subscribe to our newsletter for exclusive offers, styling tips, and new collection launches.
          </p>
          <p className="text-sm text-primary font-semibold mb-8 italic">
            Join our community of discerning gentlemen who trust NOVA APPARELS with 15 years of expertise.
          </p>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button size="lg" onClick={() => toast.success('Thank you for subscribing!', { description: 'Check your email for updates', duration: 3000 })}>
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card">
        <div className="container">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Collections</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Clothing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Footwear</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Accessories</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Tailoring</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Craftsmanship</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Sustainability</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="mailto:novaapparel10@gmail.com" className="hover:text-foreground transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2026 NOVA APPARELS. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
