import { useParams, Link } from 'react-router-dom'
import { blogPosts } from '../data/blogPosts'
import CTASection from '../components/sections/CTASection'

const WA_BASE =
  'https://wa.me/918884459994?text=Namaste%20Shubhayatra%20Holidays%2C%20I%20have%20a%20question%20regarding%20'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#fffbf3' }}>
        <div className="text-center px-4">
          <p className="text-5xl mb-4">📖</p>
          <h1 className="text-[#081847] text-3xl font-bold mb-3" style={{ fontFamily: 'Cinzel, serif' }}>
            Article Not Found
          </h1>
          <p className="text-[#60687a] mb-6">
            The article you are looking for may have been updated or moved.
          </p>
          <Link
            to="/blog"
            className="px-6 py-3 rounded-full text-white font-semibold"
            style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
          >
            Back to All Guides
          </Link>
        </div>
      </div>
    )
  }

  const related = blogPosts.filter((p) => p.slug !== slug && p.category === post.category).slice(0, 3)
  const waUrl = WA_BASE + encodeURIComponent(post.title)

  return (
    <>
      {/* Hero */}
      <section className="relative h-72 sm:h-88 lg:h-96 flex items-end overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(8,24,71,0.85)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#ffad13] text-[#081847]">
              {post.category}
            </span>
            <span className="text-white/60 text-xs">{post.date}</span>
            <span className="text-white/60 text-xs">·</span>
            <span className="text-white/60 text-xs">{post.readTime}</span>
          </div>
          <h1
            className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {post.title}
          </h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section style={{ background: '#fffbf3' }} className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#60687a] mb-8">
            <Link to="/" className="hover:text-[#f47c20]">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-[#f47c20]">Blog</Link>
            <span>/</span>
            <span className="text-[#081847] font-medium truncate max-w-xs">{post.title}</span>
          </nav>

          <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#e8dcc8] shadow-sm mb-12">
            <p className="text-lg leading-relaxed text-[#081847] font-medium mb-6">
              {post.excerpt}
            </p>

            <div className="h-px bg-[#e8dcc8] my-6" />

            <div className="space-y-6 text-[#60687a] leading-relaxed text-base">
              <h2 className="text-2xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
                Key Preparation & Tips
              </h2>
              <p>
                Undertaking a sacred pilgrimage requires both physical readiness and careful logistical planning. At Shubhayatra Holidays, our decades of experience organizing fixed-departure groups from Bengaluru ensure that every detail — from accommodation in high altitudes to specialized senior traveler assistance — is seamlessly handled.
              </p>

              <div className="bg-[#fffbf3] border-l-4 border-[#f47c20] p-4 rounded-r-xl my-6">
                <p className="text-sm font-semibold text-[#081847] mb-1">
                  💡 Traveling with Senior Citizens?
                </p>
                <p className="text-sm text-[#60687a]">
                  We prioritize ground floor accommodations, arrange pony or helicopter support where necessary, and ensure a gentle travel pace suited for elder pilgrims.
                </p>
              </div>

              <h3 className="text-xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
                How We Support Your Yatra
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Complete verification of official yatra registrations and permits.</li>
                <li>Comfortable AC transport arranged from departure to return.</li>
                <li>Clean, hygienic pure vegetarian meals prepared according to South Indian and regional preferences.</li>
                <li>Experienced tour managers accompanying every group departure.</li>
              </ul>
            </div>

            {/* Quick Contact CTA */}
            <div className="mt-10 p-6 rounded-xl bg-[#060f2a] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-bold text-base">Have specific questions about this journey?</p>
                <p className="text-xs text-white/70">Connect directly with our Bengaluru pilgrimage specialists.</p>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider text-white transition hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-[#081847] mb-6" style={{ fontFamily: 'Cinzel, serif' }}>
                Related Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/blog/${item.slug}`}
                    className="group bg-white rounded-xl border border-[#e8dcc8] p-4 hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#c4522a]">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-sm text-[#081847] mt-1 group-hover:text-[#f47c20] transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                    </div>
                    <span className="text-xs font-semibold text-[#f47c20] mt-3 inline-flex items-center gap-1">
                      Read guide →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  )
}
