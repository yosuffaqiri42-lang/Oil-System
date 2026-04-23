# 06 - Database Plan

PostgreSQL. کلیه فیلدهای مالی/مقداری از `numeric` استفاده می‌کنند.

## دسته‌بندی جدول‌ها

### Master Data
- `Products` — محصولات نفتی
- `Companies` — شرکت/شعبه
- `Suppliers` — تأمین‌کنندگان
- `Customers` — مشتریان
- `Terminals` — ترمینل‌ها (Ilinka, ...)
- `StorageTanks` — مخازن داخل ترمینل
- `Vessels` — کشتی‌ها
- `Trucks` — موترها
- `Drivers` — رانندگان
- `Locations` — مبدأ/مقصد
- `ExpenseTypes` — انواع مصرف
- `Users`, `Roles` — کاربران و نقش‌ها

### Contracts & Pricing
- `Contracts` — قرارداد اصلی
- `ContractAmendments` — الحاقیه‌ها (immutable)
- `ContractPricingRules` — قوانین قیمت‌گذاری (fixed / formula)
- `DailyPlattsPrices` — نرخ روزانه Platt's
- `DailyFxRates` — نرخ روزانه ارز

### Inventory & Logistics
- `InventoryBatches` — batch با ردیابی Contract/Owner
- `InventoryMovements` — تنها منبع حقیقت موجودی (in/out/transfer/adjustment)
- `LoadingRegisters` — ثبت بارگیری مبدأ
- `TruckDispatches` — dispatch موتر با وزن، allowance، shortage، کرایه
- `Shipments` — محموله/voyage مستقل
- `DeliveryReceipts` — اسناد تحویل

### Sales & Expenses
- `SalesTransactions`
- `ExpenseRules` — قوانین محاسبه خودکار
- `ExpenseTransactions`

### Finance & Audit
- `LedgerEntries` — debit/credit با مرجع عملیاتی
- `AuditLogs` — log تغییرات حساس
- `Attachments` — (در فاز بعدی)

## دقت اعداد
- مبالغ پولی: `numeric(18, 4)`
- وزن‌ها (MT): `numeric(18, 4)`
- نرخ ارز: `numeric(18, 6)`
- درصدها: `numeric(9, 6)`

## Migration
- اولین migration: `Initial` با همه جداول master و core
- هر phase migration جداگانه با نام معنادار
