import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero Section - Model Y style */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-black to-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1920')] bg-cover bg-center opacity-40" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4">Model Y</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">Lease starting at $2550/mo</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="px-12 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
              Order Now
            </Link>
            <Link href="/" className="px-12 py-3 bg-white/10 backdrop-blur border border-white/30 rounded-full font-medium hover:bg-white/20 transition">
              Demo Drive
            </Link>
          </div>
        </div>
      </section>

      {/* Model 3 */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1920')] bg-cover bg-center opacity-50" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4">Model 3</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">Lease starting at $3229/mo</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="px-12 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
              Order Now
            </Link>
            <Link href="/" className="px-12 py-3 bg-white/10 backdrop-blur border border-white/30 rounded-full font-medium hover:bg-white/20 transition">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Cybertruck */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1679469160496-8a0b5b0b0b0b?w=1920')] bg-cover bg-center opacity-40" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4">Cybertruck</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">Foundation Series Available</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="px-12 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
              Order Now
            </Link>
            <Link href="/" className="px-12 py-3 bg-white/10 backdrop-blur border border-white/30 rounded-full font-medium hover:bg-white/20 transition">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Energy Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">Solar and Powerwall</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Power your home with clean energy. Reduce your electricity bill and carbon footprint.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl mb-4">Solar Panels</h3>
              <p className="text-gray-400">Lowest cost solar panels in America</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl mb-4">Powerwall</h3>
              <p className="text-gray-400">Home battery storage for energy independence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 text-center text-sm text-gray-500">
        <p>Affiliated with Tesla, Inc.</p>
      </footer>
    </div>
  );
}