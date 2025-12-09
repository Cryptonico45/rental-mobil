import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, Users, FileText, CreditCard, TrendingUp, Clock } from 'lucide-react';

const DashboardHome = () => {
  const { user, isAdmin, isPetugas, isPeminjam } = useAuth();

  const adminStats = [
    { title: 'Total Mobil', value: '24', icon: Car, change: '+2 bulan ini' },
    { title: 'Total User', value: '156', icon: Users, change: '+12 bulan ini' },
    { title: 'Peminjaman Aktif', value: '18', icon: FileText, change: '3 pending' },
    { title: 'Pendapatan', value: 'Rp 45.2M', icon: CreditCard, change: '+15% dari bulan lalu' },
  ];

  const userStats = [
    { title: 'Total Sewa', value: '5', icon: Car, change: 'Sejak bergabung' },
    { title: 'Sewa Aktif', value: '1', icon: Clock, change: 'Berakhir 3 hari lagi' },
    { title: 'Total Bayar', value: 'Rp 2.8M', icon: CreditCard, change: 'Semua lunas' },
  ];

  const stats = isAdmin || isPetugas ? adminStats : userStats;

  const recentActivity = [
    { action: 'Mobil baru ditambahkan', detail: 'Toyota Fortuner - B 1234 XYZ', time: '2 jam lalu' },
    { action: 'Peminjaman disetujui', detail: 'Honda CR-V oleh John Doe', time: '4 jam lalu' },
    { action: 'Pembayaran diterima', detail: 'Rp 1.500.000 - Rental #123', time: '6 jam lalu' },
    { action: 'Mobil dikembalikan', detail: 'Mitsubishi Pajero - Rental #118', time: '1 hari lalu' },
  ];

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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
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

      {/* Recent Activity */}
      {(isAdmin || isPetugas) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Aktivitas Terbaru
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-foreground">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.detail}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* User Quick Actions */}
      {isPeminjam && (
        <Card>
          <CardHeader>
            <CardTitle>Sewa Aktif Anda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <div className="flex items-center gap-4">
                <div className="w-20 h-16 rounded bg-muted flex items-center justify-center">
                  <Car className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">Honda CR-V</h4>
                  <p className="text-sm text-muted-foreground">B 5678 DEF</p>
                  <p className="text-sm text-muted-foreground">
                    5 Des 2024 - 8 Des 2024
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-green-500/10 text-green-600">
                    Ongoing
                  </span>
                  <p className="text-sm font-semibold text-foreground mt-1">
                    Rp 1.650.000
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DashboardHome;
