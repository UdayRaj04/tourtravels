import SEO from '../components/SEO'
import { useState, useMemo } from 'react'
import BlogCard from '../components/ui/BlogCard'
import { blogPosts } from '../data/blogPosts'
import CTASection from '../components/sections/CTASection'

const HERO_IMG = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80'
const categories = ['All', 'Char Dham', 'Gujarat']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return blogPosts
    return blogPosts.filter((post) => post.category === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="relative z-10 min-h-screen bg-[#fffbf3]/75 backdrop-blur-md">
      <SEO
        title="Yatra Guides & Travel Articles – Sonia Travels Blog"
        description="Read essential pilgrimage guides, Char Dham preparation tips, Jyotirlinga darshan info, and travel advice from Sonia Travels."
        canonical="/blog"
      />
      {/* Hero Banner */}
      <section className="relative h-64 sm:h-72 lg:h-80 flex items-center justify-center overflow-hidden bg-[#081847]/75 backdrop-blur-md border-b border-white/10">
        <img
          src={HERO_IMG}
          alt="Pilgrimage & Travel Guides"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="relative z-10 text-center px-4">
          <p className="text-[#ffad13] text-xs font-semibold uppercase tracking-widest mb-2">
            Insights & Preparation
          </p>
          <h1
            className="text-white text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Yatra Guides & Articles
          </h1>
          <p className="text-white/80 mt-3 text-sm max-w-lg mx-auto">
            Practical packing lists, senior citizen guides, registration requirements, and seasonal advice from New Delhi's trusted pilgrimage planner.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-[#fffbf3]/85 backdrop-blur-md border-b border-[#e8dcc8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 ${
                    selectedCategory === cat
                      ? 'bg-[#c4522a] text-white shadow-md'
                      : 'bg-white/80 text-[#60687a] border border-[#e8dcc8] hover:border-[#c4522a]/50 hover:text-[#c4522a]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#60687a]">
              Showing <span className="font-semibold text-[#081847]">{filteredPosts.length}</span> articles
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
