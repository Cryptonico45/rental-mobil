import { Car } from '@/lib/api';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Fuel } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleRent = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/katalog/${car.id}`);
  };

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
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="relative aspect-video bg-muted overflow-hidden">
        <img
          src={car.imageUrl || '/placeholder.svg'}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className={`absolute top-3 right-3 ${statusColors[car.status]}`}>
          {statusLabels[car.status]}
        </Badge>
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-lg text-foreground">{car.name}</h3>
            <p className="text-sm text-muted-foreground">{car.brand}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-3">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>Per Hari</span>
          </div>
          <div className="flex items-center gap-1">
            <Fuel className="h-4 w-4" />
            <span>{car.plateNumber}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div>
          <span className="text-xl font-bold text-primary">
            Rp {car.pricePerDay?.toLocaleString('id-ID')}
          </span>
          <span className="text-sm text-muted-foreground">/hari</span>
        </div>
        <Button
          onClick={handleRent}
          disabled={car.status !== 'available'}
          size="sm"
        >
          Sewa Sekarang
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CarCard;
