import { useState, useEffect } from 'react';
import { carAPI, Car } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Pencil, Trash2, Loader2, Search, Image } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const CarsManagement = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    plateNumber: '',
    pricePerDay: '',
    status: 'available' as Car['status'],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await carAPI.getAll();
      setCars(response.data);
    } catch (error) {
      // Demo data
      setCars([
        { id: 1, name: 'Toyota Avanza', brand: 'Toyota', plate_number: 'B 1234 ABC', price_per_day: 350000, status: 'available' },
        { id: 2, name: 'Honda CR-V', brand: 'Honda', plate_number: 'B 5678 DEF', price_per_day: 550000, status: 'rented' },
        { id: 3, name: 'Mitsubishi Pajero', brand: 'Mitsubishi', plate_number: 'B 9012 GHI', price_per_day: 750000, status: 'available' },
        { id: 4, name: 'Toyota Innova', brand: 'Toyota', plate_number: 'B 3456 JKL', price_per_day: 450000, status: 'maintenance' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCars = cars.filter(
    (car) =>
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.plate_number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenDialog = (car?: Car) => {
    if (car) {
      setEditingCar(car);
      setFormData({
        name: car.name,
        brand: car.brand,
        plateNumber: car.plate_number,
        pricePerDay: car.price_per_day.toString(),
        status: car.status,
      });
    } else {
      setEditingCar(null);
      setFormData({
        name: '',
        brand: '',
        plateNumber: '',
        pricePerDay: '',
        status: 'available',
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const data = {
        ...formData,
        pricePerDay: parseInt(formData.pricePerDay),
      };

      if (editingCar) {
        await carAPI.update(editingCar.id, {
          ...data,
          plate_number: data.plateNumber,
          price_per_day: data.pricePerDay,
        });
        toast({ title: 'Berhasil', description: 'Mobil berhasil diupdate' });
      } else {
        const formDataObj = new FormData();
        formDataObj.append('name', data.name);
        formDataObj.append('brand', data.brand);
        formDataObj.append('plate_number', data.plateNumber);
        formDataObj.append('price_per_day', data.pricePerDay.toString());
        formDataObj.append('status', data.status);

        await carAPI.create(formDataObj);
        toast({ title: 'Berhasil', description: 'Mobil berhasil ditambahkan' });
      }

      setIsDialogOpen(false);
      fetchCars();
    } catch (error) {
      toast({ title: 'Error', description: 'Terjadi kesalahan', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Yakin ingin menghapus mobil ini?')) return;

    try {
      await carAPI.delete(id);
      toast({ title: 'Berhasil', description: 'Mobil berhasil dihapus' });
      fetchCars();
    } catch (error) {
      toast({ title: 'Error', description: 'Gagal menghapus mobil', variant: 'destructive' });
    }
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
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Manajemen Mobil</h1>
          <p className="text-muted-foreground">Kelola armada mobil Anda</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="h-4 w-4 mr-2" />
              Tambah Mobil
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingCar ? 'Edit Mobil' : 'Tambah Mobil Baru'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Mobil</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Toyota Avanza"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  placeholder="Toyota"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="plateNumber">Plat Nomor</Label>
                <Input
                  id="plateNumber"
                  value={formData.plateNumber}
                  onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
                  placeholder="B 1234 ABC"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pricePerDay">Harga per Hari (Rp)</Label>
                <Input
                  id="pricePerDay"
                  type="number"
                  value={formData.pricePerDay}
                  onChange={(e) => setFormData({ ...formData, pricePerDay: e.target.value })}
                  placeholder="350000"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value as Car['status'] })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Tersedia</SelectItem>
                    <SelectItem value="rented">Disewa</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Batal
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  {editingCar ? 'Update' : 'Tambah'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari mobil..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mobil</TableHead>
                    <TableHead>Brand</TableHead>
                    <TableHead>Plat No</TableHead>
                    <TableHead>Harga/Hari</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCars.map((car) => (
                    <TableRow key={car.id}>
                      <TableCell className="font-medium">{car.name}</TableCell>
                      <TableCell>{car.brand}</TableCell>
                      <TableCell>{car.plate_number}</TableCell>
                      <TableCell>Rp {car.price_per_day.toLocaleString('id-ID')}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[car.status]}>
                          {statusLabels[car.status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleOpenDialog(car)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDelete(car.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CarsManagement;
