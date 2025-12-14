'use client'

import React, { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { products } from '@/lib/products'
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { productId: 'm-001', quantity: 2, selectedColor: 'Black', selectedLens: 'Blue Light' },
    { productId: 'w-004', quantity: 1, selectedColor: 'Tortoise', selectedLens: 'Clear' },
    { productId: 'bl-001', quantity: 1, selectedColor: 'Blue', selectedLens: 'Blue Light' },
  ])
  
  const cartProducts = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId)
    return product ? { ...product, ...item } : null
  }).filter(Boolean) as any[]
  
  const subtotal = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 15
  const tax = subtotal * 0.1
  const total = subtotal + shipping + tax
  
  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.productId !== productId))
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, quantity: newQuantity } : item
        )
      )
    }
  }
  
  const removeItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId))
  }
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-8">Shopping Cart</h1>
          
          {cartProducts.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartProducts.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-accent rounded-xl border-2 border-ui-grey p-6"
                  >
                    <div className="flex gap-6">
                      <div className="w-32 h-32 bg-ui-grey-light rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-5xl">👓</span>
                      </div>
                      
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-primary mb-2">{item.name}</h3>
                            <div className="space-y-1 text-sm text-primary/70">
                              <p>Color: <span className="text-primary font-medium">{item.selectedColor}</span></p>
                              <p>Lens: <span className="text-primary font-medium">{item.selectedLens}</span></p>
                              <p>Frame: <span className="text-primary font-medium">{item.frameMaterial}</span></p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 hover:bg-ui-grey-light rounded-lg transition-colors duration-300"
                          >
                            <Trash2 className="w-5 h-5 text-primary" />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-10 h-10 border-2 border-ui-grey rounded-lg hover:border-secondary transition-colors duration-300 flex items-center justify-center"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="text-lg font-semibold text-primary w-12 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-10 h-10 border-2 border-ui-grey rounded-lg hover:border-secondary transition-colors duration-300 flex items-center justify-center"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-sm text-primary/70">${item.price} each</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                <div className="bg-ui-grey-light rounded-xl p-6">
                  <h3 className="font-semibold text-primary mb-4">Continue Shopping</h3>
                  <Link href="/products">
                    <Button variant="ghost" className="w-full">
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Browse More Products
                    </Button>
                  </Link>
                </div>
              </div>
              
              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-accent rounded-xl border-2 border-ui-grey p-6 sticky top-24">
                  <h2 className="text-2xl font-bold text-primary mb-6">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-primary">
                      <span>Subtotal</span>
                      <span className="font-semibold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-primary">
                      <span>Shipping</span>
                      <span className="font-semibold">${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-primary">
                      <span>Tax</span>
                      <span className="font-semibold">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t-2 border-ui-grey pt-4 flex justify-between">
                      <span className="text-xl font-bold text-primary">Total</span>
                      <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <Link href="/checkout">
                    <Button variant="primary" size="lg" className="w-full mb-4">
                      Proceed to Checkout
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  
                  <p className="text-xs text-primary/70 text-center">
                    Free shipping on orders over $200
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-ui-grey-light rounded-xl p-12 text-center">
              <ShoppingCart className="w-16 h-16 text-ui-grey mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-primary mb-2">Your cart is empty</h2>
              <p className="text-primary/70 mb-6">Add some products to get started</p>
              <Link href="/products">
                <Button variant="primary" size="lg">
                  Browse Products
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

