import Image from 'next/image';

export function DescriptionSection() {
  return (
    <section className="my-16 md:my-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Image
              src="/images/kabBusel.svg"
              alt="Logo Kabupaten Buton Selatan"
              width={80}
              height={80}
              className="w-20 h-20 mx-auto mb-6"
            />
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-sky-800 mb-8">
              Deskripsi Desa Gaya Baru
            </h1>
          </div>

          <div className="space-y-6 text-lg font-medium text-slate-700 leading-relaxed">
            <p>
              Desa Gaya Baru, yang berada di Kecamatan Lapandewa, Kabupaten Buton Selatan, 
              Sulawesi Tenggara, terletak pada ketinggian 50 meter di atas permukaan laut 
              dengan luas sekitar 8,27 km². Desa ini berjarak 60 km dari ibu kota Kabupaten 
              Buton Selatan, yang dapat ditempuh melalui jalur darat selama sekitar 100 menit 
              atau melalui jalur laut selama kurang lebih 90 menit. Dengan kerja keras dan 
              semangat yang tinggi dari Pemerintah Desa bersama seluruh masyarakat, serta 
              dukungan dari Pemerintah Kabupaten Buton Selatan, Desa Gaya Baru telah ditetapkan 
              sebagai Desa Wisata berdasarkan Surat Keputusan Bupati Buton Selatan Nomor 464 
              tahun 2021. Penetapan ini membuat fokus utama dalam pengembangan dan pembangunan 
              desa diarahkan pada sektor pariwisata, yang dibangun oleh masyarakat, dikelola 
              oleh masyarakat, dan hasilnya pun diperuntukkan bagi masyarakat. Pemerintah desa 
              dan masyarakat bekerja sama melalui Bumdes yang berkolaborasi dengan Pokdarwis 
              serta mitra lainnya, seperti ibu-ibu PKK yang mengelola kuliner, kelompok nelayan, 
              ibu-ibu dasa wisma, dan karang taruna, dengan masing-masing memiliki peran dalam 
              pengelolaan pariwisata.
            </p>

            <p>
              Desa Wisata Gaya Baru memiliki keunikan dan keunggulan dalam budaya gotong royong 
              yang masih terjaga hingga saat ini. Seluruh potensi wisata dikelola bersama oleh 
              masyarakat melalui semangat gotong royong, baik dalam pembangunan maupun 
              pelaksanaannya. Budaya gotong royong ini tidak hanya diterapkan untuk kepentingan 
              desa, tetapi juga berlaku dalam kegiatan pribadi masyarakat, seperti membangun 
              rumah atau melaksanakan pesta pernikahan. Budaya gotong royong sangat terasa kuat 
              di desa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
