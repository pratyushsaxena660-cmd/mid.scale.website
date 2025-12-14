'use client'

import React, { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { LanguageSelector } from '@/components/ui/LanguageSelector'
import { CurrencyDropdown } from '@/components/ui/CurrencyDropdown'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'

const translations = {
  en: {
    title: 'Multi-Language & Multi-Currency System',
    subtitle: 'Experience SPECXY in your preferred language and currency',
    language: 'Language',
    currency: 'Currency',
    preview: 'Text Preview',
    sample: {
      heading: 'Welcome to SPECXY',
      description: 'Premium eyewear crafted with precision, style, and innovation. Experience the perfect blend of form and function.',
      cta: 'Shop Now',
    },
  },
  hi: {
    title: 'मल्टी-भाषा और मल्टी-मुद्रा प्रणाली',
    subtitle: 'अपनी पसंदीदा भाषा और मुद्रा में SPECXY का अनुभव करें',
    language: 'भाषा',
    currency: 'मुद्रा',
    preview: 'टेक्स्ट पूर्वावलोकन',
    sample: {
      heading: 'SPECXY में आपका स्वागत है',
      description: 'सटीकता, शैली और नवाचार के साथ तैयार प्रीमियम आईवियर। फॉर्म और फंक्शन का सही मिश्रण अनुभव करें।',
      cta: 'अभी खरीदें',
    },
  },
  ar: {
    title: 'نظام متعدد اللغات والعملات',
    subtitle: 'اختبر SPECXY بلغتك وعملتك المفضلة',
    language: 'اللغة',
    currency: 'العملة',
    preview: 'معاينة النص',
    sample: {
      heading: 'مرحباً بك في SPECXY',
      description: 'نظارات فاخرة مصنوعة بدقة وأناقة وابتكار. اختبر المزيج المثالي بين الشكل والوظيفة.',
      cta: 'تسوق الآن',
    },
  },
}

const currencies = {
  USD: { symbol: '$', name: 'US Dollar', rate: 1 },
  EUR: { symbol: '€', name: 'Euro', rate: 0.92 },
  GBP: { symbol: '£', name: 'British Pound', rate: 0.79 },
  INR: { symbol: '₹', name: 'Indian Rupee', rate: 83.12 },
  AED: { symbol: 'د.إ', name: 'UAE Dirham', rate: 3.67 },
  SAR: { symbol: '﷼', name: 'Saudi Riyal', rate: 3.75 },
}

export default function LanguageCurrencyPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi' | 'ar'>('en')
  const [selectedCurrency, setSelectedCurrency] = useState('USD')
  
  const t = translations[selectedLanguage]
  const currency = currencies[selectedCurrency as keyof typeof currencies]
  const samplePrice = 199
  const convertedPrice = (samplePrice * currency.rate).toFixed(2)
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-primary mb-4">{t.title}</h1>
            <p className="text-xl text-primary/70">{t.subtitle}</p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Language Selector */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-accent rounded-xl border-2 border-ui-grey p-8"
            >
              <h2 className="text-2xl font-bold text-primary mb-6">{t.language}</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Select Language</label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setSelectedLanguage('en')}
                      className={`flex-1 px-6 py-4 rounded-lg border-2 transition-all duration-300 ${
                        selectedLanguage === 'en'
                          ? 'border-secondary bg-secondary/10 text-secondary font-semibold'
                          : 'border-ui-grey text-primary hover:border-secondary'
                      }`}
                    >
                      🇺🇸 English
                    </button>
                    <button
                      onClick={() => setSelectedLanguage('hi')}
                      className={`flex-1 px-6 py-4 rounded-lg border-2 transition-all duration-300 ${
                        selectedLanguage === 'hi'
                          ? 'border-secondary bg-secondary/10 text-secondary font-semibold'
                          : 'border-ui-grey text-primary hover:border-secondary'
                      }`}
                    >
                      🇮🇳 हिंदी
                    </button>
                    <button
                      onClick={() => setSelectedLanguage('ar')}
                      className={`flex-1 px-6 py-4 rounded-lg border-2 transition-all duration-300 ${
                        selectedLanguage === 'ar'
                          ? 'border-secondary bg-secondary/10 text-secondary font-semibold'
                          : 'border-ui-grey text-primary hover:border-secondary'
                      }`}
                    >
                      🇸🇦 العربية
                    </button>
                  </div>
                </div>
                
                <LanguageSelector />
              </div>
            </motion.div>
            
            {/* Currency Selector */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-accent rounded-xl border-2 border-ui-grey p-8"
            >
              <h2 className="text-2xl font-bold text-primary mb-6">{t.currency}</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Select Currency</label>
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(currencies).map(([code, info]) => (
                      <button
                        key={code}
                        onClick={() => setSelectedCurrency(code)}
                        className={`px-4 py-3 rounded-lg border-2 transition-all duration-300 text-sm ${
                          selectedCurrency === code
                            ? 'border-secondary bg-secondary/10 text-secondary font-semibold'
                            : 'border-ui-grey text-primary hover:border-secondary'
                        }`}
                      >
                        <div className="font-semibold">{code}</div>
                        <div className="text-xs opacity-70">{info.symbol}</div>
                      </button>
                    ))}
                  </div>
                </div>
                
                <CurrencyDropdown />
              </div>
              
              <div className="bg-ui-grey-light p-4 rounded-lg">
                <p className="text-sm text-primary/70 mb-2">Price Conversion Example:</p>
                <div className="flex items-center justify-between">
                  <span className="text-primary">Sample Product</span>
                  <span className="text-2xl font-bold text-primary">
                    {currency.symbol}{convertedPrice}
                  </span>
                </div>
                <p className="text-xs text-primary/50 mt-2">
                  (${samplePrice} USD × {currency.rate} = {currency.symbol}{convertedPrice})
                </p>
              </div>
            </motion.div>
          </div>
          
          {/* Text Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-secondary to-highlight rounded-xl p-12 text-center"
            dir={selectedLanguage === 'ar' ? 'rtl' : 'ltr'}
          >
            <h2 className="text-3xl font-bold text-primary mb-4">{t.preview}</h2>
            <h3 className="text-4xl font-bold text-primary mb-6">{t.sample.heading}</h3>
            <p className="text-xl text-primary/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              {t.sample.description}
            </p>
            <Button variant="primary" size="lg">
              {t.sample.cta}
            </Button>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

