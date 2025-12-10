import { useState, useEffect } from 'react';
import { rentalAPI, Rental } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Search, Check, X, RotateCcw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

const RentalsManagement = () => {
  const { user, isAdmin, isPetugas, isPeminjam } = useAuth();
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRentals();
  }, []);

  const fetchRentals = async () => {
    try {
      const response = isPeminjam && user
        ? await rentalAPI.getByUser(user.id)
        : await rentalAPI.getAll();
      setRentals(response.data);
    } catch (error) {
      // Demo data
      setRentals([
        { id: 1, user_id: 1, car_id: 1, start_date: '2024-12-05', end_date: '2024-12-08', status: 'ongoing', total_price: 1050000, car: { id: 1, name: 'Toyota Avanza', brand: 'Toyota', plate_number: 'B 1234 ABC', price_per_day: 350000, status: 'rented' }, user: { id: 1, name: 'John Doe', email: 'john@example.com', role: 'peminjam' } },
        { id: 2, user_id: 2, car_id: 2, start_date: '2024-12-10', end_date: '2024-12-12', status: 'pending', total_price: 1100000, car: { id: 2, name: 'Honda CR-V', brand: 'Honda', plate_number: 'B 5678 DEF', price_per_day: 550000, status: 'available' }, user: { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'peminjam' } },
        { id: 3, user_id: 3, car_id: 3, start_date: '2024-12-01', end_date: '2024-12-04', status: 'completed', total_price: 3000000, car: { id: 3, name: 'Mitsubishi Pajero', brand: 'Mitsubishi', plate_number: 'B 9012 GHI', price_per_day: 750000, status: 'available' }, user: { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'peminjam' } },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await rentalAPI.approve(id);
      toast({ title: 'Berhasil', description: 'Peminjaman disetujui' });
      fetchRentals();
    } catch (error) {
      toast({ title: 'Error', description: 'Gagal menyetujui peminjaman', variant: 'destructive' });
    }
  };

  const handleComplete = async (id: number) => {
    try {
      await rentalAPI.complete(id);
      toast({ title: 'Berhasil', description: 'Mobil dikembalikan' });
      fetchRentals();
    } catch (error) {
      toast({ title: 'Error', description: 'Gagal menyelesaikan peminjaman', variant: 'destructive' });
    }
  };

  const handleCancel = async (id: number) => {
    if (!confirm('Yakin ingin membatalkan peminjaman ini?')) return;
    try {
      await rentalAPI.cancel(id);
      toast({ title: 'Berhasil', description: 'Peminjaman dibatalkan' });
      fetchRentals();
    } catch (error) {
      toast({ title: 'Error', description: 'Gagal membatalkan peminjaman', variant: 'destructive' });
    }
  };

  const filteredRentals = rentals.filter((rental) => {
    const matchesStatus = statusFilter === 'all' || rental.status === statusFilter;
    const matchesSearch =
      rental.car?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rental.user?.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const statusColors: Record<string, string> = {
    pending: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    approved: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    ongoing: 'bg-green-500/10 text-green-600 border-green-500/20',
    completed: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
    cancelled: 'bg-red-500/10 text-red-600 border-red-500/20',
  };

  const statusLabels: Record<string, string> = {
    pending: 'Pending',
    approved: 'Disetujui',
    ongoing: 'Ongoing',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {(isAdmin || isPetugas) ? 'Manajemen Peminjaman' : 'Riwayat Peminjaman'}
        </h1>
        <p className="text-muted-foreground">
          {(isAdmin || isPetugas) ? 'Kelola daftar peminjaman mobil' : 'Daftar riwayat sewa mobil Anda'}
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Disetujui</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Selesai</SelectItem>
                <SelectItem value="cancelled">Dibatalkan</SelectItem>
              </SelectContent>
            </Select>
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
                    <TableHead>ID</TableHead>
                    <TableHead>Mobil</TableHead>
                    {(isAdmin || isPetugas) && <TableHead>Peminjam</TableHead>}
                    <TableHead>Tanggal Mulai</TableHead>
                    <TableHead>Tanggal Selesai</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    {(isAdmin || isPetugas) && <TableHead className="text-right">Aksi</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRentals.map((rental) => (
                    <TableRow key={rental.id}>
                      <TableCell>#{rental.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{rental.car?.name}</p>
                          <p className="text-sm text-muted-foreground">{rental.car?.plate_number}</p>
                        </div>
                      </TableCell>
                      {(isAdmin || isPetugas) && (
                        <TableCell>{rental.user?.name}</TableCell>
                      )}
                      <TableCell>{new Date(rental.start_date).toLocaleDateString('id-ID')}</TableCell>
                      <TableCell>{new Date(rental.end_date).toLocaleDateString('id-ID')}</TableCell>
                      <TableCell>Rp {rental.total_price.toLocaleString('id-ID')}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[rental.status]}>
                          {statusLabels[rental.status]}
                        </Badge>
                      </TableCell>
                      {(isAdmin || isPetugas) && (
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            {rental.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleApprove(rental.id)}
                                >
                                  <Check className="h-4 w-4 mr-1" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-destructive"
                                  onClick={() => handleCancel(rental.id)}
                                >
                                  <X className="h-4 w-4 mr-1" />
                                  Tolak
                                </Button>
                              </>
                            )}
                            {(rental.status === 'approved' || rental.status === 'ongoing') && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleComplete(rental.id)}
                              >
                                <RotateCcw className="h-4 w-4 mr-1" />
                                Return
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredRentals.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  Tidak ada data peminjaman
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RentalsManagement;
