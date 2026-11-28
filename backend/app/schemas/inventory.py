from typing import Optional
from decimal import Decimal
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

class InventoryBase(BaseModel):
    item_name: str = Field(..., max_length=100)
    category: str = Field(..., max_length=50)
    quantity: Decimal = Decimal("0.00")
    unit: str = Field("units", max_length=20)
    min_threshold: Decimal = Decimal("5.00")
    unit_cost: Decimal = Decimal("0.00")

class InventoryCreate(InventoryBase):
    pass

class InventoryUpdate(BaseModel):
    item_name: Optional[str] = None
    category: Optional[str] = None
    quantity: Optional[Decimal] = None
    unit: Optional[str] = None
    min_threshold: Optional[Decimal] = None
    unit_cost: Optional[Decimal] = None

class InventoryResponse(InventoryBase):
    id: int
    user_id: int
    is_low_stock: bool = False
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
