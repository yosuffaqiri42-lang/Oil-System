# 09 - Prompts for AI

پرامپت‌های کاری برای کار با AI Coding Agentها در فازهای بعدی.

## قواعد ثابت (در هر پرامپت تکرار شود)

1. تکنولوژی فقط ASP.NET Core MVC + C# + EF Core + Npgsql + PostgreSQL + Razor + Bootstrap RTL است. تغییر stack ممنوع.
2. محاسبات مالی فقط با `decimal` / `numeric`.
3. قبل از edit، ساختار فایل‌های مورد تغییر را اعلام کن.
4. فقط packageهای حداقلی نصب کن.
5. کد ساده، تمیز، قابل نگهداری.

## فایل‌های پرامپت تخصصی
- `prompts/prompt-backend.txt` — برای کار روی controllers، services، business logic
- `prompts/prompt-database.txt` — برای کار روی schema، migrations، query optimization
- `prompts/prompt-ui.txt` — برای کار روی views، layout، فرم‌ها

## الگوی task description
```
Phase: <X>
Module: <Module name>
Goal: <one sentence>
Files to create/edit: <explicit list>
Acceptance criteria: <bullet list>
Constraints: <reference to system rules>
```
