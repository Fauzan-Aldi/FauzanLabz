import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Menu, X, Check, Plus, Minus, Phone, ArrowUp } from 'lucide-react';
import { Play } from "lucide-react";
import { Shield, Award, Clock, Headphones } from 'lucide-react';
const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [open, setOpen] = useState(false);

  const portfolioItems = [
    {
      image: '/images/portfolio1.jpg', 
      title: 'Website Company Profile',
      category: 'Corporate',
      description: 'Website profesional untuk company profile dengan desain modern dan responsif'
    },
    {
      image: '/images/portfolio2.jpg',
      title: 'Website E-Commerce',
      category: 'OnlineHarga Shop',
      description: 'Toko online lengkap dengan sistem pembayaran dan manajemen produk'
    },
    {
      image: '/images/images1.jpg',
      title: 'Landing Page Bisnis',
      category: 'Landing Page',
      description: 'Landing page conversion-focused untuk meningkatkan penjualan'
    }
  ];

  const testimonials = [
    {
      name: 'Budi Santoso',
      business: 'Owner - Toko Furniture',
      video: '/videos/testimonial1.mp4',
      text: 'Website yang dibuat sangat profesional dan membantu bisnis saya berkembang pesat!'
    },
    {
      name: 'Siti Rahayu',
      business: 'Founder - Fashion Store',
      video: '/videos/testimonial2.mp4',
      text: 'Pelayanan sangat memuaskan, hasil sesuai ekspektasi bahkan lebih!'
    }
  ];

  const problems = [
    {
      title: 'Bisnis Sulit Berkembang',
      solution: 'Website profesional membuat bisnis Anda lebih kredibel dan mudah ditemukan online'
    },
    {
      title: 'Tidak Ada Waktu Buat Website',
      solution: 'Kami handle semua untuk Anda, dari desain hingga deployment dalam waktu cepat'
    },
    {
      title: 'Khawatir Biaya Mahal',
      solution: 'Paket harga terjangkau mulai dari 1.5jt dengan kualitas premium'
    }
  ];

  const benefits = [
    'Desain Modern & Responsif',
    'SEO Friendly untuk Ranking Google',
    'Loading Cepat & Performa Optimal',
    'Support 24/7 dari Tim Profesional',
    'Free SSL & Keamanan Terjamin',
    'Mudah Dikelola Tanpa Coding'
  ];

  const bonuses = [
    'Domain & Hosting GRATIS 1 Tahun (paket tertentu)',
    'SSL certificate untuk keamanan website',
    'Setup email profesional sesuai domain Anda',
    'Tutorial lengkah demi langkah kelola website',
    'Support maintenance 3 bulan pertama',
    'Free konsultasi strategi digital marketing'
  ];

  const faqs = [
    {
      question: 'Berapa lama proses pembuatan website?',
      answer: 'Proses pembuatan website berkisar 7-14 hari kerja tergantung kompleksitas dan paket yang dipilih.'
    },
    {
      question: 'Apakah website bisa diubah sendiri setelah jadi?',
      answer: 'Ya, kami menggunakan CMS yang user-friendly sehingga Anda bisa mengubah konten dengan mudah tanpa coding.'
    },
    {
      question: 'Apa saja yang termasuk dalam paket?',
      answer: 'Setiap paket mencakup desain custom, hosting, domain (paket tertentu), SSL certificate, dan support maintenance.'
    },
    {
      question: 'Bagaimana sistem pembayarannya?',
      answer: 'Pembayaran bisa dilakukan dengan sistem DP 50% di awal, pelunasan 50% setelah website selesai dan disetujui.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % portfolioItems.length);
    }, 5000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [portfolioItems.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % portfolioItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-yellow-500/20">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-yellow-400">FauzanLabz</div>

            <button
              className="md:hidden text-yellow-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className="hidden md:flex items-center gap-8">
              <a href="#portfolio" className="hover:text-yellow-400 transition">Bantu Bisnis Kamu Jualan Online Lewat Website</a>
              <a href="/pricing.html" className="hover:text-yellow-400 transition">Jasa Pembuatan Website Proffesional</a>
              <a href="#kontak" className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
                Hubungi Kami
              </a>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="#portfolio" className="block hover:text-yellow-400 transition">Bantu Bisnis Kamu Jualan Online Lewat Website</a>
              <a href="/pricing.html" className="block hover:text-yellow-400 transition">Jasa Pembuatan Website Proffesional</a>
              <a href="#kontak" className="block bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold text-center">
                Hubungi Kami
              </a>
            </div>
          )}
        </nav>
      </header>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-10"></div>

        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          poster="/images/hero-bg.jpg"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video>

        <div className="container mx-auto px-4 z-20 text-center">
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Naikkan <span className="text-yellow-400">Omset & Profesionalisme</span><br />
            Bisnis Lewat Website yang Kerja 24/7
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Solah bisnis kamu tertinggal website yang cepat loading, aman, SEO Juara yang pasti bisa bantu bisnis berkembang lebih CEPAT dan HEMAT!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/6281234567890?text=Halo%20saya%20tertarik%20dengan%20jasa%20pembuatan%20website"
              className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 transition transform hover:scale-105"
            >
              <Phone className="inline mr-2" size={20} />
              Konsultasi Gratis via WhatsApp
            </a>
            <a
              href="#portfolio"
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 hover:text-black transition transform hover:scale-105"
            >
              Lihat Portfolio Kami
            </a>
          </div>

          <div className="relative inline-block">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
  <img
    src="https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=800"
    alt="Professional Business"
    className="w-full max-w-4xl"
  />

  <div className="absolute inset-0 flex items-center justify-center">
    <button
      onClick={() => setOpen(true)}
      className="bg-yellow-400 w-20 h-20 rounded-full flex items-center justify-center hover:bg-yellow-500 transition transform hover:scale-110"
    >
      <Play className="w-10 h-10 text-black ml-2" />
    </button>
  </div>

  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
    <h3 className="text-2xl font-bold text-yellow-400">
      NAIKIN OMSET & PROFESIONALISME BISNIS
    </h3>
    <p className="text-xl text-white">CUMA PAKAI WEBSITE!</p>
  </div>
</div>

{/* MODAL VIDEO */}
{open && (
  <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
    <div className="relative w-full max-w-4xl aspect-video">
      <button
        onClick={() => setOpen(false)}
        className="absolute -top-10 right-0 text-white text-xl"
      >
        ✕
      </button>
      <iframe
  className="w-full h-full rounded-xl"
  src="https://www.youtube.com/embed/DUvSC0veyM8?autoplay=1"
  title="YouTube video"
  allow="autoplay; encrypted-media"
  allowFullScreen
/>

    </div>
  </div>
)}

        </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">150+</div>
              <div className="text-gray-400">Project Selesai</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">98%</div>
              <div className="text-gray-400">Client Puas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">24/7</div>
              <div className="text-gray-400">Fast Response</div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Lihat Hasil <span className="text-yellow-400">Karya Saya</span> Sebelumnya
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Portfolio website yang telah kami buat untuk berbagai klien dari berbagai industri
          </p>

          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {portfolioItems.map((item, index) => (
                  <div key={index} className="min-w-full">
                    <div className="bg-gray-800 rounded-2xl overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-96 object-cover"
                      />
                      <div className="p-8">
                        <span className="text-yellow-400 text-sm font-semibold">{item.category}</span>
                        <h3 className="text-2xl font-bold mt-2 mb-3">{item.title}</h3>
                        <p className="text-gray-400">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-yellow-400 text-black p-3 rounded-full hover:bg-yellow-500 transition"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-yellow-400 text-black p-3 rounded-full hover:bg-yellow-500 transition"
            >
              <ChevronRight size={24} />
            </button>

            <div className="flex justify-center gap-2 mt-6">
              {portfolioItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    currentSlide === index ? 'bg-yellow-400 w-8' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="text-yellow-400">150+ Klien</span> Telah Percaya
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-black border border-yellow-500/20 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-yellow-400 mb-2">150+</div>
              <div className="text-xl mb-2">Website Selesai</div>
              <p className="text-gray-400">Berbagai industri dan skala bisnis</p>
            </div>
            <div className="bg-black border border-yellow-500/20 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-yellow-400 mb-2">98%</div>
              <div className="text-xl mb-2">Tingkat Kepuasan</div>
              <p className="text-gray-400">Client puas dengan hasil kerja kami</p>
            </div>
            <div className="bg-black border border-yellow-500/20 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-yellow-400 mb-2">4.9/5</div>
              <div className="text-xl mb-2">Rating Review</div>
              <p className="text-gray-400">Dari testimoni client kami</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
             <span className="text-yellow-400">Testimonial</span> Client
          </h2>
          <p className="text-gray-400 text-center mb-12">Langsung dari client yang telah sukses dengan website kami</p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-900 rounded-2xl overflow-hidden border border-yellow-500/20">
                <video
                  controls
                  poster="/images/testimonial-thumb.jpg"
                  className="w-full h-64 object-cover bg-gray-800"
                >
                  <source src={testimonial.video} type="video/mp4" />
                </video>
                <div className="p-6">
                  <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                  <div className="font-bold text-yellow-400">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.business}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="text-yellow-400">Masalah yang Sering Dialami</span><br />
            Pemilik Bisnis
          </h2>

          <div className="max-w-5xl mx-auto space-y-6">
            {problems.map((problem, index) => (
              <div key={index} className="bg-gray-900 border-l-4 border-yellow-400 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-2xl font-bold">
                      ✗
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-red-400">Masalah: {problem.title}</h3>
                    <div className="flex items-start gap-4 mt-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl font-bold text-black">
                          ✓
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold mb-2 text-yellow-400">Solusi:</h4>
                        <p className="text-gray-300">{problem.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="layanan" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Apa yang <span className="text-yellow-400">Bikin Saya Berbeda</span> dari Jasa Website Lain?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-900 to-gray-800 border border-yellow-500/20 rounded-xl p-6 hover:border-yellow-400 transition transform hover:scale-105">
                <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center mb-4">
                  <Check size={24} className="text-black font-bold" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="text-yellow-400">Bonus & After Sales</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Dapatkan lebih dari yang Anda bayar!</p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-900 border border-yellow-500/30 rounded-2xl p-8">
              <div className="space-y-4">
                {bonuses.map((bonus, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mt-1">
                      <Check size={16} className="text-black font-bold" />
                    </div>
                    <p className="text-gray-200 text-lg">{bonus}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <p className="text-gray-300 text-center">
                  Jadi, bukan cuma dapat website berkualitas aja, tapi juga pelayanan premium yang bikin bisnis Anda lancar tanpa ribet!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontak" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">
              <span className="text-yellow-400">Formulir Serius</span>
            </h2>
            <p className="text-gray-400 text-center mb-12">
              Saya hanya melayani client yang serius ingin mengembangkan bisnisnya.<br />
              Isi form di bawah dengan lengkap dan jujur.
            </p>

            <form className="bg-gray-900 rounded-2xl p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Nomor WhatsApp Aktif *</label>
                <input
                  type="tel"
                  required
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  placeholder="08xx xxxx xxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  placeholder="email@domain.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Nama Bisnis / Brand</label>
                <input
                  type="text"
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  placeholder="Nama bisnis atau brand Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Jenis Website yang Diinginkan *</label>
                <select
                  required
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                >
                  <option value="">Pilih jenis website</option>
                  <option value="company-profile">Company Profile</option>
                  <option value="landing-page">Landing Page</option>
                  <option value="ecommerce">E-Commerce / Toko Online</option>
                  <option value="blog">Blog / Portal Berita</option>
                  <option value="custom">Custom / Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Budget yang Disiapkan *</label>
                <select
                  required
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                >
                  <option value="">Pilih range budget</option>
                  <option value="1-2jt">Rp 1.5jt - 2jt</option>
                  <option value="2-3jt">Rp 2jt - 3jt</option>
                  <option value="3-5jt">Rp 3jt - 5jt</option>
                  <option value="5jt+">Di atas Rp 5jt</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Ceritakan Detail Kebutuhan Website Anda *</label>
                <textarea
                  required
                  rows={5}
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  placeholder="Jelaskan kebutuhan, fitur yang diinginkan, referensi website, dll."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-400 text-black font-bold py-4 rounded-lg hover:bg-yellow-500 transition transform hover:scale-105"
              >
                Kirim Data dan Dapatkan Konsultasi
              </button>

              <p className="text-sm text-gray-400 text-center">
                Data Anda aman dan tidak akan disebarkan ke pihak ketiga
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="text-yellow-400">FAQ</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Pertanyaan Yang Sering Ditanyakan</p>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-yellow-500/20 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-800 transition"
                >
                  <span className="font-semibold text-left">{faq.question}</span>
                  {expandedFaq === index ? (
                    <Minus size={20} className="text-yellow-400 flex-shrink-0" />
                  ) : (
                    <Plus size={20} className="text-yellow-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-4 text-gray-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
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
                <li><a href="#portfolio" className="hover:text-yellow-400 transition">Portfolio</a></li>
                <li><a href="#layanan" className="hover:text-yellow-400 transition">Layanan</a></li>
                <li><a href="/pricing.html" className="hover:text-yellow-400 transition">Harga</a></li>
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

export default LandingPage;
