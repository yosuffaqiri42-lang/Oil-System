using System;
using System.ComponentModel.DataAnnotations;

namespace PTGOilSystem.Web.Models.Entities;

public class SalesTransaction : BaseEntity
{
    public int CompanyId { get; set; }
    public Company? Company { get; set; }
    public int? ContractId { get; set; }
    public Contract? Contract { get; set; }
    public int CustomerId { get; set; }
    public Customer? Customer { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    public int? DestinationLocationId { get; set; }
    public Location? DestinationLocation { get; set; }
    public int? ShipmentId { get; set; }
    public Shipment? Shipment { get; set; }

    [Required, MaxLength(50)] public string InvoiceNumber { get; set; } = "";
    public DateTime SaleDate { get; set; }
    public decimal QuantityMt { get; set; }
    public decimal UnitPriceUsd { get; set; }
    public decimal TotalUsd { get; set; }
    [MaxLength(1000)] public string? Notes { get; set; }
}

public class ExpenseRule : BaseEntity
{
    [Required, MaxLength(100)] public string Name { get; set; } = "";
    public int ExpenseTypeId { get; set; }
    public ExpenseType? ExpenseType { get; set; }
    [MaxLength(50)] public string CalculationKind { get; set; } = "PerMt"; // PerMt / Flat / Percent
    public decimal Amount { get; set; }
    [MaxLength(10)] public string Currency { get; set; } = "USD";
    public bool IsActive { get; set; } = true;
}

public class ExpenseTransaction : BaseEntity
{
    public int ExpenseTypeId { get; set; }
    public ExpenseType? ExpenseType { get; set; }
    public int? ExpenseRuleId { get; set; }
    public ExpenseRule? ExpenseRule { get; set; }

    // Operational reference (rule #8 — every expense must be traceable)
    public int? ContractId { get; set; }
    public Contract? Contract { get; set; }
    public int? ShipmentId { get; set; }
    public Shipment? Shipment { get; set; }
    public int? TruckDispatchId { get; set; }
    public TruckDispatch? TruckDispatch { get; set; }

    public DateTime ExpenseDate { get; set; }
    public decimal AmountUsd { get; set; }
    [MaxLength(1000)] public string? Description { get; set; }
}
