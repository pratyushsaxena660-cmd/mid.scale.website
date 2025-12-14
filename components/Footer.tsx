'use client'

import React from 'react'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-accent mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">SPECXY</h3>
            <p className="text-accent/70 mb-4">
              Premium eyewear crafted with precision and style. See the world through our lenses.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/products" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Products
                </a>
              </li>
              <li>
                <a href="/about" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="/blog" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          
          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <a href="/shipping" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="/returns" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Returns
                </a>
              </li>
              <li>
                <a href="/warranty" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Warranty
                </a>
              </li>
              <li>
                <a href="/faq" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/size-guide" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  Size Guide
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-accent/70">
                  123 Optical Street<br />
                  Vision City, VC 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@spexy.com" className="text-accent/70 hover:text-accent transition-colors duration-300">
                  info@spexy.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t-2 border-accent/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-accent/70 text-sm">
            © {new Date().getFullYear()} SPECXY. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="/privacy" className="text-accent/70 hover:text-accent text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="/terms" className="text-accent/70 hover:text-accent text-sm transition-colors duration-300">
              Terms of Service
            </a>
            <a href="/cookies" className="text-accent/70 hover:text-accent text-sm transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}