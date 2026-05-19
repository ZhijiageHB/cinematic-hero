import { useState } from 'react'
import { Search, User, Star, Clock, Calendar, Play, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'

function BlurFadeUp({ delay, children, className = '' }: { delay: number; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`animate-blur-fade-up ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = ['Movies', 'TV Series', "Editor's Pick", 'Interviews', 'User Reviews']
  const navDelays = [100, 150, 200, 250, 300]

  return (
    <nav className="relative z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-6">
      {/* Logo */}
      <BlurFadeUp delay={0}>
        <h1 className="text-2xl md:text-3xl font-bold tracking-wider">CINEMATIC</h1>
      </BlurFadeUp>

      {/* Desktop Nav Links */}
      <div className="hidden lg:flex items-center gap-8">
        {navLinks.map((link, i) => (
          <BlurFadeUp key={link} delay={navDelays[i]}>
            <a
              href="#"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              {link}
            </a>
          </BlurFadeUp>
        ))}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {/* Search Button - hidden on mobile */}
        <BlurFadeUp delay={350} className="hidden sm:block">
          <button className="liquid-glass rounded-full px-4 md:px-6 py-2 flex items-center gap-2 text-sm cursor-pointer hover:bg-white/5 transition-colors">
            <Search size={18} />
            <span>Search</span>
          </button>
        </BlurFadeUp>

        {/* User Button - hidden on mobile */}
        <BlurFadeUp delay={400} className="hidden sm:block">
          <button className="liquid-glass rounded-full w-10 h-10 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
            <User size={18} />
          </button>
        </BlurFadeUp>

        {/* Hamburger - visible below lg */}
        <BlurFadeUp delay={350} className="lg:hidden">
          <button
            className="liquid-glass rounded-full w-10 h-10 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="relative w-5 h-5">
              <Menu
                size={20}
                className={`absolute inset-0 transition-all duration-500 ease-out ${
                  menuOpen ? 'rotate-180 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'
                }`}
              />
              <X
                size={20}
                className={`absolute inset-0 transition-all duration-500 ease-out ${
                  menuOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-180 opacity-0 scale-50'
                }`}
              />
            </div>
          </button>
        </BlurFadeUp>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute top-[72px] left-0 right-0 z-40 transition-all duration-500 ease-out ${
          menuOpen
            ? 'translate-y-0 opacity-100'
            : '-translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-gray-900/95 backdrop-blur-lg border-t border-b border-gray-800 shadow-2xl px-4 sm:px-6 py-4">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href="#"
              className="block py-3 px-3 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/50 transition-all"
              style={{
                transitionDelay: menuOpen ? `${i * 50}ms` : '0ms',
                transform: menuOpen ? 'translateX(0)' : 'translateX(-16px)',
                opacity: menuOpen ? 1 : 0,
              }}
            >
              {link}
            </a>
          ))}

          {/* Mobile-only Search & Profile */}
          <div className="sm:hidden border-t border-gray-800 mt-3 pt-3 flex gap-3">
            <button className="liquid-glass rounded-full px-6 py-2 flex items-center gap-2 text-sm cursor-pointer flex-1 justify-center">
              <Search size={18} />
              <span>Search</span>
            </button>
            <button className="liquid-glass rounded-full w-10 h-10 flex items-center justify-center cursor-pointer">
              <User size={18} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

function HeroContent() {
  return (
    <div className="flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-12 pb-8 md:pb-16 z-10 relative">
      <div className="flex flex-col md:flex-row items-end gap-8">
        {/* Left Side */}
        <div className="flex-1">
          {/* Metadata Row */}
          <BlurFadeUp delay={300} className="mb-6 md:mb-8">
            <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs sm:text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <Star size={16} className="sm:w-5 sm:h-5 fill-white" />
                8.7/10 IMDB
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                132 min
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                April, 2025
              </span>
            </div>
          </BlurFadeUp>

          {/* Title */}
          <BlurFadeUp delay={400} className="mb-4 md:mb-6">
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.04em]">
              Step Through. Work Smarter.
            </h2>
          </BlurFadeUp>

          {/* Description */}
          <BlurFadeUp delay={500} className="mb-6 md:mb-12">
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl">
              A voyage through forgotten realms, where past and future intertwine.
            </p>
          </BlurFadeUp>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <BlurFadeUp delay={600}>
              <button className="bg-white text-black rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 flex items-center gap-2 text-sm sm:text-base hover:bg-gray-200 transition-colors cursor-pointer">
                <Play size={18} className="fill-black" />
                Watch Now
              </button>
            </BlurFadeUp>

            <BlurFadeUp delay={700}>
              <button className="liquid-glass rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base cursor-pointer hover:bg-white/5 transition-colors">
                Learn More
              </button>
            </BlurFadeUp>
          </div>
        </div>

        {/* Right Side - Navigation Arrows */}
        <div className="flex gap-3 md:w-auto">
          <BlurFadeUp delay={800}>
            <button className="liquid-glass rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center gap-2 text-sm cursor-pointer hover:bg-white/5 transition-colors">
              <ChevronLeft size={18} />
              Previous
            </button>
          </BlurFadeUp>

          <BlurFadeUp delay={900}>
            <button className="liquid-glass rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center gap-2 text-sm cursor-pointer hover:bg-white/5 transition-colors">
              Next
              <ChevronRight size={18} />
            </button>
          </BlurFadeUp>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      {/* Background Video */}
      <video
        className="fixed inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Bottom Blur Overlay */}
      <div
        className="fixed inset-0 z-1 pointer-events-none"
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 45%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 45%)',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col h-full">
        <Navbar />
        <HeroContent />
      </div>
    </div>
  )
}
