'use client'

import React, { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu, X, ShoppingBag, User, Search } from 'lucide-react'
import { SearchBar } from '../ui/SearchBar'
import { LanguageSelector } from '../ui/LanguageSelector'
import { CurrencyDropdown } from '../ui/CurrencyDropdown'
import { ThemeToggle } from '../ThemeToggle'
import { MegaMenu } from './MegaMenu'

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50)
      }
      
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  
  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-accent/95 dark:bg-[#121212]/95 backdrop-blur-md shadow-lg border-b-2 border-ui-grey dark:border-[#1A1A1A]'
            : 'bg-accent/80 dark:bg-[#121212]/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/" className="text-3xl font-bold text-primary dark:text-white">
                SPECXY
              </a>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 flex-grow justify-center">
              <a href="/" className="text-primary font-medium hover:text-secondary transition-colors duration-300">
                Home
              </a>
              <MegaMenu />
              <a href="/about" className="text-primary font-medium hover:text-secondary transition-colors duration-300">
                About
              </a>
              <a href="/contact" className="text-primary font-medium hover:text-secondary transition-colors duration-300">
                Contact
              </a>
            </div>
            
            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <a href="/search" className="w-64 hidden xl:block">
                <SearchBar className="cursor-pointer" />
              </a>
              <a href="/search" className="p-2 hover:bg-ui-grey-light dark:hover:bg-[#1A1A1A] rounded-lg transition-colors duration-300">
                <Search className="w-5 h-5 text-primary dark:text-white lg:hidden xl:hidden" />
              </a>
              <ThemeToggle />
              <LanguageSelector />
              <CurrencyDropdown />
              <button className="p-2 hover:bg-ui-grey-light dark:hover:bg-[#1A1A1A] rounded-lg transition-colors duration-300">
                <User className="w-5 h-5 text-primary dark:text-white" />
              </button>
              <button className="p-2 hover:bg-ui-grey-light dark:hover:bg-[#1A1A1A] rounded-lg transition-colors duration-300 relative">
                <ShoppingBag className="w-5 h-5 text-primary dark:text-white" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-secondary text-accent text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-ui-grey-light dark:hover:bg-[#1A1A1A] rounded-lg transition-colors duration-300"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-primary dark:text-white" />
              ) : (
                <Menu className="w-6 h-6 text-primary dark:text-white" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden fixed top-20 left-0 right-0 z-40 bg-accent dark:bg-[#121212] border-b-2 border-ui-grey dark:border-[#1A1A1A] shadow-xl"
        >
          <div className="px-4 py-6 space-y-4">
            <SearchBar />
            <div className="space-y-2">
              <a href="/" className="block py-2 text-primary dark:text-white font-medium">Home</a>
              <a href="/products" className="block py-2 text-primary dark:text-white font-medium">Products</a>
              <a href="/about" className="block py-2 text-primary dark:text-white font-medium">About</a>
              <a href="/contact" className="block py-2 text-primary dark:text-white font-medium">Contact</a>
            </div>
            <div className="pt-4 border-t-2 border-ui-grey space-y-3">
              <LanguageSelector />
              <CurrencyDropdown />
            </div>
          </div>
        </motion.div>
      )}
    </>
  )
}

