import React, { useState } from "react";
import { 
  useListPlattsPrices, 
  useCreatePlattsPrice, 
  getListPlattsPricesQueryKey,
  useListFxRates,
  useCreateFxRate,
  getListFxRatesQueryKey,
  useListProducts
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus, LineChart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency, formatDate } from "@/lib/format";

export default function Prices() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="قیمت‌ها و نرخ ارز" 
        description="ثبت و مشاهده شاخص‌های پلتس (Platts) و نرخ برابری ارزها"
      />

      <Tabs defaultValue="platts">
        <TabsList className="mb-4">
          <TabsTrigger value="platts">شاخص‌های پلتس</TabsTrigger>
          <TabsTrigger value="fx">نرخ ارز</TabsTrigger>
        </TabsList>
        
        <TabsContent value="platts" className="mt-0">
          <PlattsPricesTab />
        </TabsContent>
        
        <TabsContent value="fx" className="mt-0">
          <FxRatesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PlattsPricesTab() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: prices, isLoading } = useListPlattsPrices();

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="p-4 border-b border-border flex justify-between items-center bg-muted/20">
        <h3 className="font-medium">آخرین شاخص‌های ثبت شده</h3>
        <CreatePlattsPriceDialog 
          open={isCreateOpen} 
          onOpenChange={setIsCreateOpen} 
          onSuccess={() => {
            setIsCreateOpen(false);
            queryClient.invalidateQueries({ queryKey: getListPlattsPricesQueryKey() });
          }}
        />
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead>محصول</TableHead>
              <TableHead>تاریخ قیمت</TableHead>
              <TableHead>قیمت (USD)</TableHead>
              <TableHead>توضیحات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  {Array(4).fill(0).map((_, j) => (
                    <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                  ))}
                </TableRow>
              ))
            ) : prices && prices.length > 0 ? (
              prices.map((price) => (
                <TableRow key={price.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-medium">{price.productName}</TableCell>
                  <TableCell>{formatDate(price.priceDate)}</TableCell>
                  <TableCell className="text-emerald-600 font-medium">{formatCurrency(price.priceUsd)}</TableCell>
                  <TableCell className="text-muted-foreground">{price.notes || "-"}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center">
                    <LineChart className="w-10 h-10 text-muted-foreground/30 mb-2" />
                    <p>هیچ قیمتی یافت نشد</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function FxRatesTab() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: rates, isLoading } = useListFxRates();

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="p-4 border-b border-border flex justify-between items-center bg-muted/20">
        <h3 className="font-medium">آخرین نرخ‌های ارز</h3>
        <CreateFxRateDialog 
          open={isCreateOpen} 
          onOpenChange={setIsCreateOpen} 
          onSuccess={() => {
            setIsCreateOpen(false);
            queryClient.invalidateQueries({ queryKey: getListFxRatesQueryKey() });
          }}
        />
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead>ارز</TableHead>
              <TableHead>تاریخ</TableHead>
              <TableHead>نرخ برابری (نسبت به USD)</TableHead>
              <TableHead>توضیحات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  {Array(4).fill(0).map((_, j) => (
                    <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                  ))}
                </TableRow>
              ))
            ) : rates && rates.length > 0 ? (
              rates.map((rate) => (
                <TableRow key={rate.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-medium">{rate.currency}</TableCell>
                  <TableCell>{formatDate(rate.rateDate)}</TableCell>
                  <TableCell dir="ltr" className="text-right font-medium">{parseFloat(rate.rateToUsd).toFixed(4)}</TableCell>
                  <TableCell className="text-muted-foreground">{rate.notes || "-"}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center">
                    <LineChart className="w-10 h-10 text-muted-foreground/30 mb-2" />
                    <p>هیچ نرخ ارزی یافت نشد</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function CreatePlattsPriceDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { data: products } = useListProducts();
  const { mutate: createPrice, isPending } = useCreatePlattsPrice();
  
  const [formData, setFormData] = useState({
    productId: "",
    priceDate: new Date().toISOString().split('T')[0],
    priceUsd: "",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productId) {
      toast.error("لطفا محصول را انتخاب کنید");
      return;
    }

    createPrice({
      data: {
        ...formData,
        productId: parseInt(formData.productId)
      }
    }, {
      onSuccess: () => {
        toast.success("قیمت با موفقیت ثبت شد");
        setFormData({ ...formData, priceUsd: "", notes: "" });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت قیمت");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-1" />
          ثبت قیمت جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت شاخص پلتس</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>محصول</Label>
              <Select value={formData.productId} onValueChange={v => setFormData({...formData, productId: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {products?.map(p => (
                    <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceDate">تاریخ</Label>
              <Input 
                id="priceDate" 
                type="date" 
                required 
                value={formData.priceDate}
                onChange={e => setFormData({...formData, priceDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceUsd">قیمت (USD)</Label>
              <Input 
                id="priceUsd" 
                type="number" 
                step="0.01" 
                required 
                value={formData.priceUsd}
                onChange={e => setFormData({...formData, priceUsd: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">توضیحات</Label>
              <Input 
                id="notes" 
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>انصراف</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "در حال ثبت..." : "ثبت قیمت"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function CreateFxRateDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { mutate: createRate, isPending } = useCreateFxRate();
  
  const [formData, setFormData] = useState({
    currency: "AED",
    rateDate: new Date().toISOString().split('T')[0],
    rateToUsd: "",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createRate({
      data: formData
    }, {
      onSuccess: () => {
        toast.success("نرخ ارز با موفقیت ثبت شد");
        setFormData({ ...formData, rateToUsd: "", notes: "" });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت نرخ ارز");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-1" />
          ثبت نرخ جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت نرخ ارز</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>ارز</Label>
              <Select value={formData.currency} onValueChange={v => setFormData({...formData, currency: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EUR">یورو (EUR)</SelectItem>
                  <SelectItem value="AED">درهم (AED)</SelectItem>
                  <SelectItem value="AFN">افغانی (AFN)</SelectItem>
                  <SelectItem value="RUB">روبل (RUB)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rateDate">تاریخ</Label>
              <Input 
                id="rateDate" 
                type="date" 
                required 
                value={formData.rateDate}
                onChange={e => setFormData({...formData, rateDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rateToUsd">نرخ برابری (به USD)</Label>
              <Input 
                id="rateToUsd" 
                type="number" 
                step="0.0001" 
                required 
                value={formData.rateToUsd}
                onChange={e => setFormData({...formData, rateToUsd: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">مثال: ۱ درهم = ۰.۲۷۲۲ دلار</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fx_notes">توضیحات</Label>
              <Input 
                id="fx_notes" 
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>انصراف</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "در حال ثبت..." : "ثبت نرخ"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
