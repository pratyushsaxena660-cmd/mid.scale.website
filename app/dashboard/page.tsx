'use client'

import React, { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { EnhancedProductCard } from '@/components/ui/EnhancedProductCard'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageSelector } from '@/components/ui/LanguageSelector'
import { CurrencyDropdown } from '@/components/ui/CurrencyDropdown'
import { products } from '@/lib/products'
import {
  User,
  Heart,
  Package,
  GitCompare,
  Clock,
  MapPin,
  CreditCard,
  Bell,
  Settings,
  Edit,
  Plus,
  Trash2,
  Check,
  X,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

type DashboardTab = 'profile' | 'wishlist' | 'orders' | 'compare' | 'recent' | 'addresses' | 'payments' | 'notifications'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('profile')
  const [wishlist, setWishlist] = useState<string[]>(['m-001', 'w-004', 'u-003'])
  const [compareList, setCompareList] = useState<string[]>(['m-001', 'w-004'])
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(['m-002', 'm-007', 'bl-001'])
  const [isEditing, setIsEditing] = useState(false)
  
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id))
  const compareProducts = products.filter((p) => compareList.includes(p.id))
  const recentProducts = products.filter((p) => recentlyViewed.includes(p.id))
  
  const orders = [
    {
      id: 'ORD-001',
      date: '2024-03-15',
      status: 'delivered',
      items: 2,
      total: 378,
      tracking: [
        { status: 'ordered', date: '2024-03-15', completed: true },
        { status: 'processing', date: '2024-03-16', completed: true },
        { status: 'shipped', date: '2024-03-18', completed: true },
        { status: 'delivered', date: '2024-03-20', completed: true },
      ],
    },
    {
      id: 'ORD-002',
      date: '2024-03-20',
      status: 'shipped',
      items: 1,
      total: 199,
      tracking: [
        { status: 'ordered', date: '2024-03-20', completed: true },
        { status: 'processing', date: '2024-03-21', completed: true },
        { status: 'shipped', date: '2024-03-22', completed: true },
        { status: 'delivered', date: '2024-03-24', completed: false },
      ],
    },
    {
      id: 'ORD-003',
      date: '2024-03-25',
      status: 'processing',
      items: 3,
      total: 547,
      tracking: [
        { status: 'ordered', date: '2024-03-25', completed: true },
        { status: 'processing', date: '2024-03-26', completed: true },
        { status: 'shipped', date: '2024-03-28', completed: false },
        { status: 'delivered', date: '2024-03-30', completed: false },
      ],
    },
  ]
  
  const addresses = [
    {
      id: '1',
      name: 'John Doe',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'United States',
      phone: '+1 (234) 567-890',
      isDefault: true,
    },
    {
      id: '2',
      name: 'John Doe',
      street: '456 Office Plaza',
      city: 'New York',
      state: 'NY',
      zip: '10002',
      country: 'United States',
      phone: '+1 (234) 567-891',
      isDefault: false,
    },
  ]
  
  const paymentMethods = [
    {
      id: '1',
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      expiry: '12/25',
      isDefault: true,
    },
    {
      id: '2',
      type: 'card',
      last4: '8888',
      brand: 'Mastercard',
      expiry: '06/26',
      isDefault: false,
    },
  ]
  
  const notifications = [
    { id: '1', title: 'Order Shipped', message: 'Your order ORD-002 has been shipped', time: '2 hours ago', read: false },
    { id: '2', title: 'New Arrival', message: 'Check out our new collection', time: '1 day ago', read: false },
    { id: '3', title: 'Sale Alert', message: 'Up to 30% off on selected items', time: '2 days ago', read: true },
  ]
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-8">My Dashboard</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-ui-grey-light rounded-xl p-6 space-y-4 sticky top-24">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'profile'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'wishlist'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  <span>Wishlist ({wishlist.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'orders'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <Package className="w-5 h-5" />
                  <span>Orders ({orders.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('compare')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'compare'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <GitCompare className="w-5 h-5" />
                  <span>Compare ({compareList.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('recent')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'recent'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <Clock className="w-5 h-5" />
                  <span>Recently Viewed</span>
                </button>
                <button
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'addresses'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <MapPin className="w-5 h-5" />
                  <span>Addresses</span>
                </button>
                <button
                  onClick={() => setActiveTab('payments')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'payments'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Payment Methods</span>
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-300 ${
                    activeTab === 'notifications'
                      ? 'bg-secondary text-accent'
                      : 'bg-accent text-primary hover:bg-ui-grey-light'
                  }`}
                >
                  <Bell className="w-5 h-5" />
                  <span>Notifications ({notifications.filter(n => !n.read).length})</span>
                </button>
                
                <div className="pt-4 border-t-2 border-ui-grey space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-primary/70">Dark Mode</span>
                    <ThemeToggle />
                  </div>
                  <div>
                    <span className="text-sm text-primary/70 mb-2 block">Language</span>
                    <LanguageSelector />
                  </div>
                  <div>
                    <span className="text-sm text-primary/70 mb-2 block">Currency</span>
                    <CurrencyDropdown />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-accent rounded-xl border-2 border-ui-grey p-8"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-primary">Profile Details</h2>
                    <Button
                      variant={isEditing ? 'secondary' : 'ghost'}
                      onClick={() => setIsEditing(!isEditing)}
                    >
                      {isEditing ? <Check className="w-5 h-5 mr-2" /> : <Edit className="w-5 h-5 mr-2" />}
                      {isEditing ? 'Save' : 'Edit'}
                    </Button>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-accent text-3xl font-bold">
                        JD
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-primary">John Doe</h3>
                        <p className="text-primary/70">john.doe@example.com</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="First Name" defaultValue="John" disabled={!isEditing} />
                      <Input label="Last Name" defaultValue="Doe" disabled={!isEditing} />
                      <Input label="Email" type="email" defaultValue="john.doe@example.com" disabled={!isEditing} />
                      <Input label="Phone" type="tel" defaultValue="+1 (234) 567-890" disabled={!isEditing} />
                      <Input label="Date of Birth" type="date" defaultValue="1990-01-01" disabled={!isEditing} />
                      <Input label="Gender" defaultValue="Male" disabled={!isEditing} />
                    </div>
                  </div>
                </motion.div>
              )}
              
              {/* Wishlist Tab */}
              {activeTab === 'wishlist' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-primary mb-2">Saved Glasses</h2>
                    <p className="text-primary/70">{wishlist.length} items in your wishlist</p>
                  </div>
                  
                  {wishlistProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {wishlistProducts.map((product) => (
                        <EnhancedProductCard
                          key={product.id}
                          product={product}
                          isInWishlist={true}
                          onWishlistToggle={(id: string) => setWishlist((prev) => prev.filter((p) => p !== id))}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-ui-grey-light rounded-xl p-12 text-center">
                      <Heart className="w-16 h-16 text-ui-grey mx-auto mb-4" />
                      <p className="text-xl text-primary/70 mb-4">Your wishlist is empty</p>
                      <Link href="/products">
                        <Button variant="primary">Browse Products</Button>
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}
              
              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-primary mb-2">Orders & Tracking</h2>
                    <p className="text-primary/70">Track your orders and view order history</p>
                  </div>
                  
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-accent rounded-xl border-2 border-ui-grey p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-primary">Order {order.id}</h3>
                            <p className="text-sm text-primary/70">Placed on {order.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-primary">${order.total}</p>
                            <span className={`text-sm px-3 py-1 rounded-full ${
                              order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                              order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <p className="text-sm text-primary/70 mb-3">{order.items} item(s)</p>
                          <div className="flex items-center gap-4">
                            {order.tracking.map((step, index) => (
                              <React.Fragment key={step.status}>
                                <div className="flex flex-col items-center">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                    step.completed ? 'bg-secondary text-accent' : 'bg-ui-grey text-primary/70'
                                  }`}>
                                    {step.completed ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                                  </div>
                                  <span className="text-xs text-primary/70 mt-1 capitalize">{step.status}</span>
                                  <span className="text-xs text-primary/50">{step.date}</span>
                                </div>
                                {index < order.tracking.length - 1 && (
                                  <div className={`flex-1 h-1 ${
                                    step.completed ? 'bg-secondary' : 'bg-ui-grey'
                                  }`} />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                        
                        <Button variant="ghost" size="sm">View Details</Button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {/* Compare Tab */}
              {activeTab === 'compare' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-2">Compare List</h2>
                      <p className="text-primary/70">{compareList.length} products to compare</p>
                    </div>
                    <Link href="/compare">
                      <Button variant="primary">View Comparison</Button>
                    </Link>
                  </div>
                  
                  {compareProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {compareProducts.map((product) => (
                        <EnhancedProductCard
                          key={product.id}
                          product={product}
                          isInCompare={true}
                          onCompareToggle={(id) => setCompareList((prev) => prev.filter((p) => p !== id))}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-ui-grey-light rounded-xl p-12 text-center">
                      <GitCompare className="w-16 h-16 text-ui-grey mx-auto mb-4" />
                      <p className="text-xl text-primary/70 mb-4">No products to compare</p>
                      <Link href="/products">
                        <Button variant="primary">Browse Products</Button>
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}
              
              {/* Recently Viewed Tab */}
              {activeTab === 'recent' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-primary mb-2">Recently Viewed</h2>
                    <p className="text-primary/70">Products you've recently browsed</p>
                  </div>
                  
                  {recentProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {recentProducts.map((product) => (
                        <EnhancedProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-ui-grey-light rounded-xl p-12 text-center">
                      <Clock className="w-16 h-16 text-ui-grey mx-auto mb-4" />
                      <p className="text-xl text-primary/70 mb-4">No recently viewed products</p>
                      <Link href="/products">
                        <Button variant="primary">Browse Products</Button>
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}
              
              {/* Addresses Tab */}
              {activeTab === 'addresses' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-2">Saved Addresses</h2>
                      <p className="text-primary/70">Manage your delivery addresses</p>
                    </div>
                    <Button variant="primary">
                      <Plus className="w-5 h-5 mr-2" />
                      Add Address
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {addresses.map((address) => (
                      <div key={address.id} className="bg-accent rounded-xl border-2 border-ui-grey p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-primary mb-2">{address.name}</h3>
                            <p className="text-primary/70 text-sm">
                              {address.street}<br />
                              {address.city}, {address.state} {address.zip}<br />
                              {address.country}
                            </p>
                            <p className="text-primary/70 text-sm mt-2">{address.phone}</p>
                          </div>
                          {address.isDefault && (
                            <span className="px-3 py-1 bg-secondary text-accent text-xs rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {/* Payment Methods Tab */}
              {activeTab === 'payments' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-2">Payment Methods</h2>
                      <p className="text-primary/70">Manage your payment options</p>
                    </div>
                    <Button variant="primary">
                      <Plus className="w-5 h-5 mr-2" />
                      Add Payment Method
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="bg-accent rounded-xl border-2 border-ui-grey p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-8 bg-secondary rounded flex items-center justify-center text-accent font-bold">
                              {method.brand.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-primary">
                                {method.brand} •••• {method.last4}
                              </p>
                              <p className="text-sm text-primary/70">Expires {method.expiry}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            {method.isDefault && (
                              <span className="px-3 py-1 bg-secondary text-accent text-xs rounded-full">
                                Default
                              </span>
                            )}
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-primary mb-2">Notification Center</h2>
                    <p className="text-primary/70">Stay updated with your orders and offers</p>
                  </div>
                  
                  <div className="space-y-4">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`bg-accent rounded-xl border-2 ${
                          notification.read ? 'border-ui-grey' : 'border-secondary'
                        } p-6`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-primary mb-1">{notification.title}</h3>
                            <p className="text-primary/70 mb-2">{notification.message}</p>
                            <p className="text-sm text-primary/50">{notification.time}</p>
                          </div>
                          {!notification.read && (
                            <div className="w-3 h-3 bg-secondary rounded-full" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

