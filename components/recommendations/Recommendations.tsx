'use client'

import React from 'react'
import { EnhancedProductCard } from '../ui/EnhancedProductCard'
import { Product, products } from '@/lib/products'
import { motion } from 'framer-motion'

interface RecommendationsProps {
  currentProduct?: Product
  faceShape?: string
  onWishlistToggle?: (productId: string) => void
  onCompareToggle?: (productId: string) => void
  wishlist?: Set<string>
  compare?: Set<string>
}

export const Recommendations: React.FC<RecommendationsProps> = ({
  currentProduct,
  faceShape,
  onWishlistToggle,
  onCompareToggle,
  wishlist = new Set(),
  compare = new Set(),
}) => {
  // Dummy logic for recommendations
  const getSimilarFrames = (): Product[] => {
    if (!currentProduct) return []
    return products
      .filter(
        (p) =>
          p.id !== currentProduct.id &&
          (p.frameShape === currentProduct.frameShape ||
            p.frameMaterial === currentProduct.frameMaterial)
      )
      .slice(0, 4)
  }
  
  const getFaceShapeRecommendations = (): Product[] => {
    if (!faceShape) return []
    return products
      .filter((p) => p.faceShapeSuitability.includes(faceShape))
      .slice(0, 4)
  }
  
  const getYouMayAlsoLike = (): Product[] => {
    if (!currentProduct) return []
    return products
      .filter(
        (p) =>
          p.id !== currentProduct.id &&
          p.category === currentProduct.category &&
          Math.abs(p.price - currentProduct.price) < 50
      )
      .slice(0, 4)
  }
  
  const similarFrames = getSimilarFrames()
  const faceShapeRecs = getFaceShapeRecommendations()
  const youMayAlsoLike = getYouMayAlsoLike()
  
  return (
    <div className="space-y-16">
      {/* Similar Frames */}
      {similarFrames.length > 0 && (
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <h2 className="text-3xl font-bold text-primary mb-2">Similar Frames</h2>
            <p className="text-primary/70">
              Based on your current selection, you might like these similar styles
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarFrames.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <EnhancedProductCard
                  product={product}
                  isInWishlist={wishlist.has(product.id)}
                  isInCompare={compare.has(product.id)}
                  onWishlistToggle={onWishlistToggle}
                  onCompareToggle={onCompareToggle}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}
      
      {/* Face Shape Recommendations */}
      {faceShapeRecs.length > 0 && (
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <h2 className="text-3xl font-bold text-primary mb-2">
              Recommended for {faceShape} Face Shape
            </h2>
            <p className="text-primary/70">
              These frames are specifically designed to complement your face shape
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {faceShapeRecs.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <EnhancedProductCard
                  product={product}
                  isInWishlist={wishlist.has(product.id)}
                  isInCompare={compare.has(product.id)}
                  onWishlistToggle={onWishlistToggle}
                  onCompareToggle={onCompareToggle}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}
      
      {/* You May Also Like */}
      {youMayAlsoLike.length > 0 && (
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <h2 className="text-3xl font-bold text-primary mb-2">You May Also Like</h2>
            <p className="text-primary/70">
              Other customers who viewed this item also liked these
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {youMayAlsoLike.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <EnhancedProductCard
                  product={product}
                  isInWishlist={wishlist.has(product.id)}
                  isInCompare={compare.has(product.id)}
                  onWishlistToggle={onWishlistToggle}
                  onCompareToggle={onCompareToggle}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

