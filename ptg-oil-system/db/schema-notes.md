# DB Schema Notes

## نوع داده‌ها
- مبالغ پولی: `numeric(18, 4)` (HasColumnType("numeric(18,4)"))
- وزن (MT): `numeric(18, 4)`
- نرخ ارز: `numeric(18, 6)`
- درصد: `numeric(9, 6)`
- تاریخ: `timestamp with time zone` (UTC)

## Naming
- نام جدول‌ها به انگلیسی، PascalCase، جمع (`Contracts`, `Products`).
- نام ستون‌ها PascalCase.
- Foreign key: `{ReferencedEntity}Id` (مثلاً `ContractId`).

## Soft delete
- در فاز فعلی استفاده نمی‌شود. ردیابی تغییرات با AuditLog.

## Multi-tenant
- بیشتر جدول‌های عملیاتی `CompanyId` دارند تا چند-شرکته شوند.

## Timestamps
- هر entity: `CreatedAtUtc`, `UpdatedAtUtc`, `CreatedByUserId`, `UpdatedByUserId`.
