# 05 - Change Policy

## ویرایش داده

- **Master Data** (Product, Company, Supplier, Customer, ...): قابل ویرایش با audit log.
- **Daily Rates** (Platt's, FX): پس از استفاده در یک معامله، فقط با Manual Override و تأیید قابل تغییر.
- **Contract**: پس از ثبت اولیه، تغییرات از طریق `ContractAmendment` (immutable) ثبت می‌شود.
- **InventoryMovement**: حذف/ویرایش ممنوع. اصلاح فقط با movement جدید برعکس (reversal).
- **SalesTransaction / ExpenseTransaction / LedgerEntry**: حذف ممنوع. اصلاح با adjustment entry.

## تغییرات پیکربندی سیستم
- تغییر pricing rule فقط برای contractهای جدید اعمال می‌شود. contractهای قبلی با rule زمان ثبت خود می‌مانند.
- ExpenseRule هم همین رفتار را دارد (immutable per transaction).

## نسخه‌بندی
هر تغییر مهم در `CHANGELOG.md` ثبت می‌شود.
