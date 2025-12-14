'use client'

import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'
import { Award, Shield, Leaf, Factory, Eye, Heart } from 'lucide-react'

export default function About() {
  const sections = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Our Mission',
      content: 'At SPECXY, we believe that everyone deserves to see the world with clarity and style. Our mission is to create premium eyewear that combines cutting-edge technology with timeless design, making exceptional vision accessible to all.',
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Quality Assurance',
      content: 'Every pair of SPECXY frames undergoes rigorous quality testing. We use only the finest materials and employ precision manufacturing techniques to ensure durability, comfort, and style. Our quality control process includes stress testing, UV protection verification, and frame alignment checks.',
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Material Quality',
      content: 'We source premium materials from trusted suppliers worldwide. Our frames feature lightweight titanium, acetate, and TR90 materials. Our lenses are crafted with advanced coatings including anti-reflective, scratch-resistant, and blue light filtering technologies.',
    },
    {
      icon: <Factory className="w-12 h-12" />,
      title: 'Manufacturing',
      content: 'Our state-of-the-art manufacturing facilities combine traditional craftsmanship with modern technology. Each frame is carefully assembled by skilled artisans who take pride in their work. We maintain strict quality standards throughout the entire production process.',
    },
    {
      icon: <Leaf className="w-12 h-12" />,
      title: 'Sustainability',
      content: 'SPECXY is committed to environmental responsibility. We use recycled materials where possible, minimize waste in our manufacturing process, and partner with organizations that plant trees for every purchase. Our packaging is 100% recyclable, and we\'re continuously working to reduce our carbon footprint.',
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: 'Vision Care',
      content: 'Beyond creating beautiful frames, we\'re dedicated to eye health. We partner with optometrists and eye care professionals to ensure our products meet the highest standards for vision correction and protection. Regular eye exams are essential, and we support initiatives that make eye care accessible.',
    },
  ]
  
  return (
    <div className="min-h-screen bg-accent dark:bg-[#000000]">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-ui-grey-light dark:from-[#121212] to-accent dark:to-[#000000]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-primary dark:text-white mb-6"
          >
            About SPECXY
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl text-primary/70 dark:text-white/70 leading-relaxed"
          >
            Crafting premium eyewear with precision, passion, and purpose. We're more than just frames—we're your vision partners.
          </motion.p>
        </div>
      </section>
      
      {/* Story Sections */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-20">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-12`}
              >
                <div className="flex-shrink-0 w-32 h-32 rounded-full bg-gradient-to-br from-secondary to-highlight flex items-center justify-center text-accent">
                  {section.icon}
                </div>
                <div className="flex-grow">
                  <h2 className="text-3xl font-bold text-primary dark:text-white mb-4">{section.title}</h2>
                  <p className="text-lg text-primary/70 dark:text-white/70 leading-relaxed">{section.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-ui-grey-light dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">Our Core Values</h2>
            <p className="text-lg text-primary/70 dark:text-white/70">The principles that guide everything we do</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Excellence', desc: 'We strive for perfection in every detail' },
              { title: 'Innovation', desc: 'Pushing boundaries in design and technology' },
              { title: 'Integrity', desc: 'Honest, transparent, and ethical in all we do' },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-accent dark:bg-[#121212] p-8 rounded-xl border-2 border-ui-grey dark:border-[#1A1A1A] text-center"
              >
                <h3 className="text-2xl font-bold text-primary dark:text-white mb-3">{value.title}</h3>
                <p className="text-primary/70 dark:text-white/70">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary to-gray-800 text-accent">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4">Join the SPECXY Family</h2>
            <p className="text-xl text-accent/80 mb-8">
              Experience the difference that premium quality and exceptional service can make
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="/products"
                className="px-8 py-3 bg-secondary text-accent rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-300"
              >
                Shop Now
              </a>
              <a
                href="/contact"
                className="px-8 py-3 bg-transparent border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors duration-300"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

