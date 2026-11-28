from typing import Optional, List
from datetime import datetime
from decimal import Decimal
from pydantic import BaseModel, Field, ConfigDict

class OrderItemBase(BaseModel):
    garment_name: str = Field(..., min_length=1, max_length=100)
    quantity: int = Field(1, ge=1)
    unit_price: Decimal = Field(Decimal("0.00"), ge=0)
    line_total: Decimal = Field(Decimal("0.00"), ge=0)
    design_ref: Optional[str] = None
    fabric_ref: Optional[str] = None
    notes: Optional[str] = None

class OrderItemCreate(OrderItemBase):
    pass

class OrderItemResponse(OrderItemBase):
    id: int
    order_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class OrderCreate(BaseModel):
    customer_id: int
    pricing_mode: str = Field("GARMENT_WISE", pattern="^(GARMENT_WISE|COMBINED)$")
    total_amount: Optional[Decimal] = Field(None, ge=0)
    items: List[OrderItemCreate] = []
    expected_delivery_date: Optional[datetime] = None
    advance_amount: Optional[Decimal] = Field(None, ge=0)
    payment_method: Optional[str] = "CASH"
    design_ref: Optional[str] = None
    fabric_ref: Optional[str] = None
    notes: Optional[str] = None

class OrderUpdate(BaseModel):
    expected_delivery_date: Optional[datetime] = None
    status: Optional[str] = Field(None, pattern="^(NEW|ORDER_RECEIVED|MEASURED|CUTTING|STITCHING|FINISHING|IN_PROGRESS|READY|DELIVERED|CANCELLED)$")
    total_amount: Optional[Decimal] = Field(None, ge=0)
    design_ref: Optional[str] = None
    fabric_ref: Optional[str] = None
    notes: Optional[str] = None

class OrderResponse(BaseModel):
    id: int
    user_id: int
    customer_id: int
    customer_name: Optional[str] = None
    order_date: datetime
    expected_delivery_date: Optional[datetime] = None
    status: str
    pricing_mode: str
    total_amount: Decimal
    paid_amount: Decimal = Decimal("0.00")
    remaining_balance: Decimal = Decimal("0.00")
    design_ref: Optional[str] = None
    fabric_ref: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    items: List[OrderItemResponse] = []

    model_config = ConfigDict(from_attributes=True)
