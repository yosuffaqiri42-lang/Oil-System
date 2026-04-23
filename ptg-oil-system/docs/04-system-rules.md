# 04 - System Rules (قوانین سخت)

این قوانین در طراحی schema، service layer و validation enforce می‌شوند.

1. **Decimal/Numeric only** — همه مبالغ، نرخ‌ها، وزن‌ها، مقدارها از `decimal` در C# و `numeric` در PostgreSQL استفاده می‌کنند. هیچ `float` یا `double` برای محاسبات مالی مجاز نیست.

2. **No Loading without Contract & Product** — `LoadingRegister.ContractId` و `ProductId` اجباری.

3. **No Sale beyond free stock** — قبل از insert در `SalesTransaction`، موجودی آزاد محاسبه و در صورت کمبود خطا.

4. **Stock from movements only** — موجودی فقط از روی `InventoryMovement` محاسبه می‌شود، نه فیلد دستی.

5. **Pricing by transaction date** — Platt's و FX بر اساس تاریخ معامله خوانده می‌شوند، نه تاریخ ورود.

6. **Fallback policy** — اگر نرخ روز نبود: آخرین نرخ معتبر قبل، یا Manual Override با ثبت کاربر و تأیید.

7. **Independent Shipment P&L** — هر shipment سود/زیان مستقل دارد.

8. **Traceable Expenses** — هر expense باید به مرجع عملیاتی/مالی وصل باشد (FK اجباری به یکی از: Contract, Shipment, TruckDispatch, ...).

9. **Traceable Ledger** — هر `LedgerEntry` باید `SourceType` و `SourceId` داشته باشد.

10. **No raw history edit** — تغییر تاریخچه با `Adjustment` / `Amendment` / `LogEntry` انجام شود.

11. **Audit log** — insert / update / delete روی موجودیت‌های مهم در `AuditLog` ثبت می‌شود.

12. **Single source of truth** — هیچ داده تکراری در دو جای متفاوت ذخیره نمی‌شود.

13. **Immutable contract amendments** — `ContractAmendment` immutable و تاریخ‌دار.

14. **Multi-company / multi-branch** — schema و logic از ابتدا چند-شرکته طراحی شده.

15. **Long-term maintainability** — هیچ فرمول شکننده اکسل، هیچ business logic در view.
