# 08 - Phases

## Phase 1 — Scaffold (فعلی)
- ساختار پروژه
- مستندات
- DbContext + entity placeholderها
- layout RTL + Dashboard اولیه

## Phase 2 — Master Data
- CRUD کامل برای Products, Companies, Suppliers, Customers, Terminals, StorageTanks, Vessels, Trucks, Drivers, Locations, ExpenseTypes
- Users/Roles + احراز هویت ASP.NET Core Identity

## Phase 3 — Contracts & Pricing
- CRUD Contract + ContractAmendment
- ContractPricingRule (fixed/formula)
- ثبت Platt's و FX روزانه
- منطق pricing-by-transaction-date با fallback

## Phase 4 — Inventory & Logistics
- InventoryMovement (تنها منبع موجودی)
- LoadingRegister با اجبار Contract+Product
- TruckDispatch
- Shipment + DeliveryReceipt

## Phase 5 — Sales & Expenses
- SalesTransaction با کنترل موجودی آزاد
- ExpenseRule + ExpenseTransaction

## Phase 6 — Ledger & Reports
- LedgerEntry با traceability
- Shipment P&L
- گزارش‌ها

## Phase 7 — Audit & Hardening
- AuditLog فعال روی موجودیت‌های حساس
- adjustment/amendment workflows
- multi-company/multi-branch
