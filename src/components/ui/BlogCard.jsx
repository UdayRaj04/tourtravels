import { Link } from 'react-router-dom'

export default function BlogCard({ post }) {
  const { title, category, date, excerpt, image, slug, readTime } = post

  return (
    <article className="group bg-white rounded-card overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="trip-img w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        {/* Category badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#ffad13] text-[#081847]">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-[#60687a] text-xs mb-3">
          <span>{date}</span>
          {readTime && (
            <>
              <span className="w-1 h-1 rounded-full bg-[#e8dcc8]" />
              <span>{readTime}</span>
            </>
          )}
        </div>

        <h3
          className="text-[#081847] font-bold text-base leading-snug mb-3 line-clamp-2 group-hover:text-[#f47c20] transition-colors"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {title}
        </h3>

        {excerpt && (
          <p className="text-[#60687a] text-sm leading-relaxed line-clamp-3 mb-4">{excerpt}</p>
        )}

        <div className="mt-auto">
          <Link
            to={`/blog/${slug}`}
            className="inline-flex items-center gap-1.5 text-[#f47c20] text-sm font-semibold hover:gap-2.5 transition-all"
          >
            Read more
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  )
}
