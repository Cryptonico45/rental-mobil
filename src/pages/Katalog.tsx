import { useState, useEffect } from 'react';
import { carAPI, Car } from '@/lib/api';
import Navbar from '@/components/layout/Navbar';
import CarCard from '@/components/cars/CarCard';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Loader2, Car as CarIcon } from 'lucide-react';

const Katalog = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    filterCars();
  }, [cars, searchTerm, brandFilter, priceFilter]);

  const fetchCars = async () => {
    try {
      const response = await carAPI.getAll();
      const availableCars = response.data.filter((car: Car) => car.status === 'available');
      setCars(availableCars);
    } catch (error) {
      console.error('Failed to fetch cars:', error);
      // Demo data for preview
      setCars([
        { id: 1, name: 'Toyota Avanza', brand: 'Toyota', plateNumber: 'B 1234 ABC', pricePerDay: 350000, status: 'available', imageUrl: '/placeholder.svg' },
        { id: 2, name: 'Honda CR-V', brand: 'Honda', plateNumber: 'B 5678 DEF', pricePerDay: 550000, status: 'available', imageUrl: '/placeholder.svg' },
        { id: 3, name: 'Mitsubishi Pajero', brand: 'Mitsubishi', plateNumber: 'B 9012 GHI', pricePerDay: 750000, status: 'available', imageUrl: '/placeholder.svg' },
        { id: 4, name: 'Toyota Innova', brand: 'Toyota', plateNumber: 'B 3456 JKL', pricePerDay: 450000, status: 'available', imageUrl: '/placeholder.svg' },
        { id: 5, name: 'Honda Jazz', brand: 'Honda', plateNumber: 'B 7890 MNO', pricePerDay: 300000, status: 'available', imageUrl: '/placeholder.svg' },
        { id: 6, name: 'Suzuki Ertiga', brand: 'Suzuki', plateNumber: 'B 1357 PQR', pricePerDay: 320000, status: 'available', imageUrl: '/placeholder.svg' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const filterCars = () => {
    let result = [...cars];

    if (searchTerm) {
      result = result.filter(
        (car) =>
          car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          car.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (brandFilter !== 'all') {
      result = result.filter((car) => car.brand === brandFilter);
    }

    if (priceFilter !== 'all') {
      switch (priceFilter) {
        case 'low':
          result = result.filter((car) => car.pricePerDay < 400000);
          break;
        case 'medium':
          result = result.filter((car) => car.pricePerDay >= 400000 && car.pricePerDay < 600000);
          break;
        case 'high':
          result = result.filter((car) => car.pricePerDay >= 600000);
          break;
      }
    }

    setFilteredCars(result);
  };

  const uniqueBrands = [...new Set(cars.map((car) => car.brand))];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Katalog Mobil</h1>
          <p className="text-muted-foreground">
            Temukan mobil yang sesuai dengan kebutuhan Anda
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari mobil..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={brandFilter} onValueChange={setBrandFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter Brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Brand</SelectItem>
              {uniqueBrands.map((brand) => (
                <SelectItem key={brand} value={brand}>
                  {brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={priceFilter} onValueChange={setPriceFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter Harga" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Harga</SelectItem>
              <SelectItem value="low">{"< Rp 400.000"}</SelectItem>
              <SelectItem value="medium">Rp 400.000 - Rp 600.000</SelectItem>
              <SelectItem value="high">{"> Rp 600.000"}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredCars.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              Menampilkan {filteredCars.length} mobil
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <CarIcon className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Tidak ada mobil ditemukan</h3>
            <p className="text-muted-foreground">Coba ubah filter pencarian Anda</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Katalog;
