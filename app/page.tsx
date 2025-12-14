'use client'

import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'  // ← ADD THIS
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { ProductCard } from '@/components/ui/ProductCard'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { TestimonialCard } from '@/components/ui/TestimonialCard'
import { BlogCard } from '@/components/ui/BlogCard'
// REMOVE THIS LINE: import Viewer3D from '@/components/Viewer3D'; from '@/components/ui/Viewer3D'
import { Chatbot } from '@/components/ui/Chatbot'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

// ← ADD THIS: Dynamic import for Viewer3D (required for Three.js)
const Viewer3D = dynamic(() => import('@/components/Viewer3D'), {
  ssr: false,
  loading: () => (
    <div className="h-[420px] w-full rounded-2xl bg-slate-100 flex items-center justify-center">
      <p className="text-slate-500">Loading 3D viewer...</p>
    </div>
  ),
})

const featuredProducts = [
  { id: 1, title: 'Classic Aviator', price: 199, originalPrice: 249, rating: 4.5, badge: 'Bestseller', image: '/placeholder.jpg' },
  { id: 2, title: 'Modern Round', price: 179, rating: 4.8, image: '/placeholder.jpg' },
  { id: 3, title: 'Sport Performance', price: 229, rating: 4.6, badge: 'New', image: '/placeholder.jpg' },
  { id: 4, title: 'Designer Square', price: 299, originalPrice: 349, rating: 4.9, image: '/placeholder.jpg' },
  { id: 5, title: 'Minimalist Thin', price: 159, rating: 4.4, image: '/placeholder.jpg' },
  { id: 6, title: 'Bold Cat Eye', price: 189, rating: 4.7, image: '/placeholder.jpg' },
  { id: 7, title: 'Titanium Light', price: 349, rating: 5.0, badge: 'Premium', image: '/placeholder.jpg' },
  { id: 8, title: 'Vintage Retro', price: 169, rating: 4.3, image: '/placeholder.jpg' },
  { id: 9, title: 'Tech Blue Light', price: 149, rating: 4.5, image: '/placeholder.jpg' },
  { id: 10, title: 'Luxury Gold', price: 399, rating: 4.9, badge: 'Limited', image: '/placeholder.jpg' },
]

const categories = [
  {
    title: 'Men',
    description: 'Classic and modern frames designed for the contemporary gentleman',
    count: 124,
  },
  {
    title: 'Women',
    description: 'Trendy and elegant styles that complement your unique personality',
    count: 156,
  },
  {
    title: 'Kids',
    description: 'Durable, safe, and fun frames that kids love to wear',
    count: 48,
  },
  {
    title: 'Blue Light',
    description: 'Protect your eyes from digital screens with our advanced blue light filtering',
    count: 32,
  },
  {
    title: 'Premium',
    description: 'Luxury collection featuring handcrafted frames and premium materials',
    count: 28,
  },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Fashion Designer',
    rating: 5,
    text: 'SPECXY frames are absolutely stunning. The quality is exceptional and they fit perfectly. I get compliments everywhere I go!',
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    rating: 5,
    text: 'As someone who spends 10+ hours a day in front of a screen, the blue light glasses have been a game changer. No more eye strain!',
  },
  {
    name: 'Emma Williams',
    role: 'Marketing Director',
    rating: 5,
    text: 'The premium collection is worth every penny. The craftsmanship is incredible and they feel so comfortable all day long.',
  },
]

const blogPosts = [
  {
    title: 'How to Choose the Perfect Frame for Your Face Shape',
    excerpt: 'Discover the secrets to finding frames that complement your unique facial features and enhance your natural beauty.',
    date: 'March 15, 2024',
  },
  {
    title: 'The Science Behind Blue Light Protection',
    excerpt: 'Learn how blue light affects your eyes and why protection is essential in our digital age.',
    date: 'March 10, 2024',
  },
  {
    title: 'Sustainable Eyewear: Our Commitment to the Planet',
    excerpt: 'Explore how SPECXY is leading the way in sustainable eyewear manufacturing and eco-friendly practices.',
    date: 'March 5, 2024',
  },
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [email, setEmail] = useState('')
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length)
  }
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length)
  }
  
  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    setEmail('')
  }
  
  return (
    <div className="min-h-screen bg-accent dark:bg-[#000000]">
      <Header />
      
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-ui-grey-light dark:from-[#121212] via-accent dark:via-[#000000] to-ui-grey-light dark:to-[#121212]" />
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold text-primary dark:text-white mb-6"
          >
            See the World
            <br />
            <span className="text-secondary">Differently</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl text-primary/70 dark:text-white/70 mb-8 max-w-2xl mx-auto"
          >
            Premium eyewear crafted with precision, style, and innovation. Experience the perfect blend of form and function.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Button size="lg" variant="primary">
              Try 3D Specs
            </Button>
            <Button size="lg" variant="secondary">
              Shop Collection
            </Button>
          </motion.div>
        </div>
      </section>
      
      {/* Category Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">Shop by Category</h2>
            <p className="text-lg text-primary/70 dark:text-white/70">Find the perfect frames for your style</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <CategoryCard {...category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Specs Carousel */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-ui-grey-light dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">Featured Specs</h2>
            <p className="text-lg text-primary/70 dark:text-white/70">Discover our most popular designs</p>
          </motion.div>
          
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
            
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-3 bg-accent rounded-full shadow-lg hover:bg-ui-grey-light transition-colors duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-primary" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-3 bg-accent rounded-full shadow-lg hover:bg-ui-grey-light transition-colors duration-300"
            >
              <ChevronRight className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>
      </section>
      
      {/* 3D Viewer Showcase */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent dark:bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">Try Before You Buy</h2>
            <p className="text-lg text-primary/70 dark:text-white/70">Experience our frames in stunning 3D</p>
          </motion.div>
          
          <div className="max-w-4xl mx-auto">
            {/* ← CHANGED: removed productName prop since new Viewer3D uses modelPath */}
            <Viewer3D />
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-ui-grey-light dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">What Our Customers Say</h2>
            <p className="text-lg text-primary/70 dark:text-white/70">Real reviews from real customers</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Blog Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent dark:bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-center mb-12"
          >
            <div>
              <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">Latest from Our Blog</h2>
              <p className="text-lg text-primary/70 dark:text-white/70">Stay informed about eye health and style</p>
            </div>
            <Button variant="ghost">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <BlogCard {...post} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Newsletter Signup */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary to-highlight">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">Stay in the Loop</h2>
            <p className="text-lg text-primary/70 dark:text-white/70 mb-8">
              Subscribe to our newsletter for exclusive offers, style tips, and new arrivals
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-grow px-6 py-3 rounded-lg border-2 border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <Button type="submit" variant="primary">
                Subscribe
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
      
      <Footer />
      <Chatbot />
    </div>
  )
}