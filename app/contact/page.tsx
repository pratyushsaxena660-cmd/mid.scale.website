'use client'

import React, { useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Chatbot } from '@/components/ui/Chatbot'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setIsModalOpen(true)
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }
  
  const stores = [
    {
      name: 'Downtown Flagship',
      address: '123 Optical Street, Vision City, VC 12345',
      phone: '+1 (234) 567-8901',
      hours: 'Mon-Sat: 9AM-8PM, Sun: 11AM-6PM',
    },
    {
      name: 'Mall Location',
      address: '456 Fashion Avenue, Shopping District, VC 12346',
      phone: '+1 (234) 567-8902',
      hours: 'Mon-Sun: 10AM-9PM',
    },
    {
      name: 'Airport Terminal',
      address: '789 Travel Plaza, Airport Blvd, VC 12347',
      phone: '+1 (234) 567-8903',
      hours: 'Daily: 6AM-11PM',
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
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl text-primary/70 dark:text-white/70"
          >
            We're here to help. Reach out to us with any questions, concerns, or feedback.
          </motion.p>
        </div>
      </section>
      
      {/* Contact Form & Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-primary dark:text-white mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <Input
                  label="Phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                <div>
                  <label className="block text-sm font-medium text-primary dark:text-white mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-ui-grey dark:border-[#1A1A1A] dark:bg-[#1A1A1A] dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="product">Product Question</option>
                    <option value="order">Order Support</option>
                    <option value="warranty">Warranty Claim</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary dark:text-white mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-ui-grey dark:border-[#1A1A1A] dark:bg-[#1A1A1A] dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  <Send className="w-5 h-5 mr-2 inline" />
                  Send Message
                </Button>
              </form>
            </motion.div>
            
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-primary dark:text-white mb-6">Contact Information</h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4 p-6 bg-ui-grey-light dark:bg-[#121212] rounded-xl">
                  <div className="p-3 bg-secondary rounded-lg">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary dark:text-white mb-1">Address</h3>
                    <p className="text-primary/70 dark:text-white/70">
                     123 Optical Street<br />
                      Vision City, VC 12345<br />
                      United States
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-6 bg-ui-grey-light dark:bg-[#121212] rounded-xl">
                  <div className="p-3 bg-secondary rounded-lg">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary dark:text-white mb-1">Phone</h3>
                    <p className="text-primary/70 dark:text-white/70">
                      <a href="tel:+1234567890" className="hover:text-secondary transition-colors duration-300">
                        +1 (234) 567-890
                      </a>
                    </p>
                    <p className="text-sm text-primary/60 dark:text-white/60 mt-1">Mon-Fri: 9AM-6PM EST</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-6 bg-ui-grey-light dark:bg-[#121212] rounded-xl">
                  <div className="p-3 bg-secondary rounded-lg">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary dark:text-white mb-1">Email</h3>
                    <p className="text-primary/70 dark:text-white/70">
                      <a href="mailto:info@spexy.com" className="hover:text-secondary transition-colors duration-300">
                        info@spexy.com
                      </a>
                    </p>
                    <p className="text-sm text-primary/60 dark:text-white/60 mt-1">We respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-6 bg-ui-grey-light dark:bg-[#121212] rounded-xl">
                  <div className="p-3 bg-secondary rounded-lg">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary dark:text-white mb-1">Business Hours</h3>
                    <p className="text-primary/70 dark:text-white/70">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Store Locations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-ui-grey-light dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary dark:text-white mb-4">Visit Our Stores</h2>
            <p className="text-lg text-primary/70 dark:text-white/70">Experience SPECXY in person at one of our locations</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stores.map((store, index) => (
              <motion.div
                key={store.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-accent p-6 rounded-xl border-2 border-ui-grey hover:border-secondary transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-primary dark:text-white mb-4">{store.name}</h3>
                <div className="space-y-3 text-primary/70 dark:text-white/70">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <p>{store.address}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5 flex-shrink-0" />
                    <a href={`tel:${store.phone}`} className="hover:text-secondary transition-colors duration-300">
                      {store.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <p>{store.hours}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="mt-4 w-full">
                  Get Directions
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Support Card */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent dark:bg-[#000000]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-secondary to-highlight p-8 rounded-xl text-center"
          >
            <h2 className="text-3xl font-bold text-primary dark:text-white mb-4">Need Immediate Help?</h2>
            <p className="text-lg text-primary/70 dark:text-white/70 mb-6">
              Our support team is available 24/7 via chat. Click the chat icon in the bottom right corner to get started.
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="primary" size="lg">
                Start Chat
              </Button>
              <Button variant="ghost" size="lg">
                View FAQ
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Message Sent!"
        size="sm"
      >
        <div className="text-center py-4">
          <p className="text-primary mb-6">
            Thank you for contacting us! We've received your message and will get back to you within 24 hours.
          </p>
          <Button onClick={() => setIsModalOpen(false)} variant="primary" className="w-full">
            Close
          </Button>
        </div>
      </Modal>
      
      <Footer />
      <Chatbot />
    </div>
  )
}

