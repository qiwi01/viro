'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { HiArrowRight, HiOutlineClock, HiOutlineStar, HiOutlineChevronLeft, HiOutlineChevronRight, HiOutlineHeart, HiOutlineShoppingBag, HiOutlineEye } from 'react-icons/hi';
import { products, categories, testimonials, flashSales } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { formatPrice, getTimeRemaining, calculateDiscount, truncate } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';

export default function HomePage() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const saleProducts = products.filter(p => p.onSale).slice(0, 4);
  const trendingProducts = products.filter(p => p.isTrending).slice(0, 8);
  const newProducts = products.filter(p => p.isNew).slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      if (flashSales.length > 0) {
        setTimeLeft(getTimeRemaining(flashSales[0].endsAt));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotate hero
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [
    {
      title: 'Summer Collection',
      subtitle: 'Elegance Redefined',
      description: 'Discover our newest arrivals for the season. Curated pieces that define modern luxury.',
      cta: 'Shop Now',
      link: '/fashion?filter=new',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600',
      textColor: 'text-white',
    },
    {
      title: 'Premium Tailoring',
      subtitle: 'For the Discerning',
      description: 'Handcrafted suits and blazers from the finest Italian mills. Precision meets passion.',
      cta: 'Shop Men',
      link: '/fashion?gender=men',
      image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=1600',
      textColor: 'text-white',
    },
    {
      title: 'The Edit: Sale',
      subtitle: 'Up to 30% Off',
      description: 'Limited-time offers on our most-loved pieces. Elevate your wardrobe while saving.',
      cta: 'Shop Sale',
      link: '/fashion?sale=true',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600',
      textColor: 'text-white',
    },
  ];

  return (
    <div>
      {/* ========== HERO SECTION ========== */}
      <section className="relative h-[85vh] min-h-[600px] max-h-[900px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentHeroSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 z-20 flex items-center">
          <div className="max-w-[1440px] mx-auto px-6 w-full">
            <div className="max-w-xl">
              <motion.p
                key={`sub-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm tracking-[0.3em] uppercase text-[#D4AF37] mb-4"
              >
                {heroSlides[currentHeroSlide].subtitle}
              </motion.p>
              <motion.h1
                key={`title-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
              >
                {heroSlides[currentHeroSlide].title}
              </motion.h1>
              <motion.p
                key={`desc-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/70 mt-4 text-sm md:text-base max-w-md leading-relaxed"
              >
                {heroSlides[currentHeroSlide].description}
              </motion.p>
              <motion.div
                key={`cta-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3 mt-8"
              >
                <Link href={heroSlides[currentHeroSlide].link} className="btn-primary-light">
                  {heroSlides[currentHeroSlide].cta}
                </Link>
                <Link href="/fashion" className="btn-outline text-white border-white hover:bg-white hover:text-[#5C2D38]">
                  Explore All
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Hero dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentHeroSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentHeroSlide
                  ? 'w-8 bg-[#D4AF37]'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ========== CATEGORIES PREVIEW ========== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="section-subtitle">Categories</p>
            <h2 className="section-heading mt-2">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={`/fashion?category=${cat.slug}`}
                  className="block group"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-medium text-sm tracking-wider uppercase">
                        {cat.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FLASH SALE ========== */}
      {saleProducts.length > 0 && (
        <section className="py-16 lg:py-24 bg-[#1A1A1A] text-white">
          <div className="max-w-[1440px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-sm tracking-[0.3em] uppercase text-[#D4AF37]">Flash Sale</p>
                <h2 className="section-heading mt-2">Limited Time Offers</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-sm">
                  <HiOutlineClock className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-gray-400">Ends in:</span>
                </div>
                <div className="flex gap-2 text-center">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hrs', value: timeLeft.hours },
                    { label: 'Min', value: timeLeft.minutes },
                    { label: 'Sec', value: timeLeft.seconds },
                  ].map((unit) => (
                    <div key={unit.label} className="bg-white/10 px-3 py-2 min-w-[56px]">
                      <p className="text-lg font-bold">{String(unit.value).padStart(2, '0')}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">{unit.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {saleProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/fashion?sale=true" className="btn-outline border-white text-white hover:bg-white hover:text-[#5C2D38]">
                View All Sale
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ========== TRENDING PRODUCTS ========== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="section-subtitle">Trending Now</p>
              <h2 className="section-heading mt-2">Most Wanted</h2>
            </div>
            <Link href="/fashion" className="flex items-center gap-2 text-sm font-medium group">
              View All
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {trendingProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== BRAND STORY ========== */}
      <section className="py-16 lg:py-24 bg-[#F5F0E8]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800"
                alt="Vori brand story"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="max-w-lg">
              <p className="section-subtitle">Our Story</p>
              <h2 className="section-heading mt-2 mb-6">Crafted for the <span className="italic">Discerning</span></h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Vori, we believe fashion is more than clothing — it's an expression of identity. 
                Curated from the world's finest ateliers, each piece in our collection tells a story 
                of craftsmanship, quality, and timeless design.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Founded in Lagos, we bridge the gap between global luxury and African creativity. 
                Every garment is selected with intention, ensuring that when you wear Vori, 
                you wear excellence.
              </p>
              <Link href="/fashion" className="btn-primary">
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== NEW ARRIVALS ========== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="section-subtitle">New In</p>
              <h2 className="section-heading mt-2">Fresh Arrivals</h2>
            </div>
            <Link href="/fashion?filter=new" className="flex items-center gap-2 text-sm font-medium group">
              View All
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {newProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-16 lg:py-24 bg-[#0A0A0A] text-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.3em] uppercase text-[#D4AF37]">Testimonials</p>
            <h2 className="section-heading mt-2">What Our Clients Say</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                  <HiOutlineStar key={i} className="w-5 h-5 text-[#D4AF37] fill-current" />
                ))}
              </div>
              <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-gray-300 italic mb-8">
                &ldquo;{testimonials[currentTestimonial].text}&rdquo;
              </p>
              <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center mx-auto mb-3">
                <span className="text-sm font-bold text-black">{testimonials[currentTestimonial].avatar}</span>
              </div>
              <p className="font-medium">{testimonials[currentTestimonial].name}</p>
              <p className="text-sm text-gray-500">{testimonials[currentTestimonial].role}</p>
            </motion.div>
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentTestimonial ? 'w-8 bg-[#D4AF37]' : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== INSTAGRAM / SOCIAL SHOWCASE ========== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="text-center mb-10">
            <p className="section-subtitle">Follow Us</p>
            <h2 className="section-heading mt-2">@VoriFashion</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400',
              'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
              'https://images.unsplash.com/photo-1539109136880-3be0616acf4b?w=400',
              'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400',
              'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
              'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
              'https://images.unsplash.com/photo-1479065476818-424362c3a854?w=400',
              'https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?w=400',
            ].map((url, index) => (
              <a key={index} href="#" className="aspect-square overflow-hidden group">
                <img
                  src={url}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========== NEWSLETTER ========== */}
      <section className="py-16 lg:py-24 bg-[#1A1A1A] text-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="max-w-xl mx-auto text-center">
            <p className="section-subtitle text-gray-500">Stay Connected</p>
            <h2 className="section-heading mt-2 mb-4">Join the Vori Community</h2>
            <p className="text-gray-400 text-sm mb-8">
              Subscribe for exclusive access to new drops, early sale access, and style inspiration.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <button type="submit" className="btn-gold px-6 py-3 text-xs whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}