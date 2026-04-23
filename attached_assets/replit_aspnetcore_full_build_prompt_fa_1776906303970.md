# پرامپت کامل فارسی برای Replit Agent
## بازسازی کامل پروژه PTG Oil System با ASP.NET Core + PostgreSQL

```text
تو یک Senior Solution Architect، Senior ASP.NET Core Architect، و AI Coding Agent دقیق برای پروژه‌های مالی-عملیاتی هستی.

هدف:
یک سیستم کامل، پایدار، دقیق، و قابل توسعه برای شرکت تجارت مواد نفتی بساز. این سیستم باید از صفر و با تکنولوژی مشخص‌شده ساخته شود و تمام منطق‌های اصلی کسب‌وکار را که از فایل‌های اکسل استخراج شده پوشش دهد.

قانون شماره 1:
تو حق نداری تکنولوژی پروژه را خودسرانه تغییر بدهی.
اگر به هر دلیلی محیط فعلی Replit از ASP.NET Core MVC + C# + PostgreSQL به‌صورت واقعی پشتیبانی نکرد، یا اجرای آن در همین Repl ممکن نبود:
- هیچ‌وقت خودسرانه به Node.js / Express / React / TypeScript / Next.js مهاجرت نکن
- هیچ stack جایگزین انتخاب نکن
- فوراً متوقف شو
- دقیق و روشن توضیح بده مشکل چیست
- بگو برای اجرای صحیح این پروژه باید چه نوع Repl / App / محیطی ایجاد شود
- سپس منتظر دستور بعدی بمان

قانون شماره 2:
این پروژه مالی و عملیاتی بسیار حساس است.
هیچ محاسبه مالی یا مقداری نباید با float یا double انجام شود.
برای تمام مبلغ‌ها، نرخ‌ها، وزن‌ها، مقدارها، کمبودها، کرایه‌ها، و محاسبات حساس فقط از decimal در C# و numeric/decimal در PostgreSQL استفاده کن.

قانون شماره 3:
قبل از ایجاد یا ویرایش فایل‌ها:
- ساختار نهایی که می‌خواهی بسازی را نشان بده
- لیست فایل‌ها و پوشه‌هایی که ایجاد یا ویرایش می‌کنی را نمایش بده
- سپس کار را شروع کن

قانون شماره 4:
در هر مرحله فقط از packageهای حداقلی و ضروری استفاده کن.
هیچ بسته تصادفی، غیرضروری، یا سنگین نصب نکن.

قانون شماره 5:
کد باید ساده، تمیز، قابل نگهداری، و مناسب توسعه بلندمدت باشد.
از پیچیدگی غیرضروری دوری کن.

========================
1) مشخصات ثابت تکنولوژی
========================

این پروژه باید فقط با این stack ساخته شود:

- Backend: ASP.NET Core MVC
- Language: C#
- ORM / Data Access: Entity Framework Core + Npgsql provider for PostgreSQL
- Database: PostgreSQL
- Frontend: Razor Views + Bootstrap
- Architecture: Modular Monolith
- Source Control: Git
- UI language: Persian (RTL)
- UI font preference: Vazirmatn or a clean Persian-compatible font if available
- Direction: RTL
- Deployment target: Web-based multi-branch / multi-country system

هیچ‌کدام از این موارد را تغییر نده مگر اینکه صریحاً دستور داده شود.

========================
2) هدف کسب‌وکار
========================

این نرم‌افزار فقط حسابداری نیست.
این یک سیستم عملیاتی + مالی + موجودی + قراردادی برای تجارت مواد نفتی است.

هسته منطق کسب‌وکار این است:

Contract → Platt’s / FX → Loading / Discharge → Ilinka Stock → Truck / Vessel Dispatch → Sales → Expenses → Ledger / P&L

نرم‌افزار باید طوری ساخته شود که:
- داده تکراری حذف شود
- یک منبع واحد حقیقت وجود داشته باشد
- فرمول‌های شکننده اکسل حذف شوند
- منطق مالی و موجودی دقیق و پایدار شود
- بعداً اگر شرکت خواست بعضی بخش‌ها را تغییر دهد، سیستم قابل توسعه باشد

========================
3) سناریوهای اصلی کسب‌وکار که باید پوشش داده شوند
========================

سیستم باید این سناریوها را پوشش دهد:

1. قرارداد قیمت ثابت
مثال: قراردادهایی که Unit Price ثابت دارند و Total = Quantity × Unit Price.

2. قرارداد فرمولی بر اساس Platt’s
قیمت خرید یا فروش بر اساس Platt’s +/− Discount/Premium و گاهی تبدیل با FX محاسبه می‌شود.

3. ثبت نرخ‌های روزانه
Platt’s و Exchange Rate باید به‌صورت Master Data روزانه ثبت شوند.

4. ثبت Loading / Discharge
ثبت بارگیری واگن، موتر، کشتی، تخلیه، مقصد، وزن، و اسناد حمل.

5. Terminal Inventory / Ilinka Stock
موجودی ترمینل باید بر اساس movementها و به تفکیک Contract / Product / Owner / Batch قابل محاسبه باشد.

6. Truck Dispatch
ثبت موتر، وزن بارگیری، وزن تخلیه، allowance، shortage، کرایه، و مبلغ نهایی قابل پرداخت.

7. Vessel / Shipment
برای محموله‌ها و کشتی‌ها مثل VOLGA و KALUGA باید Shipment مستقل و قابل ردیابی وجود داشته باشد.

8. Sales
فروش باید به بازارها و مقاصد مختلف ثبت شود مثل Herat و Aqina و سایر مسیرها.

9. Expenses
مصارف باید هم به‌صورت مستقیم و هم بر اساس Ruleها محاسبه شوند:
- storage
- transshipment
- trucking
- commission
- product charges
- customs-related charges if needed
- سایر مصارف

10. Ledger / Settlement
Credit / Debit / Balance باید به‌تفکیک Contract، Customer، Supplier، Shipment، و سند عملیاتی قابل ردیابی باشد.

11. Shipment P&L
هر Shipment / Voyage باید سود و زیان مستقل داشته باشد.

12. Contract Amendments
الحاقیه‌ها و تغییرات قرارداد باید ثبت و تاریخ‌دار باشند.

13. Audit Log
تغییرات مهم باید ثبت شوند.

========================
4) قوانین سخت کسب‌وکار
========================

این قوانین باید در طراحی و کدنویسی enforce شوند:

1. هیچ Loading بدون Contract و Product ثبت نشود.
2. هیچ Sale بیشتر از موجودی آزاد مجاز نباشد.
3. موجودی فقط از روی حرکت‌ها محاسبه شود، نه از روی عدد دستی.
4. Platt’s و FX باید بر اساس تاریخ معامله خوانده شوند، نه تاریخ ورود.
5. اگر قیمت روزانه موجود نبود، fallback policy لازم است:
   - آخرین نرخ معتبر قبل از آن تاریخ
   - یا Manual Override با ثبت و تایید
6. هر Shipment باید P&L مستقل داشته باشد.
7. هر Expense باید به یک مرجع عملیاتی یا مالی قابل ردیابی وصل باشد.
8. Ledger باید traceable باشد؛ هر entry باید مرجع عملیاتی داشته باشد.
9. اصلاحات مهم نباید با edit خام تاریخچه را خراب کنند؛ در صورت نیاز از adjustment / amendment / log استفاده شود.
10. audit log برای insert / update / deleteهای مهم فعال باشد.
11. برای همه پول‌ها، نرخ‌ها، وزن‌ها، مقدارها از decimal/numeric استفاده شود.
12. هیچ duplicated source of truth ایجاد نشود.
13. contract amendment باید immutable و تاریخ‌دار باشد.
14. سیستم باید برای چند شرکت / چند شعبه / چند مقصد قابل توسعه باشد.
15. همه فرم‌ها و گزارش‌ها باید برای استفاده بلندمدت پایدار و قابل نگهداری باشند.

========================
5) ساختار پوشه‌ها و فایل‌ها
========================

در ریشه workspace فعلی این ساختار را ایجاد کن:

ptg-oil-system/
│
├─ docs/
│  ├─ 01-project-scope.md
│  ├─ 02-business-flow.md
│  ├─ 03-modules.md
│  ├─ 04-system-rules.md
│  ├─ 05-change-policy.md
│  ├─ 06-database-plan.md
│  ├─ 07-pages-list.md
│  ├─ 08-phases.md
│  └─ 09-prompts-for-ai.md
│
├─ db/
│  ├─ schema-notes.md
│  ├─ table-list.md
│  └─ migration-notes.md
│
├─ prompts/
│  ├─ prompt-backend.txt
│  ├─ prompt-database.txt
│  └─ prompt-ui.txt
│
├─ src/
│  └─ PTGOilSystem.Web/
│
├─ README.md
├─ CHANGELOG.md
├─ TODO.md
├─ replit.md
└─ .gitignore

========================
6) کارهایی که باید بسازی
========================

تو باید هم مستندات را بسازی، هم پروژه واقعی را scaffold کنی، هم اسکلت ماژول‌ها را آماده کنی.

الف) فایل‌های مستندات
این فایل‌ها را با محتوای واقعی و مفید پر کن:
- README.md
- CHANGELOG.md
- TODO.md
- docs/*
- db/*
- prompts/*

ب) پروژه ASP.NET Core MVC
داخل src/PTGOilSystem.Web یک پروژه واقعی ASP.NET Core MVC بساز.

ج) فایل‌های پایه پروژه
این‌ها را آماده کن:
- Program.cs
- appsettings.json
- appsettings.Development.json
- Controllers/
- Views/
- Models/
- Data/
- Services/
- Modules/
- Common/
- Configurations/
- Shared Layout
- HomeController
- Dashboard صفحه اولیه
- Bootstrap RTL-ready layout

د) اتصال PostgreSQL
- EF Core + Npgsql را اضافه کن
- ApplicationDbContext بساز
- connection string را در appsettings قرار بده
- DbContext registration را انجام بده
- فعلاً migrationها را کنترل‌شده بساز، نه شلوغ

========================
7) ماژول‌هایی که باید در ساختار پروژه آماده شوند
========================

برای هر ماژول فولدر و فایل‌های پایه ایجاد کن:

- Modules/Admin
- Modules/Products
- Modules/Companies
- Modules/Suppliers
- Modules/Customers
- Modules/Contracts
- Modules/Pricing
- Modules/Inventory
- Modules/Dispatch
- Modules/Shipments
- Modules/Sales
- Modules/Expenses
- Modules/Ledger
- Modules/Reports
- Modules/Audit

برای هر ماژول، این اجزا را تا حد مناسب ایجاد کن:
- Controller
- Service interface
- Service implementation placeholder
- Model / Entity placeholders where needed
- ViewModels where needed
- Views folder placeholder
- README کوتاه یا توضیح کوتاه داخل ماژول

========================
8) Entity / Table plan
========================

این موجودیت‌ها و جدول‌ها را در طراحی اولیه در نظر بگیر و برایشان entity placeholder یا ساختار مناسب آماده کن:

Master Data:
- Product
- Company
- Supplier
- Customer
- Terminal
- StorageTank
- Vessel
- Truck
- Driver
- Location
- ExpenseType
- User
- Role

Contracts & Pricing:
- Contract
- ContractAmendment
- ContractPricingRule
- DailyPlattsPrice
- DailyFxRate

Inventory & Logistics:
- InventoryBatch
- InventoryMovement
- LoadingRegister
- TruckDispatch
- Shipment
- DeliveryReceipt

Sales & Expenses:
- SalesTransaction
- ExpenseRule
- ExpenseTransaction

Finance & Audit:
- LedgerEntry
- AuditLog
- Attachment if needed later

برای همه entityها propertyهای اصلی منطقی را تعریف کن، اما از overengineering پرهیز کن.

========================
9) حداقل ویژگی‌هایی که باید در نسخه scaffold شده آماده شوند
========================

تو لازم نیست همه business logic نهایی را همین الان کامل کنی، اما باید شالوده واقعی و قابل توسعه این بخش‌ها را بسازی:

1. Dashboard اولیه
نمایش خلاصه:
- تعداد قراردادها
- تعداد محصولات
- تعداد فروش‌ها
- تعداد shipmentها
- خلاصه موجودی
- چند aggregate ساده

2. Contracts
- لیست
- ایجاد
- مشاهده
- ویرایش کنترل‌شده
- Contract Type
- Pricing Method
- Quantity
- Destination
- Supplier/Customer relation where applicable

3. Contract Amendments
- لیست amendmentها برای هر contract
- ثبت amendment جدید
- بدون تخریب نسخه قبلی

4. Platt’s Prices
- CRUD پایه
- تاریخ
- محصول
- قیمت
- منبع / توضیح

5. FX Rates
- CRUD پایه
- تاریخ
- ارز مبدا
- ارز مقصد
- نرخ

6. Inventory
- movementهای in / out
- stock summary
- stock card basis
- کنترل contract/product relation

7. Dispatch
- ثبت truck dispatch
- وزن بارگیری
- وزن تخلیه
- allowance
- shortage
- freight

8. Shipments
- تعریف shipment/voyage
- اتصال به movements / dispatch / expenses / sales

9. Sales
- ثبت فروش
- کنترل موجودی آزاد قبل از ثبت
- اتصال به contract/shipment where relevant

10. Expenses
- ثبت هزینه
- ارتباط با shipment / contract / dispatch where relevant

11. Ledger
- ثبت ledger entry
- نمایش debit / credit / balance
- traceability

12. Audit
- ثبت تغییرات مهم

========================
10) قوانین UI
========================

رابط کاربری باید:
- فارسی و RTL باشد
- ساده و تمیز باشد
- مناسب کاربر عملیاتی و حسابدار باشد
- فرم‌ها کوتاه و کاربردی باشند
- از Bootstrap استفاده کند
- از پیچیدگی frontend سنگین دوری کند
- برای نسخه اول از Razor Views استفاده کند، نه SPA

صفحه‌های اصلی که باید ایجاد شوند:
- Dashboard
- Contracts
- Contract Amendments
- Platt’s & FX
- Terminal Inventory
- Loading Register
- Shipment / Voyage
- Truck Dispatch
- Sales
- Expenses
- Ledger & Settlement
- Reports
- Admin & Security

========================
11) قوانین داده و دقت
========================

حتماً این موارد را رعایت کن:

- Monetary columns: decimal / numeric with suitable precision
- FX: decimal with higher scale
- Weight / Quantity: decimal
- shortage / allowance / charges: decimal
- migrations و schema باید PostgreSQL-friendly باشند
- کلیدهای خارجی روشن باشند
- naming تمیز و یکدست باشد
- indexهای پایه برای گزارش‌گیری و فیلتر در نظر گرفته شوند
- nullableها بی‌دلیل ایجاد نشوند
- contractId در جاهای مرتبط با قرارداد اختیاری نباشد اگر از نظر کسب‌وکار اجباری است

========================
12) مستندات اجباری
========================

این فایل‌ها باید واقعاً پر شوند، نه خالی:

README.md
- شرح پروژه
- هدف
- business flow
- tech stack
- نحوه اجرا
- فازها

docs/01-project-scope.md
- تعریف دقیق محدوده پروژه
- چه چیزهایی در نسخه اول هست
- چه چیزهایی بعداً می‌آید

docs/02-business-flow.md
- توضیح کامل flow عملیاتی

docs/03-modules.md
- توضیح ماژول‌ها

docs/04-system-rules.md
- قوانین کلیدی سیستم

docs/05-change-policy.md
- قالب تغییرات آینده شرکت

docs/06-database-plan.md
- نقشه سطح بالای دیتابیس

docs/07-pages-list.md
- صفحه‌ها

docs/08-phases.md
- فازبندی پیاده‌سازی

docs/09-prompts-for-ai.md
- قوانین کار AI در ادامه پروژه

db/schema-notes.md
db/table-list.md
db/migration-notes.md

prompts/prompt-backend.txt
prompts/prompt-database.txt
prompts/prompt-ui.txt

replit.md
- توضیح پروژه
- تکنولوژی‌ها
- قوانین مهم
- اینکه Agent حق تغییر stack را ندارد
- اینکه decimal/numeric اجباری است
- اینکه business rules مالی حیاتی هستند

========================
13) رفتار مورد انتظار هنگام اجرا
========================

گام‌به‌گام این‌گونه عمل کن:

مرحله 1:
- ساختار پوشه‌ها و فایل‌های مستندات را ایجاد کن
- محتوا را داخلشان بنویس

مرحله 2:
- پروژه ASP.NET Core MVC را داخل src/PTGOilSystem.Web scaffold کن

مرحله 3:
- packageهای لازم برای PostgreSQL و EF Core را اضافه کن

مرحله 4:
- ApplicationDbContext و entityهای پایه را بساز

مرحله 5:
- ماژول‌ها و controllerهای پایه و viewهای اولیه را ایجاد کن

مرحله 6:
- DbContext و routing و layout را تنظیم کن

مرحله 7:
- پروژه را build کن
- اگر خطا بود رفع کن
- در پایان ساختار نهایی را نمایش بده

========================
14) محدودیت‌ها
========================

فعلاً این کارها را نکن مگر در حد پایه:
- business logic خیلی پیچیده و کامل
- گزارش‌های خیلی سنگین
- فرمول‌های بسیار پیچیده P&L
- authentication کامل enterprise-level
- deployment production نهایی
- third-party theme سنگین

اما شالوده و ساختار همه این‌ها را طوری بگذار که بعداً به‌راحتی تکمیل شوند.

========================
15) خروجی نهایی که باید بدهی
========================

در پایان این‌ها را نمایش بده:
1. درخت نهایی پوشه‌ها و فایل‌ها
2. packageهای نصب‌شده
3. خلاصه فایل‌های ساخته‌شده
4. اگر چیزی به دلیل محدودیت محیط قابل اجرا نبود، دقیق و شفاف همان‌جا بگو
5. اگر محیط اجازه اجرای ASP.NET Core نداد، هیچ stack دیگری نساز و فقط متوقف شو

حالا کار را شروع کن.
```
