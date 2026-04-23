import { 
  useGetDashboardSummary, 
  useGetRecentActivity, 
  useGetSalesTrend, 
  useGetInventoryByProduct 
} from "@workspace/api-client-react";
import { PageHeader } from "@/components/ui/page-header";
import { DataCard } from "@/components/ui/data-card";
import { FileText, DollarSign, Warehouse, TrendingUp, Activity } from "lucide-react";
import { formatCurrency, formatMT, formatDateTime } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

export default function Dashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: activity, isLoading: isLoadingActivity } = useGetRecentActivity();
  const { data: salesTrend, isLoading: isLoadingSalesTrend } = useGetSalesTrend();
  const { data: inventoryByProduct, isLoading: isLoadingInventory } = useGetInventoryByProduct();

  return (
    <div className="space-y-6">
      <PageHeader 
        title="داشبورد عملیاتی" 
        description="نمای کلی از وضعیت قراردادها، فروش، موجودی و جریان مالی"
      />

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoadingSummary ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-[120px] rounded-xl" />)
        ) : summary ? (
          <>
            <DataCard 
              title="قراردادهای فعال" 
              value={`${summary.activeContracts} / ${summary.totalContracts}`}
              description="تعداد کل قراردادها"
              icon={<FileText className="w-4 h-4" />}
              className="border-primary/20 shadow-sm"
            />
            <DataCard 
              title="کل فروش (USD)" 
              value={formatCurrency(summary.totalSalesUsd)}
              icon={<DollarSign className="w-4 h-4 text-emerald-500" />}
              className="border-primary/20 shadow-sm"
            />
            <DataCard 
              title="موجودی کل ترمینال" 
              value={formatMT(summary.inventoryMt)}
              icon={<Warehouse className="w-4 h-4 text-blue-500" />}
              className="border-primary/20 shadow-sm"
            />
            <DataCard 
              title="سود خالص موقت (USD)" 
              value={formatCurrency(summary.profitUsd)}
              description="فروش منهای هزینه‌ها"
              icon={<TrendingUp className="w-4 h-4 text-amber-500" />}
              className="border-primary/20 shadow-sm bg-gradient-to-br from-card to-primary/5"
            />
          </>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend Chart */}
        <Card className="lg:col-span-2 shadow-sm border-primary/10">
          <CardHeader>
            <CardTitle>روند فروش (۳۰ روز اخیر)</CardTitle>
            <CardDescription>حجم فروش روزانه به دلار</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingSalesTrend ? (
              <Skeleton className="w-full h-[300px]" />
            ) : salesTrend && salesTrend.length > 0 ? (
              <div className="h-[300px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={(val) => {
                        const d = new Date(val);
                        return `${d.getMonth() + 1}/${d.getDate()}`;
                      }}
                      tick={{ fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      dy={10}
                    />
                    <YAxis 
                      tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                      tick={{ fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      dx={-10}
                    />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <Tooltip 
                      formatter={(value: any) => [formatCurrency(value), "فروش"]}
                      labelFormatter={(label) => formatDateTime(label as string).split(" ")[0]}
                      contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', textAlign: 'right', direction: 'rtl' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="amountUsd" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorSales)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                داده‌ای برای نمایش وجود ندارد
              </div>
            )}
          </CardContent>
        </Card>

        {/* Inventory by Product Chart */}
        <Card className="shadow-sm border-primary/10">
          <CardHeader>
            <CardTitle>موجودی بر اساس محصول</CardTitle>
            <CardDescription>مقدار به تن متریک (MT)</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingInventory ? (
              <Skeleton className="w-full h-[300px]" />
            ) : inventoryByProduct && inventoryByProduct.length > 0 ? (
              <div className="h-[300px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={inventoryByProduct} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(var(--border))" />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="productName" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 12 }} 
                      width={80}
                    />
                    <Tooltip 
                      formatter={(value: any) => [formatMT(value), "موجودی"]}
                      contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', textAlign: 'right', direction: 'rtl' }}
                    />
                    <Bar 
                      dataKey="quantityMt" 
                      fill="hsl(var(--secondary))" 
                      radius={[0, 4, 4, 0]} 
                      barSize={32}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                داده‌ای برای نمایش وجود ندارد
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-sm border-primary/10">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>فعالیت‌های اخیر</CardTitle>
            <CardDescription>آخرین عملیات ثبت شده در سیستم</CardDescription>
          </div>
          <Activity className="w-5 h-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {isLoadingActivity ? (
            <div className="space-y-4">
              {Array(5).fill(0).map((_, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-3 w-20" />
                </div>
              ))}
            </div>
          ) : activity && activity.length > 0 ? (
            <div className="space-y-6">
              {activity.map((entry) => (
                <div key={entry.id} className="flex gap-4 items-start relative">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 z-10 border border-background">
                    {entry.kind === "contract" && <FileText className="w-5 h-5 text-blue-500" />}
                    {entry.kind === "sale" && <DollarSign className="w-5 h-5 text-emerald-500" />}
                    {entry.kind === "dispatch" && <Warehouse className="w-5 h-5 text-amber-500" />}
                    {entry.kind === "inventory" && <Warehouse className="w-5 h-5 text-indigo-500" />}
                    {entry.kind === "expense" && <DollarSign className="w-5 h-5 text-rose-500" />}
                    {entry.kind === "price" && <TrendingUp className="w-5 h-5 text-cyan-500" />}
                  </div>
                  <div className="flex-1 pt-1 border-b border-border/50 pb-4">
                    <p className="text-sm font-medium text-foreground">{entry.title}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{entry.subtitle}</p>
                  </div>
                  <div className="pt-1 text-xs text-muted-foreground whitespace-nowrap">
                    {formatDateTime(entry.at)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              هنوز فعالیتی ثبت نشده است
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
