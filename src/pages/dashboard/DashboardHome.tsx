import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { carAPI, rentalAPI, paymentAPI, Car, Rental, Payment } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car as CarIcon, Users, FileText, CreditCard, TrendingUp, Clock, Loader2 } from 'lucide-react';

const DashboardHome = () => {
  const { user, isAdmin, isPetugas, isPeminjam } = useAuth();

  const [stats, setStats] = useState({
    totalCars: 0,
    activeRentals: 0,
    totalRevenue: 0,
    totalUsers: 0, // Mock for now or fetch if user API exists
    userActiveRentals: 0,
    userTotalRentals: 0,
    userTotalSpent: 0,
  });

  const [recentRentals, setRecentRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (isAdmin || isPetugas) {
          const [carsRes, rentalsRes, paymentsRes] = await Promise.all([
            carAPI.getAll(),
            rentalAPI.getAll(),
            paymentAPI.getAll()
          ]);

          const cars = carsRes.data as Car[];
          const rentals = rentalsRes.data as Rental[];
          const payments = paymentsRes.data as Payment[];

          setStats({
            ...stats,
            totalCars: cars.length,
            activeRentals: rentals.filter(r => r.status === 'ongoing' || r.status === 'approved').length,
            totalRevenue: payments.reduce((acc, curr) => acc + curr.amount, 0),
            totalUsers: 156 // Placeholder as we don't have user count API yet
          });

          // Get 5 most recent rentals
          setRecentRentals(rentals.sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()).slice(0, 5));

        } else if (isPeminjam && user) {
          const rentalsRes = await rentalAPI.getByUser(user.id);
          const userRentals = rentalsRes.data as Rental[];

          // Calculate user spent based on completed rentals or payments? 
          // Using rental total_price for simplicity, ideally fetch payments by user
          const totalSpent = userRentals
            .filter(r => r.status === 'completed' || r.status === 'ongoing')
            .reduce((acc, curr) => acc + curr.total_price, 0);

          setStats({
            ...stats,
            userTotalRentals: userRentals.length,
            userActiveRentals: userRentals.filter(r => r.status === 'ongoing').length,
            userTotalSpent: totalSpent
          });

          setRecentRentals(userRentals.sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()).slice(0, 5));
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, isAdmin, isPetugas, isPeminjam]);

  const adminCards = [
    { title: 'Total Mobil', value: stats.totalCars.toString(), icon: CarIcon, change: 'Armada tersedia' },
    { title: 'Peminjaman Aktif', value: stats.activeRentals.toString(), icon: FileText, change: 'Sedang berjalan' },
    { title: 'Pendapatan', value: `Rp ${(stats.totalRevenue / 1000000).toFixed(1)}M`, icon: CreditCard, change: 'Total pendapatan' },
    // { title: 'Total User', value: '156', icon: Users, change: 'Terdaftar' }, // Hidden for now
  ];

  const userCards = [
    { title: 'Total Sewa', value: stats.userTotalRentals.toString(), icon: CarIcon, change: 'Riwayat sewa' },
    { title: 'Sewa Aktif', value: stats.userActiveRentals.toString(), icon: Clock, change: 'Sedang berjalan' },
    { title: 'Total Pengeluaran', value: `Rp ${(stats.userTotalSpent / 1000000).toFixed(1)}M`, icon: CreditCard, change: 'Total biaya sewa' },
  ];

  const displayStats = isAdmin || isPetugas ? adminCards : userCards;

  if (loading) {
    return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Selamat Datang, {user?.name}!
        </h1>
        <p className="text-muted-foreground mt-1">
          {isAdmin && 'Kelola semua aspek rental mobil dari dashboard ini.'}
          {isPetugas && 'Kelola peminjaman dan transaksi dari dashboard ini.'}
          {isPeminjam && 'Lihat riwayat sewa dan status peminjaman Anda.'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {displayStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity / Rentals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            {isAdmin || isPetugas ? 'Peminjaman Terbaru' : 'Riwayat Terbaru'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentRentals.length > 0 ? (
            <div className="space-y-4">
              {recentRentals.map((rental, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-foreground">{rental.car?.name || 'Unknown Car'} ({rental.car?.plate_number})</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(rental.start_date).toLocaleDateString()} - {new Date(rental.end_date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-medium px-2 py-1 rounded 
                            ${rental.status === 'completed' ? 'bg-green-100 text-green-700' :
                        rental.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
                          rental.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                      {rental.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">
                      Rp {rental.total_price.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">Belum ada aktivitas.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardHome;
