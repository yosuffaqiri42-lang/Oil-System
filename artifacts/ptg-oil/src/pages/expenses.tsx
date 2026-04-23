import React, { useState } from "react";
import { 
  useListExpenses, 
  useCreateExpense, 
  getListExpensesQueryKey,
  useListContracts
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Receipt } from "lucide-react";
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
import { formatCurrency, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export default function Expenses() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: expenses, isLoading } = useListExpenses();

  return (
    <div className="space-y-6">
      <PageHeader 
        title="هزینه‌ها" 
        description="ثبت هزینه‌های عملیاتی، بندری، حمل و نقل و دفتری"
        action={
          <CreateExpenseDialog 
            open={isCreateOpen} 
            onOpenChange={setIsCreateOpen} 
            onSuccess={() => {
              setIsCreateOpen(false);
              queryClient.invalidateQueries({ queryKey: getListExpensesQueryKey() });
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
                <TableHead>دسته‌بندی</TableHead>
                <TableHead>شرح هزینه</TableHead>
                <TableHead>مبلغ (USD)</TableHead>
                <TableHead>مرتبط با قرارداد</TableHead>
                <TableHead>توضیحات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    {Array(6).fill(0).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : expenses && expenses.length > 0 ? (
                expenses.map((expense) => (
                  <TableRow key={expense.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell>{formatDate(expense.expenseDate)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-muted">{expense.category}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{expense.description}</TableCell>
                    <TableCell className="font-bold text-rose-600">{formatCurrency(expense.amountUsd)}</TableCell>
                    <TableCell className="text-muted-foreground">{expense.contractId ? `قرارداد #${expense.contractId}` : "-"}</TableCell>
                    <TableCell className="text-muted-foreground">{expense.notes || "-"}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <Receipt className="w-10 h-10 text-muted-foreground/30 mb-2" />
                      <p>هیچ هزینه‌ای یافت نشد</p>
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

function CreateExpenseDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { data: contracts } = useListContracts();
  const { mutate: createExpense, isPending } = useCreateExpense();
  
  const [formData, setFormData] = useState({
    expenseDate: new Date().toISOString().split('T')[0],
    category: "Port Charges",
    description: "",
    amountUsd: "",
    contractId: "none",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    createExpense({
      data: {
        ...formData,
        contractId: formData.contractId !== "none" ? parseInt(formData.contractId) : null
      }
    }, {
      onSuccess: () => {
        toast.success("هزینه با موفقیت ثبت شد");
        setFormData({
          expenseDate: new Date().toISOString().split('T')[0],
          category: "Port Charges",
          description: "",
          amountUsd: "",
          contractId: "none",
          notes: ""
        });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت هزینه");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-2" />
          ثبت هزینه جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت هزینه</DialogTitle>
            <DialogDescription>
              اطلاعات هزینه پرداختی را وارد کنید. تمام مبالغ باید به معادل دلار (USD) تبدیل شوند.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expenseDate">تاریخ هزینه</Label>
                <Input 
                  id="expenseDate" 
                  type="date" 
                  required 
                  value={formData.expenseDate}
                  onChange={e => setFormData({...formData, expenseDate: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>دسته‌بندی</Label>
                <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Port Charges">هزینه‌های بندری</SelectItem>
                    <SelectItem value="Freight">حمل و نقل</SelectItem>
                    <SelectItem value="Inspection">بازرسی / بیمه</SelectItem>
                    <SelectItem value="Demurrage">دموراژ (خسارت تاخیر)</SelectItem>
                    <SelectItem value="Office">هزینه‌های دفتری</SelectItem>
                    <SelectItem value="Other">سایر</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">شرح هزینه</Label>
              <Input 
                id="description" 
                required 
                placeholder="مثلا: هزینه پهلوگیری کشتی..."
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="amountUsd">مبلغ (معادل USD)</Label>
              <Input 
                id="amountUsd" 
                type="number" 
                step="0.01" 
                required 
                value={formData.amountUsd}
                onChange={e => setFormData({...formData, amountUsd: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label>ارتباط با قرارداد (اختیاری)</Label>
              <Select value={formData.contractId} onValueChange={v => setFormData({...formData, contractId: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">مستقل از قرارداد</SelectItem>
                  {contracts?.map(c => (
                    <SelectItem key={c.id} value={c.id.toString()}>{c.contractNo} - {c.supplierName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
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
              {isPending ? "در حال ثبت..." : "ثبت هزینه"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
