import { useEffect, useRef } from 'react';

// Extend JSX namespace for Stripe buy button
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'stripe-buy-button': any;
    }
  }
}

export function StripeCheckoutEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Stripe's embedded checkout script
    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/buy-button.js';
    script.async = true;
    
    if (containerRef.current) {
      containerRef.current.appendChild(script);
    }

    return () => {
      if (containerRef.current && script.parentNode === containerRef.current) {
        containerRef.current.removeChild(script);
      }
    };
  }, []);

  return (
    <section className="w-full py-20 bg-gradient-to-b from-background to-card/50">
      <div className="container max-w-6xl">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4 scroll-reveal">
          <p className="text-sm font-semibold text-primary tracking-widest uppercase">
            Premium Collections
          </p>
          <h2 className="text-5xl md:text-6xl font-bold">
            Curated Selections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked collection of luxury menswear. Each piece represents the pinnacle of craftsmanship and elegance.
          </p>
        </div>

        {/* Stripe buy button container */}
        <div 
          ref={containerRef}
          className="flex justify-center items-center w-full"
        >
          <stripe-buy-button
            buy-button-id="buy_btn_1PJq7ZJ4VCl1lk3OzN5b5L6M"
            publishable-key="pk_test_51PJq7ZJ4VCl1lk3OzN5b5L6M"
          />
        </div>

        {/* Trust badges */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-primary">Secure Payment</p>
            <p className="text-muted-foreground">256-bit SSL encryption</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-primary">Fast Checkout</p>
            <p className="text-muted-foreground">Complete in seconds</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-primary">Premium Support</p>
            <p className="text-muted-foreground">24/7 customer service</p>
          </div>
        </div>
      </div>
    </section>
  );
}
