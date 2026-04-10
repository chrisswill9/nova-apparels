# Nova Apparels - Luxury Menswear E-Commerce Platform

A premium, full-stack e-commerce platform built with modern web technologies, featuring a luxury menswear collection with advanced product management, secure payments, and comprehensive customer engagement tools.

## 🎯 Project Overview

Nova Apparels is a sophisticated e-commerce solution designed for luxury fashion brands. Built with React 19, Express 4, and tRPC, it provides a seamless shopping experience with advanced features including:

- **Premium Product Catalog** - 16+ luxury menswear items with color variants
- **Secure Payment Processing** - Stripe integration with 256-bit SSL encryption
- **Advanced Product Features** - Size fit guides, customer reviews, product filtering
- **Email Notifications** - Automated appointment confirmations and order updates
- **Responsive Design** - Luxury minimalist aesthetic across all devices
- **Cinematic Animations** - Smooth scroll reveals and product entrance effects
- **Cart Management** - Persistent cart with localStorage synchronization
- **Authentication** - Manus OAuth integration for user management

## 🚀 Quick Start

### Prerequisites

- Node.js 22.13.0 or higher
- pnpm 9.0.0 or higher
- MySQL/TiDB database
- Stripe account (test or production)
- Gmail account for email notifications

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/rolenewjob-rgb/noveapparels.git
cd noveapparels
```

2. **Install dependencies:**
```bash
pnpm install
```

3. **Set up environment variables:**
Create a `.env` file in the root directory with the following variables:

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3306/nova_apparels

# Authentication
JWT_SECRET=your-secret-key-here
VITE_APP_ID=your-manus-app-id
OAUTH_SERVER_URL=https://oauth.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Stripe
STRIPE_SECRET_KEY=sk_test_your_key_here
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Email Service
EMAIL_USER=novaapparel10@gmail.com
EMAIL_PASSWORD=your-app-password-here

# Owner Information
OWNER_NAME=Nova Apparels
OWNER_OPEN_ID=your-owner-id

# Manus Built-in APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im

# Analytics
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=your-website-id

# Branding
VITE_APP_TITLE=Nova Apparels
VITE_APP_LOGO=https://your-logo-url.com/logo.png
```

4. **Set up the database:**
```bash
pnpm db:push
```

5. **Start the development server:**
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
nova-apparels/
├── client/                    # React frontend
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable UI components
│   │   ├── contexts/         # React contexts (Cart, Theme)
│   │   ├── hooks/            # Custom hooks
│   │   ├── lib/              # Utilities and helpers
│   │   ├── App.tsx           # Main app component
│   │   └── index.css         # Global styles
│   └── public/               # Static assets
├── server/                    # Express backend
│   ├── _core/                # Core infrastructure
│   ├── routers.ts            # tRPC procedure definitions
│   ├── db.ts                 # Database queries
│   ├── appointmentRouter.ts  # Appointment API
│   └── storage.ts            # S3 file storage
├── shared/                    # Shared types and constants
│   ├── ecommerceProducts.ts  # Product catalog
│   ├── productColorVariants.ts # Color variants
│   ├── sizeFitGuides.ts      # Size information
│   └── reviewsSystem.ts      # Review data
├── drizzle/                   # Database schema
│   ├── schema.ts             # Table definitions
│   └── migrations/           # Database migrations
├── vitest.config.ts          # Test configuration
└── package.json              # Dependencies
```

## 🛠️ Development

### Available Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Run tests
pnpm test

# Format code
pnpm format

# Database operations
pnpm db:push        # Generate and apply migrations
```

### Key Technologies

- **Frontend:** React 19, Tailwind CSS 4, shadcn/ui
- **Backend:** Express 4, tRPC 11, Drizzle ORM
- **Database:** MySQL/TiDB
- **Payment:** Stripe
- **Email:** Nodemailer
- **Testing:** Vitest
- **Build:** Vite, esbuild

## 🛍️ Features

### Product Management

- **16+ Luxury Items** with detailed descriptions and specifications
- **Color Variants** - Each product supports multiple colors (Cream, Charcoal, Navy, Brown)
- **Size Options** - XS to L sizes with detailed fit guides
- **Product Images** - High-quality product photography
- **Material Information** - Premium fabric details and care instructions

### Shopping Experience

- **Advanced Filtering** - Filter by color, size, price, and material
- **Product Reviews** - 5-star rating system with color-specific filtering
- **Size Fit Guides** - Detailed measurements and fit descriptions
- **Color Swatches** - Instant image updates when selecting colors
- **Persistent Cart** - Cart data saved in localStorage
- **Smooth Animations** - Scroll reveals and product entrance effects

### Checkout & Payment

- **Secure Stripe Integration** - PCI DSS Level 1 compliant
- **256-bit SSL Encryption** - Industry-standard security
- **Multiple Payment Methods** - Credit cards, digital wallets
- **Order Confirmation** - Email receipts and tracking information
- **Secure Payment Page** - Detailed security information for customers

### Customer Engagement

- **Appointment Booking** - Integrated calendar for scheduling
- **Email Notifications** - Automated confirmations to novaapparel10@gmail.com
- **Customer Support** - 24/7 support information
- **Premium Showroom** - Luxury boutique showcase section
- **Styling Guides** - Editorial content and lookbooks

### Admin Features

- **Product Management** - Add, edit, delete products
- **Order Tracking** - Monitor customer orders
- **Email Integration** - Automated customer communications
- **Analytics** - Track sales and customer behavior

## 🔒 Security

- **SSL/TLS Encryption** - 256-bit encryption for all data in transit
- **PCI DSS Compliance** - Stripe handles payment data securely
- **JWT Authentication** - Secure session management
- **CORS Protection** - Cross-origin request validation
- **Input Validation** - Server-side data validation
- **Environment Variables** - Sensitive data protected

## 📧 Email Configuration

The application uses Gmail SMTP for sending appointment confirmations and order updates. To set up:

1. Enable 2-factor authentication on your Gmail account
2. Generate an [App Password](https://myaccount.google.com/apppasswords)
3. Add `EMAIL_USER` and `EMAIL_PASSWORD` to your `.env` file
4. Emails will be sent to `novaapparel10@gmail.com`

## 💳 Stripe Setup

1. Create a [Stripe account](https://stripe.com)
2. Get your API keys from the Stripe Dashboard
3. Add `STRIPE_SECRET_KEY` and `VITE_STRIPE_PUBLISHABLE_KEY` to `.env`
4. Set up webhook at `/api/stripe/webhook` for payment events
5. Test with card number `4242 4242 4242 4242`

## 🚀 Deployment

### Deploy to Manus

The project is pre-configured for Manus deployment:

1. Create a checkpoint via the Management UI
2. Click the "Publish" button
3. Configure custom domain if desired
4. Application will be live at your domain

### Deploy to Other Platforms

The project can be deployed to any Node.js hosting platform:

```bash
# Build the application
pnpm build

# Output will be in:
# - dist/           (frontend)
# - dist/index.mjs  (server)
```

**Environment Variables Required:**
- All variables from `.env` file
- Database connection string
- Stripe keys
- Email credentials
- OAuth configuration

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY . .

RUN pnpm build

EXPOSE 3000

CMD ["node", "dist/index.mjs"]
```

Build and run:

```bash
docker build -t nova-apparels .
docker run -p 3000:3000 --env-file .env nova-apparels
```

## 📊 Database Schema

### Key Tables

**users**
- id, email, name, role, created_at

**products**
- id, name, description, price, category, image_url

**cart_items**
- id, user_id, product_id, color, size, quantity, price

**orders**
- id, user_id, total_amount, status, created_at

**reviews**
- id, product_id, user_id, rating, comment, color, verified_purchase

**appointments**
- id, user_id, date, time, service, notes, status

## 🧪 Testing

Run the test suite:

```bash
pnpm test
```

Current test coverage includes:
- Cart context functionality
- Color variant selection
- Image zoom component
- Authentication flows

## 📖 API Documentation

### tRPC Procedures

The application uses tRPC for type-safe API calls. Key procedures:

**Products**
- `products.getAll()` - Get all products
- `products.getById(id)` - Get product details
- `products.getByCategory(category)` - Filter by category

**Cart**
- `cart.addItem(item)` - Add item to cart
- `cart.removeItem(id)` - Remove item from cart
- `cart.updateQuantity(id, qty)` - Update item quantity
- `cart.getCart()` - Get current cart

**Appointments**
- `appointments.book(data)` - Book an appointment
- `appointments.getMyAppointments()` - Get user's appointments

**Reviews**
- `reviews.create(data)` - Submit a review
- `reviews.getByProduct(productId)` - Get product reviews

## 🎨 Customization

### Styling

Global styles are in `client/src/index.css`. Key customizations:

- **Colors** - Modify CSS variables in `:root`
- **Fonts** - Update Google Fonts import
- **Spacing** - Adjust Tailwind scale
- **Shadows** - Customize shadow utilities

### Product Catalog

Edit `shared/ecommerceProducts.ts` to:
- Add new products
- Modify prices and descriptions
- Update product categories
- Add new features

### Email Templates

Customize email templates in `server/_core/emailService.ts` to match your brand.

## 🐛 Troubleshooting

### Common Issues

**"Cart is empty at checkout"**
- Check localStorage key: `nova-apparels-cart`
- Verify cart context is properly initialized
- Clear browser cache and try again

**"Payment fails"**
- Verify Stripe keys are correct
- Check webhook configuration
- Ensure test card is used in test mode

**"Emails not sending"**
- Verify Gmail App Password is correct
- Check EMAIL_USER and EMAIL_PASSWORD in .env
- Enable "Less secure app access" if needed

**"Database connection error"**
- Verify DATABASE_URL is correct
- Check database server is running
- Run `pnpm db:push` to initialize schema

## 📞 Support

For issues or questions:

1. Check the [Issues](https://github.com/rolenewjob-rgb/noveapparels/issues) page
2. Review the [Discussions](https://github.com/rolenewjob-rgb/noveapparels/discussions)
3. Contact support at novaapparel10@gmail.com

## 📄 License

This project is proprietary software. All rights reserved.

## 🙏 Acknowledgments

Built with modern web technologies:
- React 19 for UI
- Tailwind CSS 4 for styling
- tRPC for type-safe APIs
- Stripe for payments
- Drizzle ORM for database management

---

**Live Demo:** https://novamenswear-wntaclqu.manus.space

**Repository:** https://github.com/rolenewjob-rgb/noveapparels

**Last Updated:** April 2026
