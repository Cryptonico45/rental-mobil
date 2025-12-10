import { useState, useEffect } from 'react';
import { paymentAPI, fineAPI, Payment, Fine } from '@/lib/api';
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Loader2, CreditCard, AlertTriangle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const TransactionsManagement = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [fines, setFines] = useState<Fine[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [isFineDialogOpen, setIsFineDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [paymentForm, setPaymentForm] = useState({
    rentalId: '',
    amount: '',
    method: 'cash',
  });

  const [fineForm, setFineForm] = useState({
    rentalId: '',
    daysLate: '',
    amount: '',
    damage: false,
    scratch: false,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [paymentsRes, finesRes] = await Promise.all([
        paymentAPI.getAll(),
        fineAPI.getAll(),
      ]);
      setPayments(paymentsRes.data);
      setFines(finesRes.data);
    } catch (error) {
      // Demo data
      setPayments([
        { id: 1, rental_id: 1, amount: 1050000, method: 'transfer', pay_date: '2024-12-05T10:00:00Z', status: 'lunas' },
        { id: 2, rental_id: 3, amount: 3000000, method: 'cash', pay_date: '2024-12-04T15:30:00Z', status: 'lunas' },
      ]);
      setFines([
        { id: 1, rental_id: 5, days_late: 2, late_fee: 200000, total_fine: 200000, amount: 200000, damage: false, scratch: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await paymentAPI.create({
        rental_id: parseInt(paymentForm.rentalId),
        amount: parseInt(paymentForm.amount),
      });
      toast({ title: 'Berhasil', description: 'Pembayaran berhasil dicatat' });
      setIsPaymentDialogOpen(false);
      setPaymentForm({ rentalId: '', amount: '', method: 'cash' });
      fetchData();
    } catch (error) {
      toast({ title: 'Error', description: 'Gagal mencatat pembayaran', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddFine = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fineAPI.create({
        rental_id: parseInt(fineForm.rentalId),
        late_days: parseInt(fineForm.daysLate) || 0,
        damage: fineForm.damage,
        scratch: fineForm.scratch,
      });
      toast({ title: 'Berhasil', description: 'Denda berhasil dicatat' });
      setIsFineDialogOpen(false);
      setFineForm({ rentalId: '', daysLate: '', amount: '', damage: false, scratch: false });
      fetchData();
    } catch (error) {
      toast({ title: 'Error', description: 'Gagal mencatat denda', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Transaksi & Denda</h1>
        <p className="text-muted-foreground">Kelola pembayaran dan denda peminjaman</p>
      </div>

      <Tabs defaultValue="payments">
        <TabsList className="mb-4">
          <TabsTrigger value="payments" className="gap-2">
            <CreditCard className="h-4 w-4" />
            Pembayaran
          </TabsTrigger>
          <TabsTrigger value="fines" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Denda
          </TabsTrigger>
        </TabsList>

        <TabsContent value="payments">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Daftar Pembayaran</CardTitle>
              <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Pembayaran
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Catat Pembayaran Baru</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddPayment} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="rentalId">ID Rental</Label>
                      <Input
                        id="rentalId"
                        type="number"
                        value={paymentForm.rentalId}
                        onChange={(e) => setPaymentForm({ ...paymentForm, rentalId: e.target.value })}
                        placeholder="Masukkan ID Rental"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="amount">Jumlah Bayar (Rp)</Label>
                      <Input
                        id="amount"
                        type="number"
                        value={paymentForm.amount}
                        onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                        placeholder="1000000"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="method">Metode Pembayaran</Label>
                      <select
                        id="method"
                        value={paymentForm.method}
                        onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      >
                        <option value="cash">Cash</option>
                        <option value="transfer">Transfer</option>
                        <option value="debit">Kartu Debit</option>
                        <option value="credit">Kartu Kredit</option>
                      </select>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
                        Batal
                      </Button>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                        Simpan
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Rental ID</TableHead>
                      <TableHead>Jumlah</TableHead>
                      <TableHead>Metode</TableHead>
                      <TableHead>Tanggal Bayar</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell>#{payment.id}</TableCell>
                        <TableCell>#{payment.rental_id}</TableCell>
                        <TableCell>Rp {payment.amount.toLocaleString('id-ID')}</TableCell>
                        <TableCell className="capitalize">{payment.method}</TableCell>
                        <TableCell>
                          {new Date(payment.pay_date).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fines">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Daftar Denda</CardTitle>
              <Dialog open={isFineDialogOpen} onOpenChange={setIsFineDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Denda
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Catat Denda Baru</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddFine} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fineRentalId">ID Rental</Label>
                      <Input
                        id="fineRentalId"
                        type="number"
                        value={fineForm.rentalId}
                        onChange={(e) => setFineForm({ ...fineForm, rentalId: e.target.value })}
                        placeholder="Masukkan ID Rental"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="daysLate">Hari Terlambat</Label>
                      <Input
                        id="daysLate"
                        type="number"
                        value={fineForm.daysLate}
                        onChange={(e) => setFineForm({ ...fineForm, daysLate: e.target.value })}
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fineAmount">Jumlah Denda (Rp)</Label>
                      <Input
                        id="fineAmount"
                        type="number"
                        value={fineForm.amount}
                        onChange={(e) => setFineForm({ ...fineForm, amount: e.target.value })}
                        placeholder="100000"
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <Label>Kondisi Mobil</Label>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="damage"
                          checked={fineForm.damage}
                          onCheckedChange={(checked) => setFineForm({ ...fineForm, damage: !!checked })}
                        />
                        <label htmlFor="damage" className="text-sm">Kerusakan</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="scratch"
                          checked={fineForm.scratch}
                          onCheckedChange={(checked) => setFineForm({ ...fineForm, scratch: !!checked })}
                        />
                        <label htmlFor="scratch" className="text-sm">Baret</label>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setIsFineDialogOpen(false)}>
                        Batal
                      </Button>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                        Simpan
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Rental ID</TableHead>
                      <TableHead>Hari Terlambat</TableHead>
                      <TableHead>Jumlah</TableHead>
                      <TableHead>Kondisi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {fines.map((fine) => (
                      <TableRow key={fine.id}>
                        <TableCell>#{fine.id}</TableCell>
                        <TableCell>#{fine.rental_id}</TableCell>
                        <TableCell>{fine.days_late} hari</TableCell>
                        <TableCell>Rp {fine.total_fine.toLocaleString('id-ID')}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {fine.damage && (
                              <Badge variant="destructive" className="text-xs">Rusak</Badge>
                            )}
                            {fine.scratch && (
                              <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-xs">
                                Baret
                              </Badge>
                            )}
                            {!fine.damage && !fine.scratch && (
                              <span className="text-muted-foreground text-sm">-</span>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TransactionsManagement;
