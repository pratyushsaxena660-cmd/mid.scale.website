'use client'

import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { Recommendations } from '@/components/recommendations/Recommendations'
import { CheckCircle, Package, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-12"
          >
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-accent" />
            </div>
            <h1 className="text-4xl font-bold text-primary mb-4">Order Confirmed!</h1>
            <p className="text-xl text-primary/70 mb-2">
              Thank you for your purchase. Your order has been received.
            </p>
            <p className="text-primary/70">Order #ORD-004</p>
          </motion.div>
          
          <div className="bg-accent rounded-xl border-2 border-ui-grey p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <Package className="w-8 h-8 text-secondary mx-auto mb-3" />
                <h3 className="font-semibold text-primary mb-1">Order Processing</h3>
                <p className="text-sm text-primary/70">We'll prepare your order</p>
              </div>
              <div>
                <Package className="w-8 h-8 text-secondary mx-auto mb-3" />
                <h3 className="font-semibold text-primary mb-1">Shipping</h3>
                <p className="text-sm text-primary/70">Expected delivery in 5-7 days</p>
              </div>
              <div>
                <Mail className="w-8 h-8 text-secondary mx-auto mb-3" />
                <h3 className="font-semibold text-primary mb-1">Confirmation Email</h3>
                <p className="text-sm text-primary/70">Sent to your email address</p>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center mb-16">
            <Link href="/dashboard">
              <Button variant="ghost" size="lg">
                View Orders
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="primary" size="lg">
                Continue Shopping
              </Button>
            </Link>
          </div>
          
          {/* Recommendations */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-primary mb-6">You May Also Like</h2>
            <Recommendations />
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

