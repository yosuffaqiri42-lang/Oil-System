import React from "react";
import { Link, useLocation } from "wouter";
import { 
  BarChart3, 
  FileText, 
  Package, 
  Building2, 
  LineChart, 
  Warehouse, 
  Truck, 
  ShoppingCart, 
  Receipt, 
  BookOpen,
  User,
  Settings,
  Bell
} from "lucide-react";
import { formatDateTime } from "@/lib/format";

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { title: "داشبورد", href: "/", icon: <BarChart3 className="w-5 h-5" /> },
  { title: "قراردادها", href: "/contracts", icon: <FileText className="w-5 h-5" /> },
  { title: "محصولات", href: "/products", icon: <Package className="w-5 h-5" /> },
  { title: "شرکت‌ها", href: "/companies", icon: <Building2 className="w-5 h-5" /> },
  { title: "قیمت‌ها", href: "/prices", icon: <LineChart className="w-5 h-5" /> },
  { title: "موجودی", href: "/inventory", icon: <Warehouse className="w-5 h-5" /> },
  { title: "ارسال و بارگیری", href: "/dispatch", icon: <Truck className="w-5 h-5" /> },
  { title: "فروش", href: "/sales", icon: <ShoppingCart className="w-5 h-5" /> },
  { title: "هزینه‌ها", href: "/expenses", icon: <Receipt className="w-5 h-5" /> },
  { title: "دفتر کل", href: "/ledger", icon: <BookOpen className="w-5 h-5" /> },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [now, setNow] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-sidebar border-l border-sidebar-border flex flex-col z-20">
        <div className="h-16 flex items-center px-6 border-b border-sidebar-border bg-sidebar">
          <div className="w-8 h-8 rounded bg-sidebar-primary flex items-center justify-center ml-3 text-sidebar-primary-foreground font-bold">
            P
          </div>
          <h1 className="text-lg font-bold text-sidebar-foreground tracking-tight">PTG Oil System</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          <div className="px-3 pb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
            عملیات
          </div>
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div 
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer transition-colors ${
                    isActive 
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  }`}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-sidebar-accent/50 cursor-pointer text-sidebar-foreground/70 transition-colors">
            <Settings className="w-5 h-5" />
            <span>تنظیمات</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 flex-shrink-0 border-b border-border bg-card flex items-center justify-between px-8 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              {formatDateTime(now.toISOString())}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted text-muted-foreground transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive border border-card"></span>
            </button>
            <div className="h-8 w-px bg-border mx-1"></div>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-foreground">مدیر سیستم</div>
                <div className="text-xs text-muted-foreground">Operations</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30 p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
