from typing import Optional, Dict, Any
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

class MeasurementBase(BaseModel):
    customer_id: int
    garment_type: str = Field(..., max_length=50) # blouse, kurti, salwar, trouser, suit, custom
    title: Optional[str] = Field(None, max_length=100)
    measurements_data: str # JSON encoded measurements string or JSON
    unit: str = Field("inches", max_length=10) # inches, cm
    notes: Optional[str] = None

class MeasurementCreate(MeasurementBase):
    pass

class MeasurementUpdate(BaseModel):
    title: Optional[str] = None
    measurements_data: Optional[str] = None
    unit: Optional[str] = None
    notes: Optional[str] = None

class MeasurementResponse(MeasurementBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
