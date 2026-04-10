import { Shield, Zap, Headphones, Lock, CheckCircle, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';

/**
 * Secure Payment Information Page
 * Displays payment security features, SSL encryption, fast checkout, and 24/7 support
 */
export default function SecurePayment() {
  const [, navigate] = useLocation();

  const features = [
    {
      icon: <Lock className="w-12 h-12 text-primary" />,
      title: '256-bit SSL Encryption',
      description:
        'Your payment information is protected with industry-leading 256-bit SSL encryption. All data transmitted between your browser and our servers is encrypted and secure.',
      details: [
        'Military-grade encryption standard',
        'PCI DSS Level 1 compliant',
        'Secure Socket Layer (SSL/TLS) protocol',
        'Real-time fraud detection',
      ],
    },
    {
      icon: <Zap className="w-12 h-12 text-primary" />,
      title: 'Fast Checkout',
      description:
        'Complete your purchase in seconds with our streamlined checkout process. One-click payments and saved payment methods make shopping effortless.',
      details: [
        'Streamlined 3-step checkout',
        'One-click payment option',
        'Save payment methods securely',
        'Mobile-optimized checkout flow',
      ],
    },
    {
      icon: <Headphones className="w-12 h-12 text-primary" />,
      title: '24/7 Premium Support',
      description:
        'Our dedicated customer service team is available around the clock to assist with any questions or concerns about your payment and orders.',
      details: [
        'Live chat support 24/7',
        'Email support within 2 hours',
        'Phone support during business hours',
        'Multilingual support available',
      ],
    },
  ];

  const securityBadges = [
    {
      icon: '🔒',
      label: 'SSL Secure',
      description: '256-bit encryption',
    },
    {
      icon: '✓',
      label: 'PCI Compliant',
      description: 'Level 1 certified',
    },
    {
      icon: '💳',
      label: 'Stripe Verified',
      description: 'Secure payments',
    },
    {
      icon: '🛡️',
      label: 'Fraud Protected',
      description: 'Real-time monitoring',
    },
  ];

  const faqs = [
    {
      question: 'Is my payment information safe?',
      answer:
        'Yes. All payments are processed through Stripe, a PCI DSS Level 1 compliant payment processor. Your payment information is encrypted with 256-bit SSL encryption and never stored on our servers.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards (Visa, Mastercard, American Express), digital wallets (Apple Pay, Google Pay), and bank transfers. All payments are processed securely through Stripe.',
    },
    {
      question: 'How quickly will my order be processed?',
      answer:
        'Most orders are processed within seconds after payment confirmation. You will receive an order confirmation email immediately, followed by a shipping notification when your order ships.',
    },
    {
      question: 'What if I have concerns about my payment?',
      answer:
        'Our support team is available 24/7 to address any concerns. Contact us via live chat, email, or phone. We also offer a 30-day money-back guarantee on all purchases.',
    },
    {
      question: 'Do you store my credit card information?',
      answer:
        'No. We do not store credit card information on our servers. All payment data is handled securely by Stripe and deleted after processing. You can optionally save payment methods for faster checkout.',
    },
    {
      question: 'Is checkout mobile-friendly?',
      answer:
        'Yes. Our checkout process is fully optimized for mobile devices. You can complete your purchase securely on any device in seconds.',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-sm font-semibold text-primary tracking-widest">SECURE PAYMENTS</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Your Payment Security is Our Priority
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Shop with confidence. We use industry-leading encryption and fraud protection to keep your payment information safe and secure.
            </p>
            <Button onClick={() => navigate('/')} size="lg" className="bg-primary hover:bg-primary/90">
              Continue Shopping
            </Button>
          </div>
        </div>
      </section>

      {/* Security Badges */}
      <section className="py-16 bg-card/50 border-y border-border">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityBadges.map((badge, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className="font-semibold mb-2">{badge.label}</h3>
                <p className="text-sm text-muted-foreground">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <div className="mb-6">{feature.icon}</div>
                <h2 className="text-2xl font-bold mb-4">{feature.title}</h2>
                <p className="text-muted-foreground mb-6">{feature.description}</p>
                <ul className="space-y-3">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SSL Encryption Details */}
      <section className="py-20 bg-card/30">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-8">
              <Lock className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-3xl font-bold mb-4">256-bit SSL Encryption</h2>
                <p className="text-muted-foreground mb-6">
                  All data transmitted between your browser and our servers is protected using 256-bit SSL encryption, the same standard used by banks and financial institutions worldwide.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  PCI DSS Compliance
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  We maintain PCI DSS Level 1 certification, the highest level of compliance for payment card industry standards.
                </p>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>✓ Annual security audits</li>
                  <li>✓ Vulnerability scanning</li>
                  <li>✓ Secure data transmission</li>
                  <li>✓ Access control policies</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Fraud Protection
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Real-time fraud detection and prevention systems monitor all transactions for suspicious activity.
                </p>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>✓ Machine learning detection</li>
                  <li>✓ 24/7 monitoring</li>
                  <li>✓ Chargeback protection</li>
                  <li>✓ Instant alerts</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>

          <div className="max-w-2xl mx-auto space-y-6">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="font-semibold mb-3 text-lg">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Shop?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Shop with confidence knowing your payment is secure, fast, and protected.
            </p>
            <Button
              onClick={() => navigate('/')}
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              Start Shopping Now
            </Button>
          </div>
        </div>
      </section>

      {/* Support Banner */}
      <section className="py-12 bg-card border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Headphones className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-semibold">Need Help?</h3>
                <p className="text-sm text-muted-foreground">Our support team is available 24/7</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline">Contact Support</Button>
              <Button>Live Chat</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
