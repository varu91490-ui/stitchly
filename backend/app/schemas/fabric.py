from typing import Optional
from decimal import Decimal
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

class FabricBase(BaseModel):
    name: str = Field(..., max_length=100)
    category: str = Field(..., max_length=50)
    color_hex: str = "#7653C9"
    price_per_meter: Decimal = Decimal("0.00")
    in_stock: bool = True
    popularity_score: int = 50
    description: Optional[str] = None
    care_instructions: Optional[str] = None

class FabricCreate(FabricBase):
    pass

class FabricUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    color_hex: Optional[str] = None
    price_per_meter: Optional[Decimal] = None
    in_stock: Optional[bool] = None
    popularity_score: Optional[int] = None
    description: Optional[str] = None
    care_instructions: Optional[str] = None

class FabricResponse(FabricBase):
    id: int
    user_id: Optional[int] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
