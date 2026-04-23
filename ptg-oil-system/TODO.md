# TODO

## Phase 1 — Scaffold (انجام شد)
- [x] ساختار پوشه‌ها
- [x] docs/, db/, prompts/
- [x] scaffold پروژه ASP.NET Core MVC
- [x] EF Core + Npgsql + ApplicationDbContext
- [x] entity placeholderها
- [x] layout RTL + Vazirmatn
- [x] صفحه Home/Dashboard اولیه

## Phase 2 — Master Data
- [ ] CRUD کامل Products
- [ ] CRUD کامل Companies / Suppliers / Customers
- [ ] CRUD کامل Terminals / StorageTanks / Vessels / Trucks / Drivers
- [ ] CRUD کامل Locations / ExpenseTypes
- [ ] Users & Roles + احراز هویت

## Phase 3 — Contracts & Pricing
- [ ] CRUD Contract + ContractAmendment (immutable و تاریخ‌دار)
- [ ] ContractPricingRule (fixed / formula based on Platt's)
- [ ] DailyPlattsPrice + DailyFxRate (ثبت روزانه)
- [ ] منطق pricing-by-transaction-date با fallback policy

## Phase 4 — Inventory & Logistics
- [ ] InventoryBatch + InventoryMovement
- [ ] LoadingRegister (با اجبار Contract + Product)
- [ ] محاسبه موجودی فقط از روی movementها
- [ ] TruckDispatch (allowance, shortage, کرایه)
- [ ] Shipment + DeliveryReceipt

## Phase 5 — Sales & Expenses
- [ ] SalesTransaction (با کنترل موجودی آزاد)
- [ ] ExpenseRule + ExpenseTransaction
- [ ] ربط هر expense به مرجع عملیاتی

## Phase 6 — Ledger & Reports
- [ ] LedgerEntry با ربط به مرجع عملیاتی
- [ ] Shipment P&L
- [ ] Reports (per Contract / Customer / Supplier / Shipment)

## Phase 7 — Audit & Hardening
- [ ] AuditLog برای insert/update/delete مهم
- [ ] adjustment / amendment workflow به‌جای edit خام
- [ ] چند شرکت / چند شعبه / چند مقصد
