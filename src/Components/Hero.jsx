function Hero() {
  return (
    <section className="bg-green-50 px-6 py-24 text-center md:py-32">
      <p className="mb-4 font-semibold uppercase tracking-widest text-green-700">
        Welcome to AnuBlog
      </p>

      <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
        Ideas, Stories & Inspiration for Everyone.
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-gray-600">
        Discover interesting stories, share your thoughts, and explore
        ideas from different perspectives.
      </p>

      <a
        href="#blogs"
        className="mt-8 inline-block rounded-full bg-green-700 px-8 py-3 font-semibold text-white hover:bg-green-800"
      >
        Explore Articles
      </a>
    </section>
  )
}

export default Hero
