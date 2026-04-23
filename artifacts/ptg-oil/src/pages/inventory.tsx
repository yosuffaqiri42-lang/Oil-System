import React, { useState } from "react";
import { 
  useListInventoryMovements, 
  useCreateInventoryMovement, 
  getListInventoryMovementsQueryKey,
  useListProducts,
  InventoryMovementInputDirection
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Warehouse, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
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
import { MovementDirectionBadge } from "@/components/ui/status-badge";

export default function Inventory() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: movements, isLoading } = useListInventoryMovements();

  return (
    <div className="space-y-6">
      <PageHeader 
        title="موجودی و رسیدها" 
        description="مدیریت ورود و خروج محصولات در ترمینال‌ها و مخازن"
        action={
          <CreateMovementDialog 
            open={isCreateOpen} 
            onOpenChange={setIsCreateOpen} 
            onSuccess={() => {
              setIsCreateOpen(false);
              queryClient.invalidateQueries({ queryKey: getListInventoryMovementsQueryKey() });
            }}
          />
        }
      />

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>تاریخ</TableHead>
                <TableHead>محصول</TableHead>
                <TableHead>عملیات</TableHead>
                <TableHead>مقدار</TableHead>
                <TableHead>مکان / ترمینال</TableHead>
                <TableHead>مرجع</TableHead>
                <TableHead>توضیحات</TableHead>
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
              ) : movements && movements.length > 0 ? (
                movements.map((movement) => (
                  <TableRow key={movement.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell>{formatDate(movement.movementDate)}</TableCell>
                    <TableCell className="font-medium">{movement.productName}</TableCell>
                    <TableCell>
                      <MovementDirectionBadge direction={movement.direction} />
                    </TableCell>
                    <TableCell className="font-medium">{formatMT(movement.quantityMt)}</TableCell>
                    <TableCell>{movement.location}</TableCell>
                    <TableCell className="text-muted-foreground">{movement.reference || "-"}</TableCell>
                    <TableCell className="text-muted-foreground">{movement.notes || "-"}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <Warehouse className="w-10 h-10 text-muted-foreground/30 mb-2" />
                      <p>هیچ رسیدی یافت نشد</p>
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

function CreateMovementDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { data: products } = useListProducts();
  const { mutate: createMovement, isPending } = useCreateInventoryMovement();
  
  const [formData, setFormData] = useState({
    movementDate: new Date().toISOString().split('T')[0],
    productId: "",
    direction: "in" as InventoryMovementInputDirection,
    quantityMt: "",
    location: "Terminal A",
    reference: "",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productId) {
      toast.error("لطفا محصول را انتخاب کنید");
      return;
    }

    createMovement({
      data: {
        ...formData,
        productId: parseInt(formData.productId)
      }
    }, {
      onSuccess: () => {
        toast.success("رسید انبار با موفقیت ثبت شد");
        setFormData({
          movementDate: new Date().toISOString().split('T')[0],
          productId: "",
          direction: "in",
          quantityMt: "",
          location: "Terminal A",
          reference: "",
          notes: ""
        });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت رسید");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-2" />
          ثبت رسید جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت ورود/خروج محصول</DialogTitle>
            <DialogDescription>
              اطلاعات انتقال محصول به یا از مخازن را وارد کنید.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label>نوع عملیات</Label>
              <div className="flex gap-2">
                <Button 
                  type="button"
                  variant={formData.direction === "in" ? "default" : "outline"} 
                  className={`flex-1 ${formData.direction === "in" ? "bg-emerald-600 hover:bg-emerald-700" : ""}`}
                  onClick={() => setFormData({...formData, direction: "in"})}
                >
                  <ArrowDownToLine className="w-4 h-4 ml-2" />
                  ورود
                </Button>
                <Button 
                  type="button"
                  variant={formData.direction === "out" ? "default" : "outline"} 
                  className={`flex-1 ${formData.direction === "out" ? "bg-rose-600 hover:bg-rose-700" : ""}`}
                  onClick={() => setFormData({...formData, direction: "out"})}
                >
                  <ArrowUpFromLine className="w-4 h-4 ml-2" />
                  خروج
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="movementDate">تاریخ</Label>
              <Input 
                id="movementDate" 
                type="date" 
                required 
                value={formData.movementDate}
                onChange={e => setFormData({...formData, movementDate: e.target.value})}
              />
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
            <div className="col-span-2 space-y-2">
              <Label htmlFor="location">مکان / ترمینال</Label>
              <Input 
                id="location" 
                required 
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="reference">شماره مرجع / بارنامه (اختیاری)</Label>
              <Input 
                id="reference" 
                value={formData.reference}
                onChange={e => setFormData({...formData, reference: e.target.value})}
              />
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
              {isPending ? "در حال ثبت..." : "ثبت رسید"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
