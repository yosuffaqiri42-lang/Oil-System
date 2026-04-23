import React, { useState } from "react";
import { useListCompanies, useCreateCompany, useDeleteCompany, getListCompaniesQueryKey, ListCompaniesKind, CompanyInputKind } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Search, Trash2, Building2 } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function Companies() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<ListCompaniesKind | "all">("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  
  const queryClient = useQueryClient();
  const { data: companies, isLoading } = useListCompanies(activeTab === "all" ? undefined : { kind: activeTab });
  const { mutate: deleteCompany } = useDeleteCompany();
  
  const handleDelete = (id: number) => {
    if (confirm("آیا از حذف این شرکت اطمینان دارید؟")) {
      deleteCompany({ id }, {
        onSuccess: () => {
          toast.success("شرکت با موفقیت حذف شد");
          queryClient.invalidateQueries({ queryKey: getListCompaniesQueryKey() });
        },
        onError: () => {
          toast.error("خطا در حذف شرکت");
        }
      });
    }
  };

  const filteredCompanies = companies?.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (c.contactPerson || "").toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const kindLabel = (kind: string) => {
    switch(kind) {
      case "own": return "شرکت خودی";
      case "supplier": return "تامین‌کننده";
      case "customer": return "مشتری";
      default: return kind;
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="شرکت‌ها" 
        description="مدیریت تامین‌کنندگان، مشتریان و شرکت‌های زیرمجموعه"
        action={
          <CreateCompanyDialog 
            open={isCreateOpen} 
            onOpenChange={setIsCreateOpen} 
            onSuccess={() => {
              setIsCreateOpen(false);
              queryClient.invalidateQueries({ queryKey: getListCompaniesQueryKey() });
            }}
          />
        }
      />

      <Tabs defaultValue="all" value={activeTab} onValueChange={(v) => setActiveTab(v as ListCompaniesKind | "all")}>
        <TabsList className="mb-4">
          <TabsTrigger value="all">همه شرکت‌ها</TabsTrigger>
          <TabsTrigger value="supplier">تامین‌کنندگان</TabsTrigger>
          <TabsTrigger value="customer">مشتریان</TabsTrigger>
          <TabsTrigger value="own">شرکت‌های خودی</TabsTrigger>
        </TabsList>
        
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="p-4 border-b border-border bg-muted/20">
            <div className="relative w-full sm:w-72">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="جستجوی نام شرکت یا شخص رابط..." 
                className="pr-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead>نام شرکت</TableHead>
                  <TableHead>نوع</TableHead>
                  <TableHead>کشور</TableHead>
                  <TableHead>شخص رابط</TableHead>
                  <TableHead>تلفن</TableHead>
                  <TableHead className="w-[100px]"></TableHead>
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
                ) : filteredCompanies.length > 0 ? (
                  filteredCompanies.map((company) => (
                    <TableRow key={company.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell className="font-medium">{company.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-muted">
                          {kindLabel(company.kind)}
                        </Badge>
                      </TableCell>
                      <TableCell>{company.country || "-"}</TableCell>
                      <TableCell>{company.contactPerson || "-"}</TableCell>
                      <TableCell dir="ltr" className="text-right">{company.contactPhone || "-"}</TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-destructive hover:bg-destructive/10"
                            onClick={() => handleDelete(company.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center">
                        <Building2 className="w-10 h-10 text-muted-foreground/30 mb-2" />
                        <p>هیچ شرکتی یافت نشد</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Tabs>
    </div>
  );
}

function CreateCompanyDialog({ open, onOpenChange, onSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onSuccess: () => void }) {
  const { mutate: createCompany, isPending } = useCreateCompany();
  
  const [formData, setFormData] = useState({
    name: "",
    kind: "supplier" as CompanyInputKind,
    country: "",
    contactPerson: "",
    contactPhone: "",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCompany({
      data: formData
    }, {
      onSuccess: () => {
        toast.success("شرکت جدید با موفقیت ثبت شد");
        setFormData({ 
          name: "", 
          kind: "supplier",
          country: "",
          contactPerson: "",
          contactPhone: "",
          notes: ""
        });
        onSuccess();
      },
      onError: () => {
        toast.error("خطا در ثبت شرکت");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 ml-2" />
          ثبت شرکت جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] dir-rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>ثبت شرکت جدید</DialogTitle>
            <DialogDescription>
              اطلاعات شرکت جدید را در فرم زیر وارد کنید.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="name">نام شرکت</Label>
              <Input 
                id="name" 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>نوع شرکت</Label>
              <Select value={formData.kind} onValueChange={(v: CompanyInputKind) => setFormData({...formData, kind: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="own">شرکت خودی</SelectItem>
                  <SelectItem value="supplier">تامین‌کننده</SelectItem>
                  <SelectItem value="customer">مشتری</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">کشور</Label>
              <Input 
                id="country" 
                value={formData.country}
                onChange={e => setFormData({...formData, country: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPerson">شخص رابط</Label>
              <Input 
                id="contactPerson" 
                value={formData.contactPerson}
                onChange={e => setFormData({...formData, contactPerson: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">شماره تماس</Label>
              <Input 
                id="contactPhone" 
                dir="ltr"
                className="text-right"
                value={formData.contactPhone}
                onChange={e => setFormData({...formData, contactPhone: e.target.value})}
              />
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="notes">توضیحات</Label>
              <Textarea 
                id="notes" 
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>انصراف</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "در حال ثبت..." : "ثبت شرکت"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
