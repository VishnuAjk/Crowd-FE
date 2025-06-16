import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col min-h-[100vh] bg-gradient-to-r from-black via-neutral-900 to-gray-900">
        <div className="flex flex-1 flex-col md:flex-row items-center justify-center max-w-5xl mx-auto w-full py-16">
          {/* Left: Image */}
          <div className="w-full md:w-1/2 flex items-center justify-center">
            <img
              src="/images/crowArt.png" // Put your image in /public as hero-social.svg or change the name
              alt="Social Hero"
              className="w-72 h-72 md:w-96 md:h-96 object-contain drop-shadow-lg"
            />
          </div>
          {/* Right: Content */}
          <div className="w-full md:w-1/2 flex flex-col items-start md:items-start px-4 md:px-12 mt-8 md:mt-0">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Welcome to Crowd</h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-md">
              Join or create micro-communities (“niches”), share one daily post, and discover your tribe.<br/>
              No endless scroll, just authentic moments!
            </p>
            <div className="flex gap-4">
              <a href="/login" className="bg-white text-black px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition border border-white shadow">
                Login
              </a>
              <a href="/register" className="bg-transparent text-white border border-white px-6 py-2 rounded-lg font-semibold hover:bg-white hover:text-black transition shadow">
                Register
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
