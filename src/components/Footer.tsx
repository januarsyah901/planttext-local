import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-sky-900 text-slate-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Pemerintah Desa Info */}
          <div>
            <div className="flex items-start space-x-4 mb-6">
              <Image
                src="/images/kabBusel.svg"
                alt="Logo Desa Gaya Baru"
                width={48}
                height={48}
                className="w-12 h-12"
              />
              <div>
                <h3 className="text-xl font-bold font-heading text-white mb-2">
                  Pemerintah Desa Gaya Baru
                </h3>
                <p className="text-base leading-relaxed">
                  Desa Gaya Baru, Kecamatan Lapandewa<br />
                  Kabupaten Buton Selatan, Sulawesi Tenggara, 93753
                </p>
              </div>
            </div>
          </div>

          {/* Hubungi Kami */}
          <div>
            <h3 className="text-xl font-bold font-heading text-white mb-4">
              Hubungi Kami
            </h3>
            <div className="space-y-3">
              <div>
                <Link 
                  href="tel:081323642950" 
                  className="hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>0813-2364-2950</span>
                </Link>
              </div>
              <div>
                <Link 
                  href="mailto:info@desagayabaru.id" 
                  className="hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>info@desagayabaru.id</span>
                </Link>
              </div>
            </div>
            
            {/* Social Media Links */}
            <div className="flex gap-4 mt-6">
              <Link href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </Link>
              <Link href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
                </svg>
              </Link>
              <Link href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </Link>
              <Link href="#" className="hover:text-white transition-colors" aria-label="YouTube">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 9.71a8.5 8.5 0 00-.91-4.13 2.92 2.92 0 00-1.72-1A78.36 78.36 0 0012 4.27a78.45 78.45 0 00-8.34.3 2.87 2.87 0 00-1.46.74c-.9.83-1 2.25-1.1 3.45a48.29 48.29 0 000 6.48 9.55 9.55 0 00.3 2 3.14 3.14 0 00.71 1.36 2.86 2.86 0 001.49.78 45.18 45.18 0 006.5.33c3.5.05 6.57 0 10.2-.28a2.88 2.88 0 001.53-.78 2.49 2.49 0 00.61-1 10.58 10.58 0 00.52-3.4c.04-.56.04-3.94.04-4.54zM9.74 14.85V8.66l5.92 3.11c-1.66.92-3.85 1.96-5.92 3.08z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Kontak Penting */}
          <div>
            <h3 className="text-xl font-bold font-heading text-white mb-4">
              Kontak Penting
            </h3>
            <div className="space-y-2">
              <Link 
                href="#" 
                className="block hover:text-white transition-colors"
              >
                Sukman/Kepala Desa Gaya Baru
              </Link>
              <Link 
                href="#" 
                className="block hover:text-white transition-colors"
              >
                Fara/Sekretaris Desa Gaya Baru
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-sky-800 mt-12 pt-8 text-center">
          <p className="text-sm">
            © 2026 Pemerintah Desa Gaya Baru. Powered by KKN-PPM UGM Cahea Busel 2025.
          </p>
        </div>
      </div>
    </footer>
  );
}
