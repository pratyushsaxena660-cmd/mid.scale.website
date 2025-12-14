'use client'

'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { StarRating } from '@/components/ui/StarRating'
import { ProductCard } from '@/components/ui/ProductCard'
import { Recommendations } from '@/components/recommendations/Recommendations'
import { products } from '@/lib/products'
import { Heart, Share2, ShoppingCart } from 'lucide-react' // ← Added closing quote

// 3D viewer – client-only
const Viewer3D = dynamic(() => import('@/components/Viewer3D'), {
  ssr: false,
  loading: () => (
    <div className="h-[420px] w-full rounded-2xl bg-slate-100 flex items-center justify-center">
      <p className="text-slate-500">Loading 3D viewer...</p>
    </div>
  ),
})

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const product = products.find((p) => p.id === params.id)
  
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedLens, setSelectedLens] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'qa'>('details')
  
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colorVariants[0] || '')
      setSelectedLens(product.lensOptions[0] || '')
    }
  }, [product])
  
  if (!product) {
    return (
      <div className="min-h-screen bg-accent">
        <Header />
        <div className="pt-32 pb-20 px-4 text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">Product Not Found</h1>
          <Button onClick={() => router.push('/products')}>Back to Products</Button>
        </div>
        <Footer />
      </div>
    )
  }
  
  const frequentlyBoughtTogether = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4)
  
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-primary/70">
            <Link href="/" className="hover:text-secondary">Home</Link>
            {' / '}
            <Link href="/products" className="hover:text-secondary">Products</Link>
            {' / '}
            <span className="text-primary">{product.name}</span>
          </nav>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Product Images */}
            <div>
              <div className="relative aspect-square bg-ui-grey-light rounded-xl overflow-hidden mb-4">
                <div className="w-full h-full bg-gradient-to-br from-ui-grey-light to-ui-grey flex items-center justify-center">
                  <span className="text-9xl">👓</span>
                </div>
                <button className="absolute top-4 right-4 p-3 bg-accent rounded-full shadow-lg hover:bg-ui-grey-light transition-colors duration-300">
                  <Share2 className="w-5 h-5 text-primary" />
                </button>
              </div>
              
              {/* 3D Viewer */}
              <Viewer3D />
            </div>
            
            {/* Product Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-primary mb-2">{product.name}</h1>
                  <div className="flex items-center gap-4 mb-4">
                    <StarRating rating={product.rating} size="md" />
                    <span className="text-primary/70">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsInWishlist(!isInWishlist)}
                  className={`p-3 rounded-lg ${
                    isInWishlist
                      ? 'bg-secondary text-accent'
                      : 'bg-ui-grey-light text-primary hover:bg-ui-grey'
                  } transition-colors duration-300`}
                >
                  <Heart className={`w-6 h-6 ${isInWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl font-bold text-primary">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-2xl text-ui-grey line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                <p className="text-primary/70 leading-relaxed">{product.description}</p>
              </div>
              
              {/* Color Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-primary mb-3">
                  Color: <span className="text-secondary">{selectedColor}</span>
                </label>
                <div className="flex gap-3 flex-wrap">
                  {product.colorVariants.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-3 rounded-lg border-2 font-medium transition-all duration-300 ${
                        selectedColor === color
                          ? 'border-secondary bg-secondary text-accent'
                          : 'border-ui-grey text-primary hover:border-secondary'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Lens Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-primary mb-3">
                  Lens Option: <span className="text-secondary">{selectedLens}</span>
                </label>
                <div className="flex gap-3 flex-wrap">
                  {product.lensOptions.map((lens) => (
                    <button
                      key={lens}
                      onClick={() => setSelectedLens(lens)}
                      className={`px-6 py-3 rounded-lg border-2 font-medium transition-all duration-300 ${
                        selectedLens === lens
                          ? 'border-secondary bg-secondary text-accent'
                          : 'border-ui-grey text-primary hover:border-secondary'
                      }`}
                    >
                      {lens}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-primary mb-3">Quantity</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border-2 border-ui-grey rounded-lg hover:border-secondary transition-colors duration-300"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold text-primary w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border-2 border-ui-grey rounded-lg hover:border-secondary transition-colors duration-300"
                  >
                    +
                  </button>
                </div>
              </div>
              
              {/* Add to Cart */}
              <div className="flex gap-4 mb-6">
                <Button variant="primary" size="lg" className="flex-1 flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button variant="secondary" size="lg">
                  Buy Now
                </Button>
              </div>
              
              {/* Specs Summary */}
              <div className="bg-ui-grey-light p-6 rounded-xl">
                <h3 className="font-semibold text-lg text-primary mb-4">Specifications</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-primary/70">Frame Material:</span>
                    <span className="text-primary font-medium ml-2">{product.frameMaterial}</span>
                  </div>
                  <div>
                    <span className="text-primary/70">Frame Shape:</span>
                    <span className="text-primary font-medium ml-2">{product.frameShape}</span>
                  </div>
                  <div>
                    <span className="text-primary/70">Weight:</span>
                    <span className="text-primary font-medium ml-2">{product.weight}g</span>
                  </div>
                  <div>
                    <span className="text-primary/70">Dimensions:</span>
                    <span className="text-primary font-medium ml-2">
                      {product.dimensions.width}-{product.dimensions.bridge}-{product.dimensions.temple}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="mb-8">
            <div className="flex gap-4 border-b-2 border-ui-grey">
              {[
                { id: 'details', label: 'Details' },
                { id: 'reviews', label: `Reviews (${product.reviewCount})` },
                { id: 'qa', label: 'Q&A' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'details' | 'reviews' | 'qa')}
                  className={`px-6 py-3 font-medium transition-colors duration-300 ${
                    activeTab === tab.id
                      ? 'text-secondary border-b-2 border-secondary -mb-[2px]'
                      : 'text-primary/70 hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            
            <div className="mt-8">
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-4">Material Breakdown</h3>
                    <div className="bg-ui-grey-light p-6 rounded-xl">
                      <p className="text-primary/70 mb-4">
                        <strong className="text-primary">Frame:</strong> {product.frameMaterial} construction
                        for durability and comfort.
                      </p>
                      <p className="text-primary/70 mb-4">
                        <strong className="text-primary">Lenses:</strong> Premium optical-grade lenses with
                        anti-reflective coating and UV protection.
                      </p>
                      <p className="text-primary/70">
                        <strong className="text-primary">Weight:</strong> {product.weight}g - Lightweight
                        design for all-day comfort.
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-4">Face Shape Suitability</h3>
                    <div className="flex gap-2 flex-wrap">
                      {product.faceShapeSuitability.map((shape) => (
                        <span
                          key={shape}
                          className="px-4 py-2 bg-secondary/10 text-secondary rounded-full font-medium"
                        >
                          {shape}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-ui-grey-light p-6 rounded-xl">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-primary mb-1">Customer {i}</h4>
                          <StarRating rating={5 - i} size="sm" />
                        </div>
                        <span className="text-sm text-primary/70">2 days ago</span>
                      </div>
                      <p className="text-primary/70">
                        Great quality frames! Very comfortable and stylish. Highly recommend!
                      </p>
                    </div>
                  ))}
                </div>
              )}
              
              {activeTab === 'qa' && (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-ui-grey-light p-6 rounded-xl">
                      <h4 className="font-semibold text-primary mb-2">
                        Q: What is the return policy for this product?
                      </h4>
                      <p className="text-primary/70">
                        A: We offer a 30-day return policy. If you&apos;re not satisfied, you can return the
                        product for a full refund.
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Frequently Bought Together */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-6">Frequently Bought Together</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {frequentlyBoughtTogether.map((p) => (
                <ProductCard
                  key={p.id}
                  title={p.name}
                  price={p.price}
                  originalPrice={p.originalPrice}
                  rating={p.rating}
                  image=""
                  onClick={() => router.push(`/products/${p.id}`)}
                />
              ))}
            </div>
          </div>
          
          {/* AI Recommendations */}
          <div className="mb-16">
            <Recommendations
              currentProduct={product}
              faceShape="Round"
              wishlist={new Set()}
              compare={new Set()}
            />
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}