import { useScrollRevealContainer } from '@/hooks/useScrollReveal';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function LuxuryShowroomShowcase() {
  const containerRef = useScrollRevealContainer();

  return (
    <section className="relative w-full py-0 overflow-hidden bg-background">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none z-10" />

      {/* Main showcase container */}
      <div ref={containerRef} className="relative w-full">
        {/* Showroom image with parallax effect */}
        <div className="relative w-full h-screen max-h-[900px] overflow-hidden group">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/LuxuriousNovaApparelsshowroomdisplay_1efeea96.png"
            alt="Nova Apparels Luxury Showroom"
            className="w-full h-full object-cover transition-transform duration-[25s] ease-out group-hover:scale-105"
          />

          {/* Content overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent flex flex-col justify-center items-start p-8 md:p-16 lg:p-24 z-20">
            <div className="max-w-2xl space-y-6 scroll-reveal">
              {/* Section label */}
              <div className="inline-block">
                <p className="text-sm font-semibold text-primary tracking-widest uppercase">
                  Experience Luxury
                </p>
              </div>

              {/* Main heading */}
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Visit Our
                <br />
                Flagship Showroom
              </h2>

              {/* Description */}
              <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl">
                Step into our meticulously curated luxury boutique. Experience premium menswear, personalized tailoring services, and the Nova Apparels difference firsthand.
              </p>

              {/* Features list */}
              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-3 text-white/85">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Expert styling consultations</span>
                </div>
                <div className="flex items-center gap-3 text-white/85">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Premium tailoring services</span>
                </div>
                <div className="flex items-center gap-3 text-white/85">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Exclusive in-store collections</span>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  Book a Visit
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent" />
    </section>
  );
}
