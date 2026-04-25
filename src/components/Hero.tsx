export function Hero() {
  return (
    <section 
      className="relative h-[60vh] md:h-[90vh] flex items-center bg-cover bg-center transition-all duration-500"
      style={{
        backgroundImage: 'url("https://beautiful-friend-e3b66d0581.media.strapiapp.com/Waburi_Park4_K_84b43cfec5.png")'
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-medium text-white mb-4">
            Selamat Datang di
          </h1>
          <p className="text-5xl md:text-7xl font-bold font-heading text-white leading-tight">
            Website Resmi Desa Gaya Baru
          </p>
        </div>
      </div>
    </section>
  );
}
