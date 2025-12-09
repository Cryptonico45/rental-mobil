import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import { Car, Shield, Clock, CreditCard, ArrowRight, Star } from 'lucide-react';
import heroImage from '@/assets/hero-car.jpg';

const Index = () => {
  const features = [
    {
      icon: Car,
      title: 'Armada Terlengkap',
      description: 'Pilihan mobil dari berbagai brand terkemuka dengan kondisi prima.',
    },
    {
      icon: Shield,
      title: 'Aman & Terjamin',
      description: 'Semua kendaraan dilengkapi asuransi dan perawatan berkala.',
    },
    {
      icon: Clock,
      title: 'Proses Cepat',
      description: 'Booking online mudah dengan konfirmasi dalam hitungan menit.',
    },
    {
      icon: CreditCard,
      title: 'Harga Transparan',
      description: 'Tanpa biaya tersembunyi, bayar sesuai yang tertera.',
    },
  ];

  const testimonials = [
    {
      name: 'Budi Santoso',
      role: 'Pengusaha',
      content: 'Layanan yang sangat profesional. Mobil selalu dalam kondisi bersih dan terawat.',
      rating: 5,
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Traveler',
      content: 'Proses booking sangat mudah dan cepat. Recommended untuk road trip!',
      rating: 5,
    },
    {
      name: 'Ahmad Dahlan',
      role: 'Profesional',
      content: 'Harga kompetitif dengan kualitas mobil yang premium. Pasti langganan.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Luxury car showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Sewa Mobil Premium dengan{' '}
              <span className="text-primary">Mudah & Cepat</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Nikmati pengalaman berkendara terbaik dengan armada mobil pilihan. 
              Booking online 24/7 dengan proses approval instan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="text-base">
                <Link to="/katalog">
                  Lihat Katalog
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base">
                <Link to="/register">Daftar Sekarang</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kami berkomitmen memberikan layanan rental mobil terbaik dengan standar kualitas tinggi.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Testimoni dari pelanggan setia kami.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Siap untuk Berkendara?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Daftar sekarang dan dapatkan akses ke armada mobil premium kami dengan harga terbaik.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/register">Mulai Sekarang</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Car className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">RentCar Pro</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2024 RentCar Pro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
