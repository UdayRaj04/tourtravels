const testimonials = [
  {
    name: 'Savithri Rao',
    location: 'Bengaluru',
    tour: 'Char Dham Yatra',
    stars: 5,
    text: 'Shubhayatra made our Char Dham dream a reality. Every arrangement was thoughtful — from the comfortable vehicles to the guiding at each shrine. My elderly parents felt completely cared for.',
    initial: 'S',
  },
  {
    name: 'Krishnamurthy & Family',
    location: 'Bengaluru',
    tour: 'Nepal Muktinath Yatra',
    stars: 5,
    text: 'The premium charter to Nepal was exceptional value. Charter flights, good hotels, and a group that felt like family by the end. We have already booked the Gujarat tour next!',
    initial: 'K',
  },
  {
    name: 'Meenakshi Sundaram',
    location: 'Bengaluru',
    tour: 'Gujarat Tour',
    stars: 5,
    text: 'Very well organized with a perfect mix of darshan and sightseeing. The tour coordinator was reachable at any hour. Highly recommend for senior citizens and families.',
    initial: 'M',
  },
  {
    name: 'Raghunandan Sharma',
    location: 'Bengaluru',
    tour: 'Kashi Ayodhya Yatra',
    stars: 5,
    text: 'We travelled as a group of 12 including three senior members above 70. The pace was comfortable, the hotels decent, and darshan at Ram Mandir was beautifully arranged.',
    initial: 'R',
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" fill="#ffad13" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section style={{ background: '#081847' }} className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#ffad13] text-xs font-semibold uppercase tracking-widest mb-2">
            What Families Say
          </p>
          <h2
            className="text-white text-3xl lg:text-4xl font-bold"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Stories from our pilgrims
          </h2>
          <div className="w-14 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, #ffad13, #f47c20)' }} />
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map(({ name, location, tour, stars, text, initial }) => (
            <div
              key={name}
              className="rounded-2xl p-6 border border-white/10 hover:border-[#ffad13]/30 transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              {/* Stars */}
              <StarRating count={stars} />

              {/* Text */}
              <p className="text-white/70 text-sm leading-relaxed mt-3 mb-5 line-clamp-5">
                "{text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
                >
                  {initial}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold leading-tight">{name}</p>
                  <p className="text-white/40 text-xs">{tour}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating */}
        <div className="mt-10 text-center">
          <p className="text-white/50 text-sm">
            Rated{' '}
            <span className="text-[#ffad13] font-bold">4.9 ★</span>
            {' '}on Google · Bengaluru
          </p>
        </div>
      </div>
    </section>
  )
}
