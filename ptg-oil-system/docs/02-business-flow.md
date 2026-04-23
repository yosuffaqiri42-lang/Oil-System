# 02 - Business Flow

## جریان اصلی

```
Contract  →  Platt's / FX  →  Loading / Discharge  →  Ilinka Stock
   →  Truck / Vessel Dispatch  →  Sales  →  Expenses  →  Ledger / P&L
```

## مراحل

### 1. Contract
ثبت قرارداد خرید با تأمین‌کننده یا فروش با مشتری.
- Contract Type: Fixed-Price / Formula (Platt's-based)
- ContractPricingRule مشخص می‌کند premium/discount و نوع conversion.

### 2. Platt's / FX
نرخ‌های روزانه به‌عنوان Master Data ثبت می‌شوند. هنگام محاسبه قیمت معامله، نرخ تاریخ معامله (نه تاریخ ورود) خوانده می‌شود. اگر نبود، آخرین نرخ معتبر یا Manual Override.

### 3. Loading / Discharge
ثبت بارگیری از مبدأ یا تخلیه در مقصد. هیچ Loading بدون Contract و Product مجاز نیست.

### 4. Ilinka Stock (Terminal Inventory)
موجودی به‌صورت محاسبه‌شده از روی InventoryMovementها (نه عدد دستی) به تفکیک Contract / Product / Owner / Batch.

### 5. Truck / Vessel Dispatch
- Truck: وزن بارگیری، وزن تخلیه، allowance، shortage، کرایه، مبلغ نهایی.
- Vessel: Shipment مستقل و قابل ردیابی (مثل VOLGA, KALUGA).

### 6. Sales
ثبت فروش به مقصد و مشتری. کنترل اینکه فروش بیش از موجودی آزاد نباشد.

### 7. Expenses
- مستقیم
- بر اساس Rule (storage, transshipment, trucking, commission, product charges)
هر expense باید به یک مرجع عملیاتی یا مالی وصل باشد.

### 8. Ledger / P&L
هر LedgerEntry باید مرجع عملیاتی داشته باشد (traceable).
هر Shipment سود/زیان مستقل دارد.
