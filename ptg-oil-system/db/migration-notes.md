# Migration Notes

## ابزار
EF Core Migrations + Npgsql provider.

## دستورات
```bash
cd src/PTGOilSystem.Web
dotnet ef migrations add <Name>
dotnet ef database update
dotnet ef migrations remove          # فقط قبل از اعمال
dotnet ef migrations script          # تولید SQL برای اجرای دستی
```

## قاعده نام‌گذاری
`{PhaseNumber}_{Description}` — مثلاً `01_InitialMasterData`, `02_ContractsAndPricing`.

## ترتیب پیشنهادی
1. `01_InitialMasterData` — Products, Companies, Suppliers, Customers, Terminals, StorageTanks, Vessels, Trucks, Drivers, Locations, ExpenseTypes, Users, Roles
2. `02_ContractsAndPricing` — Contracts, ContractAmendments, ContractPricingRules, DailyPlattsPrices, DailyFxRates
3. `03_InventoryAndLogistics` — InventoryBatches, InventoryMovements, LoadingRegisters, TruckDispatches, Shipments, DeliveryReceipts
4. `04_SalesAndExpenses` — SalesTransactions, ExpenseRules, ExpenseTransactions
5. `05_FinanceAndAudit` — LedgerEntries, AuditLogs

## Connection
از `DATABASE_URL` خوانده می‌شود. در local development نیز همین متغیر را تنظیم کنید.
