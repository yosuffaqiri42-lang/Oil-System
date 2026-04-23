using System;
using System.ComponentModel.DataAnnotations;

namespace PTGOilSystem.Web.Models.Entities;

public enum MovementDirection { In = 1, Out = 2, Transfer = 3, Adjustment = 4 }
public enum DispatchStatus { Loaded = 1, InTransit = 2, Delivered = 3, Cancelled = 4 }

public class InventoryBatch : BaseEntity
{
    [Required, MaxLength(50)] public string BatchCode { get; set; } = "";
    public int ContractId { get; set; }
    public Contract? Contract { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    public int TerminalId { get; set; }
    public Terminal? Terminal { get; set; }
    public DateTime ReceivedDate { get; set; }
    public decimal InitialQuantityMt { get; set; }
}

public class InventoryMovement : BaseEntity
{
    public int TerminalId { get; set; }
    public Terminal? Terminal { get; set; }
    public int? StorageTankId { get; set; }
    public StorageTank? StorageTank { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    public int? InventoryBatchId { get; set; }
    public InventoryBatch? InventoryBatch { get; set; }
    public int? ContractId { get; set; }
    public Contract? Contract { get; set; }

    public MovementDirection Direction { get; set; }
    public DateTime MovementDate { get; set; }
    public decimal QuantityMt { get; set; }
    [MaxLength(500)] public string? ReferenceDocument { get; set; }
    [MaxLength(1000)] public string? Notes { get; set; }
}

public class LoadingRegister : BaseEntity
{
    public int ContractId { get; set; }       // required by system rule #2
    public Contract? Contract { get; set; }
    public int ProductId { get; set; }        // required by system rule #2
    public Product? Product { get; set; }
    public int? OriginLocationId { get; set; }
    public Location? OriginLocation { get; set; }
    public int? VesselId { get; set; }
    public Vessel? Vessel { get; set; }
    public int? TruckId { get; set; }
    public Truck? Truck { get; set; }

    public DateTime LoadingDate { get; set; }
    public decimal LoadedQuantityMt { get; set; }
    [MaxLength(100)] public string? BillOfLadingNumber { get; set; }
    [MaxLength(1000)] public string? Notes { get; set; }
}

public class TruckDispatch : BaseEntity
{
    public int ContractId { get; set; }
    public Contract? Contract { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    public int TruckId { get; set; }
    public Truck? Truck { get; set; }
    public int? DriverId { get; set; }
    public Driver? Driver { get; set; }
    public int? DestinationLocationId { get; set; }
    public Location? DestinationLocation { get; set; }

    public DateTime DispatchDate { get; set; }
    public DispatchStatus Status { get; set; } = DispatchStatus.Loaded;
    public decimal LoadedQuantityMt { get; set; }
    public decimal? DischargedQuantityMt { get; set; }
    public decimal? AllowanceMt { get; set; }
    public decimal? ShortageMt { get; set; }
    public decimal? FreightCostUsd { get; set; }
    public decimal? PayableUsd { get; set; }
    [MaxLength(1000)] public string? Notes { get; set; }
}

public class Shipment : BaseEntity
{
    [Required, MaxLength(100)] public string ShipmentCode { get; set; } = "";
    public int? VesselId { get; set; }
    public Vessel? Vessel { get; set; }
    public int? ContractId { get; set; }
    public Contract? Contract { get; set; }
    public DateTime? DepartureDate { get; set; }
    public DateTime? ArrivalDate { get; set; }
    public int? OriginLocationId { get; set; }
    public Location? OriginLocation { get; set; }
    public int? DestinationLocationId { get; set; }
    public Location? DestinationLocation { get; set; }
    public decimal QuantityMt { get; set; }
    [MaxLength(1000)] public string? Notes { get; set; }
}

public class DeliveryReceipt : BaseEntity
{
    public int? TruckDispatchId { get; set; }
    public TruckDispatch? TruckDispatch { get; set; }
    public int? ShipmentId { get; set; }
    public Shipment? Shipment { get; set; }
    public DateTime ReceiptDate { get; set; }
    public decimal ReceivedQuantityMt { get; set; }
    [MaxLength(200)] public string? ReceivedBy { get; set; }
    [MaxLength(500)] public string? DocumentReference { get; set; }
}
