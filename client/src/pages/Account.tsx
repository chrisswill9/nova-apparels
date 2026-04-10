import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Package, MapPin, LogOut } from 'lucide-react';
import { formatPrice } from '@shared/products';

interface Order {
  id: string;
  date: string;
  total: number;
  status: 'processing' | 'shipped' | 'delivered';
  items: number;
}

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

export default function Account() {
  const { user, logout, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'addresses'>('profile');

  const [orders] = useState<Order[]>([
    {
      id: 'ORD-001',
      date: '2024-03-01',
      total: 125000,
      status: 'delivered',
      items: 3,
    },
    {
      id: 'ORD-002',
      date: '2024-02-15',
      total: 85000,
      status: 'shipped',
      items: 2,
    },
  ]);

  const [wishlist] = useState<WishlistItem[]>([
    {
      id: '1',
      name: 'Premium Cream Trousers',
      price: 45000,
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
  ]);

  const [addresses] = useState([
    {
      id: '1',
      name: 'Home',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'US',
      isDefault: true,
    },
  ]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h1 className="text-3xl font-bold mb-4">Sign In Required</h1>
          <p className="text-muted-foreground mb-6">
            Please sign in to view your account and order history.
          </p>
          <Button size="lg" className="w-full">
            Sign In
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-40">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="text-2xl font-bold">NOVA APPARELS</a>
          <Button
            variant="outline"
            onClick={() => logout()}
            className="gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </nav>

      <div className="container py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">My Account</h1>
            <p className="text-muted-foreground">Welcome, {user?.name || 'Customer'}</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border">
            {['profile', 'orders', 'wishlist', 'addresses'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'profile' && 'Profile'}
                {tab === 'orders' && 'Orders'}
                {tab === 'wishlist' && 'Wishlist'}
                {tab === 'addresses' && 'Addresses'}
              </button>
            ))}
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-semibold text-muted-foreground">First Name</label>
                    <p className="text-lg">{user?.name?.split(' ')[0] || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-muted-foreground">Last Name</label>
                    <p className="text-lg">{user?.name?.split(' ')[1] || 'N/A'}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-muted-foreground">Email</label>
                  <p className="text-lg">{user?.email || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-muted-foreground">Member Since</label>
                  <p className="text-lg">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <Button variant="outline">Edit Profile</Button>
              </div>
            </Card>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <Card className="p-8 text-center">
                  <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No orders yet</p>
                </Card>
              ) : (
                orders.map((order) => (
                  <Card key={order.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{order.id}</h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.date).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.items} item{order.items > 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{formatPrice(order.total)}</p>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === 'delivered'
                              ? 'bg-green-100 text-green-800'
                              : order.status === 'shipped'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div>
              {wishlist.length === 0 ? (
                <Card className="p-8 text-center">
                  <Heart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No items in your wishlist</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {wishlist.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all">
                      <div className="relative h-64 overflow-hidden bg-muted">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2">{item.name}</h3>
                        <p className="text-primary font-semibold mb-3">{formatPrice(item.price)}</p>
                        <Button size="sm" className="w-full">
                          Add to Cart
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              {addresses.map((address) => (
                <Card key={address.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold">{address.name}</h3>
                        <p className="text-muted-foreground">{address.address}</p>
                        <p className="text-muted-foreground">
                          {address.city}, {address.state} {address.zipCode}
                        </p>
                        <p className="text-muted-foreground">{address.country}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {address.isDefault && (
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                          Default
                        </span>
                      )}
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
              <Button>Add New Address</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
