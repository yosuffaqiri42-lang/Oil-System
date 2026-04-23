using System.ComponentModel.DataAnnotations;

namespace PTGOilSystem.Web.Models.Entities;

public class Product : BaseEntity
{
    [Required, MaxLength(50)] public string Code { get; set; } = "";
    [Required, MaxLength(200)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? NamePersian { get; set; }
    [MaxLength(20)] public string UnitOfMeasure { get; set; } = "MT";
    public bool IsActive { get; set; } = true;
}

public class Company : BaseEntity
{
    [Required, MaxLength(50)] public string Code { get; set; } = "";
    [Required, MaxLength(200)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? NamePersian { get; set; }
    [MaxLength(20)] public string Country { get; set; } = "";
    public bool IsActive { get; set; } = true;
}

public class Supplier : BaseEntity
{
    [Required, MaxLength(200)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? NamePersian { get; set; }
    [MaxLength(20)] public string? Country { get; set; }
    [MaxLength(100)] public string? ContactPerson { get; set; }
    [MaxLength(50)] public string? Phone { get; set; }
    public bool IsActive { get; set; } = true;
}

public class Customer : BaseEntity
{
    [Required, MaxLength(200)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? NamePersian { get; set; }
    [MaxLength(20)] public string? Country { get; set; }
    [MaxLength(100)] public string? ContactPerson { get; set; }
    [MaxLength(50)] public string? Phone { get; set; }
    public bool IsActive { get; set; } = true;
}

public class Terminal : BaseEntity
{
    [Required, MaxLength(50)] public string Code { get; set; } = "";
    [Required, MaxLength(200)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? Location { get; set; }
    public bool IsActive { get; set; } = true;
}

public class StorageTank : BaseEntity
{
    public int TerminalId { get; set; }
    public Terminal? Terminal { get; set; }
    [Required, MaxLength(50)] public string TankCode { get; set; } = "";
    public int? ProductId { get; set; }
    public Product? Product { get; set; }
    public decimal CapacityMt { get; set; }
}

public class Vessel : BaseEntity
{
    [Required, MaxLength(100)] public string Name { get; set; } = "";
    [MaxLength(50)] public string? Imo { get; set; }
    [MaxLength(50)] public string? Flag { get; set; }
    public bool IsActive { get; set; } = true;
}

public class Truck : BaseEntity
{
    [Required, MaxLength(50)] public string PlateNumber { get; set; } = "";
    [MaxLength(100)] public string? Owner { get; set; }
    public decimal? MaxLoadMt { get; set; }
    public bool IsActive { get; set; } = true;
}

public class Driver : BaseEntity
{
    [Required, MaxLength(200)] public string FullName { get; set; } = "";
    [MaxLength(50)] public string? LicenseNumber { get; set; }
    [MaxLength(50)] public string? Phone { get; set; }
    public bool IsActive { get; set; } = true;
}

public class Location : BaseEntity
{
    [Required, MaxLength(200)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? NamePersian { get; set; }
    [MaxLength(20)] public string? Country { get; set; }
    [MaxLength(50)] public string Kind { get; set; } = "Destination"; // Origin / Transit / Destination
}

public class ExpenseType : BaseEntity
{
    [Required, MaxLength(50)] public string Code { get; set; } = "";
    [Required, MaxLength(200)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? NamePersian { get; set; }
    [MaxLength(50)] public string Category { get; set; } = "Other"; // Storage, Trucking, Commission, ...
    public bool IsActive { get; set; } = true;
}

public class Role : BaseEntity
{
    [Required, MaxLength(50)] public string Name { get; set; } = "";
    [MaxLength(200)] public string? Description { get; set; }
}

public class User : BaseEntity
{
    [Required, MaxLength(100)] public string Username { get; set; } = "";
    [Required, MaxLength(200)] public string FullName { get; set; } = "";
    [MaxLength(200)] public string? Email { get; set; }
    [Required, MaxLength(256)] public string PasswordHash { get; set; } = "";
    public int? RoleId { get; set; }
    public Role? Role { get; set; }
    public bool IsActive { get; set; } = true;
}
