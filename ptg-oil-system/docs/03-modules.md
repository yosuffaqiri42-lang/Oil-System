# 03 - Modules

ساختار پروژه به صورت Modular Monolith. هر ماژول controller, service, viewmodels و views خود را دارد.

| ماژول | مسئولیت |
|---|---|
| Admin | مدیریت کاربران، نقش‌ها، تنظیمات سیستم |
| Products | محصولات نفتی |
| Companies | شرکت‌های مادر / شعب |
| Suppliers | تأمین‌کنندگان |
| Customers | مشتریان |
| Contracts | قرارداد + amendment + pricing rule |
| Pricing | DailyPlattsPrice, DailyFxRate |
| Inventory | InventoryBatch, InventoryMovement, موجودی ترمینل |
| Dispatch | TruckDispatch, LoadingRegister |
| Shipments | Shipment, DeliveryReceipt |
| Sales | SalesTransaction |
| Expenses | ExpenseRule, ExpenseTransaction |
| Ledger | LedgerEntry, Settlement |
| Reports | گزارش‌های P&L، per shipment، per contract |
| Audit | AuditLog |
