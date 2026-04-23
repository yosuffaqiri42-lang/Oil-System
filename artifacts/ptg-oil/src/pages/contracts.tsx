import React, { useState } from "react";
import { useListContracts, useCreateContract, useDeleteContract, getListContractsQueryKey, ContractStatus, ContractInputStatus } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/page-header";
import { ContractStatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Plus, Search, Trash2, Edit, Eye, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { formatMT, formatDate } from "@/lib/format";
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
import { useListProducts, useListCompanies } from "@workspace/api-client-react";

export default function Contracts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  
  const queryClient = useQueryClient();
  const { data: contracts, isLoading } = useListContracts();
  const { mutate: deleteContract } = useDeleteContract();
  
  const handleDelete = (id: number) => {
    if (confirm("آیا از حذف این قرارداد اطمینان دارید؟")) {
      deleteContract({ id }, {
        onSuccess: () => {
          toast.success("قرارداد با موفقیت حذف شد");
          queryClient.invalidateQueries({ queryKey: getListContractsQueryKey() });
        },
        onError: () => {
          toast.error("خطا در حذف قرارداد");
        }
      });
    }
  };

  const filteredContracts = contracts?.filter(c => {
    const matchesSearch = c.contractNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (c.supplierName || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  }) || [];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="قراردادها" 
        description="مدیریت قراردادهای خرید و فروش"
        action={
          <CreateContractDialog 
            open={isCreateOpen} 
            onOpenChange={setIsCreateOpen} 
            onSuccess={() => {
              setIsCreateOpen(false);
              queryClient.invalidateQueries({ queryKey: getListContractsQueryKey() });
            }}
          />
        }
      />

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4 justify-between items-center bg-muted/20">
          <div className="relative w-full sm:w-72">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="جستجوی شماره قرارداد یا تامین‌کننده..." 
              className="pr-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه وضعیت‌ها</SelectItem>
                <SelectItem value="draft">پیشنویس</SelectItem>
                <SelectItem value="active">فعال</SelectItem>
                <SelectItem value="completed">تکمیل شده</SelectItem>
                <SelectItem value="cancelled">لغو شده</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>شماره قرارداد</TableHead>
                <TableHead>تامین‌کننده</TableHead>
                <TableHead>محصول</TableHead>
                <TableHead>مقدار</TableHead>
                <TableHead>مبنای قیمت</TableHead>
                <TableHead>وضعیت</TableHead>
                <TableHead>تاریخ امضا</TableHead>
                <TableHead className="w-[100px]"></TableHead>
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
              ) : filteredContracts.length > 0 ? (
                filteredContracts.map((contract) => (
                  <TableRow key={contract.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <TableCell className="font-medium text-primary">{contract.contractNo}</TableCell>
                    <TableCell>{contract.supplierName}</TableCell>
                    <TableCell>{contract.productName}</TableCell>
                    <TableCell>{formatMT(contract.quantityMt)}</TableCell>
                    <TableCell className="text-muted-foreground">{contract.priceBasis}</TableCell>
                    <TableCell><ContractStatusBadge status={contract.status} /></TableCell>
                    <TableCell>{formatDate(contract.signedDate)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 justify-end">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-destructive hover:bg-destructive/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(contract.id);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <FileText className="w-10 h-10 text-muted-foreground/30 mb-2" />
                      <p>هیچ قراردادی یافت نشد</p>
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

function CreateContractDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { data: products } = useListProducts();
  const { data: companies } = useListCompanies({ kind: "supplier" });
  const { mutate: createContract, isPending } = useCreateContract();
  
  const [formData, setFormData] = useState({
    contractNo: "",
    supplierId: "",
    productId: "",
    quantityMt: "",
    currency: "USD",
    priceBasis: "Platts MOPAG",
    status: "draft" as ContractInputStatus,
    signedDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.supplierId || !formData.productId) {
      toast.error("لطفا تامین‌کننده و محصول را انتخاب کنید");
      return;
    }

    createContract({
      data: {
        ...formData,
        supplierId: parseInt(formData.supplierId),
        productId: parseInt(formData.productId)
      }
    }, {
      onSuccess: () => {
        toast.success("قرارداد جدید با موفقیت ثبت شد");
        setFormData({
          contractNo: "",
          supplierId: "",
          productId: "",
          quantityMt: "",
          currency: "USD",
          priceBasis: "Platts MOPAG",
          status: "draft",
          signedDate: new Date().toISOString().split('T')[0]
        });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت قرارداد");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-2" />
          ثبت قرارداد جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت قرارداد جدید</DialogTitle>
            <DialogDescription>
              اطلاعات قرارداد خرید یا فروش را در فرم زیر وارد کنید.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="contractNo">شماره قرارداد</Label>
              <Input 
                id="contractNo" 
                required 
                value={formData.contractNo}
                onChange={e => setFormData({...formData, contractNo: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signedDate">تاریخ امضا</Label>
              <Input 
                id="signedDate" 
                type="date" 
                required 
                value={formData.signedDate}
                onChange={e => setFormData({...formData, signedDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>تامین‌کننده</Label>
              <Select value={formData.supplierId} onValueChange={v => setFormData({...formData, supplierId: v})}>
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
              <Label>وضعیت</Label>
              <Select value={formData.status} onValueChange={(v: ContractInputStatus) => setFormData({...formData, status: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">پیشنویس</SelectItem>
                  <SelectItem value="active">فعال</SelectItem>
                  <SelectItem value="completed">تکمیل شده</SelectItem>
                  <SelectItem value="cancelled">لغو شده</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>مبنای قیمت</Label>
              <Select value={formData.priceBasis} onValueChange={v => setFormData({...formData, priceBasis: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Platts MOPAG">Platts MOPAG</SelectItem>
                  <SelectItem value="Platts FOB Arab Gulf">Platts FOB Arab Gulf</SelectItem>
                  <SelectItem value="Fixed">ثابت (Fixed)</SelectItem>
                </SelectContent>
              </Select>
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
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>انصراف</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "در حال ثبت..." : "ثبت قرارداد"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
