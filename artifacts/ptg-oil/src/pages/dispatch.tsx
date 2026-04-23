import React, { useState } from "react";
import { 
  useListDispatches, 
  useCreateDispatch, 
  getListDispatchesQueryKey,
  useListProducts,
  DispatchInputMode,
  DispatchInputStatus
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Truck, Ship } from "lucide-react";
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
import { formatMT, formatDate } from "@/lib/format";
import { DispatchStatusBadge } from "@/components/ui/status-badge";

export default function Dispatch() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: dispatches, isLoading } = useListDispatches();

  return (
    <div className="space-y-6">
      <PageHeader 
        title="ارسال و بارگیری" 
        description="مدیریت ناوگان حمل و نقل، تانکرها و کشتی‌ها"
        action={
          <CreateDispatchDialog 
            open={isCreateOpen} 
            onOpenChange={setIsCreateOpen} 
            onSuccess={() => {
              setIsCreateOpen(false);
              queryClient.invalidateQueries({ queryKey: getListDispatchesQueryKey() });
            }}
          />
        }
      />

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>شماره بارنامه</TableHead>
                <TableHead>تاریخ</TableHead>
                <TableHead>وسیله نقلیه</TableHead>
                <TableHead>محصول</TableHead>
                <TableHead>مقدار</TableHead>
                <TableHead>مبدا / مقصد</TableHead>
                <TableHead>پیمانکار / ناوگان</TableHead>
                <TableHead>وضعیت</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    {Array(8).fill(0).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : dispatches && dispatches.length > 0 ? (
                dispatches.map((dispatch) => (
                  <TableRow key={dispatch.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell className="font-medium text-primary">{dispatch.dispatchNo}</TableCell>
                    <TableCell>{formatDate(dispatch.dispatchDate)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        {dispatch.mode === "truck" ? <Truck className="w-4 h-4" /> : <Ship className="w-4 h-4" />}
                        <span>{dispatch.mode === "truck" ? "کامیون/تانکر" : "کشتی"}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{dispatch.productName}</TableCell>
                    <TableCell>{formatMT(dispatch.quantityMt)}</TableCell>
                    <TableCell>
                      <div className="flex flex-col text-sm">
                        <span className="text-muted-foreground text-xs">از: {dispatch.origin}</span>
                        <span>به: {dispatch.destination}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col text-sm">
                        <span>{dispatch.carrierName || "-"}</span>
                        <span className="text-muted-foreground text-xs">{dispatch.vehicleRef || "-"}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DispatchStatusBadge status={dispatch.status} />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <Truck className="w-10 h-10 text-muted-foreground/30 mb-2" />
                      <p>هیچ بارنامه‌ای یافت نشد</p>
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

function CreateDispatchDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { data: products } = useListProducts();
  const { mutate: createDispatch, isPending } = useCreateDispatch();
  
  const [formData, setFormData] = useState({
    dispatchNo: "",
    dispatchDate: new Date().toISOString().split('T')[0],
    mode: "truck" as DispatchInputMode,
    productId: "",
    quantityMt: "",
    origin: "",
    destination: "",
    carrierName: "",
    vehicleRef: "",
    status: "planned" as DispatchInputStatus,
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productId) {
      toast.error("لطفا محصول را انتخاب کنید");
      return;
    }

    createDispatch({
      data: {
        ...formData,
        productId: parseInt(formData.productId)
      }
    }, {
      onSuccess: () => {
        toast.success("بارنامه با موفقیت ثبت شد");
        setFormData({
          dispatchNo: "",
          dispatchDate: new Date().toISOString().split('T')[0],
          mode: "truck",
          productId: "",
          quantityMt: "",
          origin: "",
          destination: "",
          carrierName: "",
          vehicleRef: "",
          status: "planned",
          notes: ""
        });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت بارنامه");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-2" />
          ثبت ارسال جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت ارسال / بارنامه</DialogTitle>
            <DialogDescription>
              اطلاعات حمل و نقل محصول را وارد کنید.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="dispatchNo">شماره بارنامه/ارسال</Label>
              <Input 
                id="dispatchNo" 
                required 
                value={formData.dispatchNo}
                onChange={e => setFormData({...formData, dispatchNo: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dispatchDate">تاریخ</Label>
              <Input 
                id="dispatchDate" 
                type="date" 
                required 
                value={formData.dispatchDate}
                onChange={e => setFormData({...formData, dispatchDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>نوع وسیله</Label>
              <Select value={formData.mode} onValueChange={(v: DispatchInputMode) => setFormData({...formData, mode: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="truck">کامیون / تانکر</SelectItem>
                  <SelectItem value="vessel">کشتی</SelectItem>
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
              <Label>وضعیت</Label>
              <Select value={formData.status} onValueChange={(v: DispatchInputStatus) => setFormData({...formData, status: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planned">برنامه‌ریزی شده</SelectItem>
                  <SelectItem value="in_transit">در حال ارسال</SelectItem>
                  <SelectItem value="delivered">تحویل داده شده</SelectItem>
                  <SelectItem value="cancelled">لغو شده</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="origin">مبدا</Label>
              <Input 
                id="origin" 
                required 
                value={formData.origin}
                onChange={e => setFormData({...formData, origin: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="destination">مقصد</Label>
              <Input 
                id="destination" 
                required 
                value={formData.destination}
                onChange={e => setFormData({...formData, destination: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="carrierName">پیمانکار / نام ناوگان (اختیاری)</Label>
              <Input 
                id="carrierName" 
                value={formData.carrierName}
                onChange={e => setFormData({...formData, carrierName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleRef">شماره پلاک / نام کشتی (اختیاری)</Label>
              <Input 
                id="vehicleRef" 
                value={formData.vehicleRef}
                onChange={e => setFormData({...formData, vehicleRef: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>انصراف</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "در حال ثبت..." : "ثبت ارسال"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
