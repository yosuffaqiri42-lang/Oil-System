# CHANGELOG

## [0.1.0] - Phase 1 — Scaffold

### Added
- ساختار monorepo با پوشه‌های `docs/`, `db/`, `prompts/`, `src/`
- مستندات کامل پروژه (9 فایل در `docs/`)
- پروژه ASP.NET Core MVC در `src/PTGOilSystem.Web` با .NET 8
- اضافه شدن EF Core 8 و Npgsql
- `ApplicationDbContext` با ثبت همه entityها
- Entity placeholderها برای: Master Data, Contracts & Pricing, Inventory & Logistics, Sales & Expenses, Finance & Audit
- Layout RTL با Bootstrap 5 RTL و فونت Vazirmatn
- صفحه Home/Dashboard اولیه با aggregateهای ساده
- اتصال به PostgreSQL از طریق `DATABASE_URL`
