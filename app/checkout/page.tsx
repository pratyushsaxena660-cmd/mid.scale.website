'use client'

import React, { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Dropdown } from '@/components/ui/Dropdown'
import { useRouter } from 'next/navigation'
import { Check, ArrowLeft, ArrowRight, CreditCard, Truck, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

type CheckoutStep = 'address' | 'shipping' | 'payment' | 'review'

export default function CheckoutPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    shippingMethod: '',
    paymentMethod: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCVC: '',
  })
  
  const shippingOptions = [
    { id: 'standard', name: 'Standard Shipping', price: 15, days: '5-7 business days' },
    { id: 'express', name: 'Express Shipping', price: 25, days: '2-3 business days' },
    { id: 'overnight', name: 'Overnight Shipping', price: 45, days: 'Next business day' },
  ]
  
  const paymentMethods = [
    { value: 'card', label: 'Credit/Debit Card' },
    { value: 'paypal', label: 'PayPal' },
    { value: 'apple', label: 'Apple Pay' },
  ]
  
  const handleNext = () => {
    if (currentStep === 'address') setCurrentStep('shipping')
    else if (currentStep === 'shipping') setCurrentStep('payment')
    else if (currentStep === 'payment') setCurrentStep('review')
  }
  
  const handleBack = () => {
    if (currentStep === 'review') setCurrentStep('payment')
    else if (currentStep === 'payment') setCurrentStep('shipping')
    else if (currentStep === 'shipping') setCurrentStep('address')
  }
  
  const handleSubmit = () => {
    router.push('/checkout/success')
  }
  
  const steps = [
    { id: 'address', label: 'Address', icon: MapPin },
    { id: 'shipping', label: 'Shipping', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'review', label: 'Review', icon: Check },
  ]
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const StepIcon = step.icon
                const isActive = steps.findIndex((s) => s.id === currentStep) === index
                const isCompleted = steps.findIndex((s) => s.id === currentStep) > index
                
                return (
                  <React.Fragment key={step.id}>
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          isCompleted
                            ? 'bg-secondary text-accent'
                            : isActive
                            ? 'bg-secondary text-accent'
                            : 'bg-ui-grey-light text-primary/70'
                        } transition-colors duration-300`}
                      >
                        <StepIcon className="w-6 h-6" />
                      </div>
                      <span
                        className={`mt-2 text-sm font-medium ${
                          isActive ? 'text-primary' : 'text-primary/70'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`flex-1 h-1 mx-4 ${
                          isCompleted ? 'bg-secondary' : 'bg-ui-grey'
                        } transition-colors duration-300`}
                      />
                    )}
                  </React.Fragment>
                )
              })}
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              {/* Address Step */}
              {currentStep === 'address' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-accent rounded-xl border-2 border-ui-grey p-8"
                >
                  <h2 className="text-2xl font-bold text-primary mb-6">Shipping Address</h2>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="First Name"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                      <Input
                        label="Last Name"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                    <Input
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <Input
                      label="Phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                    <Input
                      label="Address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Input
                        label="City"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                      />
                      <Input
                        label="State"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        required
                      />
                      <Input
                        label="ZIP Code"
                        value={formData.zip}
                        onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                        required
                      />
                    </div>
                    <Dropdown
                      label="Country"
                      options={[{ value: 'United States', label: 'United States' }]}
                      value={formData.country}
                      onChange={(value) => setFormData({ ...formData, country: value })}
                    />
                  </div>
                </motion.div>
              )}
              
              {/* Shipping Step */}
              {currentStep === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-accent rounded-xl border-2 border-ui-grey p-8"
                >
                  <h2 className="text-2xl font-bold text-primary mb-6">Shipping Options</h2>
                  
                  <div className="space-y-4">
                    {shippingOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setFormData({ ...formData, shippingMethod: option.id })}
                        className={`w-full p-6 rounded-xl border-2 text-left transition-all duration-300 ${
                          formData.shippingMethod === option.id
                            ? 'border-secondary bg-secondary/10'
                            : 'border-ui-grey hover:border-secondary'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-primary mb-1">{option.name}</h3>
                            <p className="text-sm text-primary/70">{option.days}</p>
                          </div>
                          <span className="text-lg font-bold text-primary">${option.price}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {/* Payment Step */}
              {currentStep === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-accent rounded-xl border-2 border-ui-grey p-8"
                >
                  <h2 className="text-2xl font-bold text-primary mb-6">Payment Method</h2>
                  
                  <div className="space-y-6">
                    <Dropdown
                      label="Payment Method"
                      options={paymentMethods}
                      value={formData.paymentMethod}
                      onChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                    />
                    
                    {formData.paymentMethod === 'card' && (
                      <div className="space-y-6">
                        <Input
                          label="Card Number"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          required
                        />
                        <Input
                          label="Cardholder Name"
                          value={formData.cardName}
                          onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                          required
                        />
                        <div className="grid grid-cols-2 gap-6">
                          <Input
                            label="Expiry Date"
                            placeholder="MM/YY"
                            value={formData.cardExpiry}
                            onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                            required
                          />
                          <Input
                            label="CVC"
                            placeholder="123"
                            value={formData.cardCVC}
                            onChange={(e) => setFormData({ ...formData, cardCVC: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
              
              {/* Review Step */}
              {currentStep === 'review' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-accent rounded-xl border-2 border-ui-grey p-8"
                >
                  <h2 className="text-2xl font-bold text-primary mb-6">Review Order</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-primary mb-3">Shipping Address</h3>
                      <div className="bg-ui-grey-light p-4 rounded-lg text-primary/70">
                        <p>{formData.firstName} {formData.lastName}</p>
                        <p>{formData.address}</p>
                        <p>{formData.city}, {formData.state} {formData.zip}</p>
                        <p>{formData.country}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-primary mb-3">Shipping Method</h3>
                      <div className="bg-ui-grey-light p-4 rounded-lg text-primary/70">
                        {shippingOptions.find((o) => o.id === formData.shippingMethod)?.name}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-primary mb-3">Payment Method</h3>
                      <div className="bg-ui-grey-light p-4 rounded-lg text-primary/70">
                        {paymentMethods.find((m) => m.value === formData.paymentMethod)?.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button variant="ghost" onClick={handleBack} disabled={currentStep === 'address'}>
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back
                </Button>
                {currentStep !== 'review' ? (
                  <Button variant="primary" onClick={handleNext}>
                    Continue
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                ) : (
                  <Button variant="primary" size="lg" onClick={handleSubmit}>
                    Place Order
                  </Button>
                )}
              </div>
            </div>
            
            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-accent rounded-xl border-2 border-ui-grey p-6 sticky top-24">
                <h3 className="text-xl font-bold text-primary mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-primary">
                    <span>Subtotal</span>
                    <span className="font-semibold">$547.00</span>
                  </div>
                  <div className="flex justify-between text-primary">
                    <span>Shipping</span>
                    <span className="font-semibold">
                      ${shippingOptions.find((o) => o.id === formData.shippingMethod)?.price || 15}
                    </span>
                  </div>
                  <div className="flex justify-between text-primary">
                    <span>Tax</span>
                    <span className="font-semibold">$54.70</span>
                  </div>
                  <div className="border-t-2 border-ui-grey pt-4 flex justify-between">
                    <span className="text-xl font-bold text-primary">Total</span>
                    <span className="text-2xl font-bold text-primary">$616.70</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

