# PTG Oil System

سیستم مالی-عملیاتی برای شرکت تجارت مواد نفتی.

## دو پیاده‌سازی موازی در این workspace

به دلیل حساسیت پروژه و درخواست صریح کاربر برای پشته ASP.NET Core، در این workspace دو پیاده‌سازی وجود دارد:

### 1) ASP.NET Core MVC (پیاده‌سازی اصلی طبق پرامپت)
- **مکان**: `ptg-oil-system/`
- **پشته**: ASP.NET Core MVC (.NET 8) + C# + EF Core 8 + Npgsql + PostgreSQL + Razor + Bootstrap 5 RTL + Vazirmatn
- **وضعیت**: Phase 1 (Scaffold) تکمیل شد:
  - مستندات کامل (`docs/`, `db/`, `prompts/`, `README.md`, `CHANGELOG.md`, `TODO.md`)
  - 29 entity در `src/PTGOilSystem.Web/Models/Entities/`
  - `ApplicationDbContext` با مقادیر decimal/numeric دقیق
  - migration اولیه ساخته و روی PostgreSQL اعمال شد
  - layout RTL + Vazirmatn و صفحه Home/Dashboard اولیه
- **دستورات**:
  ```bash
  export DOTNET_ROOT=$(readlink -f $(which dotnet) | xargs dirname)
  export PATH="$PATH:$HOME/.dotnet/tools"
  cd ptg-oil-system/src/PTGOilSystem.Web
  dotnet build
  dotnet ef migrations add <Name>
  dotnet ef database update
  dotnet run
  ```

### 2) React + Express پروتوتایپ اولیه (سازگار با Replit preview)
- **مکان**: `artifacts/ptg-oil` و `artifacts/api-server`
- **پشته**: React + Vite + Express + Drizzle + PostgreSQL
- **وضعیت**: کامل و قابل اجرا در preview pane
- این نسخه با قانون شماره ۱ پرامپت ASP.NET در تضاد است. حفظ شده فقط به‌عنوان پروتوتایپ بصری.

## دیتابیس
- جدول‌های EF Core (PascalCase): `Products`, `Companies`, `Contracts`, ...
- جدول‌های Drizzle (snake_case قدیمی): `products`, `companies`, ...
- هر دو در یک schema `public` کنار هم قرار دارند.

## فازهای بعدی پروژه ASP.NET
نگاه کنید به `ptg-oil-system/TODO.md` و `ptg-oil-system/docs/08-phases.md`.
