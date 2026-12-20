
import { useState } from 'react'

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1455390582262-044c69607a42?w=1600',
    quote: 'Words have the power to change the world.',
    subtitle: 'Every great story begins with a single thought.'
  },
  {
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600',
    quote: 'Write what should not be forgotten.',
    subtitle: 'Turn your thoughts into stories worth sharing.'
  },
  {
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600',
    quote: 'Every story is a journey waiting to be told.',
    subtitle: 'Explore new ideas and perspectives.'
  }
]

function Carousel() {
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((current + 1) % slides.length)
  }

  const previous = () => {
    setCurrent((current - 1 + slides.length) % slides.length)
  }

  return (
    <section
      className="relative flex h-[500px] w-full items-center justify-center bg-cover bg-center px-6 text-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${slides[current].image})`
      }}
    >
      <div className="max-w-3xl text-white">
        <p className="mb-4 font-semibold uppercase tracking-widest text-green-300">
          Welcome to RA9 Blog
        </p>

        <h1 className="text-3xl font-bold sm:text-5xl">
          "{slides[current].quote}"
        </h1>

        <p className="mt-5 text-lg text-gray-200">
          {slides[current].subtitle}
        </p>

        <a href="#blogs" className="mt-8 inline-block rounded-full bg-green-600 px-7 py-3 font-semibold hover:bg-green-700">
          Explore Stories
        </a>
      </div>

      <button onClick={previous} className="absolute left-4 rounded-full bg-white/20 p-3 text-white">
        ❮
      </button>

      <button onClick={next} className="absolute right-4 rounded-full bg-white/20 p-3 text-white">
        ❯
      </button>

      <div className="absolute bottom-6 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full ${
              current === index ? 'bg-green-400' : 'bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Carousel
