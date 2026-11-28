from typing import Optional
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

class DesignGalleryBase(BaseModel):
    design_code: str = Field(..., max_length=50)
    title: str = Field(..., max_length=100)
    category: str = Field(..., max_length=50)
    svg_icon: Optional[str] = None
    image_url: Optional[str] = None
    description: Optional[str] = None
    tags: Optional[str] = None
    difficulty_level: str = "Medium"

class DesignGalleryCreate(DesignGalleryBase):
    pass

class DesignGalleryResponse(DesignGalleryBase):
    id: int
    user_id: Optional[int] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
