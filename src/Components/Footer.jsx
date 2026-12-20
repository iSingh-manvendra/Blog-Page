function Footer() {
  return (
    <footer className="bg-gray-950 px-6 py-10 text-center text-gray-400">
      <h2 className="text-2xl font-bold text-white">BlogSpace.</h2>

      <p className="mt-3">
        A place where stories and ideas come alive.
      </p>

      <p className="mt-6 text-sm">
        © {new Date().getFullYear()} BlogSpace. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
