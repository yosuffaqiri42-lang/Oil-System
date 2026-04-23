# PTG Oil System

سیستم مالی-عملیاتی برای شرکت تجارت مواد نفتی.

## پشته فنی (ثابت)

- **Backend**: ASP.NET Core MVC (.NET 8)
- **Language**: C#
- **ORM**: Entity Framework Core 8 + Npgsql
- **Database**: PostgreSQL
- **Frontend**: Razor Views + Bootstrap 5 RTL + Vazirmatn font
- **Architecture**: Modular Monolith
- **UI**: Persian / RTL

## جریان کسب‌وکار

Contract → Platt's / FX → Loading / Discharge → Ilinka Stock → Truck / Vessel Dispatch → Sales → Expenses → Ledger / P&L

## ساختار پروژه

```
ptg-oil-system/
├─ docs/      مستندات scope، business flow، rules، database plan
├─ db/        یادداشت‌های schema و migration
├─ prompts/   پرامپت‌های مرجع برای backend / database / UI
└─ src/PTGOilSystem.Web/   پروژه ASP.NET Core MVC
```

## اجرا

```bash
cd src/PTGOilSystem.Web
dotnet restore
dotnet ef database update     # پس از ایجاد اولین migration
dotnet run
```

connection string از متغیر محیطی `DATABASE_URL` خوانده می‌شود.

## وضعیت فعلی

این Phase 1 است: scaffold پروژه، DbContext، entityهای پایه، layout RTL، و صفحه Dashboard اولیه. business logic نهایی در فازهای بعدی پیاده می‌شود (نگاه کنید به `docs/08-phases.md`).
