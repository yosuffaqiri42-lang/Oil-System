import React, { useState } from "react";
import { 
  useListSales, 
  useCreateSale, 
  getListSalesQueryKey,
  useListProducts,
  useListCompanies
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus, ShoppingCart } from "lucide-react";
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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency, formatMT, formatDate } from "@/lib/format";

export default function Sales() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: sales, isLoading } = useListSales();

  return (
    <div className="space-y-6">
      <PageHeader 
        title="فروش" 
        description="ثبت و مدیریت فاکتورهای فروش"
        action={
          <CreateSaleDialog 
            open={isCreateOpen} 
            onOpenChange={setIsCreateOpen} 
            onSuccess={() => {
              setIsCreateOpen(false);
              queryClient.invalidateQueries({ queryKey: getListSalesQueryKey() });
            }}
          />
        }
      />

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>شماره فاکتور</TableHead>
                <TableHead>تاریخ</TableHead>
                <TableHead>مشتری</TableHead>
                <TableHead>محصول</TableHead>
                <TableHead>مقدار</TableHead>
                <TableHead>قیمت واحد</TableHead>
                <TableHead>مبلغ کل</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    {Array(7).fill(0).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : sales && sales.length > 0 ? (
                sales.map((sale) => (
                  <TableRow key={sale.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell className="font-medium text-primary">{sale.saleNo}</TableCell>
                    <TableCell>{formatDate(sale.saleDate)}</TableCell>
                    <TableCell>{sale.customerName}</TableCell>
                    <TableCell>{sale.productName}</TableCell>
                    <TableCell>{formatMT(sale.quantityMt)}</TableCell>
                    <TableCell className="text-muted-foreground">{formatCurrency(sale.unitPriceUsd, sale.currency)}</TableCell>
                    <TableCell className="font-bold text-emerald-600">{formatCurrency(sale.totalUsd, sale.currency)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <ShoppingCart className="w-10 h-10 text-muted-foreground/30 mb-2" />
                      <p>هیچ رکورد فروشی یافت نشد</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

function CreateSaleDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { data: products } = useListProducts();
  const { data: companies } = useListCompanies({ kind: "customer" });
  const { mutate: createSale, isPending } = useCreateSale();
  
  const [formData, setFormData] = useState({
    saleNo: "",
    saleDate: new Date().toISOString().split('T')[0],
    customerId: "",
    productId: "",
    quantityMt: "",
    unitPriceUsd: "",
    currency: "USD",
    notes: ""
  });

  const totalPreview = (parseFloat(formData.quantityMt) || 0) * (parseFloat(formData.unitPriceUsd) || 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productId || !formData.customerId) {
      toast.error("لطفا مشتری و محصول را انتخاب کنید");
      return;
    }

    createSale({
      data: {
        ...formData,
        customerId: parseInt(formData.customerId),
        productId: parseInt(formData.productId)
      }
    }, {
      onSuccess: () => {
        toast.success("فروش با موفقیت ثبت شد");
        setFormData({
          saleNo: "",
          saleDate: new Date().toISOString().split('T')[0],
          customerId: "",
          productId: "",
          quantityMt: "",
          unitPriceUsd: "",
          currency: "USD",
          notes: ""
        });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت فروش");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-2" />
          ثبت فروش جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت فاکتور فروش</DialogTitle>
            <DialogDescription>
              جزئیات فروش به مشتری را وارد کنید.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="saleNo">شماره فاکتور</Label>
              <Input 
                id="saleNo" 
                required 
                value={formData.saleNo}
                onChange={e => setFormData({...formData, saleNo: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="saleDate">تاریخ</Label>
              <Input 
                id="saleDate" 
                type="date" 
                required 
                value={formData.saleDate}
                onChange={e => setFormData({...formData, saleDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>مشتری</Label>
              <Select value={formData.customerId} onValueChange={v => setFormData({...formData, customerId: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {companies?.map(c => (
                    <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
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
              <Label htmlFor="quantityMt">مقدار (MT)</Label>
              <Input 
                id="quantityMt" 
                type="number" 
                step="0.01" 
                required 
                value={formData.quantityMt}
                onChange={e => setFormData({...formData, quantityMt: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unitPriceUsd">قیمت واحد</Label>
              <Input 
                id="unitPriceUsd" 
                type="number" 
                step="0.01" 
                required 
                value={formData.unitPriceUsd}
                onChange={e => setFormData({...formData, unitPriceUsd: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>ارز</Label>
              <Select value={formData.currency} onValueChange={v => setFormData({...formData, currency: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">دلار (USD)</SelectItem>
                  <SelectItem value="EUR">یورو (EUR)</SelectItem>
                  <SelectItem value="AED">درهم (AED)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>مبلغ کل (محاسبه خودکار)</Label>
              <div className="h-10 px-3 py-2 rounded-md border border-input bg-muted flex items-center font-bold text-emerald-600">
                {formatCurrency(totalPreview, formData.currency)}
              </div>
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="notes">توضیحات (اختیاری)</Label>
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
              {isPending ? "در حال ثبت..." : "ثبت فروش"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
