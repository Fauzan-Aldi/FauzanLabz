import { useState } from 'react';
import { Check, Phone, ArrowUp, Star, Menu, X } from 'lucide-react';
import { Shield, Award, Clock, Headphones } from 'lucide-react';

const PricingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const pricingPackages = [
    {
      name: 'Starter',
      price: 'Rp 1.500.000',
      badge: '',
      description: 'Cocok untuk bisnis yang baru memulai online presence',
      features: [
        { text: 'Free Domain (.com)', included: true },
        { text: 'Shared Hosting (1 Bulan)', included: true },
        { text: 'Desain Responsif (Mobile & Desktop)', included: true },
        { text: '5 Halaman Landing Page (scroll panjang)', included: true },
        { text: '1 Halaman Landing Page (scroll panjang)', included: true },
        { text: 'Free SSL', included: true },
        { text: '1 Revisi Gratis', included: true },
        { text: 'OnPage SEO Basic', included: true },
        { text: 'General Maintenance (5 hari)', included: true },
        { text: 'Integrasi WhatsApp / Line', included: true }
      ],
      notes: 'Cocok untuk UMKM yang ingin mulai digital marketing, tanpa fitur login atau sistem kompleks'
    },
    {
      name: 'Growth',
      price: 'Rp 2.750.000',
      badge: 'RECOMMENDED',
      popular: true,
      description: 'Paket terlaris untuk bisnis yang serius scale-up',
      features: [
        { text: 'Semua dari Starter, plus:', included: true, bold: true },
        { text: 'Hosting 1 Tahun', included: true },
        { text: 'Desain Lebih Kompleks (CTA, Form, dsb.)', included: true },
        { text: 'Sistem WhatsApp Chat', included: true },
        { text: '2 Space WhatsApp Chat', included: true },
        { text: '3 Email Bisnis', included: true },
        { text: '2-3 GB Disk Storage', included: true },
        { text: '3x Revisi Gratis', included: true },
        { text: 'SEO On-Page Basic', included: true },
        { text: 'Speed Optimization (Lazy Load + Compress)', included: true }
      ],
      notes: 'Ideal untuk bisnis yang ingin meningkatkan konversi dan punya website profesional full-featured'
    },
    {
      name: 'Ultimate',
      price: 'Rp 3.750.000',
      badge: '',
      description: 'Solusi lengkap untuk bisnis yang butuh fitur advanced',
      features: [
        { text: 'Semua dari Growth, plus:', included: true, bold: true },
        { text: 'Halaman Plus Unlimited Tambahan (Accordion, Pricing Table, dll.)', included: true },
        { text: 'Request Plus Animasi (Prepis, Parallax, etc.)', included: true },
        { text: '3 FAQ / Blog Features', included: true },
        { text: 'Desain Interaktif (Animated Scroll, Parallax, dll.)', included: true },
        { text: 'Request Menu Login', included: true },
        { text: 'Speed Optimization (Lazy Load + Cache)', included: true },
        { text: '6x Revisi Gratis', included: true },
        { text: 'Setup WhatsApp Maintenance (1 Bulan)', included: true },
        { text: 'SEO On-Page Lengkap', included: true }
      ],
      notes: 'Untuk bisnis dengan trafik tinggi yang menginginkan website profesional setara korporat'
    }
  ];

  const additionalServices = [
    { name: 'Web Company Profile', price: 'Mulai dari Rp 2jt' },
    { name: 'Web Travel & Tour', price: 'Custom' },
    { name: 'Web Toko Online', price: 'Mulai dari Rp 3.5jt' },
    { name: 'Optimasi SEO', price: 'Mulai dari Rp 1.5jt' },
    { name: 'Social Media Management', price: 'Paket bulanan' }
  ];
  
  const portfolioGallery = [];

  const advantages = [
    {
      icon: '⚡',
      title: 'Free Copywriting',
      description: 'Kami bantu buat teks yang meyakinkan dan kuat untuk website Anda'
    },
    {
      icon: '🎨',
      title: 'Desain Mupel & Friendly',
      description: 'Website dengan desain modern, elegan, dan mudah digunakan'
    },
    {
      icon: '🔒',
      title: 'Tingkat Terima Beras',
      description: 'Keamanan website dan data client adalah prioritas utama kami'
    },
    {
      icon: '🚀',
      title: 'Ajak Jago dan Cepat',
      description: 'Website super cepat dengan loading time di bawah 3 detik'
    },
    {
      icon: '📱',
      title: 'Full Support',
      description: 'Tim siap membantu 24/7 via WhatsApp untuk segala kebutuhan Anda'
    },
    {
      icon: '💰',
      title: 'Terima Beras Terjangkau',
      description: 'Harga kompetitif dengan kualitas premium, cocok untuk semua skala bisnis'
    } ,
   
    
  ];
  
  useState(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-yellow-500/20">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-yellow-400">FauzanLabz</a>

            <button
              className="md:hidden text-yellow-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className="hidden md:flex items-center gap-8">
              <a href="/" className="hover:text-yellow-400 transition">Bantu Bisnis Kamu Jualan Online Lewat Website</a>
              <a href="#pricing" className="hover:text-yellow-400 transition">Jasa Pembuatan Website Proffesional</a>
              <a href="#kontak" className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
                Hubungi Kami
              </a>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="/" className="block hover:text-yellow-400 transition">Bantu Bisnis Kamu Jualan Online Lewat Website</a>  
              <a href="#pricing" className="block hover:text-yellow-400 transition">Jasa Pembuatan Website Proffesional</a>
              <a href="#kontak" className="block bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold text-center">
                Hubungi Kami
              </a>
            </div>
          )}
        </nav>
      </header>

      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #fbbf24 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Jasa Pembuatan Website<br />
            <span className="text-yellow-400">Profesional & Mobile-Friendly</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Butuh website untuk bisnis kamu? <span className="text-yellow-400 font-bold">FauzanLabz</span> siap bantu buatkan website company profile, landing page, hingga toko online yang optimal untuk menarik customer dan meningkatkan penjualan!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/6281234567890?text=Halo%20saya%20tertarik%20konsultasi%20pembuatan%20website"
              className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 transition transform hover:scale-105"
            >
              <Phone className="inline mr-2" size={20} />
              Konsultasi via WhatsApp
            </a>
            <a
              href="#pricing"
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 hover:text-black transition"
            >
              Lihat Harga
            </a>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="text-yellow-400">Project Showcase</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Berbagai project website yang telah kami kerjakan untuk client dari berbagai industri
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {portfolioGallery.map((item, index) => (
              <div key={index} className="group relative overflow-hidden rounded-xl bg-gray-900">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-yellow-400 text-sm font-semibold">{item.category}</span>
                    <h3 className="text-xl font-bold mt-1">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="text-yellow-400">Layanan Lainnya</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto mb-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-gray-900 border border-yellow-500/20 rounded-lg p-6 hover:border-yellow-400 transition">
                <h3 className="font-bold text-lg mb-2">{service.name}</h3>
                <p className="text-yellow-400 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://wa.me/6281234567890"
              className="inline-block bg-gray-900 border border-yellow-400 text-yellow-400 px-6 py-3 rounded-lg hover:bg-yellow-400 hover:text-black transition"
            >
              Social Media Management
            </a>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-yellow-400">Pricelist Layanan</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Solusi lengkap untuk bisnis, harga anda eksis di dunia online. Pilih paket yang sesuai kebutuhan!
          </p>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
            {pricingPackages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-gradient-to-b ${
                  pkg.popular
                    ? 'from-yellow-400/10 to-gray-900 border-2 border-yellow-400 scale-105'
                    : 'from-gray-900 to-black border border-yellow-500/20'
                } rounded-2xl p-8 hover:border-yellow-400 transition`}
              >
                {pkg.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-yellow-400 text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-1">
                      <Star size={16} fill="currentColor" />
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-6 mt-4">
                  <h3 className="text-3xl font-bold mb-2">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-yellow-400 mb-2">{pkg.price}</div>
                  <p className="text-gray-400 text-sm">{pkg.description}</p>
                </div>

                <div className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center mt-0.5">
                        <Check size={14} className="text-black font-bold" />
                      </div>
                      <span className={`text-sm ${feature.bold ? 'font-bold text-yellow-400' : 'text-gray-300'}`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-black/50 rounded-lg p-4 mb-6">
                  <p className="text-xs text-gray-400">
                    <span className="font-semibold text-yellow-400">Catatan:</span> {pkg.notes}
                  </p>
                </div>

                <a
                  href={`https://wa.me/6281234567890?text=Halo%20saya%20tertarik%20dengan%20paket%20${pkg.name}`}
                  className={`block text-center font-bold py-4 rounded-lg transition transform hover:scale-105 ${
                    pkg.popular
                      ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                      : 'bg-gray-800 text-yellow-400 border border-yellow-400 hover:bg-yellow-400 hover:text-black'
                  }`}
                >
                  Order Sekarang
                </a>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-gray-900 border border-yellow-500/20 rounded-2xl p-8">
            <p className="text-center text-gray-300 mb-4">
              <span className="text-yellow-400 font-bold">*Harga sewaktu-waktu bisa berubah.</span> All quoted best prices will work depend dan manual review project.
            </p>
            <p className="text-center text-sm text-gray-400">
              Untuk custom request atau kebutuhan khusus, silakan hubungi kami untuk diskusi lebih lanjut.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Kenapa Harus <span className="text-yellow-400">FauzanLabz ?</span>
          </h2> 

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {advantages.map((advantage, index) => (
              <div key={index} className="bg-black border border-yellow-500/20 rounded-xl p-6 hover:border-yellow-400 transition">
                <div className="text-5xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                <p className="text-gray-400">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border-2 border-yellow-400 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Siap Bikin Website Profesional untuk Bisnismu?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Mulai dari company profile, landing page, sampai toko online yang optimal untuk menarik customer dan meningkatkan penjualan - kita bikin semuanya untuk kamu mudah mengelola website tanpa ribet!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6281234567890?text=Halo%20saya%20ingin%20konsultasi%20website"
                className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 transition transform hover:scale-105"
              >
                <Phone className="inline mr-2" size={20} />
                Konsultasi via WhatsApp
              </a>
              <a
                href="/"
                className="bg-gray-900 border border-yellow-400 text-yellow-400 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 hover:text-black transition"
              >
                Kembali ke Home
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-yellow-500/30">
              <p className="text-gray-400">
                Gratis konsultasi & penawaran cepat via WhatsApp!<br />
                Klik tombol di bawah untuk mulai diskusi bersama kami sekar ang!
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black border-t border-yellow-500/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">FauzanLabz</h3>
              <p className="text-gray-400">
                Jasa pembuatan website profesional untuk membantu bisnis Anda berkembang di era digital.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Menu</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/" className="hover:text-yellow-400 transition">Home</a></li>
                <li><a href="#portfolio" className="hover:text-yellow-400 transition">Portfolio</a></li>
                <li><a href="#pricing" className="hover:text-yellow-400 transition">Harga</a></li>
                <li><a href="#kontak" className="hover:text-yellow-400 transition">Kontak</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Hubungi Kami</h4>
              <ul className="space-y-2 text-gray-400">
                <li>WhatsApp: 0853-6340-7399</li>
                <li>Email: fauzanalditester@gmail.com</li>
                <li>Jam Kerja: 09:00 - 21:00 WIB</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 FauzanLabz.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/6281234567890?text=Halo%20saya%20tertarik%20dengan%20jasa%20pembuatan%20website"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition transform hover:scale-110 z-50"
        aria-label="WhatsApp"
      >
        <Phone size={28} />
      </a>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 bg-yellow-400 text-black p-3 rounded-full shadow-lg hover:bg-yellow-500 transition transform hover:scale-110 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  );
};

export default PricingPage;
