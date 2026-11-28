from typing import Optional
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

class AppointmentBase(BaseModel):
    customer_id: int
    order_id: Optional[int] = None
    appointment_type: str = Field(..., max_length=50)
    scheduled_at: datetime
    status: str = Field("SCHEDULED", max_length=20)
    notes: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    appointment_type: Optional[str] = None
    scheduled_at: Optional[datetime] = None
    status: Optional[str] = None
    notes: Optional[str] = None

class AppointmentResponse(AppointmentBase):
    id: int
    user_id: int
    customer_name: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
