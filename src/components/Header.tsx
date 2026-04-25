import Image from 'next/image';
import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-cyan-400 via-sky-600 via-15% to-sky-800 text-white shadow-lg sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24">
          {/* Logo and Site Title */}
          <Link href="/" className="flex items-center space-x-4">
            <Image
              src="/images/kabBusel.svg"
              alt="Logo Kabupaten Buton Selatan"
              width={48}
              height={48}
              className="w-12 h-12"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold font-heading">
                Desa Gaya Baru
              </span>
              <span className="text-sm font-medium">
                Kabupaten Buton Selatan
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-8">
              <li>
                <Link 
                  href="/" 
                  className="text-lg font-bold font-heading hover:text-slate-100 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/profil" 
                  className="text-lg font-bold font-heading hover:text-slate-100 transition-colors"
                >
                  Profil Desa
                </Link>
              </li>
              <li>
                <Link 
                  href="/infografis" 
                  className="text-lg font-bold font-heading hover:text-slate-100 transition-colors"
                >
                  Infografis
                </Link>
              </li>
              <li>
                <Link 
                  href="/berita" 
                  className="text-lg font-bold font-heading hover:text-slate-100 transition-colors"
                >
                  Berita
                </Link>
              </li>
              <li>
                <Link 
                  href="/galeri" 
                  className="text-lg font-bold font-heading hover:text-slate-100 transition-colors"
                >
                  Galeri
                </Link>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            aria-label="Buka menu utama"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 6h16M4 12h16M4 18h16" 
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
