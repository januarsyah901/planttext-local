export function VideoSection() {
  return (
    <section className="py-16 md:py-20 bg-sky-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-sky-800 text-center mb-12">
            Video Profil Desa Gaya Baru
          </h2>

          <div className="aspect-video w-full rounded-lg overflow-hidden shadow-2xl">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Video Profil Desa Gaya Baru"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
