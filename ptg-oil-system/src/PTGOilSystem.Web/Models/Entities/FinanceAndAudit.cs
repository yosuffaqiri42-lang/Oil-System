using System;
using System.ComponentModel.DataAnnotations;

namespace PTGOilSystem.Web.Models.Entities;

public enum LedgerSide { Debit = 1, Credit = 2 }

public class LedgerEntry : BaseEntity
{
    public DateTime EntryDate { get; set; }
    public LedgerSide Side { get; set; }
    public decimal AmountUsd { get; set; }
    [MaxLength(10)] public string Currency { get; set; } = "USD";
    [MaxLength(500)] public string Description { get; set; } = "";

    // Mandatory traceability (rule #9)
    [Required, MaxLength(50)] public string SourceType { get; set; } = ""; // Sale / Expense / Adjustment / ...
    public int SourceId { get; set; }

    public int? ContractId { get; set; }
    public Contract? Contract { get; set; }
    public int? CustomerId { get; set; }
    public Customer? Customer { get; set; }
    public int? SupplierId { get; set; }
    public Supplier? Supplier { get; set; }
    public int? ShipmentId { get; set; }
    public Shipment? Shipment { get; set; }
}

public class AuditLog : BaseEntity
{
    public DateTime ActionAtUtc { get; set; } = DateTime.UtcNow;
    public int? ActorUserId { get; set; }
    [Required, MaxLength(100)] public string EntityName { get; set; } = "";
    public int EntityId { get; set; }
    [Required, MaxLength(20)] public string Action { get; set; } = ""; // Insert / Update / Delete
    [MaxLength(4000)] public string? Diff { get; set; }
}
