import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { carAPI, rentalAPI, Car } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format, differenceInDays } from 'date-fns';
import { id } from 'date-fns/locale';
import { CalendarIcon, Car as CarIcon, Fuel, ArrowLeft, Loader2, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const CarDetail = () => {
  const { id: carId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [car, setCar] = useState<Car | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRenting, setIsRenting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  useEffect(() => {
    fetchCar();
  }, [carId]);

  const fetchCar = async () => {
    try {
      const response = await carAPI.getById(parseInt(carId!));
      setCar(response.data);
    } catch (error) {
      // Demo data
      setCar({
        id: parseInt(carId!),
        name: 'Toyota Avanza',
        brand: 'Toyota',
        plateNumber: 'B 1234 ABC',
        pricePerDay: 350000,
        status: 'available',
        imageUrl: '/placeholder.svg',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const calculateTotal = () => {
    if (!startDate || !endDate || !car) return 0;
    const days = differenceInDays(endDate, startDate) + 1;
    return days > 0 ? days * car.pricePerDay : 0;
  };

  const handleRent = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!startDate || !endDate) {
      toast({
        title: 'Error',
        description: 'Pilih tanggal sewa terlebih dahulu',
        variant: 'destructive',
      });
      return;
    }

    setIsRenting(true);
    try {
      await rentalAPI.create({
        carId: parseInt(carId!),
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
      });
      toast({
        title: 'Berhasil!',
        description: 'Permintaan sewa berhasil dikirim. Menunggu persetujuan.',
      });
      setIsDialogOpen(false);
      navigate('/dashboard/rentals');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Gagal mengajukan sewa. Silakan coba lagi.',
        variant: 'destructive',
      });
    } finally {
      setIsRenting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Mobil tidak ditemukan</h1>
          <Button asChild>
            <Link to="/katalog">Kembali ke Katalog</Link>
          </Button>
        </div>
      </div>
    );
  }

  const statusColors = {
    available: 'bg-green-500/10 text-green-600 border-green-500/20',
    rented: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    maintenance: 'bg-red-500/10 text-red-600 border-red-500/20',
  };

  const statusLabels = {
    available: 'Tersedia',
    rented: 'Disewa',
    maintenance: 'Maintenance',
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate('/katalog')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali ke Katalog
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="aspect-video rounded-xl overflow-hidden bg-muted">
            <img
              src={car.imageUrl || '/placeholder.svg'}
              alt={car.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">{car.name}</h1>
                <p className="text-muted-foreground text-lg">{car.brand}</p>
              </div>
              <Badge className={statusColors[car.status]}>
                {statusLabels[car.status]}
              </Badge>
            </div>

            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-bold text-primary">
                Rp {car.pricePerDay.toLocaleString('id-ID')}
              </span>
              <span className="text-muted-foreground">/hari</span>
            </div>

            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <CarIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Plat Nomor</p>
                      <p className="font-semibold text-foreground">{car.plateNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Fuel className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Brand</p>
                      <p className="font-semibold text-foreground">{car.brand}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {car.status === 'available' ? (
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-full">
                    Sewa Sekarang
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Sewa {car.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label>Tanggal Mulai</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !startDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {startDate ? format(startDate, "PPP", { locale: id }) : "Pilih tanggal"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={startDate}
                            onSelect={setStartDate}
                            disabled={(date) => date < new Date()}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label>Tanggal Selesai</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !endDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {endDate ? format(endDate, "PPP", { locale: id }) : "Pilih tanggal"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={endDate}
                            onSelect={setEndDate}
                            disabled={(date) => date < (startDate || new Date())}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {startDate && endDate && (
                      <Card className="bg-muted/50">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Total Biaya:</span>
                            <span className="text-xl font-bold text-primary">
                              Rp {calculateTotal().toLocaleString('id-ID')}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {differenceInDays(endDate, startDate) + 1} hari x Rp {car.pricePerDay.toLocaleString('id-ID')}
                          </p>
                        </CardContent>
                      </Card>
                    )}

                    <Button
                      className="w-full"
                      onClick={handleRent}
                      disabled={isRenting || !startDate || !endDate}
                    >
                      {isRenting ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Check className="h-4 w-4 mr-2" />
                      )}
                      Konfirmasi Sewa
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            ) : (
              <Button size="lg" className="w-full" disabled>
                {statusLabels[car.status]}
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CarDetail;
