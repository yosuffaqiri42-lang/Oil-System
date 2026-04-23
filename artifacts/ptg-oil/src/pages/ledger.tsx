import React, { useMemo } from "react";
import { useListLedgerEntries } from "@workspace/api-client-react";
import { PageHeader } from "@/components/ui/page-header";
import { BookOpen } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export default function Ledger() {
  const { data: entries, isLoading } = useListLedgerEntries();

  // Compute running balance client-side
  const entriesWithBalance = useMemo(() => {
    if (!entries) return [];
    
    // Sort oldest first to calculate balance correctly
    const sorted = [...entries].sort((a, b) => new Date(a.entryDate).getTime() - new Date(b.entryDate).getTime());
    
    let runningBalance = 0;
    return sorted.map(entry => {
      const credit = parseFloat(entry.creditUsd) || 0;
      const debit = parseFloat(entry.debitUsd) || 0;
      runningBalance = runningBalance + credit - debit;
      
      return {
        ...entry,
        balanceUsd: runningBalance
      };
    }).reverse(); // Reverse back so newest is on top
  }, [entries]);

  const kindLabel = (kind: string) => {
    switch(kind) {
      case "sale": return { label: "فروش", variant: "success" };
      case "expense": return { label: "هزینه", variant: "destructive" };
      case "adjustment": return { label: "اصلاحیه", variant: "outline" };
      default: return { label: kind, variant: "default" };
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="دفتر کل" 
        description="گردش مالی و تراز حساب‌ها (مبالغ به USD)"
      />

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>تاریخ</TableHead>
                <TableHead>نوع تراکنش</TableHead>
                <TableHead>شرح</TableHead>
                <TableHead>مرجع</TableHead>
                <TableHead className="text-right">بدهکار (Debit)</TableHead>
                <TableHead className="text-right">بستانکار (Credit)</TableHead>
                <TableHead className="text-right">مانده حساب (Balance)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(10).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    {Array(7).fill(0).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : entriesWithBalance && entriesWithBalance.length > 0 ? (
                entriesWithBalance.map((entry) => {
                  const badgeInfo = kindLabel(entry.kind);
                  const isDebit = parseFloat(entry.debitUsd) > 0;
                  const isCredit = parseFloat(entry.creditUsd) > 0;
                  
                  return (
                    <TableRow key={entry.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell>{formatDate(entry.entryDate)}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={badgeInfo.variant as any}
                          className={
                            badgeInfo.variant === "success" ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border-emerald-200" : 
                            badgeInfo.variant === "destructive" ? "bg-rose-500/15 text-rose-700 hover:bg-rose-500/25 border-rose-200" : ""
                          }
                        >
                          {badgeInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{entry.description}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{entry.reference || "-"}</TableCell>
                      <TableCell className={`text-right ${isDebit ? 'text-rose-600 font-medium' : 'text-muted-foreground'}`}>
                        {isDebit ? formatCurrency(entry.debitUsd) : "-"}
                      </TableCell>
                      <TableCell className={`text-right ${isCredit ? 'text-emerald-600 font-medium' : 'text-muted-foreground'}`}>
                        {isCredit ? formatCurrency(entry.creditUsd) : "-"}
                      </TableCell>
                      <TableCell className={`text-right font-bold ${entry.balanceUsd >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {formatCurrency(entry.balanceUsd)}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center">
                      <BookOpen className="w-10 h-10 text-muted-foreground/30 mb-2" />
                      <p>هیچ تراکنشی یافت نشد</p>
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
